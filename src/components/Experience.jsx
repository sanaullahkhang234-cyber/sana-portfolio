"use client";

import { Briefcase, GraduationCap, Calendar } from "lucide-react";
import { profile } from "@/data/profile";

export default function Experience() {
  return (
    <section id="experience" className="py-16 md:py-24 bg-slate-50/80 dark:bg-[#0d0d18]" aria-label="Experience section">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">

        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-50 dark:bg-cyan-500/10 border border-cyan-200 dark:border-cyan-500/25 text-cyan-700 dark:text-cyan-400 text-xs font-bold uppercase tracking-wider mb-4">
            Journey
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-slate-800 dark:text-[#f0f0f5] mb-3">
            My <span className="gradient-text">Experience</span>
          </h2>
          <p className="text-slate-500 dark:text-[#b0b0c0] max-w-lg mx-auto">The path that shaped who I am as a developer</p>
          <div className="section-divider" />
        </div>

        {/* Timeline */}
        <div className="relative max-w-4xl mx-auto">
          {/* Center line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2 bg-gradient-to-b from-blue-600 via-purple-600 to-transparent hidden md:block" aria-hidden="true" />

          <ol className="space-y-6 md:space-y-0">
            {profile.experience.map((item, index) => {
              const isLeft = index % 2 === 0;
              const isEdu  = ["b.sc","m.sc","bachelor","master","student"].some(k => item.role.toLowerCase().includes(k));

              return (
                <li key={`${item.company}-${index}`}
                  className={`relative md:flex md:items-start md:gap-6 md:mb-10 animate-fade-up`}
                  style={{ animationDelay: `${index * 100}ms`, flexDirection: isLeft ? "row" : "row-reverse" }}>

                  {/* Card */}
                  <div className="md:w-[calc(50%-2rem)]">
                    <article className={`rounded-2xl p-6 bg-white dark:bg-[#12121a] border border-slate-200 dark:border-[#2a2a3a] hover:border-blue-400/50 dark:hover:border-blue-500/40 transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/8 ml-8 md:ml-0 ${item.current ? "ring-1 ring-blue-500/30 dark:ring-blue-400/20" : ""}`}>
                      {/* Current badge */}
                      {item.current && (
                        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-green-50 dark:bg-green-500/10 text-green-700 dark:text-green-400 text-xs font-bold mb-3 border border-green-200 dark:border-green-500/25">
                          <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                          Current
                        </div>
                      )}

                      {/* Period */}
                      <div className="flex items-center gap-1.5 text-xs text-slate-400 dark:text-[#707080] font-semibold mb-3">
                        <Calendar size={12} />
                        {item.period}
                      </div>

                      <h3 className="text-base font-black text-slate-800 dark:text-[#f0f0f5] mb-1">{item.role}</h3>
                      <p className="text-sm font-bold text-blue-600 dark:text-blue-400 mb-3">{item.company}</p>
                      <p className="text-sm text-slate-500 dark:text-[#b0b0c0] leading-relaxed">{item.description}</p>
                    </article>
                  </div>

                  {/* Dot */}
                  <div className={`absolute left-0 top-5 md:static md:flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center bg-gradient-to-br from-blue-600 to-purple-600 shadow-lg shadow-blue-500/30 z-10 ${item.current ? "animate-pulse-glow" : ""}`} aria-hidden="true">
                    {isEdu ? <GraduationCap size={15} className="text-white" /> : <Briefcase size={15} className="text-white" />}
                  </div>

                  {/* Spacer */}
                  <div className="hidden md:block md:w-[calc(50%-2rem)]" aria-hidden="true" />
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
