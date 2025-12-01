# MindfulAI - Mental Health Support Application

## Project Overview

MindfulAI is a modern, full-stack mental health support application featuring AI-powered chat therapy using Google's Gemini API, comprehensive user authentication, and mood tracking with data visualization.

**Purpose**: Provide 24/7 conversational mental health support using Cognitive Behavioral Therapy (CBT) techniques powered by AI, combined with mood tracking analytics to help users monitor their emotional well-being.

**Status**: MVP Complete - All core features implemented and functional

## Current Features

### 1. User Authentication
- Email/username-based signup and login
- Secure password hashing with bcryptjs
- Session management using Passport.js and express-session
- Protected routes requiring authentication

### 2. AI Chat Interface
- Real-time chat with Google Gemini API
- Chat history persistence in PostgreSQL
- CBT-based therapeutic responses
- Typing indicators and message streaming
- Calming, accessible UI design

### 3. Mood Tracking
- Daily mood level tracking (1-10 scale)
- Optional mood tags (Work, Family, Sleep, Weather, Health, Social)
- Personal notes/journal entries
- Weekly mood trend visualization using Recharts
- Persistent data storage in PostgreSQL

### 4. Dashboard
- User overview page with quick stats
- Navigation to all features
- Beautiful glassmorphism design

### 5. Mental Wellness Games
- Breathing Exercise (4-7-8 technique, 5 min)
- Mindfulness Game (hidden object search, 10 min)
- Gratitude Jar (write things you're grateful for, 5 min)
- Energy Boost (quick energizing exercises, 3 min)
- Progress tracking with completion badges

### 6. Yoga Routines
- **Morning Energizer** (beginner, 15 min) - Sun salutations & warrior poses
- **Evening Wind Down** (beginner, 20 min) - Relaxing stretches & restorative poses
- **Stress Relief Flow** (intermediate, 25 min) - Tension release & gentle movements
- **Strength & Balance** (intermediate, 30 min) - Advanced poses for strength building
- Each routine includes pose sequence, difficulty level, and health benefits

### 7. Settings Page
- Notification preferences
- Privacy and security settings
- Account management

## Technology Stack

### Frontend
- **React 18** with TypeScript
- **Vite** for build tooling
- **Tailwind CSS v4** with custom design system
- **shadcn/ui** component library
- **Wouter** for client-side routing
- **React Hook Form** for form management
- **Recharts** for data visualization
- **TanStack React Query** for server state management
- **Framer Motion** for animations
- **Lucide React** for icons

### Backend
- **Express.js** with TypeScript
- **Node.js** runtime
- **Drizzle ORM** for database management
- **Drizzle Kit** for migrations
- **Passport.js** for authentication
- **Google Gemini API** for AI chat

### Database
- **PostgreSQL** (Neon backend)
- **Drizzle ORM** for type-safe queries

### Styling & Design
- **Color Palette**: Soft Sage & Lavender
  - Primary: Sage Green (#3F9179)
  - Accent: Lavender Purple
  - Calming, non-clinical aesthetic
- **Typography**: 
  - Headings: Outfit font
  - Body: Plus Jakarta Sans
  - Friendly, approachable tone
- **Design Pattern**: Glassmorphism with rounded-3xl borders

## Project Structure

```
├── client/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Home.tsx           # Landing page
│   │   │   ├── AuthPage.tsx       # Login/signup
│   │   │   ├── Dashboard.tsx      # User dashboard
│   │   │   ├── Chat.tsx           # AI chat interface
│   │   │   ├── Mood.tsx           # Mood tracking
│   │   │   ├── Games.tsx          # Mental wellness games
│   │   │   ├── Yoga.tsx           # Yoga routines
│   │   │   ├── Settings.tsx       # Settings page
│   │   │   └── not-found.tsx      # 404 page
│   │   ├── components/
│   │   │   ├── layout/
│   │   │   │   ├── Navbar.tsx
│   │   │   │   ├── DashboardLayout.tsx
│   │   │   ├── home/              # Home page components
│   │   │   ├── ui/                # shadcn/ui components
│   │   ├── lib/
│   │   │   ├── api.ts             # API client methods
│   │   │   ├── auth.tsx           # Auth context
│   │   │   ├── queryClient.ts
│   │   ├── App.tsx                # Main router
│   │   ├── index.tsx              # Entry point
│   │   └── index.css              # Global styles
│   └── index.html
├── server/
│   ├── index.ts                   # Express server
│   ├── routes.ts                  # API endpoints
│   ├── storage.ts                 # Database interface
│   ├── gemini.ts                  # Gemini API integration
│   └── auth.ts                    # Passport config
├── shared/
│   └── schema.ts                  # Drizzle schemas & Zod types
└── replit.md                      # This file
```

## Database Schema

### Users Table
- id, username, email, passwordHash, createdAt

### ChatMessages Table
- id, userId, role (user/assistant), content, createdAt

### MoodEntries Table
- id, userId, moodLevel (1-10), note, tags (array), createdAt

## API Endpoints

### Authentication
- `POST /api/auth/register` - Create new account
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user
- `POST /api/auth/logout` - Logout user

### Chat
- `GET /api/chat/history` - Get chat history
- `POST /api/chat/message` - Send message and get AI response

### Mood
- `GET /api/mood/weekly` - Get last 7 days of mood data
- `POST /api/mood/entry` - Create mood entry

## Recent Changes (Latest Session)

### Fixed Issues
1. **Nested Anchor Tag Errors**: Replaced wouter `Link` components wrapping `Button` elements with `onClick` + `setLocation()` to prevent React hydration errors
2. **API Integration**: Connected Chat and Mood pages to real backend endpoints
3. **Auth Flow**: Implemented proper authentication redirect logic

### New Features Added
1. **Games Section** - 4 interactive mental health games
   - Breathing Exercise with 4-7-8 technique
   - Mindfulness Game with hidden object hunt
   - Gratitude Jar for positive reflections
   - Energy Boost with quick exercises
2. **Yoga Section** - 4 guided yoga routines
   - Morning Energizer for energy & focus
   - Evening Wind Down for relaxation & sleep
   - Stress Relief Flow for anxiety management
   - Strength & Balance for confidence building
3. **Images on Home Page**
   - Crisis Prevention visualization added
   - Personalized Plans visualization added

### Improvements
1. Added Settings page with preferences and account management
2. Fixed navigation throughout app to use proper routing
3. Added Games and Yoga menu items to dashboard sidebar
4. Enhanced error handling with toast notifications
5. Added loading states for async operations

## User Preferences & Design Decisions

- **Navigation Pattern**: Click handlers instead of nested Link components to avoid React errors
- **Subtitles on All Pages**: Every page has clear, helpful subtitle explaining its purpose and benefits
- **Color Scheme**: Calming sage & lavender palette chosen for mental health context (non-clinical, welcoming feel)
- **Glassmorphism**: Used for modern aesthetic while maintaining accessibility
- **Data Persistence**: All user data stored in PostgreSQL, not local storage
- **API Integration**: Gemini API for AI responses with CBT principles

## Known Limitations & Future Enhancements

- Settings page UI is functional but backend integration pending
- Dark mode toggle implemented in UI but not fully connected
- Mobile sidebar needs testing on actual devices
- Future: Video call support, peer support groups, professional therapist matching

## Deployment Notes

- Frontend bound to 0.0.0.0:5000
- Environment variables: DATABASE_URL, GEMINI_API_KEY
- Database migrations handled by Drizzle Kit
- Hot reload enabled in development via Vite

## Development Guidelines Followed

- Data model defined first in `shared/schema.ts` with Zod validation
- Storage interface in `server/storage.ts` handles all CRUD operations
- Thin API routes in `server/routes.ts` with request validation
- Frontend uses wouter for routing, shadcn/ui for components
- All interactive elements have descriptive `data-testid` attributes
- Meta tags updated for SEO (og:title, og:description, twitter tags)
