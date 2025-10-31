import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL('https://cryps.sk'),
  title: {
    default: "Cryps - Profesionálny predaj crypto minerov | ASIC a GPU mineri",
    template: "%s | Cryps"
  },
  description: "Najlepší výber ASIC a GPU minerov pre Bitcoin, Ethereum, Litecoin a ďalšie kryptomeny. Kvalitné zariadenia s 24 mesiacmi záruky a 24/7 technickou podporou. Doprava zadarmo nad 500€.",
  keywords: [
    "crypto miner",
    "ASIC miner",
    "Bitcoin miner",
    "Ethereum miner",
    "GPU miner",
    "ťažba kryptomien",
    "mining hardware",
    "Bitmain",
    "Antminer",
    "Whatsminer",
    "crypto mining Slovensko"
  ],
  authors: [{ name: "Cryps" }],
  creator: "Cryps",
  publisher: "Cryps",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'sk_SK',
    url: 'https://cryps.sk',
    title: 'Cryps - Profesionálny predaj crypto minerov',
    description: 'Najlepší výber ASIC a GPU minerov s 24 mesiacmi záruky. Doprava zadarmo nad 500€. Technická podpora 24/7.',
    siteName: 'Cryps',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Cryps - Profesionálny predaj crypto minerov',
    description: 'Najlepší výber ASIC a GPU minerov s 24 mesiacmi záruky.',
  },
  verification: {
    google: 'google-site-verification-code',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="sk" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
