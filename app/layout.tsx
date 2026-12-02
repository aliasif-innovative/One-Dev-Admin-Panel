import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-outfit",
});

export const metadata: Metadata = {
  title: "One Developers — Admin Panel",
  description:
    "Website CMS Admin Panel for One Developers content, projects, media, SEO & enquiries.",
  icons: {
    icon: "/favicon.png",
    shortcut: "/favicon.png",
    apple: "/favicon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable} dark`}>
      <body className="min-h-screen bg-[#112226] font-[family-name:var(--font-outfit)] text-[#ede8e0] antialiased">
        {children}
      </body>
    </html>
  );
}
