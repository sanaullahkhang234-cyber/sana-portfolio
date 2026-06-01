"use client";

import { ArrowRight, CheckCircle } from "lucide-react";
import { profile } from "@/data/profile";

const PERKS = ["Fast delivery", "Clean code", "Mobile-first", "Modern design"];

export default function Services() {
  return (
    <section id="services" className="py-16 md:py-24 bg-slate-50/80 dark:bg-[#0d0d18]" aria-label="Services section">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">

        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-green-50 dark:bg-green-500/10 border border-green-200 dark:border-green-500/25 text-green-700 dark:text-green-400 text-xs font-bold uppercase tracking-wider mb-4">
            What I Offer
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-slate-800 dark:text-[#f0f0f5] mb-3">
            My <span className="gradient-text">Services</span>
          </h2>
          <p className="text-slate-500 dark:text-[#b0b0c0] max-w-lg mx-auto">Everything you need to launch a stunning digital presence</p>
          <div className="section-divider" />
        </div>

        {/* Cards grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
          {profile.services.map((service, i) => (
            <article key={service.title}
              style={{ animationDelay: `${i * 100}ms` }}
              className="group relative rounded-2xl p-6 bg-white dark:bg-[#12121a] border border-slate-200 dark:border-[#2a2a3a] hover:border-blue-400/50 dark:hover:border-blue-500/40 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-blue-500/10 cursor-default flex flex-col animate-fade-up overflow-hidden">
              {/* Background glow on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-600/0 to-purple-600/0 group-hover:from-blue-600/3 group-hover:to-purple-600/3 transition-all duration-500 rounded-2xl" aria-hidden="true" />

              {/* Icon */}
              <div className="relative w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center text-2xl mb-5 shadow-lg shadow-blue-500/25 group-hover:scale-110 group-hover:shadow-blue-500/40 transition-all duration-300">
                {service.icon}
              </div>

              <h3 className="relative text-lg font-black text-slate-800 dark:text-[#f0f0f5] mb-3">{service.title}</h3>
              <p className="relative text-sm text-slate-500 dark:text-[#b0b0c0] leading-relaxed flex-1 mb-5">{service.description}</p>

              <div className="relative flex items-center gap-1.5 text-blue-600 dark:text-blue-400 text-sm font-bold opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-200">
                Learn More <ArrowRight size={14} />
              </div>
            </article>
          ))}
        </div>

        {/* Perks strip */}
        <div className="rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 p-px">
          <div className="rounded-2xl bg-white dark:bg-[#12121a] px-6 py-5 flex flex-wrap justify-center gap-6">
            {PERKS.map(perk => (
              <div key={perk} className="flex items-center gap-2 text-sm font-semibold text-slate-700 dark:text-[#e0e0f0]">
                <CheckCircle size={16} className="text-green-500" />
                {perk}
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
