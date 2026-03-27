# Git Upload Report - Synapz Project

This document details the complete list of files to be uploaded to the Git repository, the folder management structure, and includes previews of the UI.

## 📁 1. Folder Management (Directory Structure)

The project structure is organized as a Next.js application using the App Router, integrating Prisma, Shadcn UI, and custom mini-services:

```text
synapz/
├── .zscripts/           # Custom shell scripts for building and managing services
├── examples/            # Example code implementations (e.g., WebSocket integrations)
├── mini-services/       # Directory reserved for separate backend microservices
├── prisma/              # Prisma database schemas and migrations
├── public/              # Static public assets (icons, manifest, robots, UI images)
│   └── assets/          # Contains pasted UI images
├── scripts/             # Useful development scripts (e.g., generate-icons.ts)
└── src/                 # Main application source code
    ├── app/             # Next.js App Router (Pages, Layouts, API routes)
    │   ├── admin/       # Admin interface pages
    │   ├── api/         # Backend API routes for auth, users, facts, etc.
    │   ├── feed/        # Main facts feed page
    │   ├── login/       # Login page
    │   ├── profile/     # User profile page
    │   ├── register/    # Registration page
    │   └── review/      # Spaced repetition review page
    ├── components/      # Reusable React components
    │   ├── synapz/      # Custom application-specific components (e.g., AppLayout)
    │   └── ui/          # Generic Shadcn UI components
    ├── hooks/           # Custom React Native hooks (e.g., use-mobile, use-toast)
    ├── lib/             # Utility functions, DB instances, SRS logic, hashing
    └── stores/          # Zustand global state stores (authStore, factsStore)
```

## 📄 2. List of Files to Upload

Below is the complete list of files designated to be pushed to the Git remote, grouped by category. Auto-generated artifacts, local databases, and temporary caches (e.g., `.next/`, `node_modules/`, `db/`) have been strictly excluded via `.gitignore`.

### Configuration & Root Files
- `.dockerignore`
- `.gitignore`
- `Caddyfile`
- `README.md`
- `worklog.md`
- `package.json`
- `package-lock.json`
- `bun.lock`
- `components.json`
- `eslint.config.mjs`
- `next.config.ts`
- `postcss.config.mjs`
- `tailwind.config.ts`
- `tsconfig.json`

### Static Content & Assets (`public/`)
- `public/apple-touch-icon.png`
- `public/favicon-16.png`
- `public/favicon-32.png`
- `public/icon-192.png`, `public/icon-192.svg`
- `public/icon-512.png`, `public/icon-512.svg`
- `public/logo.svg`
- `public/manifest.json`
- `public/robots.txt`
- `public/sw.js`
- **UI Assets:**
  - `public/assets/pasted_image_1771091195888.png`
  - `public/assets/pasted_image_1771091570020.png`
  - `public/assets/pasted_image_1771140494585.png`
  - `public/assets/pasted_image_1771142733326.png`
  - `public/assets/pasted_image_1771144423296.png`
  - `public/assets/pasted_image_1771147834035.png`

### Database & Shell Scripts
- `prisma/schema.prisma`
- `.zscripts/build.sh`
- `.zscripts/mini-services-build.sh`
- `.zscripts/mini-services-install.sh`
- `.zscripts/mini-services-start.sh`
- `.zscripts/start.sh`
- `scripts/generate-icons.ts`
- `mini-services/.gitkeep`

### Source Code (`src/` and `examples/`)
- **Examples**: `examples/websocket/frontend.tsx`, `examples/websocket/server.ts`
- **App Routes**:
  - `src/app/globals.css`, `src/app/layout.tsx`, `src/app/page.tsx`
  - `src/app/admin/page.tsx`
  - `src/app/feed/page.tsx`
  - `src/app/login/page.tsx`
  - `src/app/profile/page.tsx`
  - `src/app/register/page.tsx`
  - `src/app/review/page.tsx`
- **API Routes**:
  - `src/app/api/admin/generate/route.ts`
  - `src/app/api/auth/login/route.ts`
  - `src/app/api/auth/logout/route.ts`
  - `src/app/api/auth/me/route.ts`
  - `src/app/api/auth/register/route.ts`
  - `src/app/api/facts/[id]/save/route.ts`
  - `src/app/api/facts/bulk-seed/route.ts`
  - `src/app/api/facts/route.ts`
  - `src/app/api/facts/seed/route.ts`
  - `src/app/api/review/route.ts`
  - `src/app/api/users/activity/route.ts`
  - `src/app/api/users/me/route.ts`
  - `src/app/api/users/saved/route.ts`
- **Custom Components**:
  - `src/components/MemoryBox.tsx`, `src/components/synapz/AdminSeedPanel.tsx`, `src/components/synapz/AppLayout.tsx`, `src/components/synapz/FactCard.tsx`, `src/components/synapz/LoginForm.tsx`, `src/components/synapz/Navbar.tsx`, `src/components/synapz/OfflineIndicator.tsx`, `src/components/synapz/PWAInstallPrompt.tsx`, `src/components/synapz/PWAUpdateNotification.tsx`, `src/components/synapz/RegisterForm.tsx`, `src/components/synapz/ServiceWorkerProvider.tsx`, `src/components/synapz/StreakCounter.tsx`, `src/components/synapz/TopicScroller.tsx`
- **UI Components** (`src/components/ui/`): Over 40 standard internal components including `card.tsx`, `dialog.tsx`, `button.tsx`, `accordion.tsx`, `alert.tsx`, `form.tsx`, `input.tsx`, etc.
- **Hooks & Stores**: 
  - `src/hooks/use-mobile.ts`, `src/hooks/use-toast.ts`, `src/hooks/useServiceWorker.ts`
  - `src/stores/authStore.ts`, `src/stores/factsStore.ts`
- **Libraries**:
  - `src/lib/auth.ts`, `src/lib/db.ts`, `src/lib/hash.ts`, `src/lib/leveling.ts`, `src/lib/linkifyText.ts`, `src/lib/srs.ts`, `src/lib/utils.ts`, `src/lib/wikiService.ts`


## 🖼️ 3. UI Image Previews

Here are the images showcasing the UI functionality:

![UI Preview 1](./public/assets/pasted_image_1771091195888.png)
![UI Preview 2](./public/assets/pasted_image_1771091570020.png)
![UI Preview 3](./public/assets/pasted_image_1771140494585.png)
![UI Preview 4](./public/assets/pasted_image_1771142733326.png)
![UI Preview 5](./public/assets/pasted_image_1771144423296.png)
![UI Preview 6](./public/assets/pasted_image_1771147834035.png)
