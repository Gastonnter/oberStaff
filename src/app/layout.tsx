import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  variable: "--font-poppins", 
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://oberstaff.com"),
  title: "Oberstaff - Hire Top Remote Talent from South America | Save 70% on Staff Costs",
  description: "Connect with highly skilled remote professionals from South America. Save up to 70% on staff costs while accessing vetted talent with aligned time zones. Get legal protection, flexibility, and ongoing support.",
  keywords: "remote staff, south america talent, remote hiring, cost savings, vetted professionals, remote work, outsourcing, latin america",
  authors: [{ name: "Oberstaff" }],
  creator: "Oberstaff",
  publisher: "Oberstaff",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://oberstaff.com",
    siteName: "Oberstaff",
    title: "Oberstaff - Hire Top Remote Talent from South America",
    description: "Save up to 70% on staff costs while accessing highly skilled remote professionals from South America. Legal protection, flexibility, and vetted talent included.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Oberstaff - Remote Talent Platform",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Oberstaff - Hire Top Remote Talent from South America",
    description: "Save up to 70% on staff costs with vetted South American professionals",
    images: ["/twitter-image.jpg"],
    creator: "@oberstaff",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${poppins.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
