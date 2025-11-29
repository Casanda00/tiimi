# 🚀 Quick Start Guide

## Development Setup (5 minutes)

### 1. Prerequisites Check
```powershell
# Check Node.js (should be 20+)
node --version

# Check if Docker is running
docker --version
```

### 2. One-Command Setup
```powershell
# Run the automated setup script
.\setup-dev.ps1
```

This script will:
- ✅ Install all dependencies
- ✅ Create environment files
- ✅ Start PostgreSQL & Redis in Docker
- ✅ Generate Prisma Client
- ✅ Run database migrations
- ✅ Optionally seed sample data

### 3. Manual Setup (Alternative)

If you prefer manual setup:

```powershell
# Install dependencies
npm install

# Copy environment files
cp .env.example .env
cp apps\web\.env.local.example apps\web\.env.local

# Start Docker services
docker-compose up -d postgres redis

# Setup database
npm run db:generate
npm run db:migrate
npm run db:seed
```

### 4. Configure Environment

Edit `.env`:
```env
DATABASE_URL="postgresql://tiimi:tiimi_dev_password@localhost:5432/tiimi_dev"
JWT_SECRET="your-super-secret-jwt-key"
SESSION_SECRET="your-super-secret-session-key"
```

Edit `apps/web/.env.local`:
```env
NEXT_PUBLIC_API_URL=http://localhost:3001
NEXT_PUBLIC_SOCKET_URL=http://localhost:3001
```

### 5. Start Development

```powershell
# Start all services (API + Web)
npm run dev

# Or start individually
npm run dev:api    # API on http://localhost:3001
npm run dev:web    # Web on http://localhost:3000
```

### 6. Verify Installation

Open your browser:
- 🌐 Frontend: http://localhost:3000
- �️ Admin Dashboard: http://localhost:3000/admin (Login as Admin)
- �🔌 API: http://localhost:3001
- 🎨 Prisma Studio: `npm run db:studio`

### 7. Start Mobile App
```powershell
# Start Expo for Android
npm run android
```
- Press `a` to open in Android Emulator
- Ensure you have Android Studio installed and an emulator running


## 🎯 First Steps

### Create Your First User
1. Go to http://localhost:3000/auth/register
2. Fill in the registration form
3. Use a `.fi` email for student verification

### Explore the Platform
- 📱 **Feed**: Post short-form content
- 🛒 **Marketplace**: Browse/sell products
- 📦 **Borrow**: Find items to borrow
- 💬 **Messages**: Chat with other students

## 🛠️ Development Commands

```powershell
# Development
pnpm run dev              # Start all services
pnpm run dev:api          # Start API only
pnpm run dev:web          # Start web only

# Database
pnpm run db:studio        # Open Prisma Studio GUI
pnpm run db:migrate       # Run migrations
pnpm run db:seed          # Seed sample data
pnpm run db:reset         # Reset database (careful!)

# Testing
pnpm run test             # Run all tests
pnpm run test:api         # Test API only
pnpm run test:web         # Test web only
pnpm run test:coverage    # Generate coverage report

# Code Quality
pnpm run lint             # Lint all packages
pnpm run lint:fix         # Auto-fix linting issues
pnpm run type-check       # TypeScript type checking

# Build
pnpm run build            # Build all packages
pnpm run build:api        # Build API
pnpm run build:web        # Build web
```

## 🐳 Docker Commands

```powershell
# Start services
docker-compose up -d              # All services
docker-compose up -d postgres     # PostgreSQL only
docker-compose up -d redis        # Redis only

# View logs
docker-compose logs -f
docker-compose logs -f postgres

# Stop services
docker-compose down               # Stop all
docker-compose down -v            # Stop and remove volumes

# Restart services
docker-compose restart
```

## 📊 Database Management

```powershell
# Create a new migration
pnpm run db:migrate:create

# Apply migrations
pnpm run db:migrate

# Reset database (development only!)
pnpm run db:reset

# View database in GUI
pnpm run db:studio

# Generate Prisma Client after schema changes
pnpm run db:generate
```

## 🔍 Troubleshooting

### Port Already in Use
```powershell
# Check what's using port 3000
netstat -ano | findstr :3000

# Kill the process (replace PID)
taskkill /PID <PID> /F
```

### Database Connection Issues
```powershell
# Check if PostgreSQL is running
docker ps | findstr postgres

# View PostgreSQL logs
docker-compose logs postgres

# Restart PostgreSQL
docker-compose restart postgres
```

### Prisma Client Out of Sync
```powershell
# Regenerate Prisma Client
pnpm run db:generate

# If that doesn't work, reset
rm -rf node_modules/.prisma
pnpm run db:generate
```

### Clear All Data and Start Fresh
```powershell
# Stop all services
docker-compose down -v

# Delete node_modules
rm -rf node_modules
rm -rf apps/*/node_modules
rm -rf packages/*/node_modules

# Reinstall and setup
pnpm install
pnpm run db:generate
pnpm run db:migrate
pnpm run db:seed
```

## 🎓 Testing Features

### Sample Users (after seeding)
```
Student:
  Email: student@aalto.fi
  Password: password123

Teacher:
  Email: teacher@aalto.fi
  Password: password123

Business:
  Email: business@example.fi
  Password: password123

Admin:
  Email: admin@tiimi.fi
  Password: password123

```

### API Endpoints
Test API with curl or Postman:
```powershell
# Health check
curl http://localhost:3001/health

# Register user
curl -X POST http://localhost:3001/api/auth/register `
  -H "Content-Type: application/json" `
  -d '{"email":"test@aalto.fi","password":"pass123","name":"Test User","userType":"STUDENT"}'

# Login
curl -X POST http://localhost:3001/api/auth/login `
  -H "Content-Type: application/json" `
  -d '{"email":"test@aalto.fi","password":"pass123"}'
```

## 📚 Learn More

- [Project Documentation](./docs/)
- [API Documentation](./docs/API.md)
- [Architecture](./docs/ARCHITECTURE.md)
- [Database Schema](./docs/DATABASE_SCHEMA.md)

## 🆘 Need Help?

- Check [DEVELOPMENT.md](./DEVELOPMENT.md) for detailed guidelines
- Open an issue on GitHub
- Contact: dev@tiimi.fi

---

Happy coding! 🎉
