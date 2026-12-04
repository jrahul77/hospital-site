import Link from "next/link";
import { Target, Eye, HeartHandshake, Users, ArrowRight } from "lucide-react";
import { fetchPageData } from "@/lib/api";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export const dynamic = "force-dynamic";

export default async function AboutPage() {
  const { cms, connected, apiBaseUrl } = await fetchPageData("about");

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#132A28]">
      <Navbar cms={cms} connected={connected} apiBaseUrl={apiBaseUrl} />

      <main className="flex-1">
        <section className="relative overflow-hidden bg-gradient-to-b from-[#F2F9F7] via-[#F7FCFA] to-white border-b border-[#D5E8E3]/70 py-20">
          <div className="absolute -top-24 right-0 w-96 h-96 rounded-full bg-[radial-gradient(circle,rgba(16,185,129,0.10)_0%,transparent_70%)] pointer-events-none" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <span className="inline-block text-xs font-semibold uppercase tracking-wider px-4 py-1.5 rounded-full bg-[#E6F4F0] text-[#0D5C56] border border-[#D5E8E3] mb-4">
              About {cms.site_name}
            </span>
            <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-[#132A28] max-w-4xl">
              {cms.about_title}
            </h1>
            <p className="text-lg text-[#4B6663] mt-4 leading-relaxed max-w-3xl">
              {cms.about_subtitle}
            </p>
          </div>
        </section>

        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7 space-y-6">
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#132A28]">
                Our Story
              </h2>
              <p className="text-[#4B6663] leading-relaxed text-base whitespace-pre-line">
                {cms.about_story}
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-3">
                {(cms.stats_json || []).map((s, idx) => (
                  <div
                    key={idx}
                    className="rounded-3xl border border-[#D5E8E3] p-5 bg-[#F7FCFA] shadow-[0_8px_24px_-12px_rgba(13,92,86,0.08)]"
                  >
                    <div className="font-display text-2xl font-extrabold text-[#0D5C56]">
                      {s.value}
                      {s.suffix || ""}
                    </div>
                    <div className="text-xs font-medium text-[#4B6663] mt-1">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 space-y-5">
              <div className="rounded-3xl border border-[#D5E8E3] p-7 bg-[#F7FCFA] shadow-[0_12px_32px_-12px_rgba(13,92,86,0.08)]">
                <div className="flex items-center gap-3 font-display font-bold text-[#132A28] text-lg mb-3">
                  <span className="w-10 h-10 rounded-full bg-[#E6F4F0] text-[#0D5C56] flex items-center justify-center">
                    <Target className="w-5 h-5" />
                  </span>
                  Our Mission
                </div>
                <p className="text-sm text-[#4B6663] leading-relaxed">{cms.mission}</p>
              </div>
              <div className="rounded-3xl border border-[#D5E8E3] p-7 bg-[#F7FCFA] shadow-[0_12px_32px_-12px_rgba(13,92,86,0.08)]">
                <div className="flex items-center gap-3 font-display font-bold text-[#132A28] text-lg mb-3">
                  <span className="w-10 h-10 rounded-full bg-[#E0F2FE] text-[#0284C7] flex items-center justify-center">
                    <Eye className="w-5 h-5" />
                  </span>
                  Our Vision
                </div>
                <p className="text-sm text-[#4B6663] leading-relaxed">{cms.vision}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Core Values */}
        {(cms.values_json || []).length > 0 && (
          <section className="py-20 border-y border-[#D5E8E3] bg-[#EBF6F3]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider px-4 py-1.5 rounded-full bg-white text-[#0D5C56] border border-[#D5E8E3] mb-4">
                <HeartHandshake className="w-4 h-4" /> Guiding Principles
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#132A28] mb-10">
                Core Values We Live By
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {cms.values_json.map((v, i) => (
                  <div
                    key={i}
                    className="bg-white rounded-3xl border border-[#D5E8E3] p-7 shadow-[0_12px_32px_-12px_rgba(13,92,86,0.10)]"
                  >
                    <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#E6F4F0] text-[#0D5C56] font-display font-bold text-xs mb-4">
                      0{i + 1}
                    </span>
                    <h3 className="font-display font-bold text-[#132A28] text-lg">{v.title}</h3>
                    <p className="text-sm text-[#4B6663] mt-2 leading-relaxed">{v.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Leadership Team */}
        {(cms.team_json || []).length > 0 && (
          <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider px-4 py-1.5 rounded-full bg-[#E6F4F0] text-[#0D5C56] border border-[#D5E8E3] mb-4">
                <Users className="w-4 h-4" /> Leadership
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#132A28] mb-10">
                Meet Our Leadership Team
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {cms.team_json.map((member, idx) => (
                  <div
                    key={idx}
                    className="rounded-3xl border border-[#D5E8E3] p-7 bg-[#F7FCFA] hover:bg-white shadow-[0_12px_32px_-12px_rgba(13,92,86,0.08)] hover:shadow-[0_16px_36px_-14px_rgba(13,92,86,0.14)] transition"
                  >
                    <div className="w-14 h-14 rounded-full bg-[#0D5C56] text-white flex items-center justify-center font-display font-bold text-base mb-5 shadow-[0_8px_20px_-6px_rgba(13,92,86,0.3)]">
                      {member.name
                        .split(" ")
                        .map((w) => w[0])
                        .join("")
                        .slice(0, 2)
                        .toUpperCase()}
                    </div>
                    <h3 className="font-display font-bold text-[#132A28] text-lg">{member.name}</h3>
                    <div className="text-xs font-semibold text-[#0284C7] mt-1">{member.role}</div>
                    <p className="text-sm text-[#4B6663] mt-3 leading-relaxed">{member.bio}</p>
                  </div>
                ))}
              </div>

              <div className="mt-14 text-center">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-7 py-4 rounded-full text-sm font-semibold bg-[#0D5C56] hover:bg-[#094540] text-white shadow-[0_12px_28px_-10px_rgba(13,92,86,0.35)] transition"
                >
                  Connect With Our Team <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </section>
        )}
      </main>

      <Footer cms={cms} apiBaseUrl={apiBaseUrl} />
    </div>
  );
}
