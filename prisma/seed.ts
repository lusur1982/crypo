import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

const products = [
  {
    name: "Antminer S19 XP",
    slug: "antminer-s19-xp",
    price: 8999,
    description: "Najvýkonnejší Bitcoin ASIC miner od Bitmain. S hashrate až 140 TH/s a spotrebou 3010W je ideálny pre profesionálne ťažobné operácie. Využíva pokročilý 5nm čip s vysokou účinnosťou.",
    cooling: "Air",
    type: "ASIC",
    category: "Bitcoin",
    hashrate: "140 TH/s",
    power: "3010W",
    algorithm: "SHA-256",
    images: JSON.stringify([
      "/images/products/antminer-s19-xp-1.jpg",
      "/images/products/antminer-s19-xp-2.jpg",
      "/images/products/antminer-s19-xp-3.jpg"
    ]),
    featured: true,
    stock: 15
  },
  {
    name: "Whatsminer M50S",
    slug: "whatsminer-m50s",
    price: 7499,
    description: "Vysoko výkonný Bitcoin miner s vynikajúcim pomerom cena/výkon. Hashrate 126 TH/s pri spotrebe 3306W. Robustná konštrukcia s kvalitným chladením.",
    cooling: "Air",
    type: "ASIC",
    category: "Bitcoin",
    hashrate: "126 TH/s",
    power: "3306W",
    algorithm: "SHA-256",
    images: JSON.stringify([
      "/images/products/whatsminer-m50s-1.jpg",
      "/images/products/whatsminer-m50s-2.jpg"
    ]),
    featured: true,
    stock: 20
  },
  {
    name: "Bitmain Antminer S19 Pro",
    slug: "bitmain-antminer-s19-pro",
    price: 6999,
    description: "Overený a spoľahlivý Bitcoin miner pre profesionálov. 110 TH/s hashrate s energetickou účinnosťou 29.5 J/TH. Vhodný pre dlhodobú investíciu.",
    cooling: "Air",
    type: "ASIC",
    category: "Bitcoin",
    hashrate: "110 TH/s",
    power: "3250W",
    algorithm: "SHA-256",
    images: JSON.stringify([
      "/images/products/antminer-s19-pro-1.jpg",
      "/images/products/antminer-s19-pro-2.jpg"
    ]),
    featured: false,
    stock: 25
  },
  {
    name: "Canaan A1246",
    slug: "canaan-a1246",
    price: 5999,
    description: "Výkonný Bitcoin ASIC miner od Canaan. 90 TH/s pri spotrebe 3420W. Tiché prevedenie s pokročilým chladiacim systémom.",
    cooling: "Air",
    type: "ASIC",
    category: "Bitcoin",
    hashrate: "90 TH/s",
    power: "3420W",
    algorithm: "SHA-256",
    images: JSON.stringify([
      "/images/products/canaan-a1246-1.jpg"
    ]),
    featured: false,
    stock: 12
  },
  {
    name: "MicroBT Whatsminer M30S++",
    slug: "microbt-whatsminer-m30s-plus-plus",
    price: 4999,
    description: "Stabilný a efektívny Bitcoin miner. 112 TH/s s výbornou účinnosťou 31 J/TH. Dlhá životnosť a nízke prevádzkové náklady.",
    cooling: "Air",
    type: "ASIC",
    category: "Bitcoin",
    hashrate: "112 TH/s",
    power: "3472W",
    algorithm: "SHA-256",
    images: JSON.stringify([
      "/images/products/whatsminer-m30s-1.jpg",
      "/images/products/whatsminer-m30s-2.jpg"
    ]),
    featured: false,
    stock: 18
  },
  {
    name: "Bitmain Antminer L7",
    slug: "bitmain-antminer-l7",
    price: 7999,
    description: "Najvýkonnejší Litecoin miner na trhu. 9.5 GH/s pri spotrebe 3425W. Ideálny pre ťažbu Litecoin a Dogecoin (merged mining).",
    cooling: "Air",
    type: "ASIC",
    category: "Litecoin",
    hashrate: "9.5 GH/s",
    power: "3425W",
    algorithm: "Scrypt",
    images: JSON.stringify([
      "/images/products/antminer-l7-1.jpg",
      "/images/products/antminer-l7-2.jpg"
    ]),
    featured: true,
    stock: 10
  },
  {
    name: "Goldshell KD6",
    slug: "goldshell-kd6",
    price: 3999,
    description: "Kompaktný a efektívny Kadena miner. 29.2 TH/s pri nízkej spotrebe 2630W. Tichá prevádzka vhodná aj do domácností.",
    cooling: "Air",
    type: "ASIC",
    category: "Kadena",
    hashrate: "29.2 TH/s",
    power: "2630W",
    algorithm: "Blake2S",
    images: JSON.stringify([
      "/images/products/goldshell-kd6-1.jpg"
    ]),
    featured: false,
    stock: 8
  },
  {
    name: "Canaan A1166",
    slug: "canaan-a1166",
    price: 3499,
    description: "Cenovo dostupný Bitcoin miner pre začiatočníkov. 68 TH/s pri spotrebe 3196W. Jednoduchá inštalácia a údržba.",
    cooling: "Air",
    type: "ASIC",
    category: "Bitcoin",
    hashrate: "68 TH/s",
    power: "3196W",
    algorithm: "SHA-256",
    images: JSON.stringify([
      "/images/products/canaan-a1166-1.jpg"
    ]),
    featured: false,
    stock: 22
  },
  {
    name: "Bitmain Antminer Z15",
    slug: "bitmain-antminer-z15",
    price: 5499,
    description: "Profesionálny Zcash miner. 420 KSol/s pri spotrebe 1510W. Výborná energetická účinnosť pre dlhodobú ziskovosť.",
    cooling: "Air",
    type: "ASIC",
    category: "Zcash",
    hashrate: "420 KSol/s",
    power: "1510W",
    algorithm: "Equihash",
    images: JSON.stringify([
      "/images/products/antminer-z15-1.jpg",
      "/images/products/antminer-z15-2.jpg"
    ]),
    featured: false,
    stock: 14
  },
  {
    name: "Ebang Ebit E12+",
    slug: "ebang-ebit-e12-plus",
    price: 2999,
    description: "Cenovo výhodný Bitcoin miner. 50 TH/s pri spotrebe 2500W. Dobrá voľba pre začínajúcich minerov s obmedzeným rozpočtom.",
    cooling: "Air",
    type: "ASIC",
    category: "Bitcoin",
    hashrate: "50 TH/s",
    power: "2500W",
    algorithm: "SHA-256",
    images: JSON.stringify([
      "/images/products/ebang-e12-1.jpg"
    ]),
    featured: false,
    stock: 30
  }
]

async function main() {
  console.log('Začínam seed databázy...')

  // Vytvorenie admin používateľa
  const adminPassword = await bcrypt.hash('admin123', 10)
  const admin = await prisma.user.upsert({
    where: { email: 'admin@cryps.sk' },
    update: {},
    create: {
      email: 'admin@cryps.sk',
      username: 'admin',
      name: 'Admin User',
      password: adminPassword,
      role: 'admin',
      phone: '+421 900 000 000',
      address: 'Hlavná 1',
      city: 'Bratislava',
      zipCode: '81101',
      country: 'Slovensko'
    }
  })

  console.log('Admin používateľ vytvorený:', admin.email)

  // Vytvorenie testovacieho používateľa
  const userPassword = await bcrypt.hash('user123', 10)
  const user = await prisma.user.upsert({
    where: { email: 'user@cryps.sk' },
    update: {},
    create: {
      email: 'user@cryps.sk',
      username: 'testuser',
      name: 'Test User',
      password: userPassword,
      role: 'user',
      phone: '+421 900 111 111',
      address: 'Testovacia 10',
      city: 'Košice',
      zipCode: '04001',
      country: 'Slovensko'
    }
  })

  console.log('Test používateľ vytvorený:', user.email)

  // Vytvorenie produktov
  for (const product of products) {
    await prisma.product.upsert({
      where: { slug: product.slug },
      update: {},
      create: product
    })
    console.log(`Produkt vytvorený: ${product.name}`)
  }

  console.log('Seed dokončený!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
