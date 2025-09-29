# Overview

RETAILHOUSE is a luxury retail design and shopfitting company that creates high-end retail environments for prestigious brands like Louis Vuitton, Dior, YSL, Shiseido, and other luxury fashion and beauty companies. The application is a modern web platform showcasing their portfolio, services, and expertise in luxury retail design.

This is a full-stack TypeScript application built with React and Express, featuring a sophisticated design system inspired by luxury brands. The platform serves as both a portfolio showcase and a business development tool for attracting luxury retail clients.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter for client-side routing
- **Styling**: Tailwind CSS with custom luxury design system
- **UI Components**: Radix UI primitives with shadcn/ui component library
- **State Management**: TanStack Query for server state management
- **Build Tool**: Vite for development and production builds

## Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **Database ORM**: Drizzle ORM with PostgreSQL dialect
- **Session Management**: PostgreSQL-based session storage
- **Static Assets**: Express static file serving for attached assets

## Design System
- **Typography**: Cormorant Garamond (serif) for headlines, Inter (sans-serif) for body text
- **Color Palette**: Black/white foundation with luxury gold accents (#D4AF37)
- **Component Library**: Custom components following luxury brand aesthetics
- **Responsive Design**: Mobile-first approach with sophisticated desktop layouts

## Data Storage
- **Database**: PostgreSQL with Neon serverless hosting
- **Schema Management**: Drizzle Kit for migrations and schema management
- **ORM**: Drizzle ORM for type-safe database operations
- **Session Storage**: PostgreSQL-based session management with connect-pg-simple

## Authentication & Security
- **Session-based Authentication**: Using Express sessions with PostgreSQL storage
- **Password Security**: Prepared for bcrypt-style password hashing
- **CSRF Protection**: Built-in session security measures

# External Dependencies

## Core Runtime Dependencies
- **@neondatabase/serverless**: PostgreSQL serverless database connection
- **drizzle-orm**: Type-safe ORM for database operations
- **drizzle-kit**: Database schema management and migrations

## Frontend UI Framework
- **@radix-ui/***: Comprehensive set of unstyled, accessible UI primitives
- **@tanstack/react-query**: Server state management and caching
- **wouter**: Lightweight client-side routing
- **tailwindcss**: Utility-first CSS framework

## Development & Build Tools
- **vite**: Fast build tool and development server
- **typescript**: Type safety and enhanced developer experience
- **@replit/vite-plugin-***: Replit-specific development enhancements

## Production Services
- **Neon Database**: Serverless PostgreSQL hosting
- **Express.js**: Web server framework
- **connect-pg-simple**: PostgreSQL session store

## Asset Management
- **Google Fonts**: Cormorant Garamond and Inter font families
- **Attached Assets**: Local file storage for project images and media
- **Static File Serving**: Express-based asset delivery

## Form & Validation
- **react-hook-form**: Form state management
- **@hookform/resolvers**: Form validation resolvers
- **zod**: Schema validation library
- **drizzle-zod**: Integration between Drizzle ORM and Zod validation