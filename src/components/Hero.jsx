"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Mail, ChevronDown, Download, ArrowRight, Code2, Sparkles, Zap, Star } from "lucide-react";
import { GithubIcon, LinkedinIcon, TwitterIcon } from "@/components/SocialIcons";
import { profile } from "@/data/profile";

const ICON_MAP = { github: GithubIcon, linkedin: LinkedinIcon, twitter: TwitterIcon, mail: Mail };

const STATS = [
  { icon: "🚀", value: "20+", label: "Projects" },
  { icon: "☕", value: "300+", label: "Coffees" },
  { icon: "⭐", value: "500+", label: "Commits" },
  { icon: "🎯", value: "100%", label: "Passion" },
];

export default function Hero() {
  const [displayText, setDisplayText] = useState("");
  const [titleIndex,  setTitleIndex]  = useState(0);
  const [charIndex,   setCharIndex]   = useState(0);
  const [isDeleting,  setIsDeleting]  = useState(false);
  const [imgError,    setImgError]    = useState(false);

  useEffect(() => {
    const titles  = Array.isArray(profile.title) ? profile.title : [profile.title];
    const current = titles[titleIndex];
    const speed   = isDeleting ? 40 : 90;
    const t = setTimeout(() => {
      if (!isDeleting) {
        setDisplayText(current.slice(0, charIndex + 1));
        if (charIndex + 1 === current.length) setTimeout(() => setIsDeleting(true), 2200);
        else setCharIndex(c => c + 1);
      } else {
        setDisplayText(current.slice(0, charIndex - 1));
        if (charIndex - 1 === 0) {
          setIsDeleting(false);
          setTitleIndex(i => (i + 1) % titles.length);
          setCharIndex(0);
        } else setCharIndex(c => c - 1);
      }
    }, speed);
    return () => clearTimeout(t);
  }, [charIndex, isDeleting, titleIndex]);

  const scrollTo = id => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section id="hero" className="relative min-h-screen flex flex-col justify-center overflow-hidden" aria-label="Hero section">

      {/* ── Rich animated background ── */}
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-blue-50/20 to-purple-50/20 dark:from-[#0a0a0f] dark:via-[#0d0d18] dark:to-[#0a0a0f]" />
        {/* Large orbs */}
        <div className="orb   absolute -top-32 -left-32  w-[600px] h-[600px] rounded-full bg-blue-500/8   dark:bg-blue-600/12  blur-3xl" />
        <div className="orb-2 absolute -bottom-32 -right-32 w-[500px] h-[500px] rounded-full bg-purple-500/8 dark:bg-purple-600/12 blur-3xl" />
        <div className="orb-3 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-cyan-500/5 dark:bg-cyan-500/8 blur-3xl" />
        {/* Grid pattern */}
        <div className="absolute inset-0 opacity-[0.015] dark:opacity-[0.04]"
          style={{ backgroundImage: "linear-gradient(#2563eb 1px,transparent 1px),linear-gradient(90deg,#2563eb 1px,transparent 1px)", backgroundSize: "60px 60px" }} />
        {/* Floating decorative icons */}
        <div className="hidden lg:block absolute top-24 right-16 text-blue-500/20 dark:text-blue-400/15 animate-spin-slow">
          <Code2 size={48} />
        </div>
        <div className="hidden lg:block absolute bottom-32 left-16 text-purple-500/20 dark:text-purple-400/15 animate-spin-slow" style={{animationDirection:"reverse"}}>
          <Sparkles size={40} />
        </div>
        <div className="hidden lg:block absolute top-1/2 right-8 text-cyan-500/15 dark:text-cyan-400/10">
          <Zap size={32} />
        </div>
      </div>

      {/* ── Main content ── */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 w-full pt-24 pb-12">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">

          {/* ── LEFT: Image ── */}
          <div className="flex-shrink-0 animate-scale-in">
            <div className="relative group">
              {/* Spinning gradient ring */}
              <div className="absolute -inset-3 rounded-3xl bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-500 opacity-70 blur-sm group-hover:opacity-100 transition-opacity duration-500 animate-spin-slow" aria-hidden="true" />
              {/* Image */}
              <div className="relative w-72 h-80 lg:w-80 lg:h-96 rounded-3xl overflow-hidden border-2 border-white/50 dark:border-white/10 shadow-2xl">
                {imgError ? (
                  <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-600 to-purple-600 text-white text-8xl font-black">
                    {profile.name.charAt(0)}
                  </div>
                ) : (
                  <Image src={profile.profileImage} alt={`${profile.name}`} fill priority className="object-cover" sizes="(max-width:1024px) 288px, 320px" onError={() => setImgError(true)} />
                )}
                {/* Overlay shimmer */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
              </div>

              {/* Available badge */}
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap bg-white dark:bg-[#12121a] border border-slate-200 dark:border-[#2a2a3a] rounded-full px-5 py-2 shadow-xl flex items-center gap-2 z-10">
                <span className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse" />
                <span className="text-xs font-bold text-slate-700 dark:text-[#f0f0f5]">Available for hire</span>
              </div>

              {/* Floating skill badge */}
              <div className="absolute -top-3 -right-3 bg-gradient-to-br from-blue-600 to-purple-600 text-white rounded-2xl px-3 py-2 shadow-lg text-xs font-bold flex items-center gap-1.5">
                <Star size={12} fill="currentColor" /> Vibe Coder
              </div>
            </div>
          </div>

          {/* ── RIGHT: Text ── */}
          <div className="flex-1 flex flex-col items-center lg:items-start text-center lg:text-left gap-5">

            {/* Greeting pill */}
            <div className="animate-fade-up inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 dark:bg-blue-500/10 border border-blue-200 dark:border-blue-500/25 text-blue-700 dark:text-blue-400 text-sm font-semibold">
              <span className="text-base">👋</span> Hey there, I&apos;m
            </div>

            {/* Name */}
            <h1 className="animate-fade-up delay-100 text-5xl md:text-6xl lg:text-7xl font-black leading-[1.05] tracking-tight">
              <span className="gradient-text">{profile.name}</span>
            </h1>

            {/* Typewriter */}
            <div className="animate-fade-up delay-200 flex items-center gap-2 text-xl md:text-2xl font-bold text-slate-600 dark:text-[#e0e0f0] h-9" aria-live="polite">
              <span className="text-blue-500 dark:text-blue-400">&gt;</span>
              <span>{displayText}</span>
              <span className="typewriter-cursor" aria-hidden="true" />
            </div>

            {/* Tagline */}
            <p className="animate-fade-up delay-300 text-base md:text-lg text-slate-500 dark:text-[#b0b0c0] max-w-lg leading-relaxed">
              {profile.tagline}
            </p>

            {/* CTAs */}
            <div className="animate-fade-up delay-400 flex flex-wrap gap-3">
              <button onClick={() => scrollTo("contact")}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold text-sm shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 hover:scale-105 transition-all duration-200">
                Hire Me <ArrowRight size={16} />
              </button>
              <a href={profile.resumeLink} download
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border-2 border-slate-300 dark:border-[#2a2a3a] text-slate-700 dark:text-[#e0e0f0] font-bold text-sm hover:border-blue-500 dark:hover:border-blue-400 hover:text-blue-600 dark:hover:text-blue-400 hover:scale-105 transition-all duration-200 bg-white/50 dark:bg-[#12121a]/50">
                <Download size={16} /> Resume
              </a>
            </div>

            {/* Social icons */}
            <div className="animate-fade-up delay-500 flex items-center gap-3" role="list" aria-label="Social links">
              {profile.socialLinks.map(({ platform, url, icon }) => {
                const Icon = ICON_MAP[icon] || Mail;
                return (
                  <a key={platform} href={url} target="_blank" rel="noopener noreferrer" role="listitem" aria-label={`Visit ${platform}`}
                    className="w-10 h-10 rounded-xl flex items-center justify-center border border-slate-200 dark:border-[#2a2a3a] bg-white dark:bg-[#12121a] text-slate-500 dark:text-[#b0b0c0] hover:text-blue-600 dark:hover:text-blue-400 hover:border-blue-400 dark:hover:border-blue-500 hover:scale-110 hover:-translate-y-1 transition-all duration-200 shadow-sm">
                    <Icon size={17} aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* ── Stats row ── */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 animate-fade-up delay-600">
          {STATS.map(({ icon, value, label }) => (
            <div key={label} className="card gradient-border rounded-2xl p-5 text-center group cursor-default">
              <div className="text-2xl mb-2">{icon}</div>
              <div className="text-2xl font-black gradient-text">{value}</div>
              <div className="text-xs text-slate-500 dark:text-[#707080] font-medium mt-1">{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="flex justify-center pb-8">
        <button onClick={() => scrollTo("about")} className="animate-bounce-y text-slate-400 dark:text-[#707080] hover:text-blue-500 transition-colors" aria-label="Scroll down">
          <ChevronDown size={28} />
        </button>
      </div>
    </section>
  );
}
