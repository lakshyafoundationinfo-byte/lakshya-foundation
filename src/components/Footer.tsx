"use client";

import Link from "next/link";
import { useApp } from "@/context/AppContext";
import { siteSettings } from "@/data/siteData";

export default function Footer() {
  const { t } = useApp();

  return (
    <footer className="relative z-10 mt-auto bg-navy-900 text-slate-300">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
        <div>
          <h3 className="font-heading text-lg font-bold text-white">
            {siteSettings.siteName}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-slate-400">
            {t.footer.tagline}
          </p>
        </div>

        <div>
          <h4 className="font-heading text-sm font-semibold uppercase tracking-wider text-white">
            {t.footer.quickLinks}
          </h4>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link href="/" className="hover:text-orange-400">{t.nav.home}</Link></li>
            <li><Link href="/about" className="hover:text-orange-400">{t.nav.about}</Link></li>
            <li><Link href="/courses" className="hover:text-orange-400">{t.nav.courses}</Link></li>
            <li><Link href="/centers" className="hover:text-orange-400">{t.nav.centers}</Link></li>
            <li><Link href="/recognition" className="hover:text-orange-400">Government Recognition</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-heading text-sm font-semibold uppercase tracking-wider text-white">
            {t.footer.explore}
          </h4>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link href="/sector" className="hover:text-orange-400">All Skill Sectors</Link></li>
            <li><Link href="/gallery" className="hover:text-orange-400">Photo Gallery</Link></li>
            <li><Link href="/news" className="hover:text-orange-400">News &amp; Updates</Link></li>
            <li><Link href="/contact" className="hover:text-orange-400">{t.nav.contact}</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-heading text-sm font-semibold uppercase tracking-wider text-white">
            {t.footer.contactInfo}
          </h4>
          <ul className="mt-4 space-y-2 text-sm text-slate-400">
            <li><strong className="text-slate-200">Address:</strong> {siteSettings.address}</li>
            <li><strong className="text-slate-200">Contact:</strong> +91 {siteSettings.phone}</li>
            <li><strong className="text-slate-200">Email:</strong> {siteSettings.email}</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-800 py-5 text-center text-xs text-slate-400">
        <div className="mx-auto max-w-6xl px-4">
          &copy; {new Date().getFullYear()} {siteSettings.siteName}. {t.footer.rights}
        </div>
      </div>
    </footer>
  );
}
