import Link from "next/link";
import { Mail, Phone, MapPin, Clock, ExternalLink, HeartPulse } from "lucide-react";
import { APP_CONFIG } from "@/lib/defaults";
import type { CmsContent } from "@/lib/types";

export function Footer({ cms, apiBaseUrl }: { cms: CmsContent; apiBaseUrl: string }) {
  return (
    <footer className="bg-[#EBF6F3] text-[#4B6663] border-t border-[#D5E8E3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 rounded-2xl bg-[#0D5C56] text-white flex items-center justify-center shadow-[0_8px_20px_-6px_rgba(13,92,86,0.3)]">
              <HeartPulse className="w-5 h-5" />
            </span>
            <span className="font-display font-bold text-[#132A28] text-lg tracking-tight">
              {cms.site_name}
            </span>
          </div>
          <p className="text-sm text-[#4B6663] leading-relaxed">
            {cms.footer_description || cms.tagline}
          </p>
          <a
            href={`${apiBaseUrl}/website-cms`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0D5C56] bg-white hover:bg-[#0D5C56] hover:text-white border border-[#D5E8E3] px-3.5 py-2 rounded-full transition"
          >
            Manage Content in Laravel CMS <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        <div>
          <h4 className="font-display text-[#132A28] font-semibold text-sm uppercase tracking-wider mb-4">
            Navigation
          </h4>
          <ul className="space-y-2.5 text-sm">
            <li>
              <Link href="/" className="hover:text-[#0D5C56] transition">
                Home
              </Link>
            </li>
            <li>
              <Link href="/#erp-showcase" className="hover:text-[#0D5C56] transition">
                {APP_CONFIG.navShowcaseLabel}
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-[#0D5C56] transition">
                About Us
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-[#0D5C56] transition">
                Contact &amp; Inquiries
              </Link>
            </li>
            <li>
              <a
                href={apiBaseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#0D5C56] transition"
              >
                ERP Admin Portal ↗
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-[#132A28] font-semibold text-sm uppercase tracking-wider mb-4">
            Legal &amp; Governance
          </h4>
          <ul className="space-y-2.5 text-sm">
            <li>
              <Link href="/privacy-policy" className="hover:text-[#0D5C56] transition">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/terms-of-service" className="hover:text-[#0D5C56] transition">
                Terms of Service
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-[#0D5C56] transition">
                Data &amp; Compliance Desk
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-[#132A28] font-semibold text-sm uppercase tracking-wider mb-4">
            Contact Details
          </h4>
          <ul className="space-y-3 text-sm text-[#4B6663]">
            <li className="flex items-start gap-3">
              <span className="w-7 h-7 rounded-full bg-white border border-[#D5E8E3] flex items-center justify-center shrink-0 mt-0.5 text-[#0D5C56]">
                <Mail className="w-3.5 h-3.5" />
              </span>
              <a
                href={`mailto:${cms.contact_email}`}
                className="hover:text-[#0D5C56] transition break-all pt-1"
              >
                {cms.contact_email}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-7 h-7 rounded-full bg-white border border-[#D5E8E3] flex items-center justify-center shrink-0 mt-0.5 text-[#0D5C56]">
                <Phone className="w-3.5 h-3.5" />
              </span>
              <span className="pt-1">{cms.contact_phone}</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-7 h-7 rounded-full bg-white border border-[#D5E8E3] flex items-center justify-center shrink-0 mt-0.5 text-[#0D5C56]">
                <MapPin className="w-3.5 h-3.5" />
              </span>
              <span className="pt-1 leading-relaxed">{cms.contact_address}</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-7 h-7 rounded-full bg-white border border-[#D5E8E3] flex items-center justify-center shrink-0 mt-0.5 text-[#0D5C56]">
                <Clock className="w-3.5 h-3.5" />
              </span>
              <span className="pt-1 leading-relaxed">{cms.business_hours}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-[#D5E8E3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#4B6663]">
          <div>
            &copy; {new Date().getFullYear()} {cms.site_name}. Connected to Laravel ERP Backend.
          </div>
          <div className="flex items-center gap-6">
            <Link href="/privacy-policy" className="hover:text-[#0D5C56] transition">
              Privacy Policy
            </Link>
            <Link href="/terms-of-service" className="hover:text-[#0D5C56] transition">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
