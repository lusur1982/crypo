import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { ThemeToggle } from "@/components/theme-toggle";

const inter = Inter({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Crypo - Premium Cryptocurrency Mining Hardware",
  description: "Shop the best cryptocurrency miners including ASIC and GPU miners for Bitcoin, Ethereum, and more. Industry-leading hashrates and efficiency.",
  keywords: "cryptocurrency, mining, ASIC, GPU, Bitcoin, Ethereum, miners",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <Providers>
          <div className="relative flex min-h-screen flex-col">
            <Navigation />
            <main className="flex-1">{children}</main>
            <Footer />
            <ThemeToggle />
          </div>
        </Providers>
      </body>
    </html>
  );
}
