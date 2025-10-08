# RytNow - Real-Time Intent Broadcasting App

## Overview

RytNow is a real-time, mobile-first web application that enables users to instantly broadcast spontaneous activities they want to do right now (sports, study sessions, travel, hangouts) and discover others nearby with similar intents. The app emphasizes immediacy and spontaneity - intents automatically expire after 1 hour, creating an urgent, energetic atmosphere for quick social connections.

**Core Value Proposition:** Find your tribe and do things together, right now - no lengthy chat threads, just tap "I'm in" and go.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build:**
- React 18+ with TypeScript
- Vite for development and production builds
- Mobile-first responsive design (single column layout, bottom navigation)
- TailwindCSS for styling with custom design system based on shadcn/ui components

**State Management:**
- TanStack Query (React Query) for server state management and caching
- React Context API for authentication state
- Local component state for UI interactions

**UI Design System:**
- Component library: Radix UI primitives with custom shadcn/ui styling
- Design inspiration: Instagram (feed patterns), Tinder (quick interactions), Meetup (activity cards)
- Color scheme: Electric purple primary (#8B5CF6), energetic and spontaneous feel
- Typography: Inter (body), DM Sans (headings)
- Mobile-optimized with bottom navigation, floating action buttons, and card-based layouts

**Key UI Patterns:**
- Bottom navigation bar (Home, Create, Profile)
- Floating Action Button (FAB) for quick intent creation
- Card-based intent display with real-time countdown timers
- Category-based filtering and search
- Live indicator badges for real-time updates

### Backend Architecture

**Runtime & Framework:**
- Node.js with Express.js
- TypeScript for type safety
- ESM module system

**API Design:**
- RESTful endpoints for CRUD operations
- JWT-based authentication (Bearer token)
- Protected routes using authentication middleware

**Key Endpoints:**
- `/api/auth/signup` - User registration
- `/api/auth/login` - User authentication
- `/api/intents` - Create and fetch active intents
- `/api/intents/:id/join` - Join an intent
- `/api/user/intents` - Get user's created intents

**Real-Time Communication:**
- Socket.IO for bi-directional real-time updates
- Auto-connect on authentication
- Live intent updates and participant notifications

### Data Storage

**Database:**
- PostgreSQL via Neon serverless database
- Drizzle ORM for type-safe database queries
- WebSocket-based connection pooling for serverless compatibility

**Schema Design:**

*Users Table:*
- UUID primary key
- Email/password authentication (bcrypt hashing)
- Name and interests array
- Timestamps for audit trail

*Intents Table:*
- UUID primary key
- Foreign key to user (cascade delete)
- Title, category, location, time fields
- Auto-expiration at 1 hour from creation
- Participant tracking (count + joined user IDs array)
- Category types: sports, study, travel, hangout

**Data Relationships:**
- One-to-many: User → Intents
- Intent participants stored as array of user IDs (denormalized for performance)

### Authentication & Authorization

**Strategy:**
- JWT tokens with 7-day expiration
- Password hashing using bcryptjs (10 salt rounds)
- Token stored in localStorage on client
- Authorization header: `Bearer <token>`

**Security Measures:**
- Environment-based session secrets
- Protected route middleware
- Token verification on each authenticated request
- User context extraction from JWT payload

**Session Management:**
- Automatic re-authentication on page load from localStorage
- Socket connection tied to authentication state
- Logout clears token and disconnects socket

### External Dependencies

**Third-Party Services:**
- Neon Database (PostgreSQL serverless hosting)
- Socket.IO (real-time WebSocket communication)
- Google Fonts CDN (Inter, DM Sans typography)

**Key NPM Packages:**
- **Database:** `@neondatabase/serverless`, `drizzle-orm`, `drizzle-kit`
- **Authentication:** `jsonwebtoken`, `bcryptjs`
- **Real-time:** `socket.io`, `socket.io-client`
- **UI Components:** Full Radix UI suite, `class-variance-authority`, `tailwind-merge`
- **Forms & Validation:** `react-hook-form`, `@hookform/resolvers`, `zod`
- **State Management:** `@tanstack/react-query`
- **Routing:** `wouter` (lightweight React router)

**Development Tools:**
- TypeScript compiler for type checking
- Vite plugins for HMR and development experience
- ESBuild for production bundling
- Replit-specific dev tooling (error overlay, cartographer)

**Environment Variables Required:**
- `DATABASE_URL` - PostgreSQL connection string
- `SESSION_SECRET` - JWT signing secret
- `NODE_ENV` - Environment flag (development/production)