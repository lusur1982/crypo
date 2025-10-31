export function generateOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Cryps',
    description: 'Profesionálny predaj crypto minerov a mining zariadení',
    url: 'https://cryps.sk',
    logo: 'https://cryps.sk/logo.png',
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+421-900-000-000',
      contactType: 'Customer Service',
      availableLanguage: ['Slovak'],
      areaServed: 'SK',
    },
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Hlavná 123',
      addressLocality: 'Bratislava',
      postalCode: '811 01',
      addressCountry: 'SK',
    },
    sameAs: [
      'https://facebook.com/cryps',
      'https://twitter.com/cryps',
      'https://instagram.com/cryps',
    ],
  }
}

export function generateProductSchema(product: {
  name: string
  description: string
  imageUrl: string
  price: number
  slug: string
  brand?: string
  inStock: boolean
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description,
    image: product.imageUrl,
    brand: {
      '@type': 'Brand',
      name: product.brand || 'Various',
    },
    offers: {
      '@type': 'Offer',
      url: `https://cryps.sk/products/${product.slug}`,
      priceCurrency: 'EUR',
      price: product.price,
      availability: product.inStock
        ? 'https://schema.org/InStock'
        : 'https://schema.org/OutOfStock',
      seller: {
        '@type': 'Organization',
        name: 'Cryps',
      },
    },
  }
}

export function generateBreadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  }
}

export function generateLocalBusinessSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': 'https://cryps.sk',
    name: 'Cryps',
    description: 'Predaj profesionálnych crypto mining zariadení',
    url: 'https://cryps.sk',
    telephone: '+421-900-000-000',
    email: 'info@cryps.sk',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Hlavná 123',
      addressLocality: 'Bratislava',
      postalCode: '811 01',
      addressCountry: 'SK',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 48.1486,
      longitude: 17.1077,
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '09:00',
        closes: '18:00',
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: 'Saturday',
        opens: '10:00',
        closes: '14:00',
      },
    ],
    priceRange: '€€€',
  }
}

export function generateFAQSchema(faqs: { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  }
}
