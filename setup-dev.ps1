# Tiimi Platform Setup Guide
# This script will guide you through setting up the development environment

Write-Host "🎓 Welcome to Tiimi Platform Setup" -ForegroundColor Cyan
Write-Host "===================================" -ForegroundColor Cyan
Write-Host ""

# Check Node.js version
Write-Host "Checking Node.js version..." -ForegroundColor Yellow
$nodeVersion = node --version
if ($nodeVersion -match "v(\d+)") {
    $majorVersion = [int]$matches[1]
    if ($majorVersion -lt 20) {
        Write-Host "❌ Node.js 20 or higher is required. Current version: $nodeVersion" -ForegroundColor Red
        Write-Host "Please install Node.js 20 LTS from https://nodejs.org/" -ForegroundColor Yellow
        exit 1
    } else {
        Write-Host "✅ Node.js version: $nodeVersion" -ForegroundColor Green
    }
}

# Check if pnpm is installed
Write-Host "`nChecking pnpm..." -ForegroundColor Yellow
$pnpmInstalled = Get-Command pnpm -ErrorAction SilentlyContinue
if (-not $pnpmInstalled) {
    Write-Host "📦 Installing pnpm..." -ForegroundColor Yellow
    npm install -g pnpm
    Write-Host "✅ pnpm installed" -ForegroundColor Green
} else {
    $pnpmVersion = pnpm --version
    Write-Host "✅ pnpm version: $pnpmVersion" -ForegroundColor Green
}

# Check Docker
Write-Host "`nChecking Docker..." -ForegroundColor Yellow
$dockerInstalled = Get-Command docker -ErrorAction SilentlyContinue
if (-not $dockerInstalled) {
    Write-Host "⚠️  Docker is not installed. You'll need to set up PostgreSQL and Redis manually." -ForegroundColor Yellow
} else {
    $dockerVersion = docker --version
    Write-Host "✅ Docker version: $dockerVersion" -ForegroundColor Green
}

# Install dependencies
Write-Host "`n📦 Installing dependencies..." -ForegroundColor Cyan
pnpm install

if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ Dependencies installed successfully" -ForegroundColor Green
} else {
    Write-Host "❌ Failed to install dependencies" -ForegroundColor Red
    exit 1
}

# Setup environment files
Write-Host "`n🔧 Setting up environment files..." -ForegroundColor Cyan

if (-not (Test-Path ".env")) {
    Copy-Item ".env.example" ".env"
    Write-Host "✅ Created .env file" -ForegroundColor Green
    Write-Host "⚠️  Please edit .env with your configuration" -ForegroundColor Yellow
} else {
    Write-Host "ℹ️  .env already exists" -ForegroundColor Blue
}

if (-not (Test-Path "apps\web\.env.local")) {
    if (Test-Path "apps\web\.env.local.example") {
        Copy-Item "apps\web\.env.local.example" "apps\web\.env.local"
        Write-Host "✅ Created apps\web\.env.local file" -ForegroundColor Green
    }
} else {
    Write-Host "ℹ️  apps\web\.env.local already exists" -ForegroundColor Blue
}

# Start Docker containers
if ($dockerInstalled) {
    Write-Host "`n🐳 Starting Docker containers..." -ForegroundColor Cyan
    docker-compose up -d postgres redis
    
    if ($LASTEXITCODE -eq 0) {
        Write-Host "✅ Docker containers started" -ForegroundColor Green
        Write-Host "⏳ Waiting for services to be ready..." -ForegroundColor Yellow
        Start-Sleep -Seconds 10
    } else {
        Write-Host "❌ Failed to start Docker containers" -ForegroundColor Red
    }
}

# Generate Prisma Client
Write-Host "`n🔨 Generating Prisma Client..." -ForegroundColor Cyan
pnpm run db:generate

if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ Prisma Client generated" -ForegroundColor Green
} else {
    Write-Host "❌ Failed to generate Prisma Client" -ForegroundColor Red
}

# Run migrations
Write-Host "`n📊 Running database migrations..." -ForegroundColor Cyan
$runMigrations = Read-Host "Do you want to run database migrations now? (y/n)"
if ($runMigrations -eq 'y') {
    pnpm run db:migrate
    
    if ($LASTEXITCODE -eq 0) {
        Write-Host "✅ Database migrations completed" -ForegroundColor Green
        
        # Seed database
        $seedDb = Read-Host "`nDo you want to seed the database with sample data? (y/n)"
        if ($seedDb -eq 'y') {
            pnpm run db:seed
            if ($LASTEXITCODE -eq 0) {
                Write-Host "✅ Database seeded successfully" -ForegroundColor Green
            }
        }
    } else {
        Write-Host "⚠️  Database migrations failed. Please check your DATABASE_URL in .env" -ForegroundColor Yellow
    }
}

# Final instructions
Write-Host "`n🎉 Setup Complete!" -ForegroundColor Green
Write-Host "==================" -ForegroundColor Green
Write-Host "`nNext steps:" -ForegroundColor Cyan
Write-Host "1. Edit .env and apps\web\.env.local with your configuration" -ForegroundColor White
Write-Host "2. Run 'pnpm run dev' to start development servers" -ForegroundColor White
Write-Host "3. Visit http://localhost:3000 for the web app" -ForegroundColor White
Write-Host "4. Visit http://localhost:3001 for the API" -ForegroundColor White
Write-Host "`nAvailable commands:" -ForegroundColor Cyan
Write-Host "  pnpm run dev          - Start all services" -ForegroundColor White
Write-Host "  pnpm run dev:api      - Start API only" -ForegroundColor White
Write-Host "  pnpm run dev:web      - Start web only" -ForegroundColor White
Write-Host "  pnpm run db:studio    - Open Prisma Studio" -ForegroundColor White
Write-Host "  pnpm run test         - Run tests" -ForegroundColor White
Write-Host "`nFor more information, see README.md" -ForegroundColor Cyan
Write-Host ""
