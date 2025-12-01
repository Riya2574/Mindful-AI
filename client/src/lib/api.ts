export interface User {
  id: string;
  username: string;
  email?: string;
}

export interface MoodEntry {
  id: string;
  userId: string;
  moodLevel: number;
  note?: string;
  tags?: string[];
  createdAt: string;
}

export interface ChatMessage {
  id: string;
  userId: string;
  role: string;
  content: string;
  createdAt: string;
}

export const api = {
  async register(username: string, password: string, email?: string): Promise<User> {
    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password, email }),
      credentials: "include",
    });
    if (!res.ok) {
      const error = await res.json();
      throw new Error(error.message || "Registration failed");
    }
    return res.json();
  },

  async login(username: string, password: string): Promise<User> {
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
      credentials: "include",
    });
    if (!res.ok) {
      const error = await res.json();
      throw new Error(error.message || "Login failed");
    }
    return res.json();
  },

  async logout(): Promise<void> {
    await fetch("/api/auth/logout", {
      method: "POST",
      credentials: "include",
    });
  },

  async getMe(): Promise<User> {
    const res = await fetch("/api/auth/me", {
      credentials: "include",
    });
    if (!res.ok) throw new Error("Not authenticated");
    return res.json();
  },

  async createMoodEntry(moodLevel: number, note?: string, tags?: string[]): Promise<MoodEntry> {
    const res = await fetch("/api/mood", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ moodLevel, note, tags }),
      credentials: "include",
    });
    if (!res.ok) throw new Error("Failed to save mood entry");
    return res.json();
  },

  async getMoodEntries(limit?: number): Promise<MoodEntry[]> {
    const url = limit ? `/api/mood?limit=${limit}` : "/api/mood";
    const res = await fetch(url, { credentials: "include" });
    if (!res.ok) throw new Error("Failed to fetch mood entries");
    return res.json();
  },

  async getWeeklyMood(): Promise<MoodEntry[]> {
    const res = await fetch("/api/mood/week", { credentials: "include" });
    if (!res.ok) throw new Error("Failed to fetch weekly mood");
    return res.json();
  },

  async sendChatMessage(message: string): Promise<{ message: string }> {
    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message }),
      credentials: "include",
    });
    if (!res.ok) throw new Error("Failed to send message");
    return res.json();
  },

  async getChatHistory(limit?: number): Promise<ChatMessage[]> {
    const url = limit ? `/api/chat/history?limit=${limit}` : "/api/chat/history";
    const res = await fetch(url, { credentials: "include" });
    if (!res.ok) throw new Error("Failed to fetch chat history");
    return res.json();
  },
};
