# Synapz - Project Overview

## Core Concept
Synapz is a modern web application designed for knowledge acquisition and retention. It combines a social/feed-style interface for discovering facts with a Spaced Repetition System (SRS) to ensure long-term memorization.

## Key Features & Functionality

1. **Facts Feed & Discovery**
   - Users can browse a continuous feed of facts.
   - Topics can be navigated using a scrolling interface (`TopicScroller`).
   - Facts are rich and can include related links (`linkifyText.ts`) and media.

2. **Spaced Repetition System (SRS)**
   - Core mechanism for memory retention (`srs.ts`).
   - Users can save facts and review them in a dedicated review mode (`/review`).
   - The system schedules future reviews based on the user's recall performance.

3. **Gamification & Engagement**
   - **Streaks:** Tracks daily active usage (`StreakCounter`).
   - **Leveling System:** Users gain experience and level up based on their activity and reviews (`leveling.ts`).
   - **User Profiles:** Tracks user progress, saved facts, and overall activity.

4. **Offline & PWAs (Progressive Web App)**
   - Full PWA support allowing installation on mobile and desktop devices.
   - Includes offline indicators, install prompts, and a service worker setup to ensure offline usability (`OfflineIndicator.tsx`, `PWAInstallPrompt.tsx`).

5. **Admin & Content Generation**
   - Dedicated admin dashboard (`/admin`).
   - Capabilities to bulk seed facts and potentially generate new facts via AI/external services (`/api/admin/generate`).

6. **Authentication & Security**
   - Custom authentication system supporting user registration and login.
   - Secure password hashing and session management (`auth.ts`, `hash.ts`).

## Tech Stack Summary
- **Frontend & Framework:** Next.js (App Router), React, Tailwind CSS, Shadcn UI.
- **Backend & Database:** Next.js API Routes, Prisma ORM, SQLite.
- **State Management:** Zustand (Global State), React Query (Data Fetching).

## Primary Use Case
To provide an engaging, gamified platform for students, lifelong learners, or trivia enthusiasts to discover interesting information and commit it to long-term memory using proven spaced-repetition techniques.
