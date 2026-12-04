"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Globe, Menu, Moon, Sun, X } from "lucide-react";
import { useApp, Language } from "@/context/AppContext";
import { siteSettings } from "@/data/siteData";

export default function Navbar() {
  const pathname = usePathname();
  const { theme, toggleTheme, language, setLanguage, t } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { href: "/", label: t.nav.home },
    { href: "/about", label: t.nav.about },
    { href: "/services", label: t.nav.services },
    { href: "/courses", label: t.nav.courses },
    { href: "/centers", label: t.nav.centers },
    { href: "/contact", label: t.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur-md transition-colors dark:border-slate-800 dark:bg-navy-900/95">
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link
          href="/"
          className="flex items-center gap-3"
          aria-label={`${siteSettings.siteName} Home`}
        >
          <img
            src={siteSettings.logoPath}
            alt={`${siteSettings.siteName} Logo`}
            className="h-11 w-auto object-contain"
            onError={(e) => {
              e.currentTarget.src = siteSettings.fallbackLogoPath;
            }}
          />
          <span className="hidden font-heading text-lg font-bold tracking-tight text-navy-800 dark:text-white sm:inline-block">
            {siteSettings.siteName}
          </span>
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
              <option value="hi" className="text-slate-900">हिन्दी</option>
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
                  <option value="hi" className="text-slate-900">हिन्दी</option>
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
