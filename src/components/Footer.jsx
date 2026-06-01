"use client";

import { useState, useEffect } from "react";
import { Mail, ArrowUp } from "lucide-react";
import { GithubIcon, LinkedinIcon, TwitterIcon } from "@/components/SocialIcons";
import { profile } from "@/data/profile";

const ICON_MAP = {
  github:   GithubIcon,
  linkedin: LinkedinIcon,
  twitter:  TwitterIcon,
  mail:     Mail,
};

const NAV_LINKS = [
  { label: "Home",       href: "#hero"       },
  { label: "About",      href: "#about"      },
  { label: "Skills",     href: "#skills"     },
  { label: "Services",   href: "#services"   },
  { label: "Projects",   href: "#projects"   },
  { label: "Experience", href: "#experience" },
  { label: "Contact",    href: "#contact"    },
];

export default function Footer() {
  const [showBackToTop, setShowBackToTop] = useState(false);
  const year = new Date().getFullYear();

  useEffect(() => {
    const onScroll = () => setShowBackToTop(window.scrollY > 400);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  const handleNavClick = (href) =>
    document.getElementById(href.replace("#", ""))?.scrollIntoView({ behavior: "smooth" });

  return (
    <>
      {/* Back to Top */}
      {showBackToTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 z-40 w-11 h-11 rounded-full bg-gradient-to-br from-blue-600 to-purple-600 text-white shadow-lg hover:scale-110 transition-transform duration-200 flex items-center justify-center"
          aria-label="Back to top"
        >
          <ArrowUp size={18} aria-hidden="true" />
        </button>
      )}

      {/* Footer */}
      <footer
        className="bg-[#0a0a0a] dark:bg-[#0a0a0a] text-[#b0b0b0] py-12 border-t border-[#222222]"
        aria-label="Site footer"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid sm:grid-cols-3 gap-8 mb-10">

            {/* Brand */}
            <div>
              <p className="text-xl font-bold gradient-text mb-3">{profile.name}</p>
              <p className="text-sm text-[#888888] leading-relaxed max-w-xs">
                {profile.tagline}
              </p>
            </div>

            {/* Quick Links */}
            <nav aria-label="Footer navigation">
              <p className="text-sm font-semibold text-[#e0e0e0] mb-3 uppercase tracking-wider">
                Quick Links
              </p>
              <ul className="space-y-2" role="list">
                {NAV_LINKS.map(({ label, href }) => (
                  <li key={href}>
                    <button
                      onClick={() => handleNavClick(href)}
                      className="text-sm text-[#888888] hover:text-blue-400 transition-colors"
                    >
                      {label}
                    </button>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Connect */}
            <div>
              <p className="text-sm font-semibold text-[#e0e0e0] mb-3 uppercase tracking-wider">
                Connect
              </p>
              <div className="flex gap-3 mb-4" role="list" aria-label="Social links">
                {profile.socialLinks.map(({ platform, url, icon }) => {
                  const Icon = ICON_MAP[icon] || Mail;
                  return (
                    <a
                      key={platform}
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      role="listitem"
                      aria-label={`Visit ${platform}`}
                      className="p-2.5 rounded-lg bg-[#1e1e1e] border border-[#444444] text-[#888888] hover:text-blue-400 hover:border-blue-500/50 transition-all duration-200"
                    >
                      <Icon size={16} aria-hidden="true" />
                    </a>
                  );
                })}
              </div>
              <a
                href={`mailto:${profile.email}`}
                className="text-sm text-[#888888] hover:text-blue-400 transition-colors"
              >
                {profile.email}
              </a>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="border-t border-[#222222] pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-xs text-[#888888]">
              © {year} {profile.name}. All rights reserved.
            </p>
            <p className="text-xs text-[#888888]">
              Built with Next.js &amp; Tailwind CSS
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
