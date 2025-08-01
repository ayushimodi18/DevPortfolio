# Overview

This is a modern full-stack web application built as a personal portfolio website for Ayushi Jigneshkumar Modi. The application showcases her professional background, work experience, projects, and technical skills through an interactive, responsive interface. The project follows a monorepo structure with a React frontend, Express backend, and PostgreSQL database integration using Drizzle ORM.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development
- **Routing**: Wouter for lightweight client-side routing
- **UI Components**: Radix UI primitives with shadcn/ui for consistent, accessible design system
- **Styling**: Tailwind CSS with CSS variables for theming and responsive design
- **State Management**: TanStack Query (React Query) for server state management and caching
- **Animations**: Framer Motion for smooth animations and micro-interactions
- **Build Tool**: Vite for fast development and optimized production builds

## Backend Architecture
- **Runtime**: Node.js with TypeScript for server-side logic
- **Framework**: Express.js for RESTful API endpoints and middleware
- **Database ORM**: Drizzle ORM for type-safe database operations
- **Build Process**: esbuild for fast server-side bundling
- **Development**: tsx for TypeScript execution in development

## Data Storage
- **Database**: PostgreSQL configured through DATABASE_URL environment variable
- **ORM**: Drizzle ORM with Drizzle Kit for migrations and schema management
- **Connection**: Neon Database serverless driver for cloud database connectivity
- **Schema**: Centralized schema definitions in `/shared/schema.ts` for type consistency
- **Fallback Storage**: In-memory storage implementation for development/testing

## Authentication & Session Management
- **Session Storage**: PostgreSQL-based sessions using connect-pg-simple
- **User Schema**: Basic user model with username/password fields and UUID primary keys
- **Storage Interface**: Abstract storage interface allowing for multiple backend implementations

## Development & Deployment
- **Monorepo Structure**: Shared TypeScript types and utilities between frontend and backend
- **Path Mapping**: TypeScript path aliases for clean imports (`@/`, `@shared/`)
- **Environment**: Development/production environment handling with appropriate tooling
- **Static Assets**: Vite handles client-side asset management and optimization

## Project Structure
- `/client` - React frontend application with UI components and pages
- `/server` - Express backend with API routes and middleware
- `/shared` - Common TypeScript schemas and types shared between frontend and backend
- `/attached_assets` - Static assets and resume content

# External Dependencies

## Database & ORM
- **@neondatabase/serverless** - Serverless PostgreSQL driver for cloud database connectivity
- **drizzle-orm** - Type-safe ORM for database operations and queries
- **drizzle-kit** - CLI tool for database migrations and schema management
- **connect-pg-simple** - PostgreSQL session store for Express sessions

## Frontend Libraries
- **@radix-ui/*** - Collection of low-level UI primitives for building accessible components
- **@tanstack/react-query** - Server state management and data synchronization
- **framer-motion** - Animation library for React components
- **wouter** - Lightweight routing library for React applications
- **react-hook-form** - Forms library with validation support
- **@hookform/resolvers** - Validation resolvers for react-hook-form

## UI & Styling
- **tailwindcss** - Utility-first CSS framework for styling
- **class-variance-authority** - Tool for creating type-safe component variants
- **clsx** - Utility for conditionally joining CSS class names
- **tailwind-merge** - Utility for merging Tailwind CSS classes

## Build & Development Tools
- **vite** - Fast build tool and development server
- **@vitejs/plugin-react** - React plugin for Vite
- **@replit/vite-plugin-runtime-error-modal** - Development error overlay
- **@replit/vite-plugin-cartographer** - Replit-specific development tooling
- **esbuild** - Fast JavaScript bundler for production builds
- **tsx** - TypeScript execution environment for development

## Utilities & Validation
- **zod** - TypeScript-first schema validation
- **drizzle-zod** - Integration between Drizzle ORM and Zod validation
- **date-fns** - Modern JavaScript date utility library
- **nanoid** - URL-safe unique string ID generator
- **cmdk** - Command palette component for search interfaces