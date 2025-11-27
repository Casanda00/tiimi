# Tiimi - System Architecture

## Overview

Tiimi is built using a modern full-stack architecture with clear separation between frontend, backend, and data layers.

## High-Level Architecture

```
┌─────────────────────────────────────────────────────────┐
│                     Client Layer                        │
│  (Next.js 14 - React 18 + TypeScript)                  │
│  - Web Application                                      │
│  - Progressive Web App (PWA)                           │
└─────────────────────────────────────────────────────────┘
                          │
                          │ HTTPS/WSS
                          ▼
┌─────────────────────────────────────────────────────────┐
│                    API Gateway                          │
│  (Express.js + TypeScript)                             │
│  - REST API                                            │
│  - WebSocket (Socket.io)                               │
│  - Authentication Middleware                            │
└─────────────────────────────────────────────────────────┘
                          │
        ┌─────────────────┼─────────────────┐
        ▼                 ▼                 ▼
┌──────────────┐  ┌──────────────┐  ┌──────────────┐
│  PostgreSQL  │  │    Redis     │  │  Media CDN   │
│  Database    │  │  Cache/Queue │  │  (S3/Cloud)  │
└──────────────┘  └──────────────┘  └──────────────┘
```

## Core Modules

### 1. User Management
- Authentication & Authorization
- User Profiles (Student, Teacher, Business, Organization)
- Finnish Student Verification
- Role-based Access Control (RBAC)

### 2. Marketplace Module
- **Product Listings**
  - Create/Edit/Delete listings
  - Categories and tags
  - Image upload
  - Pricing and condition
  
- **Transaction Types**
  - Sale
  - Borrow/Rent
  - Free/Donation
  
- **Search & Discovery**
  - Full-text search
  - Filters (price, location, condition)
  - Category browsing
  
- **Messaging**
  - Real-time chat between users
  - Offer negotiation
  - Transaction coordination

### 3. Social Platform Module
- **Content Creation**
  - Video upload (max 3 minutes)
  - Image posts
  - Text posts
  - Video processing pipeline
  
- **Content Feed**
  - Personalized algorithm
  - Following feed
  - Discover feed
  - Category-based feeds
  
- **Engagement**
  - Likes
  - Comments
  - Shares
  - Saves
  
- **User Interactions**
  - Follow/Unfollow
  - User profiles
  - Activity feed

### 4. Circular Economy Features
- Sustainability tracking
- Impact metrics (CO2 saved, items reused)
- Badges and achievements
- Educational content

## Data Models

### Core Entities

```
User
├── id
├── email
├── role (STUDENT, TEACHER, BUSINESS, ORGANIZATION)
├── profile
├── verification_status
└── created_at

Product
├── id
├── seller_id
├── title
├── description
├── category
├── price
├── transaction_type (SELL, BORROW, FREE)
├── condition
├── images[]
├── location
└── status

Post (Social Content)
├── id
├── user_id
├── content_type (VIDEO, IMAGE, TEXT)
├── media_url
├── caption
├── likes_count
├── comments_count
├── shares_count
└── created_at

Transaction
├── id
├── product_id
├── buyer_id
├── seller_id
├── type
├── status
├── amount
└── created_at

Message
├── id
├── conversation_id
├── sender_id
├── receiver_id
├── content
└── created_at
```

## Technology Decisions

### Why Next.js 14?
- Server-side rendering for SEO
- App Router for modern routing
- Built-in API routes (optional)
- Image optimization
- Excellent TypeScript support

### Why PostgreSQL?
- ACID compliance for transactions
- Strong relational data modeling
- Full-text search capabilities
- JSON support for flexible data
- Proven scalability

### Why Prisma?
- Type-safe database access
- Automatic migrations
- Excellent TypeScript integration
- Developer experience
- Database agnostic

### Why Redis?
- Session management
- Real-time features
- API rate limiting
- Caching layer
- Message queuing

## Security Architecture

### Authentication Flow
1. User registers with email/password or OAuth
2. Finnish student verification (email domain or API)
3. JWT token issued (access + refresh)
4. Tokens stored securely (httpOnly cookies)
5. Middleware validates on each request

### Data Protection
- All passwords hashed with bcrypt
- Sensitive data encrypted at rest
- HTTPS for all communication
- CORS configured properly
- Input validation and sanitization
- SQL injection prevention (Prisma)
- XSS protection

### Content Moderation
- Automated content filtering
- User reporting system
- Admin moderation dashboard
- NSFW detection for images/videos

## Scalability Considerations

### Horizontal Scaling
- Stateless API servers
- Load balancer ready
- Database connection pooling
- Redis for shared state

### Performance Optimization
- CDN for static assets
- Image optimization (Next.js)
- Video transcoding
- Database indexing
- Query optimization
- Lazy loading
- Infinite scroll pagination

### Caching Strategy
- Browser cache
- CDN cache
- Redis cache for:
  - User sessions
  - Frequently accessed data
  - Feed data
  - Search results

## Monitoring & Logging

- Application Performance Monitoring (APM)
- Error tracking (Sentry)
- Logging (structured logs)
- Database query monitoring
- User analytics
- Security alerts

## Deployment Strategy

### Environments
- **Development**: Local machines
- **Staging**: Pre-production testing
- **Production**: Live environment

### CI/CD Pipeline
1. Code push to GitHub
2. Automated tests run
3. Build application
4. Deploy to staging
5. Manual approval
6. Deploy to production

### Infrastructure
- Frontend: Vercel
- Backend: Railway/Render with Docker
- Database: Managed PostgreSQL (Supabase/Neon)
- Media: Cloudinary or AWS S3
- Monitoring: Sentry, LogRocket

## Future Considerations

- Mobile app (React Native)
- Microservices architecture (if needed)
- GraphQL API (alternative to REST)
- Machine learning for feed algorithm
- Advanced recommendation system
- Multi-language support (Swedish, English)
- Expansion beyond Finland
