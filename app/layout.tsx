import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});


export const metadata: Metadata = {
  metadataBase: new URL(
    "https://hisham-one.vercel.app"
  ),
  title: "Hisham & Associates — Advocates & Legal Counsel",
  description:
    "A premier chambers offering trusted legal counsel across litigation, corporate advisory and dispute resolution in India.",
  openGraph: {
    title: "Hisham & Associates — Advocates & Legal Counsel",
    description:
      "Trusted legal counsel across litigation, corporate advisory and dispute resolution.",
    siteName: "Hisham & Associates",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" 
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body>

        <main className="min-h-screen">
          {children}
        </main>
      </body>
    </html>
  );
}