"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, ExternalLink, HeartPulse, ArrowRight } from "lucide-react";
import { APP_CONFIG } from "@/lib/defaults";
import type { CmsContent } from "@/lib/types";

export function Navbar({
  cms,
  connected,
  apiBaseUrl,
}: {
  cms: CmsContent;
  connected: boolean;
  apiBaseUrl: string;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/#erp-showcase", label: APP_CONFIG.navShowcaseLabel },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-[#D5E8E3]">
      {cms.announcement_active && cms.announcement_bar && (
        <div className="bg-[#E6F4F0] text-[#0D5C56] border-b border-[#D5E8E3]/80 text-xs sm:text-[13px] py-2.5 px-4">
          <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center gap-2.5 text-center">
            <span className="inline-flex items-center gap-2 font-medium">
              <span className="w-2 h-2 rounded-full bg-[#10B981] shrink-0 animate-pulse" />
              <span>{cms.announcement_bar}</span>
            </span>
            <Link
              href="/contact"
              className="inline-flex items-center gap-1 px-3 py-0.5 rounded-full bg-white text-[#0D5C56] border border-[#D5E8E3] font-semibold text-xs hover:bg-[#0D5C56] hover:text-white hover:border-[#0D5C56] transition"
            >
              Inquire Now
              <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3 group">
          <span className="w-10 h-10 rounded-2xl bg-[#0D5C56] text-white flex items-center justify-center shadow-[0_8px_20px_-6px_rgba(13,92,86,0.35)] transition group-hover:scale-105 group-hover:bg-[#094540]">
            <HeartPulse className="w-5 h-5" />
          </span>
          <div className="leading-tight">
            <div className="font-display font-bold text-[#132A28] tracking-tight text-lg">
              {cms.logo_text || cms.site_name}
            </div>
            <div className="text-[11px] text-[#4B6663] hidden sm:block max-w-[240px] truncate">
              {cms.tagline}
            </div>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-1.5 bg-[#F2F9F7] p-1.5 rounded-full border border-[#D5E8E3]/80">
          {navLinks.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`px-4 py-1.5 rounded-full text-sm transition ${
                  active
                    ? "bg-white text-[#0D5C56] font-semibold shadow-[0_4px_12px_-4px_rgba(13,92,86,0.14)]"
                    : "text-[#4B6663] hover:text-[#132A28] hover:bg-white/60 font-medium"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center gap-2.5">
          <span
            title={
              connected
                ? `Connected live to Laravel ERP (${apiBaseUrl})`
                : `Preview mode — start Laravel ERP at ${apiBaseUrl} for live DB sync`
            }
            className={`inline-flex items-center gap-1.5 text-[11px] font-semibold px-3 py-1.5 rounded-full border ${
              connected
                ? "bg-[#E6F4F0] text-[#0D5C56] border-[#D5E8E3]"
                : "bg-[#F2F9F7] text-[#4B6663] border-[#D5E8E3]"
            }`}
          >
            <span
              className={`w-2 h-2 rounded-full ${
                connected ? "bg-[#10B981] animate-pulse" : "bg-[#4B6663]/50"
              }`}
            />
            {connected ? "ERP Live" : "ERP Preview"}
          </span>

          <a
            href="https://hospital.themestacker.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0D5C56] hover:bg-[#F2F9F7] px-3.5 py-2 rounded-full border border-[#D5E8E3] transition"
          >
            ERP Admin <ExternalLink className="w-3.5 h-3.5" />
          </a>

          <Link
            href={cms.hero_cta_link || "/contact"}
            className="px-5 py-2.5 rounded-full text-xs font-semibold bg-[#0D5C56] hover:bg-[#094540] text-white shadow-[0_8px_20px_-6px_rgba(13,92,86,0.35)] transition"
          >
            {cms.hero_cta_text || "Contact Us"}
          </Link>
        </div>

        <button
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          className="md:hidden p-2.5 rounded-full text-[#132A28] bg-[#F2F9F7] hover:bg-[#E6F4F0] border border-[#D5E8E3] transition"
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-[#D5E8E3] bg-white px-4 py-5 space-y-2">
          {navLinks.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`block px-4 py-2.5 rounded-2xl text-sm font-medium transition ${
                  active
                    ? "bg-[#E6F4F0] text-[#0D5C56] font-semibold"
                    : "text-[#4B6663] hover:bg-[#F2F9F7] hover:text-[#132A28]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <div className="pt-3 mt-2 border-t border-[#D5E8E3] flex flex-col gap-2.5">
            <a
              href="https://hospital.themestacker.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full text-center px-4 py-2.5 rounded-full text-xs font-semibold border border-[#D5E8E3] text-[#0D5C56] hover:bg-[#F2F9F7] transition"
            >
              Open Laravel ERP Admin
            </a>
            <Link
              href={cms.hero_cta_link || "/contact"}
              onClick={() => setOpen(false)}
              className="w-full text-center px-4 py-3 rounded-full text-xs font-semibold bg-[#0D5C56] hover:bg-[#094540] text-white transition"
            >
              {cms.hero_cta_text || "Get Started"}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
