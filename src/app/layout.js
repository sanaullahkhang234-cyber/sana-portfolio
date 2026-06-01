import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import ThemeProvider from "@/components/ThemeProvider";
import { profile } from "@/data/profile";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://your-domain.vercel.app"),
  title: `${profile.name} – ${profile.title[0]}`,
  description: profile.about.slice(0, 150),
  keywords: ["developer", "portfolio", "full-stack", "react", "next.js"],
  authors: [{ name: profile.name }],
  openGraph: {
    title: `${profile.name} – ${profile.title[0]}`,
    description: profile.about.slice(0, 150),
    images: [{ url: profile.profileImage }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} – ${profile.title[0]}`,
    description: profile.about.slice(0, 150),
    images: [profile.profileImage],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen antialiased">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
