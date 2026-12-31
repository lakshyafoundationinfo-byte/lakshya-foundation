"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ChevronDown, Globe, Menu, Moon, Sun, X } from "lucide-react";
import { useApp, Language } from "@/context/AppContext";
import { siteSettings } from "@/data/siteData";

export default function Navbar() {
  const pathname = usePathname();
  const { theme, toggleTheme, language, setLanguage, t } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);

  const navItems = [
    { href: "/", label: t.nav.home },
    { href: "/about", label: t.nav.about },
    { href: "/services", label: t.nav.services },
    { href: "/courses", label: t.nav.courses },
    { href: "/contact", label: t.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur-md transition-colors dark:border-slate-800 dark:bg-navy-900/95">
      <div className="flex h-18 w-full items-center justify-between px-4 sm:px-8">
        <Link
          href="/"
          className="flex items-center gap-3"
          aria-label={`${siteSettings.siteName} Home`}
        >
          <img
            src={siteSettings.logoPath}
            alt={`${siteSettings.siteName} Logo`}
            className="h-14 w-auto object-contain sm:h-16"
            onError={(e) => {
              e.currentTarget.src = siteSettings.fallbackLogoPath;
            }}
          />
        </Link>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          className="inline-flex items-center justify-center rounded-lg p-2 text-navy-800 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-navy-800 lg:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary Navigation">
          {navItems.map((item) => {
            const active = pathname === item.href;
            if (item.href === "/about") {
              return (
                <div key={item.href} className="group relative">
                  <Link
                    href="/about"
                    className={`inline-flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                      pathname.startsWith("/about")
                        ? "bg-orange-50 text-orange-600 dark:bg-navy-700 dark:text-orange-400"
                        : "text-slate-700 hover:bg-slate-100 hover:text-navy-800 dark:text-slate-200 dark:hover:bg-navy-800 dark:hover:text-white"
                    }`}
                  >
                    {item.label}
                    <svg className="h-3.5 w-3.5" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clipRule="evenodd" />
                    </svg>
                  </Link>
                  <div className="invisible absolute left-0 top-full z-50 mt-1 w-52 origin-top -translate-y-2 scale-y-95 rounded-xl border border-slate-200 bg-white p-2 opacity-0 shadow-xl transition-all duration-200 ease-out group-hover:visible group-hover:translate-y-0 group-hover:scale-y-100 group-hover:opacity-100 dark:border-slate-700 dark:bg-navy-800">
                    {[
                      { href: "/about", label: "Our Story" },
                      { href: "/about/team", label: "Our Team" },
                      { href: "/about/culture", label: "Culture At Lakshya" },
                      { href: "/news", label: "Blogs" },
                    ].map((sub) => (
                      <Link
                        key={sub.href}
                        href={sub.href}
                        className="block rounded-lg px-3 py-2 text-xs font-medium text-slate-700 transition hover:bg-orange-50 hover:text-orange-600 dark:text-slate-200 dark:hover:bg-navy-700 dark:hover:text-orange-400"
                      >
                        {sub.label}
                      </Link>
                    ))}
                  </div>
                </div>
              );
            }
            if (item.href === "/courses") {
              return (
                <div key={item.href} className="flex items-center gap-1">
                  <Link
                    href={item.href}
                    className={`rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                      active
                        ? "bg-orange-50 text-orange-600 dark:bg-navy-700 dark:text-orange-400"
                        : "text-slate-700 hover:bg-slate-100 hover:text-navy-800 dark:text-slate-200 dark:hover:bg-navy-800 dark:hover:text-white"
                    }`}
                  >
                    {item.label}
                  </Link>
                  <Link
                    href="/partners"
                    className={`rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                      pathname.startsWith("/partners")
                        ? "bg-orange-50 text-orange-600 dark:bg-navy-700 dark:text-orange-400"
                        : "text-slate-700 hover:bg-slate-100 hover:text-navy-800 dark:text-slate-200 dark:hover:bg-navy-800 dark:hover:text-white"
                    }`}
                  >
                    Partners
                  </Link>
                </div>
              );
            }
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "bg-orange-50 text-orange-600 dark:bg-navy-700 dark:text-orange-400"
                    : "text-slate-700 hover:bg-slate-100 hover:text-navy-800 dark:text-slate-200 dark:hover:bg-navy-800 dark:hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}

          {/* Language Selector */}
          <div
            className="ml-2 flex items-center gap-1.5 rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1.5 dark:border-slate-700 dark:bg-navy-800"
            title="Select Language"
          >
            <Globe className="h-4 w-4 text-navy-700 dark:text-orange-400" />
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value as Language)}
              aria-label="Select Language"
              className="bg-transparent text-xs font-medium text-slate-700 outline-none dark:text-slate-200"
            >
              <option value="en" className="text-slate-900">English</option>
              <option value="gu" className="text-slate-900">ગુજરાતી</option>
            </select>
          </div>

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle Dark/Light Mode"
            title="Toggle Dark/Light Mode"
            className="ml-1 rounded-md border border-slate-200 bg-slate-50 p-2 text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-navy-800 dark:text-amber-300 dark:hover:bg-navy-700"
          >
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <Link
            href="/sector"
            className="ml-2 rounded-md bg-orange-500 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-orange-600"
          >
            {t.nav.allSectors}
          </Link>
        </nav>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 dark:border-slate-800 dark:bg-navy-900 lg:hidden">
          <div className="flex flex-col gap-1">
            {navItems.map((item) => {
              const active = pathname === item.href;
              if (item.href === "/about") {
                return (
                  <div key={item.href} className="flex flex-col">
                    <button
                      type="button"
                      onClick={() => setAboutOpen((prev) => !prev)}
                      className={`flex items-center justify-between rounded-md px-3 py-2.5 text-sm font-medium ${
                        pathname.startsWith("/about") || pathname === "/gallery" || pathname === "/news"
                          ? "bg-orange-50 text-orange-600 dark:bg-navy-800 dark:text-orange-400"
                          : "text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-navy-800"
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown className={`h-4 w-4 transition-transform ${aboutOpen ? "rotate-180" : ""}`} />
                    </button>
                    {aboutOpen && (
                      <div className="ml-4 mt-1 flex flex-col gap-1 border-l border-slate-200 pl-3 dark:border-slate-700">
                        <Link href="/about" onClick={() => setMobileOpen(false)} className="rounded-md px-2.5 py-2 text-xs font-medium text-slate-600 hover:text-orange-600 dark:text-slate-300">
                          Our Story
                        </Link>
                        <Link href="/about/team" onClick={() => setMobileOpen(false)} className="rounded-md px-2.5 py-2 text-xs font-medium text-slate-600 hover:text-orange-600 dark:text-slate-300">
                          Our Team
                        </Link>
                        <Link href="/about/culture" onClick={() => setMobileOpen(false)} className="rounded-md px-2.5 py-2 text-xs font-medium text-slate-600 hover:text-orange-600 dark:text-slate-300">
                          Culture At Lakshya
                        </Link>
                        <Link href="/gallery" onClick={() => setMobileOpen(false)} className="rounded-md px-2.5 py-2 text-xs font-medium text-slate-600 hover:text-orange-600 dark:text-slate-300">
                          Photo Gallery
                        </Link>
                        <Link href="/news" onClick={() => setMobileOpen(false)} className="rounded-md px-2.5 py-2 text-xs font-medium text-slate-600 hover:text-orange-600 dark:text-slate-300">
                          News &amp; Blogs
                        </Link>
                      </div>
                    )}
                  </div>
                );
              }
              if (item.href === "/courses") {
                return (
                  <div key={item.href} className="flex flex-col gap-1">
                    <Link
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`rounded-md px-3 py-2.5 text-sm font-medium ${
                        active
                          ? "bg-orange-50 text-orange-600 dark:bg-navy-800 dark:text-orange-400"
                          : "text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-navy-800"
                      }`}
                    >
                      {item.label}
                    </Link>
                    <Link
                      href="/partners"
                      onClick={() => setMobileOpen(false)}
                      className={`rounded-md px-3 py-2.5 text-sm font-medium ${
                        pathname.startsWith("/partners")
                          ? "bg-orange-50 text-orange-600 dark:bg-navy-800 dark:text-orange-400"
                          : "text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-navy-800"
                      }`}
                    >
                      Partners
                    </Link>
                  </div>
                );
              }
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-md px-3 py-2.5 text-sm font-medium ${
                    active
                      ? "bg-orange-50 text-orange-600 dark:bg-navy-800 dark:text-orange-400"
                      : "text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-navy-800"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}

            <div className="mt-3 flex items-center justify-between gap-3 border-t border-slate-200 pt-3 dark:border-slate-800">
              <div className="flex items-center gap-2 rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1.5 dark:border-slate-700 dark:bg-navy-800">
                <Globe className="h-4 w-4 text-navy-700 dark:text-orange-400" />
                <select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value as Language)}
                  className="bg-transparent text-xs font-medium text-slate-700 outline-none dark:text-slate-200"
                >
                  <option value="en" className="text-slate-900">English</option>
                  <option value="gu" className="text-slate-900">ગુજરાતી</option>
                </select>
              </div>

              <button
                type="button"
                onClick={toggleTheme}
                className="rounded-md border border-slate-200 bg-slate-50 p-2 text-slate-700 dark:border-slate-700 dark:bg-navy-800 dark:text-amber-300"
              >
                {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </button>

              <Link
                href="/sector"
                onClick={() => setMobileOpen(false)}
                className="rounded-md bg-orange-500 px-4 py-2 text-sm font-semibold text-white"
              >
                {t.nav.allSectors}
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
