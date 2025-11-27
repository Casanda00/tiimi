# 🎓 Tiimi - Student Circular Economy Platform

A modern marketplace and social platform tailored for Finnish students, promoting circular economy through buying, selling, borrowing, and sharing.

## 🚀 Quick Start

### Prerequisites
- Node.js 20 LTS
- npm (comes with Node.js)
- PostgreSQL 16
- Redis 7
- Docker (optional)

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/Casanda00/tiimi.git
cd tiimi
```

2. **Install dependencies**
```bash
npm install
```

3. **Set up environment variables**
```bash
# Copy example files
cp .env.example .env
cp apps/web/.env.local.example apps/web/.env.local

# Edit the files with your configuration
```

4. **Set up the database**
```bash
# Start PostgreSQL and Redis (using Docker)
docker-compose up -d postgres redis

# Run migrations
npm run db:migrate

# Seed the database (optional)
npm run db:seed
```

5. **Start development servers**
```bash
# Start all services
npm run dev

# Or start individually
npm run dev:api    # API server on :3001
npm run dev:web    # Web app on :3000
```

## 📋 Project Structure

```
tiimi/
├── apps/
│   ├── api/          # Express.js backend
│   └── web/          # Next.js frontend
├── packages/
│   ├── database/     # Prisma ORM & schemas
│   └── shared/       # Shared types & utilities
└── docs/            # Documentation
```

## 🛠️ Tech Stack

- **Frontend**: Next.js 14, React 18, TypeScript, Tailwind CSS
- **Backend**: Node.js 20, Express.js, TypeScript
- **Database**: PostgreSQL 16, Prisma ORM
- **Cache**: Redis 7
- **Real-time**: Socket.io
- **Authentication**: JWT, NextAuth.js
- **File Storage**: Cloudinary
- **Testing**: Jest, React Testing Library

## 📦 Available Scripts

```bash
# Development
npm run dev          # Start all services
npm run dev:api      # Start API only
npm run dev:web      # Start web only

# Build
npm run build        # Build all packages
npm run build:api    # Build API
npm run build:web    # Build web

# Database
npm run db:migrate   # Run migrations
npm run db:seed      # Seed database
npm run db:studio    # Open Prisma Studio
npm run db:generate  # Generate Prisma Client

# Testing
npm run test         # Run all tests
npm run test:api     # Test API
npm run test:web     # Test web

# Linting
npm run lint         # Lint all packages
npm run lint:fix     # Fix linting issues
```

## 🐳 Docker Deployment

```bash
# Start all services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

## 🌟 Features

### For Students
- ✅ Buy and sell second-hand items
- 📦 Borrow items from peers
- 📱 Share short-form content (TikTok-style)
- 💬 Real-time messaging
- 🔔 Notifications
- 🎓 Student verification (Finland universities)

### For Teachers
- Same features as students
- Additional verification tier

### For Businesses
- 📊 Business dashboard
- 📦 Inventory management
- 📈 Analytics

## 🔒 Security

- JWT-based authentication
- Student email verification
- Rate limiting
- Input validation
- CSRF protection
- Secure file uploads

## 📄 License

MIT

## 👥 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📞 Support

For support, email support@tiimi.fi or join our Discord community.

## 🗺️ Roadmap

- [ ] Mobile app (React Native)
- [ ] AI-powered recommendations
- [ ] Gamification features
- [ ] Multi-language support (Finnish, Swedish, English)
- [ ] Integration with Finnish student union systems
- [ ] Carbon footprint tracking
- [ ] Campus pickup points

---

Built with ❤️ for Finnish students
