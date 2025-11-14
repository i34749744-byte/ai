# Professional Recommendations Platform with Live Chat

## Overview

A professional recommendations platform designed for industry professionals to discover personalized content recommendations and engage in real-time support chat. The application features a dashboard for viewing recommendations, filtering by industry/category, managing user preferences, and a live WebSocket-powered chat widget for support interactions.

**ВАЖНО:** Интерфейс приложения переведен на русский язык. База данных использует SQLite вместо PostgreSQL для упрощения локального запуска.

## User Preferences

Preferred communication style: Simple, everyday language (Russian).

## System Architecture

### Frontend Architecture

**Framework & Tooling**
- **React 18** with TypeScript for type-safe component development
- **Vite** as the build tool and development server for fast hot module replacement
- **Wouter** for lightweight client-side routing (dashboard, recommendations, preferences pages)
- **TanStack Query** for server state management, caching, and synchronization

**UI Component System**
- **shadcn/ui** component library based on Radix UI primitives
- **Tailwind CSS** for utility-first styling with custom design tokens
- **Design System**: Material Design with Linear-inspired minimalism, prioritizing clean professional aesthetics
- Typography: Inter font family from Google Fonts
- Component structure follows "New York" style variant from shadcn

**State Management Strategy**
- Server state: TanStack Query handles all API data fetching, caching with infinite stale time
- WebSocket state: Local React state for chat messages with manual connection management
- Form state: React Hook Form with Zod validation for preferences management

**Layout Structure**
- Collapsible sidebar navigation (16rem width) with mobile sheet overlay
- Main content area with max-width container (max-w-7xl)
- Fixed positioning for header bar and chat widget
- Responsive grid layouts for recommendation cards

### Backend Architecture

**Server Framework**
- **Express.js** running on Node.js with TypeScript ESM modules
- RESTful API endpoints under `/api` prefix
- WebSocket server integrated via `ws` library for real-time chat

**API Design**
- `/api/user` - Demo user management (auto-creates demo@example.com user)
- `/api/preferences` - User preference CRUD operations
- `/api/recommendations` - Recommendation listing with optional filtering
- `/ws/chat` - WebSocket endpoint for bidirectional chat communication

**Data Access Layer**
- Repository pattern implemented via `IStorage` interface in `storage.ts`
- `DatabaseStorage` class implements all database operations
- Separation of concerns: routes handle HTTP, storage handles data persistence

### Data Storage

**Database Technology**
- **SQLite** via better-sqlite3 for local development (was PostgreSQL/Neon)
- **Drizzle ORM** for type-safe database queries and schema management
- File-based database stored as `local.db` in project root

**Schema Design**
- **users**: Core user identity (id, username, email, industry, avatar)
- **preferences**: User content preferences (categories array, topics array, userId foreign key)
- **recommendations**: Content items (title, description, category, industry, tags array, url)
- **chatMessages**: Chat history (userId optional foreign key, message, isSupport flag, timestamp)

**Relationships**
- One-to-one: User to Preferences (cascade delete)
- One-to-many: User to ChatMessages (cascade delete, nullable userId for system messages)

**Migration Strategy**
- Drizzle Kit for schema migrations stored in `/migrations` directory
- Schema defined in `shared/schema.ts` with Zod validation schemas via `drizzle-zod`

### Authentication & Authorization

**Current Implementation**
- Demo mode: Single hardcoded user (demo@example.com) auto-created on first request
- No authentication middleware or session management implemented
- Suitable for prototype/demo purposes only

**Session Management**
- `connect-pg-simple` dependency present for future PostgreSQL session store
- Express session middleware not currently configured

### External Dependencies

**Third-Party Services**
- **Neon Database**: Serverless PostgreSQL hosting with WebSocket support
- **Google Fonts**: Inter font family for typography

**UI Libraries**
- **Radix UI**: Headless component primitives (30+ components)
- **Lucide React**: Icon library for consistent iconography
- **React Hook Form**: Form state and validation management
- **date-fns**: Date formatting and manipulation

**Development Tools**
- **Replit Vite Plugins**: Runtime error overlay, cartographer, dev banner
- **Drizzle Kit**: Database migration tooling
- **ESBuild**: Server-side bundling for production

**Real-time Communication**
- **ws**: WebSocket library for server-side chat implementation
- Custom WebSocket client implementation with reconnection logic in chat widget