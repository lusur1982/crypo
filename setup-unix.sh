#!/bin/bash

echo "========================================"
echo "   Crypo E-commerce Setup for Unix"
echo "========================================"
echo

echo "[1/4] Installing dependencies..."
npm install --legacy-peer-deps
if [ $? -ne 0 ]; then
    echo "❌ Failed to install dependencies"
    echo "Trying with --force instead..."
    npm install --force
fi

echo
echo "[2/4] Generating Prisma client..."
npx prisma generate
if [ $? -ne 0 ]; then
    echo "❌ Failed to generate Prisma client"
    exit 1
fi

echo
echo "[3/4] Setting up database..."
npm run prisma:migrate
if [ $? -ne 0 ]; then
    echo "❌ Failed to setup database"
    exit 1
fi

echo
echo "[4/4] Starting development server..."
echo
echo "✅ Setup complete! The application will start at http://localhost:3000"
echo
npm run dev