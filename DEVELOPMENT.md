# Tiimi Platform - Development Guide

## 🚀 Quick Start

### Prerequisites
- Node.js 20 LTS or higher
- PostgreSQL 16
- npm (comes with Node.js)

### Initial Setup

1. **Clone and setup the project:**
```powershell
# Run the setup script
.\setup.ps1
```

2. **Configure environment variables:**

**apps/api/.env:**
```env
DATABASE_URL="postgresql://user:password@localhost:5432/tiimi"
JWT_SECRET="your-super-secret-jwt-key-change-this"
PORT=3001
NODE_ENV=development
```

**apps/web/.env.local:**
```env
NEXT_PUBLIC_API_URL=http://localhost:3001/api
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-nextauth-secret
```

3. **Initialize the database:**
```powershell
npm run db:push
```

4. **Start development servers:**
```powershell
# Start all services (API + Web)
npm run dev

# Or start individually
npm run dev:api   # API server on port 3001
npm run dev:web   # Next.js app on port 3000
```

## 📁 Project Structure

```
tiimi/
├── apps/
│   ├── api/              # Express.js REST API
│   │   ├── src/
│   │   │   ├── routes/   # API route handlers
│   │   │   ├── middleware/
│   │   │   └── utils/
│   │   └── package.json
│   │
│   └── web/              # Next.js 14 Frontend
│       ├── src/
│       │   ├── app/      # App router pages
│       │   ├── components/
│       │   └── lib/
│       └── package.json
│
├── packages/
│   ├── database/         # Prisma ORM & Schema
│   │   ├── prisma/
│   │   │   └── schema.prisma
│   │   └── index.ts
│   │
│   └── shared/           # Shared types & utilities
│       ├── types.ts
│       └── utils.ts
│
└── docs/                 # Documentation
```

## 🛠️ Technology Stack

### Frontend
- **Next.js 14** - React framework with App Router
- **TypeScript 5.6** - Type safety
- **Tailwind CSS 3.4** - Styling
- **TanStack Query v5** - Data fetching & caching
- **Zustand** - State management
- **Shadcn/ui** - Component library

### Backend
- **Node.js 20 LTS** - Runtime
- **Express.js 4.18** - Web framework
- **Prisma 5** - ORM
- **PostgreSQL 16** - Database
- **JWT** - Authentication
- **Socket.io** - Real-time features

## 📚 Available Scripts

```powershell
# Development
npm run dev          # Start all development servers
npm run dev:api      # Start API server only
npm run dev:web      # Start web app only

# Database
npm run db:push      # Push schema changes to database
npm run db:studio    # Open Prisma Studio
npm run db:generate  # Generate Prisma Client
npm run db:migrate   # Create and run migrations

# Building
npm run build        # Build all packages
npm run build:api    # Build API
npm run build:web    # Build web app

# Type checking
npm run type-check   # Check types across all packages

# Linting
npm run lint         # Lint all packages
```

## 🔑 Key Features to Implement

### Phase 1: Foundation ✅
- [x] Project structure setup
- [x] Authentication system
- [x] Database schema
- [ ] User registration & login
- [ ] Email verification

### Phase 2: Marketplace
- [ ] Product listing creation
- [ ] Product search & filters
- [ ] Product categories
- [ ] Transaction management
- [ ] Borrowing system
- [ ] Reviews & ratings

### Phase 3: Social Platform
- [ ] Short-form content posts
- [ ] Video upload & processing
- [ ] Content feed algorithm
- [ ] Like, comment, share
- [ ] User profiles
- [ ] Follow system

### Phase 4: Messaging & Notifications
- [ ] Real-time chat
- [ ] Notifications system
- [ ] Push notifications

### Phase 5: Finnish Student Features
- [ ] Student ID verification
- [ ] University integration
- [ ] Student organization support
- [ ] Finnish language support

## 🗄️ Database Schema

See `docs/DATABASE_SCHEMA.md` for detailed schema documentation.

### Key Models:
- **User** - Students, teachers, businesses
- **Product** - Items for sale/borrow
- **Post** - Social content
- **Message** - Direct messaging
- **Transaction** - Buy/sell/borrow records
- **Notification** - User notifications

## 🔐 Authentication Flow

1. User registers with email and student ID
2. Email verification sent
3. Student ID verification (future: integrate with Finnish student systems)
4. JWT token issued on login
5. Token stored in localStorage
6. Requests authenticated via Bearer token

## 🎨 UI Components

Using Shadcn/ui for accessible, customizable components:
- Button, Input, Card
- Dialog, Dropdown, Sheet
- Toast notifications
- Data tables
- Forms with validation

## 🚢 Deployment

### Recommended Services:
- **Frontend**: Vercel (optimized for Next.js)
- **Backend API**: Railway or Render
- **Database**: Supabase or Neon (PostgreSQL)
- **Media Storage**: Cloudinary or AWS S3
- **Redis**: Upstash

### Environment Setup:
1. Set up production database
2. Configure environment variables
3. Build and deploy API
4. Build and deploy frontend
5. Set up CDN for media files

## 🧪 Testing (To Be Implemented)

```powershell
npm test              # Run all tests
npm test:api          # API tests
npm test:web          # Frontend tests
npm run test:e2e      # End-to-end tests
```

## 📖 API Documentation

See `docs/API.md` for detailed API documentation.

Base URL: `http://localhost:3001/api`

### Main Endpoints:
- `POST /auth/register` - Register new user
- `POST /auth/login` - Login
- `GET /products` - List products
- `POST /products` - Create product
- `GET /posts` - Get social feed
- `POST /posts` - Create post

## 🤝 Contributing

1. Create a feature branch
2. Make your changes
3. Test thoroughly
4. Submit a pull request

## 📝 License

Private project - All rights reserved

## 🆘 Troubleshooting

### Database connection issues:
```powershell
# Check PostgreSQL is running
pg_isready

# Reset database
npm run db:push -- --force-reset
```

### Port already in use:
```powershell
# Find process using port 3000 or 3001
netstat -ano | findstr :3000
# Kill the process
taskkill /PID <PID> /F
```

### Module not found errors:
```powershell
# Clean install
rm -r node_modules
rm package-lock.json
npm install
```

## 📧 Support

For questions and support, contact the development team.
