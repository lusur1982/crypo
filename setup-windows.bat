@echo off
echo ========================================
echo    Crypo E-commerce Setup for Windows
echo ========================================
echo.

echo [1/4] Installing dependencies...
npm install --legacy-peer-deps
if errorlevel 1 (
    echo ❌ Failed to install dependencies
    echo Trying with --force instead...
    npm install --force
)

echo.
echo [2/4] Generating Prisma client...
npx prisma generate
if errorlevel 1 (
    echo ❌ Failed to generate Prisma client
    pause
    exit /b 1
)

echo.
echo [3/4] Setting up database...
npm run prisma:migrate
if errorlevel 1 (
    echo ❌ Failed to setup database
    pause
    exit /b 1
)

echo.
echo [4/4] Starting development server...
echo.
echo ✅ Setup complete! The application will start at http://localhost:3000
echo.
npm run dev

pause