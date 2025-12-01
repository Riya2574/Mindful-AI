import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import passport from "passport";
import { Strategy as LocalStrategy } from "passport-local";
import session from "express-session";
import bcrypt from "bcryptjs";
import { insertUserSchema, insertMoodEntrySchema, insertChatMessageSchema } from "@shared/schema";
import { generateChatResponse } from "./gemini";

const sessionSecret = process.env.SESSION_SECRET;
if (!sessionSecret) {
  throw new Error("SESSION_SECRET environment variable is required. Set it in .env or in your deployment secrets.");
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  app.use(session({
    secret: sessionSecret,
    resave: false,
    saveUninitialized: false,
    cookie: {
      maxAge: 30 * 24 * 60 * 60 * 1000,
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
    }
  }));

  app.use(passport.initialize());
  app.use(passport.session());

  passport.use(new LocalStrategy(async (username, password, done) => {
    try {
      const user = await storage.getUserByUsername(username);
      if (!user) {
        return done(null, false, { message: "Incorrect username." });
      }

      const isValidPassword = await bcrypt.compare(password, user.password);
      if (!isValidPassword) {
        return done(null, false, { message: "Incorrect password." });
      }

      return done(null, user);
    } catch (err) {
      return done(err);
    }
  }));

  passport.serializeUser((user: any, done) => {
    done(null, user.id);
  });

  passport.deserializeUser(async (id: string, done) => {
    try {
      const user = await storage.getUser(id);
      done(null, user);
    } catch (err) {
      done(err);
    }
  });

  const requireAuth = (req: any, res: any, next: any) => {
    if (req.isAuthenticated()) {
      return next();
    }
    res.status(401).json({ message: "Unauthorized" });
  };

  app.post("/api/auth/register", async (req, res) => {
    try {
      const { username, password, email } = insertUserSchema.parse(req.body);
      
      const existingUser = await storage.getUserByUsername(username);
      if (existingUser) {
        return res.status(400).json({ message: "Username already exists" });
      }

      const hashedPassword = await bcrypt.hash(password, 10);
      const user = await storage.createUser({ 
        username, 
        password: hashedPassword,
        email 
      });

      req.login(user, (err) => {
        if (err) {
          return res.status(500).json({ message: "Login failed after registration" });
        }
        res.status(201).json({ 
          id: user.id, 
          username: user.username,
          email: user.email 
        });
      });
    } catch (error) {
      console.error("Registration error:", error);
      res.status(400).json({ message: "Invalid registration data" });
    }
  });

  app.post("/api/auth/login", (req, res, next) => {
    passport.authenticate("local", (err: any, user: any, info: any) => {
      if (err) {
        return res.status(500).json({ message: "Authentication error" });
      }
      if (!user) {
        return res.status(401).json({ message: info?.message || "Invalid credentials" });
      }
      req.login(user, (err) => {
        if (err) {
          return res.status(500).json({ message: "Login failed" });
        }
        res.json({ 
          id: user.id, 
          username: user.username,
          email: user.email 
        });
      });
    })(req, res, next);
  });

  app.post("/api/auth/logout", (req, res) => {
    req.logout(() => {
      res.json({ message: "Logged out successfully" });
    });
  });

  app.get("/api/auth/me", requireAuth, (req, res) => {
    const user = req.user as any;
    res.json({ 
      id: user.id, 
      username: user.username,
      email: user.email 
    });
  });

  app.post("/api/mood", requireAuth, async (req, res) => {
    try {
      const user = req.user as any;
      const data = insertMoodEntrySchema.parse({
        ...req.body,
        userId: user.id
      });
      
      const entry = await storage.createMoodEntry(data);
      res.status(201).json(entry);
    } catch (error) {
      console.error("Mood entry error:", error);
      res.status(400).json({ message: "Invalid mood entry data" });
    }
  });

  app.get("/api/mood", requireAuth, async (req, res) => {
    try {
      const user = req.user as any;
      const limit = req.query.limit ? parseInt(req.query.limit as string) : 30;
      const entries = await storage.getMoodEntriesByUser(user.id, limit);
      res.json(entries);
    } catch (error) {
      console.error("Fetch mood entries error:", error);
      res.status(500).json({ message: "Failed to fetch mood entries" });
    }
  });

  app.get("/api/mood/week", requireAuth, async (req, res) => {
    try {
      const user = req.user as any;
      const weekAgo = new Date();
      weekAgo.setDate(weekAgo.getDate() - 7);
      
      const entries = await storage.getMoodEntriesInRange(user.id, weekAgo);
      res.json(entries);
    } catch (error) {
      console.error("Fetch weekly mood error:", error);
      res.status(500).json({ message: "Failed to fetch weekly mood data" });
    }
  });

  app.post("/api/chat", requireAuth, async (req, res) => {
    try {
      const user = req.user as any;
      const { message } = req.body;
      
      if (!message) {
        return res.status(400).json({ message: "Message is required" });
      }

      await storage.createChatMessage({
        userId: user.id,
        role: "user",
        content: message
      });

      const recentMessages = await storage.getChatMessagesByUser(user.id, 10);
      const conversationHistory = recentMessages
        .reverse()
        .map(msg => ({ role: msg.role, content: msg.content }));

      const aiResponse = await generateChatResponse(message, conversationHistory);

      const assistantMessage = await storage.createChatMessage({
        userId: user.id,
        role: "assistant",
        content: aiResponse
      });

      res.json({ message: assistantMessage.content });
    } catch (error) {
      console.error("Chat error:", error);
      res.status(500).json({ message: "Failed to process chat message" });
    }
  });

  app.get("/api/chat/history", requireAuth, async (req, res) => {
    try {
      const user = req.user as any;
      const limit = req.query.limit ? parseInt(req.query.limit as string) : 50;
      const messages = await storage.getChatMessagesByUser(user.id, limit);
      res.json(messages.reverse());
    } catch (error) {
      console.error("Fetch chat history error:", error);
      res.status(500).json({ message: "Failed to fetch chat history" });
    }
  });

  return httpServer;
}
