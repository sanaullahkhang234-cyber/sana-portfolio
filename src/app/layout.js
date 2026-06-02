import "./globals.css";

export const metadata = {
  title: "Sana Ullah | Frontend Developer & Vibe Coder",

  description:
    "Sana Ullah is a frontend developer and UI-focused web creator building modern, responsive, and high-performance websites using React and Next.js.",

  keywords: [
    "Sana Ullah",
    "Frontend Developer Pakistan",
    "React Developer",
    "Next.js Portfolio",
    "UI/UX Developer",
    "Freelance Web Developer",
    "Modern Web Design",
    "Vibe Coder"
  ],

  authors: [{ name: "Sana Ullah" }],
  creator: "Sana Ullah",

  openGraph: {
    title: "Sana Ullah | Frontend Developer",
    description:
      "Modern web experiences built with React, Next.js and clean UI design.",
    url: "https://your-vercel-link.vercel.app",
    siteName: "Sana Portfolio",
    images: [
      {
        url: "/profile-og.png",
        width: 1200,
        height: 630
      }
    ],
    locale: "en_US",
    type: "website"
  },

  twitter: {
    card: "summary_large_image",
    title: "Sana Ullah | Frontend Developer",
    description:
      "Modern web experiences built with React and Next.js",
    images: ["/profile-og.png"]
  },

  alternates: {
    canonical: "https://sana-portfolio-five.vercel.app/"
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}