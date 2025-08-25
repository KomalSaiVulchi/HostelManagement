#!/bin/bash

# Hostel Management Development Setup Script

echo "🏠 Hostel Management System - Development Setup"
echo "=============================================="

# Check if we're in the right directory
if [ ! -f "package.json" ]; then
    echo "❌ Error: Please run this script from the project root directory"
    exit 1
fi

# Install dependencies
echo "📦 Installing dependencies..."
npm install

echo "📦 Installing server dependencies..."
cd server && npm install && cd ..

# Check for environment files
echo "🔧 Checking environment configuration..."

if [ ! -f ".env.local" ]; then
    echo "⚠️  Creating .env.local from template..."
    cp .env.example .env.local
    echo "✅ Created .env.local - please update with your settings"
fi

if [ ! -f "server/.env" ]; then
    echo "⚠️  Creating server/.env from template..."
    cp server/.env.example server/.env
    echo "✅ Created server/.env - please update with your MongoDB URI and JWT secret"
fi

echo ""
echo "🚀 Setup complete! To start development:"
echo "   npm run dev"
echo ""
echo "📝 Don't forget to:"
echo "   1. Update .env.local with your backend URL"
echo "   2. Update server/.env with your MongoDB URI and JWT secret"
echo ""
