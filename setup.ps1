# Tiimi Development Setup Script
# This script sets up the entire development environment

Write-Host "🚀 Setting up Tiimi Development Environment..." -ForegroundColor Cyan

# Check if Node.js is installed
Write-Host "`n📦 Checking Node.js installation..." -ForegroundColor Yellow
try {
    $nodeVersion = node --version
    Write-Host "✓ Node.js version: $nodeVersion" -ForegroundColor Green
} catch {
    Write-Host "✗ Node.js is not installed. Please install Node.js 20 LTS from https://nodejs.org/" -ForegroundColor Red
    exit 1
}

# Install root dependencies
Write-Host "`n📦 Installing root dependencies..." -ForegroundColor Yellow
npm install

# Install API dependencies
Write-Host "`n📦 Installing API dependencies..." -ForegroundColor Yellow
Set-Location apps/api
npm install
Set-Location ../..

# Install Web dependencies
Write-Host "`n📦 Installing Web dependencies..." -ForegroundColor Yellow
Set-Location apps/web
npm install
Set-Location ../..

# Install Database package dependencies
Write-Host "`n📦 Installing Database package dependencies..." -ForegroundColor Yellow
Set-Location packages/database
npm install
Set-Location ../..

# Install Shared package dependencies
Write-Host "`n📦 Installing Shared package dependencies..." -ForegroundColor Yellow
Set-Location packages/shared
npm install
Set-Location ../..

# Setup environment files
Write-Host "`n🔧 Setting up environment files..." -ForegroundColor Yellow

# API .env
if (-not (Test-Path "apps/api/.env")) {
    Copy-Item "apps/api/.env.example" "apps/api/.env"
    Write-Host "✓ Created apps/api/.env - Please update with your values" -ForegroundColor Green
} else {
    Write-Host "✓ apps/api/.env already exists" -ForegroundColor Green
}

# Web .env.local
if (-not (Test-Path "apps/web/.env.local")) {
    Copy-Item "apps/web/.env.local.example" "apps/web/.env.local"
    Write-Host "✓ Created apps/web/.env.local - Please update with your values" -ForegroundColor Green
} else {
    Write-Host "✓ apps/web/.env.local already exists" -ForegroundColor Green
}

Write-Host "`n✅ Setup complete!" -ForegroundColor Green
Write-Host "`n📝 Next steps:" -ForegroundColor Cyan
Write-Host "1. Update environment variables in apps/api/.env and apps/web/.env.local"
Write-Host "2. Set up your PostgreSQL database"
Write-Host "3. Run 'npm run db:push' to sync the database schema"
Write-Host "4. Run 'npm run dev' to start development servers"
Write-Host "`n🎉 Happy coding!" -ForegroundColor Magenta
