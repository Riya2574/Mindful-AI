# MindfulAI - Mental Health Support Application

## Project Overview

MindfulAI is a modern, full-stack mental health support application featuring AI-powered chat therapy using Google's Gemini API, comprehensive user authentication, and mood tracking with data visualization.

**Purpose**: Provide 24/7 conversational mental health support using Cognitive Behavioral Therapy (CBT) techniques powered by AI, combined with mood tracking analytics to help users monitor their emotional well-being.

**Status**: MVP Complete - All core features implemented and functional

## Environment variables

This app uses environment variables (never commit secrets to source control):
- DATABASE_URL - PostgreSQL connection string
- GEMINI_API_KEY - API key for Google's Gemini API
- DEPLOYMENT_INTERNAL_DOMAIN/DEPLOYMENT_DEV_DOMAIN - Optional: domain for deployment-specific meta tags
 - SESSION_SECRET - Secret key for session management

## How to Run (Local Development)

1. Create a `.env` file in the root of the project with the required variables:

```env
DATABASE_URL=postgres://user:password@host:5432/dbname
GEMINI_API_KEY=your_gemini_api_key_here
SESSION_SECRET=some-random-secret-string
```

2. Install dependencies and start development server:

```shell
npm install
npm run dev
```

## Tech Stack

- React (Vite + TypeScript)
- Express (Node + TypeScript)
- Drizzle ORM + Postgres
- Google Gemini for AI chat

## Notes
- Make sure to store API keys and other secrets in `.env` (and in GitHub secrets for deployment). Do not commit `.env`.
- Replace `@mindfulai` twitter handle with appropriate handle if applicable.
