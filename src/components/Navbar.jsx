"use client";

import { useState, useEffect, useCallback } from "react";
import { useTheme } from "next-themes";
import { Sun, Moon, Menu, X } from "lucide-react";
import { profile } from "@/data/profile";
import { cn } from "@/utils/cn";

const NAV_LINKS = [
  { label: "Home",       href: "#hero"       },
  { label: "About",      href: "#about"      },
  { label: "Skills",     href: "#skills"     },
  { label: "Services",   href: "#services"   },
  { label: "Projects",   href: "#projects"   },
  { label: "Experience", href: "#experience" },
  { label: "Contact",    href: "#contact"    },
];

export default function Navbar() {
  const { setTheme, resolvedTheme } = useTheme();
  const [mounted,       setMounted]       = useState(false);
  const [mobileOpen,    setMobileOpen]    = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const [scrolled,      setScrolled]      = useState(false);

  useEffect(() => { setMounted(true); }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = NAV_LINKS.map((l) => l.href.replace("#", ""));
    const obs = [];
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const o = new IntersectionObserver(
        ([e]) => { if (e.isIntersecting) setActiveSection(id); },
        { rootMargin: "-40% 0px -55% 0px" }
      );
      o.observe(el);
      obs.push(o);
    });
    return () => obs.forEach((o) => o.disconnect());
  }, []);

  const handleNavClick = useCallback((href) => {
    setMobileOpen(false);
    document.getElementById(href.replace("#", ""))?.scrollIntoView({ behavior: "smooth" });
  }, []);

  const toggleTheme = () => setTheme(resolvedTheme === "dark" ? "light" : "dark");

  return (
    <>
      {/* ── Main Navbar ── */}
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          scrolled
            ? "backdrop-blur-md bg-white/90 dark:bg-[#1e1e1e]/95 border-b border-slate-200/60 dark:border-[#444444] shadow-sm"
            : "bg-transparent"
        )}
        style={{ animation: "slideDown 500ms ease-out both" }}
      >
        <style>{`
          @keyframes slideDown {
            from { transform: translateY(-100%); opacity: 0; }
            to   { transform: translateY(0);     opacity: 1; }
          }
        `}</style>

        <nav
          className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between"
          aria-label="Main navigation"
        >
          {/* Logo */}
          <button
            onClick={() => handleNavClick("#hero")}
            className="text-lg font-bold gradient-text hover:opacity-80 transition-opacity rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            aria-label="Scroll to top"
          >
            {profile.name.split(" ")[0]}
            <span className="text-slate-400 dark:text-[#888888]">.</span>
            {profile.name.split(" ")[1]}
          </button>

          {/* Desktop Links */}
          <ul className="hidden md:flex items-center gap-1" role="list">
            {NAV_LINKS.map(({ label, href }) => {
              const id = href.replace("#", "");
              const isActive = activeSection === id;
              return (
                <li key={href}>
                  <button
                    onClick={() => handleNavClick(href)}
                    className={cn(
                      "px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200",
                      isActive
                        ? "text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-500/10"
                        : "text-slate-600 dark:text-[#b0b0b0] hover:text-blue-600 dark:hover:text-[#e0e0e0] hover:bg-slate-100 dark:hover:bg-[#2a2a2a]"
                    )}
                    aria-current={isActive ? "page" : undefined}
                  >
                    {label}
                  </button>
                </li>
              );
            })}
          </ul>

          {/* Right Controls */}
          <div className="flex items-center gap-2">
            {mounted && (
              <button
                onClick={toggleTheme}
                className="p-2 rounded-lg text-slate-600 dark:text-[#b0b0b0] hover:bg-slate-100 dark:hover:bg-[#2a2a2a] transition-colors"
                aria-label={resolvedTheme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              >
                {resolvedTheme === "dark"
                  ? <Sun  size={18} aria-hidden="true" />
                  : <Moon size={18} aria-hidden="true" />}
              </button>
            )}
            <button
              onClick={() => setMobileOpen((v) => !v)}
              className="md:hidden p-2 rounded-lg text-slate-600 dark:text-[#b0b0b0] hover:bg-slate-100 dark:hover:bg-[#2a2a2a] transition-colors"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
            >
              {mobileOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
            </button>
          </div>
        </nav>
      </header>

      {/* ── Mobile Menu Overlay ── */}
      {mobileOpen && (
        <div
          id="mobile-menu"
          className="fixed inset-0 z-40 md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <div
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
          <nav className="absolute top-0 right-0 h-full w-72 bg-white dark:bg-[#1e1e1e] shadow-2xl flex flex-col pt-20 px-6 gap-2 border-l border-slate-200 dark:border-[#444444]">
            <button
              onClick={() => setMobileOpen(false)}
              className="absolute top-4 right-4 p-2 rounded-lg text-slate-600 dark:text-[#b0b0b0] hover:bg-slate-100 dark:hover:bg-[#2a2a2a]"
              aria-label="Close menu"
            >
              <X size={20} aria-hidden="true" />
            </button>
            {NAV_LINKS.map(({ label, href }) => {
              const id = href.replace("#", "");
              const isActive = activeSection === id;
              return (
                <button
                  key={href}
                  onClick={() => handleNavClick(href)}
                  className={cn(
                    "w-full text-left px-4 py-3 rounded-xl text-base font-medium transition-all",
                    isActive
                      ? "text-blue-500 dark:text-blue-400 bg-blue-50 dark:bg-blue-500/10"
                      : "text-slate-700 dark:text-[#e0e0e0] hover:bg-slate-100 dark:hover:bg-[#2a2a2a]"
                  )}
                >
                  {label}
                </button>
              );
            })}
          </nav>
        </div>
      )}
    </>
  );
}
