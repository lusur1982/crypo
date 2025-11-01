export const metadata = {
  title: "About Us | Crypo",
  description: "Learn more about Crypo, your trusted partner in cryptocurrency mining hardware.",
}

export default function AboutPage() {
  return (
    <div className="container py-12">
      <div className="max-w-4xl mx-auto space-y-12">
        <div className="text-center space-y-4">
          <h1 className="text-5xl font-bold">About Crypo</h1>
          <p className="text-xl text-muted-foreground">
            Your trusted partner in cryptocurrency mining hardware
          </p>
        </div>

        <div className="prose prose-lg dark:prose-invert max-w-none space-y-8">
          <section>
            <h2 className="text-3xl font-bold mb-4">Our Story</h2>
            <p className="text-muted-foreground leading-relaxed">
              Founded in 2020, Crypo has established itself as a leading provider of cryptocurrency mining hardware. 
              We specialize in offering premium ASIC and GPU miners from renowned manufacturers like Bitmain, MicroBT, 
              and Canaan. Our mission is to make cryptocurrency mining accessible to everyone, from hobbyists to 
              large-scale mining operations.
            </p>
          </section>

          <section>
            <h2 className="text-3xl font-bold mb-4">What We Do</h2>
            <p className="text-muted-foreground leading-relaxed">
              We source and supply top-tier mining hardware directly from manufacturers, ensuring authenticity and 
              competitive pricing. Our extensive product catalog includes miners for Bitcoin, Ethereum, Litecoin, 
              and other major cryptocurrencies. We also provide comprehensive support, from helping you choose the 
              right equipment to post-purchase technical assistance.
            </p>
          </section>

          <section>
            <h2 className="text-3xl font-bold mb-4">Why Choose Us</h2>
            <div className="grid gap-6 md:grid-cols-2">
              <div className="border rounded-lg p-6">
                <h3 className="text-xl font-semibold mb-2">Authentic Products</h3>
                <p className="text-muted-foreground">
                  All our miners come directly from authorized manufacturers with full warranty coverage.
                </p>
              </div>
              <div className="border rounded-lg p-6">
                <h3 className="text-xl font-semibold mb-2">Competitive Pricing</h3>
                <p className="text-muted-foreground">
                  We offer some of the best prices in the market without compromising on quality.
                </p>
              </div>
              <div className="border rounded-lg p-6">
                <h3 className="text-xl font-semibold mb-2">Expert Support</h3>
                <p className="text-muted-foreground">
                  Our team of mining experts is available 24/7 to assist with any questions or issues.
                </p>
              </div>
              <div className="border rounded-lg p-6">
                <h3 className="text-xl font-semibold mb-2">Fast Shipping</h3>
                <p className="text-muted-foreground">
                  Quick processing and shipping to get your miners up and running as soon as possible.
                </p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-3xl font-bold mb-4">Our Commitment</h2>
            <p className="text-muted-foreground leading-relaxed">
              At Crypo, we are committed to transparency, customer satisfaction, and staying at the forefront of 
              mining technology. We continuously update our inventory with the latest and most efficient mining 
              hardware to ensure our customers always have access to cutting-edge equipment.
            </p>
          </section>
        </div>
      </div>
    </div>
  )
}
