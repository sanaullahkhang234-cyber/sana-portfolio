"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { MapPin, Mail, ArrowRight, Heart, Coffee, Code, Rocket } from "lucide-react";
import { profile } from "@/data/profile";

function StatCounter({ icon, value, label }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);
  const isPercent = String(value).includes("%");
  const numVal = parseInt(String(value));

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true;
        const duration = 2000;
        const start = performance.now();
        const tick = now => {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setCount(Math.round(eased * numVal));
          if (progress < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }
    }, { threshold: 0.5 });
    observer.observe(el);
    return () => observer.disconnect();
  }, [numVal]);

  return (
    <div ref={ref} className="flex flex-col items-center justify-center p-6 text-center group">
      <div className="text-2xl mb-2">{icon}</div>
      <div className="text-3xl md:text-4xl font-black gradient-text leading-none">
        {count}{isPercent ? "%" : "+"}
      </div>
      <div className="text-xs text-slate-500 dark:text-[#707080] font-medium mt-2">{label}</div>
    </div>
  );
}

const WHAT_I_DO = [
  { icon: <Code size={18} />,   title: "Build",   desc: "Beautiful, fast web apps" },
  { icon: <Heart size={18} />,  title: "Design",  desc: "Clean, modern interfaces" },
  { icon: <Rocket size={18} />, title: "Ship",    desc: "Fast & with good vibes" },
  { icon: <Coffee size={18} />, title: "Learn",   desc: "Every single day" },
];

export default function About() {
  const [imgError, setImgError] = useState(false);
  const scrollToContact = () => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });

  return (
    <section id="about" className="py-16 md:py-24 bg-slate-50/80 dark:bg-[#0d0d18]" aria-label="About section">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">

        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-50 dark:bg-purple-500/10 border border-purple-200 dark:border-purple-500/25 text-purple-700 dark:text-purple-400 text-xs font-bold uppercase tracking-wider mb-4">
            About Me
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-slate-800 dark:text-[#f0f0f5] mb-3">
            Who I <span className="gradient-text">Am</span>
          </h2>
          <p className="text-slate-500 dark:text-[#b0b0c0] max-w-lg mx-auto">A vibe coder who builds things with passion</p>
          <div className="section-divider" />
        </div>

        {/* Main grid */}
        <div className="grid lg:grid-cols-2 gap-10 items-center mb-10">

          {/* Left: Image */}
          <div className="flex justify-center lg:justify-end">
            <div className="relative group">
              {/* Glow */}
              <div className="absolute -inset-3 rounded-full bg-gradient-to-br from-blue-600 to-purple-600 blur-xl opacity-40 group-hover:opacity-70 transition-opacity duration-500" aria-hidden="true" />
              {/* Circle image */}
              <div className="relative w-60 h-60 md:w-72 md:h-72 rounded-full overflow-hidden border-4 border-white dark:border-[#1a1a26] shadow-2xl">
                {imgError ? (
                  <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-600 to-purple-600 text-white text-7xl font-black">
                    {profile.name.charAt(0)}
                  </div>
                ) : (
                  <Image src={profile.aboutImage || profile.profileImage} alt={profile.name} fill priority className="object-cover object-top" sizes="288px" onError={() => setImgError(true)} />
                )}
              </div>
              {/* Badge */}
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap bg-white dark:bg-[#12121a] border border-slate-200 dark:border-[#2a2a3a] rounded-full px-5 py-2 shadow-xl flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse" />
                <span className="text-xs font-bold text-slate-700 dark:text-[#f0f0f5]">Available for hire</span>
              </div>
            </div>
          </div>

          {/* Right: Content */}
          <div className="space-y-6">
            <h3 className="text-2xl md:text-3xl font-black text-slate-800 dark:text-[#f0f0f5]">
              Hi, I&apos;m <span className="gradient-text">{profile.name.split(" ")[0]}</span> 👋
            </h3>
            <p className="text-slate-600 dark:text-[#b0b0c0] leading-relaxed text-base">{profile.about}</p>

            {/* What I do grid */}
            <div className="grid grid-cols-2 gap-3">
              {WHAT_I_DO.map(({ icon, title, desc }) => (
                <div key={title} className="flex items-start gap-3 p-3.5 rounded-xl bg-white dark:bg-[#12121a] border border-slate-200 dark:border-[#2a2a3a] hover:border-blue-400 dark:hover:border-blue-500/50 transition-colors">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-600/20 to-purple-600/20 flex items-center justify-center text-blue-600 dark:text-blue-400 shrink-0">
                    {icon}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-800 dark:text-[#e0e0f0]">{title}</p>
                    <p className="text-xs text-slate-500 dark:text-[#707080]">{desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Meta */}
            <div className="flex flex-wrap gap-4">
              <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-[#b0b0c0]">
                <MapPin size={15} className="text-blue-500" />
                {profile.location}
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Mail size={15} className="text-blue-500" />
                <a href={`mailto:${profile.email}`} className="text-slate-600 dark:text-[#b0b0c0] hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                  {profile.email}
                </a>
              </div>
            </div>

            <button onClick={scrollToContact}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold text-sm shadow-lg shadow-blue-500/25 hover:scale-105 hover:shadow-blue-500/40 transition-all duration-200">
              Let&apos;s Work Together <ArrowRight size={16} />
            </button>
          </div>
        </div>

        {/* Stats bar */}
        <div className="rounded-2xl bg-white dark:bg-[#12121a] border border-slate-200 dark:border-[#2a2a3a] shadow-sm overflow-hidden">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-y md:divide-y-0 divide-slate-100 dark:divide-[#2a2a3a]">
            {profile.stats.map((stat, i) => {
              const icons = ["🚀", "💡", "☕", "⭐"];
              return <StatCounter key={stat.label} icon={icons[i]} value={stat.value} label={stat.label} />;
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
