# Overview

This is an AI-powered chat application called "Orzion" built with a modern full-stack architecture. The application enables users to have conversations with an AI assistant, featuring real-time streaming responses, file uploads, conversation management, and a polished user interface. The system combines React frontend with Express backend, PostgreSQL database, and OpenAI integration for AI capabilities.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development
- **Styling**: Tailwind CSS with shadcn/ui component library for consistent, accessible UI components
- **State Management**: TanStack Query (React Query) for server state management and caching
- **Routing**: Wouter for lightweight client-side routing
- **Build Tool**: Vite for fast development and optimized builds
- **Theme System**: Custom theme provider supporting light/dark modes with CSS variables

## Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript for type safety across the stack
- **API Design**: RESTful endpoints with streaming support for real-time AI responses
- **File Handling**: Multer middleware for multipart file uploads with 10MB limit
- **Error Handling**: Centralized error handling middleware with proper HTTP status codes

## Data Storage Solutions
- **Primary Database**: PostgreSQL with Neon serverless hosting
- **ORM**: Drizzle ORM for type-safe database interactions and migrations
- **Schema Management**: Drizzle Kit for database schema versioning and migrations
- **Fallback Storage**: In-memory storage implementation for development/testing
- **Session Storage**: PostgreSQL session store with connect-pg-simple

## Database Schema Design
- **Conversations Table**: Stores chat conversation metadata with UUID primary keys
- **Messages Table**: Stores individual messages with role-based classification (user/assistant)
- **Files Table**: Stores uploaded file metadata and content with conversation linking
- **Relationships**: Proper foreign key constraints with cascade delete for data integrity

## Authentication and Authorization
- **Session Management**: Express sessions with PostgreSQL backing store
- **Security**: CORS configuration and request validation using Zod schemas
- **File Security**: Content-type validation and size limits for uploads

## AI Integration Architecture
- **Provider**: OpenAI GPT-4o model for chat completions
- **Response Handling**: Streaming responses for real-time user experience
- **Error Recovery**: Graceful fallback for API failures with user-friendly error messages
- **Message Management**: Context-aware conversation history for improved AI responses

## Development and Deployment
- **Development Server**: Vite dev server with HMR (Hot Module Replacement)
- **Build Process**: Separate client and server builds with esbuild for server bundling
- **Environment Configuration**: Environment-based configuration for database and API keys
- **Code Quality**: TypeScript strict mode with comprehensive type checking

## Real-time Features
- **Streaming**: Server-sent events for real-time AI response streaming
- **File Upload**: Progressive file upload with real-time feedback
- **UI Updates**: Optimistic updates and loading states for smooth user experience

## Component Architecture
- **UI Library**: shadcn/ui with Radix UI primitives for accessibility
- **Component Structure**: Modular chat components (ChatSidebar, ChatMessages, MessageInput)
- **Theming**: CSS custom properties with comprehensive color system
- **Responsive Design**: Mobile-first approach with breakpoint-based layouts

# External Dependencies

## Core Technologies
- **Node.js Runtime**: JavaScript runtime for server execution
- **React**: Frontend library for component-based UI development
- **TypeScript**: Type-safe JavaScript superset for both client and server
- **Express.js**: Web framework for API server and middleware

## Database and ORM
- **PostgreSQL**: Primary relational database for data persistence
- **Neon Database**: Serverless PostgreSQL hosting platform
- **Drizzle ORM**: Type-safe ORM for database operations
- **connect-pg-simple**: PostgreSQL session store for Express sessions

## AI and External Services
- **OpenAI API**: GPT-4o model for AI chat completions and streaming responses
- **API Key Management**: Environment variable configuration for secure API access

## UI and Styling
- **Tailwind CSS**: Utility-first CSS framework for styling
- **shadcn/ui**: Component library built on Radix UI primitives
- **Radix UI**: Headless UI components for accessibility and customization
- **Lucide Icons**: Icon library for consistent visual elements

## Build and Development Tools
- **Vite**: Build tool and development server for frontend
- **esbuild**: Fast JavaScript bundler for server-side code
- **PostCSS**: CSS processing for Tailwind and autoprefixer

## File Handling and Utilities
- **Multer**: Middleware for handling multipart/form-data file uploads
- **date-fns**: Date utility library for time formatting
- **nanoid**: Unique ID generation for sessions and entities
- **zod**: Schema validation for request/response data

## Development and Runtime
- **tsx**: TypeScript execution for development server
- **class-variance-authority**: Utility for conditional CSS classes
- **clsx**: Utility for combining CSS classes conditionally