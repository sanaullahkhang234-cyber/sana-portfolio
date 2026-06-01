"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import { ExternalLink, Star } from "lucide-react";
import { GithubIcon } from "@/components/SocialIcons";
import { projects } from "@/data/projects";
import { cn } from "@/utils/cn";

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("All");

  const categories = useMemo(() => ["All", ...new Set(projects.map(p => p.category))], []);
  const filtered   = useMemo(() => activeFilter === "All" ? projects : projects.filter(p => p.category === activeFilter), [activeFilter]);

  return (
    <section id="projects" className="py-16 md:py-24 bg-white dark:bg-[#0a0a0f]" aria-label="Projects section">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">

        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-50 dark:bg-orange-500/10 border border-orange-200 dark:border-orange-500/25 text-orange-700 dark:text-orange-400 text-xs font-bold uppercase tracking-wider mb-4">
            Portfolio
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-slate-800 dark:text-[#f0f0f5] mb-3">
            My <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-slate-500 dark:text-[#b0b0c0] max-w-lg mx-auto">Things I&apos;ve built with passion and good vibes</p>
          <div className="section-divider" />
        </div>

        {/* Filter tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10" role="tablist">
          {categories.map(cat => (
            <button key={cat} role="tab" aria-selected={activeFilter === cat} onClick={() => setActiveFilter(cat)}
              className={cn("px-5 py-2 rounded-full text-sm font-bold transition-all duration-200",
                activeFilter === cat
                  ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg shadow-blue-500/25 scale-105"
                  : "bg-white dark:bg-[#12121a] text-slate-600 dark:text-[#b0b0c0] border border-slate-200 dark:border-[#2a2a3a] hover:border-blue-400 dark:hover:border-blue-500/50 hover:text-blue-600 dark:hover:text-blue-400")}>
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {filtered.map(project => <ProjectCard key={project.id} project={project} />)}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-20 text-slate-400 dark:text-[#707080]">No projects in this category yet.</div>
        )}
      </div>
    </section>
  );
}

function ProjectCard({ project }) {
  return (
    <article className={cn(
      "group rounded-2xl overflow-hidden bg-white dark:bg-[#12121a] border border-slate-200 dark:border-[#2a2a3a] hover:border-blue-400/50 dark:hover:border-blue-500/40 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-blue-500/10 flex flex-col",
      project.featured && "md:col-span-2"
    )}>
      {/* Image */}
      <div className={cn("relative overflow-hidden bg-gradient-to-br from-blue-600/15 to-purple-600/15 dark:from-blue-900/25 dark:to-purple-900/25", project.featured ? "h-56 md:h-64" : "h-48")}>
        <Image src={project.image} alt={`${project.title} screenshot`} fill
          className="object-cover group-hover:scale-105 transition-transform duration-700"
          sizes={project.featured ? "100vw" : "(max-width:768px) 100vw, 576px"}
          onError={e => { e.currentTarget.style.display = "none"; }} />
        {/* Fallback */}
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-6xl opacity-40" aria-hidden="true">🚀</span>
        </div>
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {project.featured && (
          <div className="absolute top-3 left-3 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gradient-to-r from-yellow-500 to-orange-500 text-white text-xs font-bold shadow-lg">
            <Star size={11} fill="currentColor" /> Featured
          </div>
        )}
        <div className="absolute top-3 right-3 px-3 py-1 rounded-full bg-black/50 backdrop-blur-sm text-white text-xs font-semibold border border-white/10">
          {project.category}
        </div>
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-1">
        <h3 className="text-xl font-black text-slate-800 dark:text-[#f0f0f5] mb-2">{project.title}</h3>
        <p className="text-sm text-slate-500 dark:text-[#b0b0c0] leading-relaxed mb-4 flex-1">{project.description}</p>

        {/* Tech pills */}
        <div className="flex flex-wrap gap-2 mb-5">
          {project.technologies.map(tech => (
            <span key={tech} className="px-2.5 py-1 rounded-full bg-blue-50 dark:bg-blue-500/10 text-blue-700 dark:text-blue-300 text-xs font-bold border border-blue-200/50 dark:border-blue-500/20 font-mono">
              {tech}
            </span>
          ))}
        </div>

        {/* Buttons */}
        <div className="flex gap-3 mt-auto">
          {project.githubUrl && (
            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-[#1a1a26] text-slate-700 dark:text-[#e0e0f0] text-sm font-bold border border-slate-200 dark:border-[#2a2a3a] hover:border-blue-400 dark:hover:border-blue-500/50 hover:bg-blue-50 dark:hover:bg-blue-500/10 transition-all duration-200"
              aria-label={`${project.title} on GitHub`}>
              <GithubIcon size={15} /> GitHub
            </a>
          )}
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white text-sm font-bold shadow-md shadow-blue-500/20 hover:shadow-blue-500/40 hover:scale-105 transition-all duration-200"
              aria-label={`${project.title} live demo`}>
              <ExternalLink size={15} /> Live Demo
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
