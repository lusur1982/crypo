import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('Starting database seed...')

  // Create admin user
  const hashedPassword = await bcrypt.hash('admin123456', 10)
  const admin = await prisma.user.upsert({
    where: { email: 'admin@crypo.com' },
    update: {},
    create: {
      email: 'admin@crypo.com',
      name: 'Admin',
      username: 'admin',
      password: hashedPassword,
      role: 'admin',
    },
  })
  console.log('Admin user created:', admin.email)

  // Create test user
  const testUserPassword = await bcrypt.hash('test123456', 10)
  const testUser = await prisma.user.upsert({
    where: { email: 'test@example.com' },
    update: {},
    create: {
      email: 'test@example.com',
      name: 'Test User',
      username: 'testuser',
      password: testUserPassword,
      role: 'user',
    },
  })
  console.log('Test user created:', testUser.email)

  // Create categories
  const asicCategory = await prisma.category.upsert({
    where: { slug: 'asic-miners' },
    update: {},
    create: {
      name: 'ASIC Miners',
      slug: 'asic-miners',
      description: 'Application-Specific Integrated Circuit miners designed for maximum efficiency',
    },
  })

  const gpuCategory = await prisma.category.upsert({
    where: { slug: 'gpu-miners' },
    update: {},
    create: {
      name: 'GPU Miners',
      slug: 'gpu-miners',
      description: 'Graphics Processing Unit miners for various algorithms',
    },
  })

  console.log('Categories created')

  // Create 10 crypto miner products
  const products = [
    {
      name: 'Antminer S19 XP Hyd',
      slug: 'antminer-s19-xp-hyd',
      description: 'The Antminer S19 XP Hyd is Bitmains flagship hydro-cooled Bitcoin miner, offering industry-leading hashrate and efficiency. Features advanced cooling technology for optimal performance in high-density mining operations.',
      price: 8999.99,
      compareAtPrice: 10999.99,
      stock: 25,
      images: JSON.stringify([
        'https://images.unsplash.com/photo-1621416894569-0f39ed31d247?w=800',
        'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800',
      ]),
      hashrate: '255 TH/s',
      power: '5304W',
      algorithm: 'SHA-256',
      cooling: 'Hydro',
      type: 'ASIC',
      profitability: 28.50,
      manufacturer: 'Bitmain',
      metaTitle: 'Antminer S19 XP Hyd - 255 TH/s Bitcoin Miner | Crypo',
      metaDescription: 'Premium hydro-cooled Bitcoin ASIC miner with 255 TH/s hashrate. Industry-leading efficiency for professional mining operations.',
      featured: true,
      topSelling: true,
      isNew: true,
      active: true,
      categoryId: asicCategory.id,
    },
    {
      name: 'Whatsminer M50S',
      slug: 'whatsminer-m50s',
      description: 'High-performance Bitcoin miner from MicroBT with excellent power efficiency. The M50S delivers exceptional hashrate while maintaining competitive energy consumption, making it ideal for cost-effective mining.',
      price: 5499.99,
      compareAtPrice: 6499.99,
      stock: 40,
      images: JSON.stringify([
        'https://images.unsplash.com/photo-1621416894569-0f39ed31d247?w=800',
        'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800',
      ]),
      hashrate: '126 TH/s',
      power: '3276W',
      algorithm: 'SHA-256',
      cooling: 'Air',
      type: 'ASIC',
      profitability: 15.75,
      manufacturer: 'MicroBT',
      metaTitle: 'Whatsminer M50S - 126 TH/s Bitcoin Miner | Crypo',
      metaDescription: 'Efficient Bitcoin ASIC miner with 126 TH/s hashrate. Perfect balance of performance and power consumption.',
      featured: true,
      topSelling: true,
      isNew: false,
      active: true,
      categoryId: asicCategory.id,
    },
    {
      name: 'Antminer L7',
      slug: 'antminer-l7',
      description: 'Powerful Litecoin and Dogecoin miner with exceptional Scrypt algorithm performance. The L7 represents the pinnacle of Scrypt mining technology with unmatched efficiency and reliability.',
      price: 7299.99,
      compareAtPrice: 8999.99,
      stock: 18,
      images: JSON.stringify([
        'https://images.unsplash.com/photo-1621416894569-0f39ed31d247?w=800',
        'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800',
      ]),
      hashrate: '9.5 GH/s',
      power: '3425W',
      algorithm: 'Scrypt',
      cooling: 'Air',
      type: 'ASIC',
      profitability: 22.30,
      manufacturer: 'Bitmain',
      metaTitle: 'Antminer L7 - 9.5 GH/s Litecoin Miner | Crypo',
      metaDescription: 'Top-tier Scrypt ASIC miner for Litecoin and Dogecoin. 9.5 GH/s hashrate with exceptional efficiency.',
      featured: true,
      topSelling: false,
      isNew: false,
      active: true,
      categoryId: asicCategory.id,
    },
    {
      name: 'AvalonMiner 1246',
      slug: 'avalonminer-1246',
      description: 'Reliable Bitcoin miner from Canaan with proven track record. The 1246 offers stable performance and excellent build quality, backed by Canaans years of mining hardware expertise.',
      price: 3999.99,
      compareAtPrice: 4999.99,
      stock: 35,
      images: JSON.stringify([
        'https://images.unsplash.com/photo-1621416894569-0f39ed31d247?w=800',
        'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800',
      ]),
      hashrate: '90 TH/s',
      power: '3420W',
      algorithm: 'SHA-256',
      cooling: 'Air',
      type: 'ASIC',
      profitability: 10.20,
      manufacturer: 'Canaan',
      metaTitle: 'AvalonMiner 1246 - 90 TH/s Bitcoin Miner | Crypo',
      metaDescription: 'Dependable Bitcoin ASIC miner with 90 TH/s hashrate. Proven reliability for mining operations.',
      featured: false,
      topSelling: true,
      isNew: false,
      active: true,
      categoryId: asicCategory.id,
    },
    {
      name: 'Antminer S19 Pro',
      slug: 'antminer-s19-pro',
      description: 'Industry standard Bitcoin miner with proven reliability. The S19 Pro has become the backbone of many mining operations worldwide, offering excellent performance-to-price ratio.',
      price: 4799.99,
      compareAtPrice: 5999.99,
      stock: 50,
      images: JSON.stringify([
        'https://images.unsplash.com/photo-1621416894569-0f39ed31d247?w=800',
        'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800',
      ]),
      hashrate: '110 TH/s',
      power: '3250W',
      algorithm: 'SHA-256',
      cooling: 'Air',
      type: 'ASIC',
      profitability: 12.80,
      manufacturer: 'Bitmain',
      metaTitle: 'Antminer S19 Pro - 110 TH/s Bitcoin Miner | Crypo',
      metaDescription: 'Best-selling Bitcoin ASIC miner with 110 TH/s hashrate. Industry-proven performance and reliability.',
      featured: false,
      topSelling: true,
      isNew: false,
      active: true,
      categoryId: asicCategory.id,
    },
    {
      name: 'Goldshell KD6',
      slug: 'goldshell-kd6',
      description: 'Compact and efficient Kadena miner with Blake2S algorithm. The KD6 delivers impressive hashrate in a small form factor, perfect for home mining operations with limited space.',
      price: 3299.99,
      stock: 28,
      images: JSON.stringify([
        'https://images.unsplash.com/photo-1621416894569-0f39ed31d247?w=800',
        'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800',
      ]),
      hashrate: '29.2 TH/s',
      power: '2630W',
      algorithm: 'Blake2S',
      cooling: 'Air',
      type: 'ASIC',
      profitability: 18.90,
      manufacturer: 'Goldshell',
      metaTitle: 'Goldshell KD6 - 29.2 TH/s Kadena Miner | Crypo',
      metaDescription: 'Compact Kadena ASIC miner with 29.2 TH/s hashrate. Ideal for home mining setups.',
      featured: false,
      topSelling: false,
      isNew: true,
      active: true,
      categoryId: asicCategory.id,
    },
    {
      name: 'iBeLink BM-K1+ Max',
      slug: 'ibelink-bm-k1-max',
      description: 'High-performance Kadena miner with superior energy efficiency. The K1+ Max combines powerful hashrate with low power consumption, maximizing profitability for Kadena mining.',
      price: 4599.99,
      stock: 15,
      images: JSON.stringify([
        'https://images.unsplash.com/photo-1621416894569-0f39ed31d247?w=800',
        'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800',
      ]),
      hashrate: '32 TH/s',
      power: '2250W',
      algorithm: 'Blake2S',
      cooling: 'Air',
      type: 'ASIC',
      profitability: 21.40,
      manufacturer: 'iBeLink',
      metaTitle: 'iBeLink BM-K1+ Max - 32 TH/s Kadena Miner | Crypo',
      metaDescription: 'Efficient Kadena ASIC miner with 32 TH/s hashrate. Superior energy efficiency for maximum ROI.',
      featured: true,
      topSelling: false,
      isNew: true,
      active: true,
      categoryId: asicCategory.id,
    },
    {
      name: 'Antminer E9 Pro',
      slug: 'antminer-e9-pro',
      description: 'High-end Ethereum Classic miner with EtHash algorithm support. The E9 Pro delivers exceptional performance for ETC mining, featuring advanced chip technology and robust build quality.',
      price: 5999.99,
      stock: 12,
      images: JSON.stringify([
        'https://images.unsplash.com/photo-1621416894569-0f39ed31d247?w=800',
        'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800',
      ]),
      hashrate: '3.68 GH/s',
      power: '2200W',
      algorithm: 'EtHash',
      cooling: 'Air',
      type: 'ASIC',
      profitability: 16.50,
      manufacturer: 'Bitmain',
      metaTitle: 'Antminer E9 Pro - 3.68 GH/s ETC Miner | Crypo',
      metaDescription: 'Professional Ethereum Classic ASIC miner with 3.68 GH/s hashrate. Optimized for EtHash algorithm.',
      featured: false,
      topSelling: false,
      isNew: false,
      active: true,
      categoryId: asicCategory.id,
    },
    {
      name: 'Antminer KS3',
      slug: 'antminer-ks3',
      description: 'Latest generation Kaspa miner with KHeavyHash algorithm. The KS3 represents cutting-edge technology for Kaspa mining, offering unmatched efficiency and performance in its class.',
      price: 9999.99,
      stock: 8,
      images: JSON.stringify([
        'https://images.unsplash.com/photo-1621416894569-0f39ed31d247?w=800',
        'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800',
      ]),
      hashrate: '8.3 TH/s',
      power: '3188W',
      algorithm: 'KHeavyHash',
      cooling: 'Air',
      type: 'ASIC',
      profitability: 32.10,
      manufacturer: 'Bitmain',
      metaTitle: 'Antminer KS3 - 8.3 TH/s Kaspa Miner | Crypo',
      metaDescription: 'Premium Kaspa ASIC miner with 8.3 TH/s hashrate. Latest generation mining technology.',
      featured: true,
      topSelling: true,
      isNew: true,
      active: true,
      categoryId: asicCategory.id,
    },
    {
      name: 'Whatsminer M30S++',
      slug: 'whatsminer-m30s-plus-plus',
      description: 'Proven Bitcoin miner with excellent efficiency ratings. The M30S++ has established itself as a reliable workhorse in mining operations, offering consistent performance and durability.',
      price: 3499.99,
      compareAtPrice: 4299.99,
      stock: 45,
      images: JSON.stringify([
        'https://images.unsplash.com/photo-1621416894569-0f39ed31d247?w=800',
        'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800',
      ]),
      hashrate: '112 TH/s',
      power: '3472W',
      algorithm: 'SHA-256',
      cooling: 'Air',
      type: 'ASIC',
      profitability: 11.90,
      manufacturer: 'MicroBT',
      metaTitle: 'Whatsminer M30S++ - 112 TH/s Bitcoin Miner | Crypo',
      metaDescription: 'Reliable Bitcoin ASIC miner with 112 TH/s hashrate. Proven efficiency and long-term reliability.',
      featured: false,
      topSelling: true,
      isNew: false,
      active: true,
      categoryId: asicCategory.id,
    },
  ]

  for (const product of products) {
    await prisma.product.upsert({
      where: { slug: product.slug },
      update: {},
      create: product,
    })
  }

  console.log('10 crypto miner products created')

  // Create some FAQs
  const faqs = [
    {
      question: 'What is cryptocurrency mining?',
      answer: 'Cryptocurrency mining is the process of validating transactions and adding them to a blockchain ledger. Miners use specialized hardware to solve complex mathematical problems, and in return, they receive cryptocurrency rewards.',
      order: 1,
    },
    {
      question: 'Which miner is best for beginners?',
      answer: 'For beginners, we recommend starting with an ASIC miner like the Antminer S19 Pro or Whatsminer M30S++. These models offer a good balance of performance, reliability, and ease of use.',
      order: 2,
    },
    {
      question: 'What is hashrate and why does it matter?',
      answer: 'Hashrate measures the computational power of a mining device. Higher hashrate means more attempts at solving blocks per second, which typically translates to higher mining rewards. However, you should also consider power consumption and efficiency.',
      order: 3,
    },
    {
      question: 'How much electricity do miners consume?',
      answer: 'Power consumption varies by model. Most ASIC miners consume between 2000W to 5500W. Check the specifications of each product for exact power requirements and calculate your electricity costs before purchasing.',
      order: 4,
    },
    {
      question: 'Do you offer warranty on miners?',
      answer: 'Yes, all our miners come with manufacturer warranty. Typically, ASIC miners have a 180-day warranty, but this may vary by manufacturer and model. Check individual product pages for specific warranty information.',
      order: 5,
    },
    {
      question: 'What payment methods do you accept?',
      answer: 'We accept PayPal and Revolut for your convenience. All payments are processed securely through our encrypted payment gateway.',
      order: 6,
    },
    {
      question: 'How long does shipping take?',
      answer: 'Shipping times vary depending on your location and the product. Most orders are processed within 24-48 hours and delivered within 5-10 business days. Express shipping options are available at checkout.',
      order: 7,
    },
    {
      question: 'Can I return a miner if it does not work?',
      answer: 'Yes, we offer a 30-day return policy for defective products. Please contact our support team within 30 days of delivery if you experience any issues with your miner.',
      order: 8,
    },
  ]

  for (const faq of faqs) {
    await prisma.fAQ.create({ data: faq })
  }

  console.log('FAQs created')

  console.log('Database seed completed successfully!')
}

main()
  .catch((e) => {
    console.error('Error seeding database:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
