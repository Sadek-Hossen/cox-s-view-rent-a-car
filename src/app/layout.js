import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import PageHeader from "./(auth)/header/page";
import FooterPage from "./(auth)/footer/page";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: {
    default: "Rent A Car Cox's Bazar",
    template: "%s | Rent A Car Cox's Bazar",
  },
  description: "Cox's View Rent A Car – Best car rental service in Cox's Bazar",
  keywords: [
    "Rent a car Cox's Bazar",
    "Car rental Cox's Bazar",
    "Cox's View Rent A Car",
    "Car hire Bangladesh",
  ],
  metadataBase: new URL("https://cox-s-view-rent-a-car.vercel.app"),

  openGraph: {
    title: "Rent A Car Cox's Bazar",
    description: "Best car rental service in Cox's Bazar",
    url: "https://cox-s-view-rent-a-car.vercel.app",
    siteName: "Cox's View Rent A Car",
    images: [
      {
        url: "/og-image.jpg", // public/og-image.jpg
        width: 1200,
        height: 630,
        alt: "Rent A Car Cox's Bazar",
      },
    ],
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Rent A Car Cox's Bazar",
    description: "Best car rental service in Cox's Bazar",
    images: ["/og-image.jpg"],
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <PageHeader />
        {children}
        <FooterPage />
      </body>
    </html>
  );
}
