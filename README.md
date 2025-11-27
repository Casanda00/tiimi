# Tiimi - Student Circular Economy Platform

A second-hand marketplace and social platform tailored for Finnish students, promoting circular economy and community engagement.

## 🎯 Project Vision

Tiimi combines the best features of:
- **Marketplace**: Shopee/Lazada-style buying, selling, and borrowing
- **Social Platform**: TikTok-style short-form content sharing
- **Community**: Student-focused circular economy ecosystem

## 👥 Target Users

- **Students** - Buy, sell, borrow, and share content
- **Teachers** - Participate in marketplace and community
- **Second-hand Shops** - Registered businesses
- **Student Organizations** - Registered entities

**Geographic Focus**: Finland (Initially)

## 🛠️ Tech Stack

### Frontend
- **Framework**: Next.js 14 (React 18)
- **Language**: TypeScript 5.3
- **Styling**: Tailwind CSS 3.4
- **UI Components**: Shadcn/ui
- **State Management**: Zustand
- **Data Fetching**: TanStack Query v5

### Backend
- **Runtime**: Node.js 20 LTS
- **Framework**: Express.js 4.18 + TypeScript
- **Database**: PostgreSQL 16
- **ORM**: Prisma 5
- **Cache**: Redis 7
- **Real-time**: Socket.io

### Authentication
- **Auth**: NextAuth.js v5 (Auth.js)
- **Tokens**: JWT
- **Verification**: Finnish student verification integration

### Media Storage
- **Videos/Images**: Cloudinary or AWS S3
- **Processing**: FFmpeg

### Deployment
- **Frontend**: Vercel
- **Backend**: Railway/Render
- **Database**: Supabase/Neon (PostgreSQL)
- **Containerization**: Docker

## 📁 Project Structure

```
tiimi/
├── apps/
│   ├── web/              # Next.js frontend application
│   └── api/              # Express.js backend API
├── packages/
│   ├── database/         # Prisma schema and migrations
│   ├── shared/           # Shared types and utilities
│   └── ui/               # Shared UI components
├── docs/                 # Documentation
├── docker/               # Docker configurations
└── scripts/              # Build and deployment scripts
```

## 🚀 Core Features

### Marketplace
- [ ] Buy/Sell/Borrow listings
- [ ] Product categories and search
- [ ] Secure messaging between users
- [ ] Transaction management
- [ ] Rating and review system

### Social Platform
- [ ] Short-form video content (TikTok-style)
- [ ] Feed algorithm
- [ ] Like, comment, share functionality
- [ ] User profiles and following
- [ ] Content discovery

### User Management
- [ ] Student verification (Finnish institutions)
- [ ] User roles (Student, Teacher, Business, Organization)
- [ ] Profile management
- [ ] Privacy controls

### Circular Economy Features
- [ ] Sustainability metrics
- [ ] Carbon footprint tracking
- [ ] Community challenges
- [ ] Educational content

## 📋 Development Phases

### Phase 1: Foundation (Weeks 1-2)
- Project setup and architecture
- Database schema design
- Authentication system
- Basic user management

### Phase 2: Marketplace MVP (Weeks 3-4)
- Product listing creation
- Search and filtering
- Basic messaging
- Transaction flow

### Phase 3: Social Features (Weeks 5-6)
- Video upload and processing
- Content feed
- Engagement features (like, comment)
- User profiles

### Phase 4: Integration & Polish (Weeks 7-8)
- Integration of marketplace and social features
- Mobile responsiveness
- Performance optimization
- Testing and bug fixes

### Phase 5: Launch Preparation (Week 9+)
- Security audit
- Load testing
- Beta testing with Finnish students
- Production deployment

## 🔐 Security & Compliance

- GDPR compliance (EU data protection)
- Secure authentication and authorization
- Data encryption in transit and at rest
- Content moderation system
- User privacy controls

## 📊 Success Metrics

- User acquisition and retention
- Transaction volume
- Content engagement rates
- Sustainability impact (items reused)
- Community growth

## 🤝 Contributing

Development guidelines and contribution process to be defined.

## 📄 License

To be determined

---

**Status**: In Development
**Last Updated**: November 27, 2025
