import { Suspense } from "react";
import { Mail, Phone, MapPin, Clock, ShieldCheck } from "lucide-react";
import { fetchPageData } from "@/lib/api";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ContactForm } from "@/components/ContactForm";

export const dynamic = "force-dynamic";

export default async function ContactPage() {
  const { cms, connected, apiBaseUrl } = await fetchPageData("contact");

  return (
    <div className="min-h-screen flex flex-col bg-[#F7FCFA] text-[#132A28]">
      <Navbar cms={cms} connected={connected} apiBaseUrl={apiBaseUrl} />

      <main className="flex-1">
        <section className="relative overflow-hidden bg-gradient-to-b from-[#F2F9F7] via-[#F7FCFA] to-white border-b border-[#D5E8E3]/80 py-18">
          <div className="absolute -top-20 right-0 w-96 h-96 rounded-full bg-[radial-gradient(circle,rgba(16,185,129,0.10)_0%,transparent_70%)] pointer-events-none" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <span className="inline-block text-xs font-semibold uppercase tracking-wider px-4 py-1.5 rounded-full bg-[#E6F4F0] text-[#0D5C56] border border-[#D5E8E3] mb-4">
              Direct ERP Contact Desk
            </span>
            <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#132A28]">
              Contact {cms.site_name}
            </h1>
            <p className="text-[#4B6663] mt-3 max-w-2xl text-base leading-relaxed">
              Submit your inquiry below — it is delivered straight to our Laravel ERP Admin Panel with a unique tracking reference.
            </p>
          </div>
        </section>

        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-5">
              <div className="bg-white rounded-3xl border border-[#D5E8E3] p-7 shadow-[0_12px_32px_-12px_rgba(13,92,86,0.10)] space-y-6">
                <h2 className="font-display text-xl font-bold text-[#132A28]">Reach Us Directly</h2>
                <div className="space-y-4 text-sm">
                  <div className="flex items-start gap-3.5">
                    <span className="w-10 h-10 rounded-full bg-[#E6F4F0] text-[#0D5C56] flex items-center justify-center shrink-0">
                      <Mail className="w-4 h-4" />
                    </span>
                    <div>
                      <div className="text-xs font-semibold text-[#4B6663]">Email</div>
                      <a
                        href={`mailto:${cms.contact_email}`}
                        className="font-semibold text-[#132A28] hover:text-[#0D5C56] hover:underline"
                      >
                        {cms.contact_email}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3.5">
                    <span className="w-10 h-10 rounded-full bg-[#E6F4F0] text-[#0D5C56] flex items-center justify-center shrink-0">
                      <Phone className="w-4 h-4" />
                    </span>
                    <div>
                      <div className="text-xs font-semibold text-[#4B6663]">Phone</div>
                      <div className="font-semibold text-[#132A28]">{cms.contact_phone}</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3.5">
                    <span className="w-10 h-10 rounded-full bg-[#E0F2FE] text-[#0284C7] flex items-center justify-center shrink-0">
                      <MapPin className="w-4 h-4" />
                    </span>
                    <div>
                      <div className="text-xs font-semibold text-[#4B6663]">Address</div>
                      <div className="text-[#4B6663] leading-relaxed">{cms.contact_address}</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3.5">
                    <span className="w-10 h-10 rounded-full bg-[#E6F4F0] text-[#0D5C56] flex items-center justify-center shrink-0">
                      <Clock className="w-4 h-4" />
                    </span>
                    <div>
                      <div className="text-xs font-semibold text-[#4B6663]">Operating Hours</div>
                      <div className="text-[#4B6663] leading-relaxed">{cms.business_hours}</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-[#E6F4F0]/80 rounded-3xl border border-[#D5E8E3] p-6 space-y-2.5">
                <div className="flex items-center gap-2 font-display font-bold text-[#132A28] text-sm">
                  <ShieldCheck className="w-4 h-4 text-[#10B981]" /> Admin Panel Integration
                </div>
                <p className="text-xs text-[#4B6663] leading-relaxed">
                  Messages submitted here POST to{" "}
                  <code className="bg-white border border-[#D5E8E3] px-2 py-0.5 rounded-full font-mono text-[#0D5C56]">
                    /api/public/contact
                  </code>{" "}
                  on the Laravel backend and appear immediately in the{" "}
                  <strong className="text-[#132A28]">Contact Inquiries</strong> inbox inside the ERP Admin Panel.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <Suspense
                fallback={
                  <div className="bg-white rounded-3xl border border-[#D5E8E3] p-8 text-sm text-[#4B6663]">
                    Loading contact form...
                  </div>
                }
              >
                <ContactForm />
              </Suspense>
            </div>
          </div>
        </section>
      </main>

      <Footer cms={cms} apiBaseUrl={apiBaseUrl} />
    </div>
  );
}
