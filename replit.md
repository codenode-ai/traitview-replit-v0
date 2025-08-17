# TraitView - Behavioral Assessment Platform

## Overview

TraitView is a single-tenant behavioral assessment platform designed for companies to create, deploy, and analyze personality tests. The system enables organizations to evaluate employees using Likert scale (1-5) assessments, providing comprehensive reporting and analytics capabilities. This is a full-stack web application built for enterprise use, focusing on user-friendly interfaces and robust data management.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development practices
- **Build Tool**: Vite for fast development and optimized production builds
- **Styling**: Tailwind CSS with Shadcn/ui component library for consistent, accessible UI components
- **State Management**: Zustand for global state and React Query (TanStack Query) for server state management and caching
- **Routing**: Wouter for lightweight client-side routing
- **Forms**: React Hook Form with Zod validation for robust form handling
- **Charts**: Recharts for data visualization and reporting

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Database ORM**: Drizzle ORM for type-safe database operations
- **Authentication**: Replit Auth integration with session-based authentication using connect-pg-simple
- **API Design**: RESTful API structure with proper error handling and request validation
- **Build System**: ESBuild for server-side bundling and deployment

### Database Design
- **Primary Database**: PostgreSQL with comprehensive schema including:
  - Users with role-based access control (admin, editor, viewer)
  - Employee management with department and position tracking
  - Test library with support for both official and custom assessments
  - Assessment campaigns with multi-test support
  - Response tracking with detailed analytics
  - Session storage for authentication state

### Authentication & Authorization
- **Authentication Provider**: Replit OpenID Connect (OIDC) integration
- **Session Management**: PostgreSQL-backed session store with configurable TTL
- **Authorization**: Role-based access control with hierarchical permissions
- **Security**: Secure session handling with HTTP-only cookies and CSRF protection

### Data Flow Architecture
- **Client-Server Communication**: RESTful API endpoints with JSON payloads
- **State Synchronization**: React Query provides caching, background updates, and optimistic updates
- **Form Validation**: Client-side validation with Zod schemas, server-side validation with Drizzle schemas
- **Error Handling**: Centralized error handling with user-friendly toast notifications

## External Dependencies

### Database Services
- **PostgreSQL**: Primary data storage via Neon Database (serverless PostgreSQL)
- **Connection Pooling**: @neondatabase/serverless for optimized database connections

### Authentication Services
- **Replit Auth**: OpenID Connect provider for user authentication
- **Session Storage**: PostgreSQL-based session management with connect-pg-simple

### UI Component Libraries
- **Radix UI**: Comprehensive set of unstyled, accessible UI primitives
- **Shadcn/ui**: Pre-built component library built on Radix UI with Tailwind CSS
- **Lucide React**: Icon library for consistent iconography

### Development Tools
- **TypeScript**: Static type checking across the entire codebase
- **Drizzle Kit**: Database migration and schema management
- **Vite Plugins**: Development enhancements including error overlay and cartographer for Replit environment

### Deployment & Hosting
- **Replit Environment**: Development and deployment platform with integrated tooling
- **Static Asset Serving**: Vite-optimized static file serving for production builds