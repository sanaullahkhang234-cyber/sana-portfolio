/**
 * @fileoverview Project data. Add a new object here to show a new project card.
 * No component changes needed — the Projects section reads this automatically.
 */

export const projects = [
  {
    id: 1,
    title: "Vibe Portfolio",
    description:
      "This portfolio itself — built with Next.js, Tailwind CSS, and Framer Motion. Dark mode, smooth animations, and a clean design that reflects the vibe coder aesthetic.",
    image: "/images/project1.jpg",
    technologies: ["Next.js", "Tailwind CSS", "Framer Motion", "EmailJS"],
    githubUrl: "https://github.com",
    liveUrl: "https://example.com",
    featured: true,
    category: "Landing Page",
  },
  {
    id: 2,
    title: "Animated Landing Page",
    description:
      "A creative product landing page with scroll-triggered animations, gradient backgrounds, and a bold visual identity. Pure vibes.",
    image: "/images/project2.jpg",
    technologies: ["React", "GSAP", "Tailwind CSS", "Vercel"],
    githubUrl: "https://github.com",
    liveUrl: "https://example.com",
    featured: false,
    category: "Landing Page",
  },
  {
    id: 3,
    title: "AI Chat UI",
    description:
      "A sleek ChatGPT-style UI clone built to practice React state management and real-time streaming UI patterns. Looks great, feels smooth.",
    image: "/images/project3.jpg",
    technologies: ["React", "Tailwind CSS", "OpenAI API", "Next.js"],
    githubUrl: "https://github.com",
    liveUrl: "https://example.com",
    featured: false,
    category: "Web App",
  },
  {
    id: 4,
    title: "3D Hero Section",
    description:
      "An experimental hero section using Three.js and Spline for an interactive 3D background. Just vibing with WebGL.",
    image: "/images/project4.jpg",
    technologies: ["Three.js", "Spline", "React", "CSS"],
    githubUrl: "https://github.com",
    liveUrl: null,
    featured: false,
    category: "Experiment",
  },
  {
    id: 5,
    title: "Link in Bio Page",
    description:
      "A minimal, aesthetic link-in-bio page with smooth hover effects and a dark glassmorphism design. Built and deployed in under 2 hours.",
    image: "/images/project5.jpg",
    technologies: ["HTML", "CSS", "JavaScript", "Vercel"],
    githubUrl: "https://github.com",
    liveUrl: "https://example.com",
    featured: false,
    category: "Landing Page",
  },
  {
    id: 6,
    title: "Weather Vibe App",
    description:
      "A weather app that changes its entire color palette and mood based on the current weather. Sunny = warm vibes. Rainy = lo-fi aesthetic.",
    image: "/images/project6.jpg",
    technologies: ["React", "OpenWeatherMap API", "Tailwind CSS", "Framer Motion"],
    githubUrl: "https://github.com",
    liveUrl: "https://example.com",
    featured: false,
    category: "Web App",
  },
];
