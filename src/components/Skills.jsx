"use client";

import { useEffect, useRef, useState } from "react";
import { profile } from "@/data/profile";

function SkillBar({ name, level }) {
  const [width, setWidth] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setTimeout(() => setWidth(level), 150); observer.disconnect(); }
    }, { threshold: 0.3 });
    observer.observe(el);
    return () => observer.disconnect();
  }, [level]);

  const getColor = (l) => l >= 85 ? "from-green-500 to-emerald-400" : l >= 70 ? "from-blue-600 to-cyan-400" : l >= 55 ? "from-purple-600 to-violet-400" : "from-orange-500 to-amber-400";

  return (
    <div ref={ref} className="space-y-1.5">
      <div className="flex justify-between items-center">
        <span className="text-sm font-semibold text-slate-700 dark:text-[#e0e0f0]">{name}</span>
        <span className="text-xs font-bold text-slate-500 dark:text-[#707080] tabular-nums">{level}%</span>
      </div>
      <div className="h-2 rounded-full bg-slate-100 dark:bg-[#1a1a26] overflow-hidden" role="progressbar" aria-valuenow={level} aria-valuemin={0} aria-valuemax={100} aria-label={`${name}: ${level}%`}>
        <div className={`h-full rounded-full bg-gradient-to-r ${getColor(level)} transition-all duration-1000 ease-out shadow-sm`} style={{ width: `${width}%` }} />
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="py-16 md:py-24 bg-white dark:bg-[#0a0a0f]" aria-label="Skills section">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">

        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 dark:bg-blue-500/10 border border-blue-200 dark:border-blue-500/25 text-blue-700 dark:text-blue-400 text-xs font-bold uppercase tracking-wider mb-4">
            Tech Stack
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-slate-800 dark:text-[#f0f0f5] mb-3">
            My <span className="gradient-text">Skills</span>
          </h2>
          <p className="text-slate-500 dark:text-[#b0b0c0] max-w-lg mx-auto">Tools and technologies I use to bring ideas to life</p>
          <div className="section-divider" />
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-5">
          {profile.skills.map((group, i) => (
            <div key={group.category}
              className="rounded-2xl p-6 bg-white dark:bg-[#12121a] border border-slate-200 dark:border-[#2a2a3a] hover:border-blue-400/50 dark:hover:border-blue-500/40 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-blue-500/8 animate-fade-up"
              style={{ animationDelay: `${i * 100}ms` }}>
              {/* Header */}
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-100 dark:border-[#2a2a3a]">
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center text-xl shadow-md shadow-blue-500/20">
                  {group.icon}
                </div>
                <div>
                  <h3 className="font-black text-slate-800 dark:text-[#f0f0f5] text-sm">{group.category}</h3>
                  <p className="text-xs text-slate-400 dark:text-[#707080]">{group.items.length} skills</p>
                </div>
              </div>
              {/* Bars */}
              <div className="space-y-4">
                {group.items.map(skill => <SkillBar key={skill.name} name={skill.name} level={skill.level} />)}
              </div>
            </div>
          ))}
        </div>

        {/* Tech pills row */}
        <div className="mt-10 flex flex-wrap justify-center gap-2.5">
          {profile.skills.flatMap(g => g.items).map(skill => (
            <span key={skill.name}
              className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-slate-100 dark:bg-[#1a1a26] text-slate-600 dark:text-[#b0b0c0] border border-slate-200 dark:border-[#2a2a3a] hover:border-blue-400 dark:hover:border-blue-500/50 hover:text-blue-600 dark:hover:text-blue-400 transition-colors cursor-default">
              {skill.name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
