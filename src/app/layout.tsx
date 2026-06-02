import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

const cormorant = Cormorant_Garamond({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "J Bar at Colt | Hartford, CT",
  description:
    "J Bar at Colt — Hartford's cozy neighborhood bar and premier event venue. Eat. Drink. Have Fun at 140 Huyshope Ave and 1 Sequassen St.",
  openGraph: {
    title: "J Bar at Colt | Hartford, CT",
    description: "Neighborhood bar, private dining, and signature events inside Hartford's historic Colt Complex.",
    url: "https://jbaratcolt.com",
    siteName: "J Bar at Colt",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${inter.variable}`}>
      <body className="min-h-screen flex flex-col">
        <Nav />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
