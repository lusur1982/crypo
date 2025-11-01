@echo off
echo 🚀 Setting up Crypo - Complete Next.js Ecommerce Application
echo ============================================================

echo.
echo 📋 Checking system requirements...

REM Check Node.js
where node >nul 2>nul
if %ERRORLEVEL% neq 0 (
    echo ❌ Node.js not found. Please install Node.js 20.9.0 or higher
    pause
    exit /b 1
)

for /f "tokens=*" %%a in ('node --version') do set NODE_VERSION=%%a
echo ✅ Node.js version: %NODE_VERSION%

for /f "tokens=*" %%a in ('npm --version') do set NPM_VERSION=%%a
echo ✅ npm version: %NPM_VERSION%

echo.
echo 📦 Installing dependencies...
npm install --legacy-peer-deps

if %ERRORLEVEL% neq 0 (
    echo ❌ npm install failed. Trying alternative approach...
    npm install --force
)

echo.
echo 🗄️ Setting up database...
npx prisma generate

echo 📊 Creating database schema...
npx prisma db push

echo 🌱 Seeding database with sample data...
npx prisma db seed

echo.
echo 🎉 Setup Complete!
echo =================
echo.
echo 🌐 Start the application:
echo    npm run dev
echo.
echo 📱 Visit: http://localhost:3000
echo.
echo 🔑 Test Accounts:
echo    Admin: admin@crypo.com / admin123456
echo    User:  test@example.com / test123456
echo.
echo 📋 Available Features:
echo    ✓ Product catalog with filtering
echo    ✓ Shopping cart and checkout
echo    ✓ User authentication
echo    ✓ Admin dashboard
echo    ✓ Order management
echo    ✓ Responsive design
echo.

pause
