import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Star,
  Layers,
  Sparkles,
  ShieldCheck,
  Database,
  Stethoscope,
  HeartPulse,
  Microscope,
  ScanLine,
  Pill,
  Building,
  Activity,
  Users,
  Clock,
} from "lucide-react";
import { fetchHomepageData } from "@/lib/api";
import { APP_CONFIG } from "@/lib/defaults";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ErpShowcase } from "@/components/ErpShowcase";
import { FaqAccordion } from "@/components/FaqAccordion";

export const dynamic = "force-dynamic";

function renderFeatureIcon(iconName?: string) {
  switch (iconName) {
    case "stethoscope":
      return <Stethoscope className="w-5 h-5" />;
    case "heart-pulse":
      return <HeartPulse className="w-5 h-5" />;
    case "microscope":
      return <Microscope className="w-5 h-5" />;
    case "scan-line":
      return <ScanLine className="w-5 h-5" />;
    case "pill":
      return <Pill className="w-5 h-5" />;
    case "building":
      return <Building className="w-5 h-5" />;
    default:
      return <Sparkles className="w-5 h-5" />;
  }
}

const STAT_META = [
  { icon: Stethoscope, bg: "bg-[#E6F4F0]", text: "text-[#0D5C56]" },
  { icon: Building, bg: "bg-[#E0F2FE]", text: "text-[#0284C7]" },
  { icon: Users, bg: "bg-[#ECFDF5]", text: "text-[#10B981]" },
  { icon: Clock, bg: "bg-[#E6F4F0]", text: "text-[#0D5C56]" },
];

export default async function HomePage() {
  const { cms, erp, connected, apiBaseUrl } = await fetchHomepageData();

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#132A28]">
      <Navbar cms={cms} connected={connected} apiBaseUrl={apiBaseUrl} />

      <main className="flex-1">
        {/* Sunlit Scandinavian Light-Mode Hero Section (Backend-modifiable via Laravel Website CMS) */}
        <section className="relative overflow-hidden bg-gradient-to-b from-[#F2F9F7] via-[#F7FCFA] to-white border-b border-[#D5E8E3]/70">
          <div className="absolute -top-24 right-0 w-[34rem] h-[34rem] rounded-full bg-[radial-gradient(circle,rgba(16,185,129,0.12)_0%,rgba(2,132,199,0.06)_45%,transparent_70%)] pointer-events-none" />
          <div className="absolute bottom-0 -left-24 w-[28rem] h-[28rem] rounded-full bg-[radial-gradient(circle,rgba(13,92,86,0.07)_0%,transparent_68%)] pointer-events-none" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            <div className="lg:col-span-7 space-y-7">
              {cms.hero_badge && (
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold bg-[#E6F4F0] text-[#0D5C56] border border-[#D5E8E3]">
                  <Sparkles className="w-3.5 h-3.5 text-[#10B981]" />
                  {cms.hero_badge}
                </div>
              )}

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight text-[#132A28] leading-[1.08]">
                {cms.hero_title}
              </h1>

              <p className="text-base sm:text-lg text-[#4B6663] max-w-2xl leading-relaxed">
                {cms.hero_subtitle}
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <Link
                  href={cms.hero_cta_link || "/contact"}
                  className="inline-flex items-center gap-2 px-7 py-4 rounded-full text-sm font-semibold bg-[#0D5C56] hover:bg-[#094540] text-white shadow-[0_12px_28px_-10px_rgba(13,92,86,0.4)] transition"
                >
                  {cms.hero_cta_text || "Get Started"}
                  <ArrowRight className="w-4 h-4" />
                </Link>
                {cms.hero_secondary_cta_text && (
                  <Link
                    href={cms.hero_secondary_cta_link || "#erp-showcase"}
                    className="inline-flex items-center gap-2 px-7 py-4 rounded-full text-sm font-semibold bg-white hover:bg-[#E6F4F0]/60 text-[#0D5C56] border border-[#D5E8E3] shadow-[0_8px_24px_-12px_rgba(13,92,86,0.10)] transition"
                  >
                    {cms.hero_secondary_cta_text}
                  </Link>
                )}
              </div>

              <div className="pt-3 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs sm:text-[13px] font-medium text-[#4B6663]">
                <span className="inline-flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#10B981]" /> Powered by Laravel ERP Backend
                </span>
                <span className="inline-flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#10B981]" /> Admin-Editable CMS
                </span>
                <span className="inline-flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#10B981]" /> Real-Time Contact Inbox Sync
                </span>
              </div>
            </div>

            {/* Right-Side Floating Pure-White Care-Telemetry Cluster */}
            <div className="lg:col-span-5 space-y-4">
              {/* Top Telemetry Status Header Card */}
              <div className="rounded-3xl bg-white border border-[#D5E8E3] p-6 shadow-[0_12px_32px_-12px_rgba(13,92,86,0.10)] space-y-5">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="w-11 h-11 rounded-2xl bg-[#E6F4F0] text-[#0D5C56] flex items-center justify-center">
                      <Activity className="w-5 h-5" />
                    </span>
                    <div>
                      <div className="text-[11px] font-semibold uppercase tracking-wider text-[#4B6663]">
                        Live Care Telemetry
                      </div>
                      <div className="font-display text-lg font-bold text-[#132A28]">
                        {cms.site_name}
                      </div>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold px-3 py-1 rounded-full bg-[#E6F4F0] text-[#0D5C56] border border-[#D5E8E3]">
                    <span
                      className={`w-2 h-2 rounded-full ${
                        connected ? "bg-[#10B981] animate-pulse" : "bg-[#0284C7]"
                      }`}
                    />
                    {connected ? "Live API" : "Ready"}
                  </span>
                </div>

                {cms.hero_image_url ? (
                  <img
                    src={cms.hero_image_url}
                    alt={cms.site_name}
                    className="w-full h-44 object-cover rounded-2xl border border-[#D5E8E3]"
                  />
                ) : null}
              </div>

              {/* Softly Staggered Pure-White Stat Cards */}
              <div className="grid grid-cols-2 gap-4">
                {(cms.stats_json || []).slice(0, 4).map((st, idx) => {
                  const meta = STAT_META[idx % STAT_META.length];
                  const Icon = meta.icon;
                  const staggerClass = idx % 2 === 1 ? "sm:translate-y-2.5" : "";
                  return (
                    <div
                      key={idx}
                      className={`rounded-3xl bg-white border border-[#D5E8E3] p-5 shadow-[0_12px_32px_-12px_rgba(13,92,86,0.10)] transition hover:-translate-y-0.5 ${staggerClass}`}
                    >
                      <div className="flex items-center justify-between mb-3">
                        <span
                          className={`w-9 h-9 rounded-full ${meta.bg} ${meta.text} flex items-center justify-center`}
                        >
                          <Icon className="w-4 h-4" />
                        </span>
                        <span className="text-[11px] font-semibold text-[#10B981]">Active</span>
                      </div>
                      <div className="font-display text-2xl sm:text-3xl font-extrabold text-[#132A28] tracking-tight">
                        {st.value}
                        <span className="text-[#0D5C56]">{st.suffix || ""}</span>
                      </div>
                      <div className="text-xs font-medium text-[#4B6663] mt-1">{st.label}</div>
                    </div>
                  );
                })}
              </div>

              {/* Subtle CMS Quick-Edit Pill Card */}
              <div className="rounded-3xl bg-[#F2F9F7] border border-[#D5E8E3] px-5 py-4 sm:mt-4 flex items-center justify-between gap-3 text-xs">
                <div className="text-[#4B6663] leading-relaxed">
                  Need to update this homepage copy? Edit directly in Laravel Admin &rarr; Website CMS.
                </div>
                <a
                  href={`${apiBaseUrl}/website-cms`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 px-3.5 py-1.5 rounded-full bg-white text-[#0D5C56] border border-[#D5E8E3] font-semibold hover:bg-[#0D5C56] hover:text-white hover:border-[#0D5C56] transition"
                >
                  Edit CMS
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Core Capabilities / Modules Grid (Backend-modifiable) */}
        <section className="py-22 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-14">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider px-4 py-1.5 rounded-full bg-[#E6F4F0] text-[#0D5C56] border border-[#D5E8E3] mb-4">
                <Layers className="w-3.5 h-3.5" /> Integrated Clinical Modules
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#132A28] tracking-tight">
                {cms.features_section_title}
              </h2>
              <p className="text-base text-[#4B6663] mt-3 leading-relaxed">
                {cms.features_section_subtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {(cms.features_json || []).map((feat, idx) => (
                <div
                  key={idx}
                  className="group rounded-3xl bg-[#F7FCFA] border border-[#D5E8E3] p-7 sm:p-8 shadow-[0_12px_32px_-12px_rgba(13,92,86,0.08)] hover:bg-white hover:shadow-[0_18px_40px_-14px_rgba(13,92,86,0.14)] hover:-translate-y-0.5 transition flex flex-col justify-between gap-5"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-6">
                      <span className="w-12 h-12 rounded-full bg-[#E6F4F0] text-[#0D5C56] border border-[#D5E8E3] flex items-center justify-center group-hover:bg-[#0D5C56] group-hover:text-white transition">
                        {renderFeatureIcon(feat.icon)}
                      </span>
                      {feat.badge && (
                        <span className="text-[11px] font-semibold px-3 py-1 rounded-full bg-white text-[#0D5C56] border border-[#D5E8E3]">
                          {feat.badge}
                        </span>
                      )}
                    </div>
                    <h3 className="font-display text-xl font-bold text-[#132A28] leading-snug">
                      {feat.title}
                    </h3>
                    <p className="text-sm text-[#4B6663] mt-2.5 leading-relaxed">
                      {feat.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Live ERP Interactive Showcase Section */}
        <section
          id="erp-showcase"
          className="py-22 bg-[#F2F9F7] border-y border-[#D5E8E3]"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
              <div className="max-w-3xl">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider px-4 py-1.5 rounded-full bg-white text-[#0D5C56] border border-[#D5E8E3] mb-4">
                  <Database className="w-3.5 h-3.5" /> Connected Laravel ERP Data
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#132A28] tracking-tight">
                  {cms.showcase_title}
                </h2>
                <p className="text-base text-[#4B6663] mt-3 leading-relaxed">
                  {cms.showcase_subtitle}
                </p>
              </div>
              <div className="text-xs text-[#4B6663]">
                API Endpoint:{" "}
                <code className="bg-white border border-[#D5E8E3] px-3 py-1.5 rounded-full font-mono text-[#0D5C56]">
                  GET /api/public/erp-data
                </code>
              </div>
            </div>

            <ErpShowcase erp={erp} />
          </div>
        </section>

        {/* Gentle 4-Step Patient Care Journey */}
        <section className="py-22 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider px-4 py-1.5 rounded-full bg-[#E6F4F0] text-[#0D5C56] border border-[#D5E8E3] mb-4">
                Patient Care Journey
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#132A28] tracking-tight">
                How We Deliver Calm, Seamless Care
              </h2>
              <p className="text-[#4B6663] mt-3 leading-relaxed">
                Every stage connects cleanly between this patient portal and our {cms.site_name} backend operations.
              </p>
            </div>

            <div className="relative">
              {/* Soft dashed seafoam connecting line on desktop */}
              <div
                aria-hidden="true"
                className="hidden lg:block absolute top-8 left-[12%] right-[12%] border-t-2 border-dashed border-[#D5E8E3]"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
                {APP_CONFIG.workflowSteps.map((ws) => (
                  <div
                    key={ws.step}
                    className="flex flex-col items-center text-center px-3"
                  >
                    <div className="w-16 h-16 rounded-full bg-[#E6F4F0] border-2 border-[#D5E8E3] text-[#0D5C56] font-display font-extrabold text-xl flex items-center justify-center shadow-[0_10px_24px_-10px_rgba(13,92,86,0.18)]">
                      {ws.step}
                    </div>
                    <h3 className="font-display font-bold text-[#132A28] text-lg mt-5 leading-snug">
                      {ws.title}
                    </h3>
                    <p className="text-sm text-[#4B6663] mt-2.5 leading-relaxed">
                      {ws.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Patient & Clinician Testimonials (Soft Eucalyptus Mist Light-Mode Section) */}
        {(cms.testimonials_json || []).length > 0 && (
          <section className="py-22 bg-[#EBF6F3] border-y border-[#D5E8E3]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-2xl mb-14">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider px-4 py-1.5 rounded-full bg-white text-[#0D5C56] border border-[#D5E8E3] mb-4">
                  <ShieldCheck className="w-4 h-4 text-[#10B981]" /> Verified Patient Stories
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#132A28] tracking-tight">
                  Trusted by Patients, Families &amp; Clinicians
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {cms.testimonials_json.map((t, idx) => (
                  <div
                    key={idx}
                    className="rounded-3xl bg-white border border-[#D5E8E3] p-7 shadow-[0_12px_32px_-12px_rgba(13,92,86,0.10)] flex flex-col justify-between gap-6"
                  >
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="flex gap-1 text-amber-400">
                          {Array.from({ length: t.rating || 5 }).map((_, s) => (
                            <Star key={s} className="w-4 h-4 fill-amber-400" />
                          ))}
                        </div>
                        <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#E6F4F0] text-[#0D5C56]">
                          Verified
                        </span>
                      </div>
                      <p className="text-sm sm:text-[15px] text-[#132A28] leading-relaxed">
                        &ldquo;{t.quote}&rdquo;
                      </p>
                    </div>
                    <div className="pt-4 border-t border-[#E6F4F0] flex items-center gap-3">
                      <span className="w-10 h-10 rounded-full bg-[#E6F4F0] text-[#0D5C56] font-display font-bold text-xs flex items-center justify-center shrink-0">
                        {t.name
                          .split(" ")
                          .map((w) => w[0])
                          .join("")
                          .slice(0, 2)
                          .toUpperCase()}
                      </span>
                      <div>
                        <div className="font-display font-bold text-[#132A28] text-sm">
                          {t.name}
                        </div>
                        <div className="text-xs text-[#4B6663]">
                          {t.role} · {t.organization}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* FAQ Accordion (Backend-modifiable) */}
        <section className="py-22 bg-[#F7FCFA]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider px-4 py-1.5 rounded-full bg-[#E6F4F0] text-[#0D5C56] border border-[#D5E8E3] mb-4">
                Care Guidance
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#132A28] tracking-tight">
                Frequently Asked Questions
              </h2>
              <p className="text-[#4B6663] mt-2.5">
                Answers managed directly from our Laravel Website CMS.
              </p>
            </div>
            <FaqAccordion items={cms.faq_json || []} />
          </div>
        </section>

        {/* Bottom CTA Sanctuary Banner (Backend-modifiable) */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="relative overflow-hidden rounded-[2rem] bg-[#0D5C56] text-white p-9 sm:p-14 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 shadow-[0_20px_50px_-18px_rgba(13,92,86,0.35)]">
              <div className="absolute -right-20 -top-20 w-80 h-80 rounded-full bg-[radial-gradient(circle,rgba(16,185,129,0.22)_0%,transparent_70%)] pointer-events-none" />
              <div className="max-w-2xl relative z-10">
                <span className="inline-flex items-center gap-2 text-xs font-semibold px-3.5 py-1 rounded-full bg-white/15 text-[#E6F4F0] mb-4">
                  <HeartPulse className="w-3.5 h-3.5 text-[#10B981]" /> Dedicated Patient Care Desk
                </span>
                <h2 className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight">
                  {cms.cta_banner_title}
                </h2>
                <p className="text-[#E6F4F0]/90 mt-3 text-sm sm:text-base leading-relaxed">
                  {cms.cta_banner_subtitle}
                </p>
              </div>
              <Link
                href={cms.cta_banner_button_link || "/contact"}
                className="relative z-10 shrink-0 inline-flex items-center gap-2 px-7 py-4 rounded-full text-sm font-bold bg-[#E6F4F0] hover:bg-white text-[#0D5C56] shadow-[0_12px_28px_-10px_rgba(0,0,0,0.2)] transition"
              >
                {cms.cta_banner_button_text || "Contact Us"}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer cms={cms} apiBaseUrl={apiBaseUrl} />
    </div>
  );
}
