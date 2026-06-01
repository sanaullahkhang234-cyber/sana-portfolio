/**
 * @fileoverview Single source of truth for all developer profile data.
 * Edit this file to update any personal or professional information across the site.
 */

export const profile = {
  name: "Sana Ullah",
  title: ["Vibe Coder", "Creative Builder", "UI/UX Enthusiast", "Web Explorer"],
  tagline: "I turn ideas into reality with code, creativity, and good vibes only.",
  about:
    "I'm a vibe coder — I build things because I love the craft, not just the job title. I experiment with React, Next.js, and modern web tools to create cool, beautiful, and fun experiences. I learn by doing, ship fast, and always follow the vibe wherever it leads.",
  profileImage: "/profile.png",   /* Hero section — circular photo  */
  aboutImage:   "/about.png",   /* About section — replace with a different photo if you want */
  resumeLink: "/resume.pdf",
  email: "sanaullah@example.com",
  location: "Pakistan",

  stats: [
    { label: "Projects Shipped", value: 20 },
    { label: "Ideas Explored",   value: 50 },
    { label: "Cups of Coffee",   value: 300 },
    { label: "GitHub Commits",   value: 500 },
  ],

  skills: [
    {
      category: "Frontend",
      icon: "🎨",
      items: [
        { name: "React",         level: 85 },
        { name: "Next.js",       level: 80 },
        { name: "Tailwind CSS",  level: 90 },
        { name: "HTML & CSS",    level: 95 },
        { name: "JavaScript",    level: 82 },
      ],
    },
    {
      category: "Vibe Stack",
      icon: "✨",
      items: [
        { name: "Framer Motion", level: 78 },
        { name: "GSAP",          level: 65 },
        { name: "Three.js",      level: 55 },
        { name: "Figma",         level: 80 },
        { name: "Spline",        level: 60 },
      ],
    },
    {
      category: "Tools",
      icon: "🛠️",
      items: [
        { name: "VS Code",       level: 95 },
        { name: "Git & GitHub",  level: 85 },
        { name: "Vercel",        level: 90 },
        { name: "Cursor AI",     level: 88 },
        { name: "ChatGPT / AI",  level: 92 },
      ],
    },
    {
      category: "Exploring",
      icon: "🚀",
      items: [
        { name: "Node.js",       level: 60 },
        { name: "Supabase",      level: 65 },
        { name: "TypeScript",    level: 55 },
        { name: "React Native",  level: 50 },
        { name: "WebGL",         level: 40 },
      ],
    },
  ],

  services: [
    {
      icon: "🎨",
      title: "UI Design & Build",
      description:
        "Turning Figma designs or raw ideas into beautiful, responsive websites with smooth animations and great vibes.",
    },
    {
      icon: "✨",
      title: "Landing Pages",
      description:
        "Fast, stunning landing pages that convert — built with Next.js and Tailwind CSS, deployed in hours not days.",
    },
    {
      icon: "🌀",
      title: "Creative Animations",
      description:
        "Adding life to interfaces with Framer Motion, GSAP, and CSS animations that make users go wow.",
    },
    {
      icon: "🤖",
      title: "AI-Assisted Dev",
      description:
        "Leveraging AI tools like Cursor and ChatGPT to build faster, smarter, and ship more with less friction.",
    },
  ],

  experience: [
    {
      role: "Vibe Coder & Builder",
      company: "Self-Employed / Freelance",
      period: "2023 – Present",
      description:
        "Building personal projects, client landing pages, and experimental UIs. Shipping fast, learning faster, and always chasing the next cool idea.",
      current: true,
    },
    {
      role: "Frontend Learner",
      company: "Self-Taught",
      period: "2022 – 2023",
      description:
        "Went deep on React, Tailwind CSS, and Next.js through YouTube, docs, and building real projects. Completed 10+ personal projects from scratch.",
      current: false,
    },
    {
      role: "Web Design Enthusiast",
      company: "Personal Projects",
      period: "2021 – 2022",
      description:
        "Started the journey with HTML, CSS, and vanilla JavaScript. Built portfolio sites, clone projects, and fell in love with the creative side of the web.",
      current: false,
    },
    {
      role: "Student",
      company: "University / College",
      period: "2020 – Present",
      description:
        "Studying while building. Combining formal education with self-driven learning to grow as a developer and creative technologist.",
      current: false,
    },
  ],

  socialLinks: [
    {
      platform: "GitHub",
      url: "#",
      icon: "github",
    },
    {
      platform: "LinkedIn",
      url: "https://linkedin.com",
      icon: "linkedin",
    },
    {
      platform: "Twitter",
      url: "https://twitter.com",
      icon: "twitter",
    },
    {
      platform: "Email",
      url: "mailto:sanaullah@example.com",
      icon: "mail",
    },
  ],
};
