# YouthCareZ - Community Action Platform

## Overview

YouthCareZ is a full-stack web application designed to empower young changemakers by connecting them with community service opportunities. The platform serves as a hub for youth-led initiatives, featuring project showcases, volunteer opportunities, events, and community engagement tools.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight client-side routing)
- **Styling**: Tailwind CSS with custom CSS variables for theming
- **UI Components**: Radix UI primitives with shadcn/ui component library
- **State Management**: TanStack Query (React Query) for server state management
- **Build Tool**: Vite for development and production builds

### Backend Architecture
- **Runtime**: Node.js with Express.js
- **Language**: TypeScript with ES modules
- **Database**: PostgreSQL with Drizzle ORM
- **Database Provider**: Neon Database (@neondatabase/serverless)
- **Schema Management**: Drizzle Kit for migrations and schema management
- **API Pattern**: RESTful endpoints with JSON responses

### Development Setup
- **Monorepo Structure**: Shared types and schemas between client and server
- **Hot Reloading**: Vite HMR for frontend, tsx for backend development
- **Path Aliases**: Configured for clean imports (@/, @shared/, @assets/)

## Key Components

### Database Schema
- **Users Table**: Basic user authentication (id, username, password)
- **Contacts Table**: Contact form submissions with timestamps
- **Newsletters Table**: Email subscriptions with unique constraint
- **Schema Validation**: Zod integration with Drizzle for runtime validation

### API Endpoints
- `POST /api/contact` - Contact form submission
- `POST /api/newsletter` - Newsletter subscription
- `GET /api/contacts` - Retrieve all contacts (admin)
- `GET /api/newsletters` - Retrieve all newsletter subscriptions (admin)

### Frontend Pages
- **Home Page**: Single-page application with multiple sections
  - Hero section with call-to-action
  - Statistics display with animated counters
  - About section with organizational values
  - Projects showcase with filtering
  - Volunteer opportunities
  - Events calendar
  - Newsletter subscription
  - Contact form
- **404 Page**: Simple error page for undefined routes

### UI Components
- **Navigation**: Sticky header with smooth scrolling to sections
- **Forms**: Contact form and newsletter subscription with validation
- **Cards**: Project cards, event cards, and statistic displays
- **Responsive Design**: Mobile-first approach with breakpoint-based layouts

## Data Flow

### Contact Form Flow
1. User fills out contact form (name, email, subject, message)
2. Client-side validation using Zod schema
3. Form submission via TanStack Query mutation
4. Server validates data and stores in PostgreSQL
5. Success/error feedback via toast notifications

### Newsletter Subscription Flow
1. User enters email address
2. Client sends POST request to `/api/newsletter`
3. Server validates email format and uniqueness
4. Database insertion with timestamp
5. User feedback via toast system

### Data Storage Strategy
- **Development**: In-memory storage implementation (MemStorage class)
- **Production**: PostgreSQL database with Drizzle ORM
- **Abstraction**: IStorage interface allows switching between implementations

## External Dependencies

### Core Libraries
- **React Ecosystem**: React 18, React DOM, React Query
- **Database**: Drizzle ORM, Neon Database serverless driver
- **UI Framework**: Radix UI primitives, Tailwind CSS
- **Form Handling**: React Hook Form with Zod resolvers
- **Icons**: Lucide React icons, Simple Icons for social media

### Development Tools
- **Build Tools**: Vite, esbuild for production builds
- **Type Checking**: TypeScript with strict configuration
- **Code Quality**: ESLint-style path resolution
- **Replit Integration**: Development banner and cartographer plugins

### Styling Dependencies
- **Tailwind CSS**: Utility-first CSS framework
- **Class Variance Authority**: Component variant management
- **Custom CSS Variables**: Theme system for consistent branding
- **Google Fonts**: Inter font family for typography

## Deployment Strategy

### Build Process
1. **Frontend Build**: Vite builds React app to `dist/public`
2. **Backend Build**: esbuild bundles server code to `dist/index.js`
3. **Static Assets**: Client assets served from build directory
4. **Database Setup**: Drizzle migrations applied via `db:push` command

### Environment Configuration
- **Development**: Hot reloading with Vite dev server
- **Production**: Express serves static files and API routes
- **Database**: PostgreSQL connection via DATABASE_URL environment variable
- **Port Configuration**: Configurable server port with fallback

### Deployment Commands
- `npm run dev` - Development server with hot reloading
- `npm run build` - Production build for both client and server
- `npm start` - Production server startup
- `npm run db:push` - Apply database schema changes

### Platform Integration
- **Replit Ready**: Configured for Replit deployment environment
- **Static File Serving**: Express middleware for production asset serving
- **Error Handling**: Comprehensive error middleware with proper HTTP status codes
- **Logging**: Request logging for API endpoints with response capture