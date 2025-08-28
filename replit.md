# Overview

This is a full-stack web application built with React, Express, and PostgreSQL. The project appears to be a dashboard or educational platform with a modern UI built using shadcn/ui components and TailwindCSS. The application follows a monorepo structure with separate client and server directories, along with shared schemas for type safety across the stack.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React with TypeScript using Vite as the build tool
- **UI Library**: shadcn/ui components with Radix UI primitives for accessibility
- **Styling**: TailwindCSS with custom CSS variables for theming
- **State Management**: TanStack Query (React Query) for server state management
- **Routing**: Wouter for client-side routing
- **Forms**: React Hook Form with Zod validation resolvers

## Backend Architecture
- **Runtime**: Node.js with TypeScript
- **Framework**: Express.js for the REST API
- **Database ORM**: Drizzle ORM for type-safe database operations
- **Session Management**: PostgreSQL-based sessions using connect-pg-simple
- **Build System**: esbuild for production builds, tsx for development

## Data Storage
- **Database**: PostgreSQL with Neon Database serverless driver
- **Schema Management**: Drizzle Kit for migrations and schema management
- **Type Safety**: Shared schema definitions between client and server using Drizzle-Zod

## Development Workflow
- **Monorepo Structure**: Client, server, and shared code in separate directories
- **Hot Reload**: Vite HMR for frontend, tsx watch mode for backend
- **Type Checking**: Strict TypeScript configuration across all packages
- **Path Aliases**: Configured for clean imports (@/, @shared/, etc.)

## Key Design Decisions
- **Type Safety**: Full-stack TypeScript with shared schemas prevents runtime type errors
- **Component Library**: shadcn/ui provides consistent, accessible components
- **Database-First**: Drizzle schema drives both database structure and TypeScript types
- **Session Storage**: PostgreSQL sessions for scalability over memory-based sessions
- **Build Optimization**: Separate build processes for client (Vite) and server (esbuild)

# External Dependencies

## Database Services
- **Neon Database**: Serverless PostgreSQL hosting with connection pooling
- **PostgreSQL**: Primary database for user data and session storage

## UI and Styling
- **Radix UI**: Primitive components for accessibility and behavior
- **TailwindCSS**: Utility-first CSS framework
- **Lucide React**: Icon library for consistent iconography
- **Google Fonts**: Web fonts (Inter, Geist Mono, DM Sans, etc.)

## Development Tools
- **Replit**: Development environment with specialized plugins for runtime error handling and code mapping
- **Vite**: Frontend build tool and development server
- **esbuild**: Fast JavaScript bundler for production builds
- **tsx**: TypeScript execution engine for development

## Validation and Forms
- **Zod**: Schema validation library
- **React Hook Form**: Form state management and validation
- **Hookform Resolvers**: Integration between React Hook Form and Zod

## Utilities
- **date-fns**: Date manipulation and formatting
- **clsx/tailwind-merge**: Conditional CSS class utilities
- **nanoid**: Unique ID generation
- **class-variance-authority**: Type-safe variant-based styling