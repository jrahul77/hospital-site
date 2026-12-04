import { Shield } from "lucide-react";
import { fetchPageData } from "@/lib/api";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { MarkdownRenderer } from "@/components/MarkdownRenderer";

export const dynamic = "force-dynamic";

export default async function PrivacyPolicyPage() {
  const { cms, connected, apiBaseUrl } = await fetchPageData("privacy-policy");

  return (
    <div className="min-h-screen flex flex-col bg-[#F7FCFA] text-[#132A28]">
      <Navbar cms={cms} connected={connected} apiBaseUrl={apiBaseUrl} />

      <main className="flex-1">
        <section className="bg-gradient-to-b from-[#F2F9F7] via-[#F7FCFA] to-white border-b border-[#D5E8E3]/80 py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider px-4 py-1.5 rounded-full bg-[#E6F4F0] text-[#0D5C56] border border-[#D5E8E3] mb-4">
              <Shield className="w-3.5 h-3.5" /> Legal &amp; Privacy Governance
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#132A28]">
              Privacy Policy
            </h1>
            <p className="text-[#4B6663] mt-2 text-sm">
              {cms.site_name} · Managed via Laravel Website CMS
            </p>
          </div>
        </section>

        <section className="py-14">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white rounded-3xl border border-[#D5E8E3] p-7 sm:p-11 shadow-[0_12px_32px_-12px_rgba(13,92,86,0.10)]">
              <MarkdownRenderer content={cms.privacy_policy_content} />
            </div>
          </div>
        </section>
      </main>

      <Footer cms={cms} apiBaseUrl={apiBaseUrl} />
    </div>
  );
}
