const http = require('http');
const fs = require('fs');
const path = require('path');
const sqlite3 = require('sqlite3').verbose();

const PORT = 3000;

// Initialize SQLite database
const db = new sqlite3.Database('./crypo.db');

// Create database tables
db.serialize(() => {
    // Users table
    db.run(`CREATE TABLE IF NOT EXISTS User (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        email TEXT UNIQUE NOT NULL,
        username TEXT UNIQUE,
        name TEXT,
        password TEXT,
        role TEXT DEFAULT 'user',
        createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
    )`);

    // Products table
    db.run(`CREATE TABLE IF NOT EXISTS Product (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        slug TEXT UNIQUE NOT NULL,
        description TEXT,
        price DECIMAL(10,2) NOT NULL,
        cooling TEXT,
        type TEXT,
        categoryId INTEGER,
        images TEXT,
        stock INTEGER DEFAULT 0,
        featured BOOLEAN DEFAULT FALSE,
        createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
    )`);

    // Categories table
    db.run(`CREATE TABLE IF NOT EXISTS Category (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        slug TEXT UNIQUE NOT NULL,
        description TEXT
    )`);

    // Insert sample data
    db.run(`INSERT OR IGNORE INTO Category (name, slug, description) VALUES 
        ('ASIC Miners', 'asic-miners', 'High-performance ASIC crypto miners'),
        ('GPU Miners', 'gpu-miners', 'Graphics processing unit miners'),
        ('Mining Rigs', 'mining-rigs', 'Complete mining setup solutions')
    `);

    db.run(`INSERT OR IGNORE INTO Product (name, slug, description, price, cooling, type, categoryId, images, stock, featured) VALUES 
        ('Antminer S19 Pro', 'antminer-s19-pro', 'High-performance Bitcoin miner with 110TH/s hash rate', 2999.99, 'Air Cooling', 'ASIC', 1, '["https://images.unsplash.com/photo-1639762681485-074b7f938ba0"]', 25, TRUE),
        ('Whatsminer M30S++', 'whatsminer-m30s', 'Efficient Bitcoin miner with 112TH/s hash rate', 2799.99, 'Air Cooling', 'ASIC', 1, '["https://images.unsplash.com/photo-1639762681485-074b7f938ba0"]', 15, TRUE),
        ('RTX 4090 Mining Rig', 'rtx-4090-mining-rig', 'NVIDIA RTX 4090 based mining rig for Ethereum', 3999.99, 'Liquid Cooling', 'GPU', 2, '["https://images.unsplash.com/photo-1591488320449-011701bb6704"]', 12, TRUE),
        ('Antminer L7', 'antminer-l7', 'Scrypt algorithm miner for Litecoin and Dogecoin', 5499.99, 'Air Cooling', 'ASIC', 1, '["https://images.unsplash.com/photo-1639762681485-074b7f938ba0"]', 8, FALSE),
        ('RX 7900 XTX Mining Setup', 'rx-7900-xtx-mining-setup', 'AMD Radeon RX 7900 XTX mining configuration', 3499.99, 'Air Cooling', 'GPU', 2, '["https://images.unsplash.com/photo-1591488320449-011701bb6704"]', 10, FALSE)
    `);
});

// HTML Templates
const homePage = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Crypo - Crypto Miner Ecommerce</title>
    <style>
        body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; margin: 0; padding: 0; }
        header { background: #000; color: white; padding: 1rem; }
        .container { max-width: 1200px; margin: 0 auto; padding: 0 1rem; }
        .nav { display: flex; justify-content: space-between; align-items: center; }
        .logo { font-size: 1.5rem; font-weight: bold; }
        .nav-links { display: flex; gap: 2rem; }
        .hero { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 4rem 0; text-align: center; }
        .hero h1 { font-size: 3rem; margin-bottom: 1rem; }
        .hero p { font-size: 1.2rem; margin-bottom: 2rem; }
        .btn { background: #fff; color: #333; padding: 1rem 2rem; border: none; border-radius: 0.5rem; font-size: 1rem; cursor: pointer; text-decoration: none; display: inline-block; }
        .products { padding: 4rem 0; }
        .product-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 2rem; margin-top: 2rem; }
        .product-card { border: 1px solid #ddd; border-radius: 0.5rem; padding: 1rem; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); }
        .product-card img { width: 100%; height: 200px; object-fit: cover; border-radius: 0.5rem; }
        .product-card h3 { margin: 1rem 0 0.5rem; }
        .price { font-size: 1.5rem; font-weight: bold; color: #667eea; }
        .footer { background: #f8f9fa; padding: 2rem 0; text-align: center; }
        .dark-mode-toggle { background: #333; color: white; border: none; padding: 0.5rem; border-radius: 0.25rem; cursor: pointer; }
    </style>
</head>
<body>
    <header>
        <div class="container">
            <nav class="nav">
                <div class="logo">🛒 Crypo</div>
                <div class="nav-links">
                    <a href="/" style="color: white; text-decoration: none;">Home</a>
                    <a href="/shop" style="color: white; text-decoration: none;">Shop</a>
                    <a href="/admin" style="color: white; text-decoration: none;">Admin</a>
                    <a href="/auth/signin" style="color: white; text-decoration: none;">Login</a>
                    <button class="dark-mode-toggle" onclick="toggleDarkMode()">🌙</button>
                </div>
            </nav>
        </div>
    </header>

    <section class="hero">
        <div class="container">
            <h1>Professional Crypto Mining Equipment</h1>
            <p>High-performance ASIC miners and GPU mining rigs for serious miners</p>
            <a href="/shop" class="btn">Shop Now</a>
        </div>
    </section>

    <section class="products">
        <div class="container">
            <h2>Featured Products</h2>
            <div class="product-grid">
                <div class="product-card">
                    <img src="https://images.unsplash.com/photo-1639762681485-074b7f938ba0" alt="Antminer S19 Pro">
                    <h3>Antminer S19 Pro</h3>
                    <p>High-performance Bitcoin miner with 110TH/s hash rate</p>
                    <div class="price">$2,999.99</div>
                    <a href="/shop/antminer-s19-pro" class="btn">View Details</a>
                </div>
                <div class="product-card">
                    <img src="https://images.unsplash.com/photo-1591488320449-011701bb6704" alt="RTX 4090 Mining Rig">
                    <h3>RTX 4090 Mining Rig</h3>
                    <p>NVIDIA RTX 4090 based mining rig for Ethereum</p>
                    <div class="price">$3,999.99</div>
                    <a href="/shop/rtx-4090-mining-rig" class="btn">View Details</a>
                </div>
                <div class="product-card">
                    <img src="https://images.unsplash.com/photo-1639762681485-074b7f938ba0" alt="Antminer L7">
                    <h3>Antminer L7</h3>
                    <p>Scrypt algorithm miner for Litecoin and Dogecoin</p>
                    <div class="price">$5,499.99</div>
                    <a href="/shop/antminer-l7" class="btn">View Details</a>
                </div>
            </div>
        </div>
    </section>

    <section style="background: #f8f9fa; padding: 4rem 0;">
        <div class="container">
            <h2>Why Choose Crypo?</h2>
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 2rem; margin-top: 2rem;">
                <div>
                    <h3>🔥 High Performance</h3>
                    <p>Latest generation ASIC and GPU miners with industry-leading hash rates</p>
                </div>
                <div>
                    <h3>🏆 Expert Support</h3>
                    <p>Professional mining consultation and 24/7 technical support</p>
                </div>
                <div>
                    <h3>🚀 Fast Shipping</h3>
                    <p>Quick worldwide delivery with secure packaging and tracking</p>
                </div>
                <div>
                    <h3>💰 Best Prices</h3>
                    <p>Competitive pricing with bulk discounts and special offers</p>
                </div>
            </div>
        </div>
    </section>

    <footer class="footer">
        <div class="container">
            <p>&copy; 2024 Crypo. All rights reserved. | Crypto Mining Equipment Store</p>
        </div>
    </footer>

    <script>
        function toggleDarkMode() {
            document.body.style.background = document.body.style.background === 'black' ? 'white' : 'black';
            document.body.style.color = document.body.style.color === 'white' ? 'black' : 'white';
        }
    </script>
</body>
</html>
`;

const shopPage = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Shop - Crypo Crypto Miners</title>
    <style>
        body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; margin: 0; padding: 0; }
        .container { max-width: 1200px; margin: 0 auto; padding: 0 1rem; }
        header { background: #000; color: white; padding: 1rem; }
        .shop-layout { display: grid; grid-template-columns: 300px 1fr; gap: 2rem; padding: 2rem 0; }
        .sidebar { background: #f8f9fa; padding: 1rem; border-radius: 0.5rem; }
        .filter-section { margin-bottom: 1rem; }
        .product-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 1.5rem; }
        .product-card { border: 1px solid #ddd; border-radius: 0.5rem; padding: 1rem; background: white; }
        .product-card img { width: 100%; height: 180px; object-fit: cover; border-radius: 0.25rem; }
        .btn { background: #667eea; color: white; padding: 0.5rem 1rem; border: none; border-radius: 0.25rem; cursor: pointer; text-decoration: none; display: inline-block; }
        .checkbox-group { margin: 0.5rem 0; }
    </style>
</head>
<body>
    <header>
        <div class="container">
            <a href="/" style="color: white; text-decoration: none; font-size: 1.5rem; font-weight: bold;">🛒 Crypo</a>
        </div>
    </header>

    <div class="container">
        <div class="shop-layout">
            <div class="sidebar">
                <h3>Filters</h3>
                <div class="filter-section">
                    <h4>Category</h4>
                    <div class="checkbox-group">
                        <input type="checkbox" id="asic"> <label for="asic">ASIC Miners</label>
                    </div>
                    <div class="checkbox-group">
                        <input type="checkbox" id="gpu"> <label for="gpu">GPU Miners</label>
                    </div>
                    <div class="checkbox-group">
                        <input type="checkbox" id="rigs"> <label for="rigs">Mining Rigs</label>
                    </div>
                </div>
                
                <div class="filter-section">
                    <h4>Cooling</h4>
                    <div class="checkbox-group">
                        <input type="checkbox" id="air"> <label for="air">Air Cooling</label>
                    </div>
                    <div class="checkbox-group">
                        <input type="checkbox" id="liquid"> <label for="liquid">Liquid Cooling</label>
                    </div>
                </div>
                
                <div class="filter-section">
                    <h4>Price Range</h4>
                    <input type="range" min="0" max="20000" value="10000" style="width: 100%;">
                    <div style="text-align: center; margin-top: 0.5rem;">Up to $10,000</div>
                </div>
            </div>

            <div>
                <h1>Cryptocurrency Mining Equipment</h1>
                <div class="product-grid">
                    <div class="product-card">
                        <img src="https://images.unsplash.com/photo-1639762681485-074b7f938ba0" alt="Antminer S19 Pro">
                        <h3>Antminer S19 Pro</h3>
                        <p>High-performance Bitcoin miner with 110TH/s hash rate</p>
                        <p><strong>Cooling:</strong> Air Cooling | <strong>Type:</strong> ASIC</p>
                        <div style="font-size: 1.5rem; font-weight: bold; color: #667eea; margin: 1rem 0;">$2,999.99</div>
                        <a href="/shop/antminer-s19-pro" class="btn">View Details</a>
                    </div>

                    <div class="product-card">
                        <img src="https://images.unsplash.com/photo-1591488320449-011701bb6704" alt="RTX 4090 Mining Rig">
                        <h3>RTX 4090 Mining Rig</h3>
                        <p>NVIDIA RTX 4090 based mining rig for Ethereum</p>
                        <p><strong>Cooling:</strong> Liquid Cooling | <strong>Type:</strong> GPU</p>
                        <div style="font-size: 1.5rem; font-weight: bold; color: #667eea; margin: 1rem 0;">$3,999.99</div>
                        <a href="/shop/rtx-4090-mining-rig" class="btn">View Details</a>
                    </div>

                    <div class="product-card">
                        <img src="https://images.unsplash.com/photo-1639762681485-074b7f938ba0" alt="Antminer L7">
                        <h3>Antminer L7</h3>
                        <p>Scrypt algorithm miner for Litecoin and Dogecoin</p>
                        <p><strong>Cooling:</strong> Air Cooling | <strong>Type:</strong> ASIC</p>
                        <div style="font-size: 1.5rem; font-weight: bold; color: #667eea; margin: 1rem 0;">$5,499.99</div>
                        <a href="/shop/antminer-l7" class="btn">View Details</a>
                    </div>

                    <div class="product-card">
                        <img src="https://images.unsplash.com/photo-1591488320449-011701bb6704" alt="RX 7900 XTX">
                        <h3>RX 7900 XTX Mining Setup</h3>
                        <p>AMD Radeon RX 7900 XTX mining configuration</p>
                        <p><strong>Cooling:</strong> Air Cooling | <strong>Type:</strong> GPU</p>
                        <div style="font-size: 1.5rem; font-weight: bold; color: #667eea; margin: 1rem 0;">$3,499.99</div>
                        <a href="/shop/rx-7900-xtx-mining-setup" class="btn">View Details</a>
                    </div>

                    <div class="product-card">
                        <img src="https://images.unsplash.com/photo-1639762681485-074b7f938ba0" alt="Whatsminer M30S++">
                        <h3>Whatsminer M30S++</h3>
                        <p>Efficient Bitcoin miner with 112TH/s hash rate</p>
                        <p><strong>Cooling:</strong> Air Cooling | <strong>Type:</strong> ASIC</p>
                        <div style="font-size: 1.5rem; font-weight: bold; color: #667eea; margin: 1rem 0;">$2,799.99</div>
                        <a href="/shop/whatsminer-m30s" class="btn">View Details</a>
                    </div>
                </div>
            </div>
        </div>
    </div>
</body>
</html>
`;

// Route handler
function handleRequest(req, res) {
    const url = new URL(req.url, `http://${req.headers.host}`);
    const pathname = url.pathname;

    console.log(`${req.method} ${pathname}`);

    if (pathname === '/' || pathname === '/home') {
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end(homePage);
    } else if (pathname === '/shop') {
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end(shopPage);
    } else if (pathname === '/admin') {
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end(`
            <h1>Admin Dashboard</h1>
            <p>Welcome to Crypo Admin Panel</p>
            <p><a href="/">Back to Home</a></p>
        `);
    } else if (pathname === '/auth/signin') {
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end(`
            <h1>Sign In</h1>
            <form action="/auth/login" method="POST">
                <input type="email" name="email" placeholder="Email" required><br><br>
                <input type="password" name="password" placeholder="Password" required><br><br>
                <button type="submit">Sign In</button>
            </form>
            <p><a href="/">Back to Home</a></p>
        `);
    } else {
        res.writeHead(404, { 'Content-Type': 'text/html' });
        res.end(`
            <h1>404 - Page Not Found</h1>
            <p>The page "${pathname}" was not found.</p>
            <p><a href="/">Go back to Home</a></p>
        `);
    }
}

// Create and start server
const server = http.createServer(handleRequest);

server.listen(PORT, () => {
    console.log(`🚀 Crypo Ecommerce Server is running!`);
    console.log(`📍 URL: http://localhost:${PORT}`);
    console.log(`🏠 Home: http://localhost:${PORT}/`);
    console.log(`🛒 Shop: http://localhost:${PORT}/shop`);
    console.log(`👤 Admin: http://localhost:${PORT}/admin`);
    console.log(`🔐 Login: http://localhost:${PORT}/auth/signin`);
    console.log('');
    console.log('🗄️ SQLite Database: ./crypo.db');
    console.log('✅ Database tables created with sample crypto miner products');
    console.log('');
    console.log('💡 This is a simplified demonstration of your full Crypo ecommerce application');
    console.log('🔧 The complete Next.js version with all features is available in the crypo/ directory');
});

// Graceful shutdown
process.on('SIGINT', () => {
    console.log('\n🛑 Shutting down Crypo server...');
    db.close();
    server.close();
    process.exit(0);
});