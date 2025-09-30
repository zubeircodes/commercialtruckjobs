# Commercial Truck Jobs - Replit Documentation

## Overview

Commercial Truck Jobs is a modern job board platform designed to connect CDL (Commercial Driver's License) drivers with trucking companies across the United States. The platform provides a professional, trustworthy interface for job seekers to browse opportunities and for employers to post positions. The application features job listings with detailed filtering, search capabilities, SEO-optimized blog content, and employer job posting forms.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React 18 with TypeScript, using Vite as the build tool and development server.

**Routing**: Client-side routing implemented with Wouter, a lightweight React router. The application follows a single-page application (SPA) architecture with the following routes:
- Homepage (`/`)
- Job listings page (`/jobs`)
- Individual job detail pages (`/jobs/:id`)
- Post a job form (`/post-job`)
- About/contact page (`/about`)
- Blog article pages (`/blog/:slug`)
- 404 Not Found page

**UI Component Library**: Radix UI primitives with custom styling via shadcn/ui components. This provides accessible, unstyled components that are then customized with Tailwind CSS.

**Styling System**: Tailwind CSS with a custom design system defined in the configuration. The design follows professional SaaS aesthetics inspired by Stripe and Linear, emphasizing trust, clarity, and mobile-first responsive design. Custom CSS variables enable theming support (light/dark modes) and consistent design tokens.

**State Management**: React Query (TanStack Query) for server state management, withQueryClient configured for API interactions. Currently using in-memory mock data, but architected to support backend API integration.

**Form Handling**: React Hook Form with Zod schema validation for type-safe form submissions (configured via `@hookform/resolvers`).

### Backend Architecture

**Server Framework**: Express.js running on Node.js with TypeScript.

**Development/Production Split**: The application uses Vite in development mode with middleware integration, and serves static built files in production. The server handles both API routes (prefixed with `/api`) and static file serving.

**API Design**: RESTful API architecture with routes registered through a centralized routing system (`server/routes.ts`). All application routes are prefixed with `/api` for clear separation from static assets.

**Storage Layer**: Abstracted storage interface (`IStorage`) with an in-memory implementation (`MemStorage`). This design allows easy migration to a database-backed solution without changing application logic. Currently implements basic CRUD operations for user management as a template.

**Session Management**: Infrastructure in place for session handling using `connect-pg-simple` for PostgreSQL-backed sessions (though not actively used in current implementation).

### Data Models

**Job Schema**: Defined in `shared/mockData.ts` with the following structure:
- Core fields: id, title, company, location, state
- Classification: job type (Local, Regional, OTR, Owner Operator)
- Compensation: payMin, payMax ranges
- Details: description, requirements (array), benefits (array)
- Metadata: homeTime, milesPerWeek, postedDate

**User Schema**: Defined in `shared/schema.ts` using Drizzle ORM:
- Basic authentication fields: id, username, password
- Uses PostgreSQL with UUID primary keys
- Zod schemas for validation

**Blog Content**: Structured article data with slug-based routing, metadata (title, description, publishedDate), and sectioned content.

### Design System

**Color Palette**: 
- Primary brand color: Blue (HSL 217 91% 60%)
- Semantic colors for job types: Blue (Local), Green (Regional), Orange (OTR), Purple (Owner Operator)
- Professional grayscale: Dark slate for text, light backgrounds for pages
- Consistent elevation system using subtle shadows and overlays

**Typography**: Inter font family with a defined scale from 12px (meta info) to 60px (hero headlines). Weights range from 400 (regular) to 700 (bold) for clear hierarchy.

**Component Architecture**: Atomic design approach with reusable UI components in `client/src/components/ui/`, feature-specific components in `client/src/components/`, and page-level components in `client/src/pages/`.

## External Dependencies

### Core Framework Dependencies
- **React 18** with React DOM for UI rendering
- **Vite**: Development server and build tool with hot module replacement
- **TypeScript**: Type safety across client and server code
- **Wouter**: Lightweight client-side routing (alternative to React Router)

### UI and Styling
- **Tailwind CSS**: Utility-first CSS framework with PostCSS processing
- **Radix UI**: Comprehensive set of accessible UI primitives (accordion, dialog, dropdown, select, etc.)
- **shadcn/ui**: Pre-styled component system built on Radix UI
- **class-variance-authority**: Type-safe variant styling
- **Lucide React**: Icon library for consistent iconography

### Data and State Management
- **TanStack React Query**: Server state management and caching
- **React Hook Form**: Form state and validation
- **Zod**: Schema validation with TypeScript integration
- **Drizzle ORM**: Type-safe database ORM
- **Drizzle Zod**: Integration between Drizzle and Zod schemas

### Backend and Database
- **Express.js**: Web application framework
- **@neondatabase/serverless**: PostgreSQL driver for Neon database
- **Drizzle Kit**: Database migration tool
- **connect-pg-simple**: PostgreSQL session store

### Development Tools
- **tsx**: TypeScript execution for Node.js
- **esbuild**: JavaScript bundler for production builds
- **@replit/vite-plugin-runtime-error-modal**: Development error overlay
- **@replit/vite-plugin-cartographer**: Replit integration
- **React Helmet**: Document head management for SEO

### Utilities
- **date-fns**: Date manipulation and formatting
- **clsx** and **tailwind-merge**: Conditional className utilities
- **nanoid**: Unique ID generation
- **cmdk**: Command palette component

### Database Configuration
- **PostgreSQL**: Configured via Drizzle with connection string from `DATABASE_URL` environment variable
- **Schema location**: `shared/schema.ts`
- **Migrations directory**: `./migrations`
- **Neon Serverless**: Serverless PostgreSQL platform optimized for edge deployments