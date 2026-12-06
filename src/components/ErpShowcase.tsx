"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Stethoscope,
  Building,
  ScanLine,
  Search,
  CalendarPlus,
  MapPin,
  Sparkles,
  Phone,
} from "lucide-react";

export function ErpShowcase({ erp }: { erp: Record<string, any> }) {
  const [tab, setTab] = useState<"doctors" | "departments" | "diagnostics">("doctors");
  const [query, setQuery] = useState("");

  const doctors: any[] = erp.doctors || [];
  const departments: any[] = erp.departments || [];
  const radiology: any[] = erp.radiology_exams || [];
  const services: any[] = erp.services || [];
  const branches: any[] = erp.branches || [];

  const filteredDoctors = doctors.filter((d) =>
    `${d.name || ""} ${d.department || ""} ${d.profile || ""}`
      .toLowerCase()
      .includes(query.toLowerCase())
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="inline-flex flex-wrap rounded-full bg-[#E6F4F0] border border-[#D5E8E3] p-1.5 gap-1">
          {[
            { id: "doctors", label: "Specialist Doctors", icon: Stethoscope },
            { id: "departments", label: "Clinical Departments", icon: Building },
            { id: "diagnostics", label: "Imaging & Services", icon: ScanLine },
          ].map((t) => {
            const Icon = t.icon;
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                onClick={() => setTab(t.id as any)}
                className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition ${
                  active
                    ? "bg-white text-[#0D5C56] shadow-[0_6px_20px_-6px_rgba(13,92,86,0.16)]"
                    : "text-[#4B6663] hover:text-[#132A28]"
                }`}
              >
                <Icon className={`w-4 h-4 ${active ? "text-[#0D5C56]" : "text-[#4B6663]"}`} />
                {t.label}
              </button>
            );
          })}
        </div>

        {tab === "doctors" && (
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 text-[#4B6663] absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search doctor or specialty..."
              className="w-full rounded-full border border-[#D5E8E3] bg-white pl-11 pr-5 py-2.5 text-sm text-[#132A28] placeholder:text-[#4B6663]/70 shadow-[0_6px_20px_-10px_rgba(13,92,86,0.08)] focus:outline-none focus:ring-2 focus:ring-[#0D5C56]/15 focus:border-[#0D5C56] transition"
            />
          </div>
        )}
      </div>

      {tab === "doctors" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredDoctors.map((doc) => (
            <div
              key={doc.id}
              className="bg-white rounded-3xl border border-[#D5E8E3] p-6 sm:p-7 shadow-[0_12px_32px_-12px_rgba(13,92,86,0.10)] hover:shadow-[0_18px_40px_-14px_rgba(13,92,86,0.16)] hover:-translate-y-0.5 transition flex flex-col justify-between gap-5"
            >
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 rounded-full bg-[#E6F4F0] text-[#0D5C56] border border-[#D5E8E3] flex items-center justify-center font-display font-bold text-base shrink-0">
                  {String(doc.name || "DR")
                    .replace(/^Dr\.?\s*/i, "")
                    .slice(0, 2)
                    .toUpperCase()}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-display font-bold text-[#132A28] text-lg leading-snug">
                      {doc.name}
                    </h3>
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#E6F4F0] text-[#0D5C56]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
                      Accepting Patients
                    </span>
                  </div>
                  <div className="inline-block text-xs font-semibold text-[#0284C7] mt-1">
                    {doc.department || "Specialist Clinician"}
                  </div>
                  {doc.profile && (
                    <p className="text-xs sm:text-sm text-[#4B6663] mt-2 leading-relaxed">
                      {doc.profile}
                    </p>
                  )}
                </div>
              </div>
              <div className="pt-4 border-t border-[#E6F4F0] flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 text-xs text-[#4B6663] font-medium">
                  <Phone className="w-3.5 h-3.5 text-[#0D5C56]" />
                  {doc.phone || "By Appointment"}
                </span>
                <Link
                  href={`/contact?type=opd_appointment&subject=${encodeURIComponent(`Outpatient Appointment with ${doc.name}`)}`}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#0D5C56] hover:bg-[#094540] text-white text-xs font-semibold shadow-[0_8px_20px_-6px_rgba(13,92,86,0.3)] transition"
                >
                  <CalendarPlus className="w-3.5 h-3.5" /> Request Slot
                </Link>
              </div>
            </div>
          ))}
          {filteredDoctors.length === 0 && (
            <div className="md:col-span-2 bg-white rounded-3xl border border-[#D5E8E3] p-10 text-center text-sm text-[#4B6663]">
              No specialists matched &ldquo;{query}&rdquo;. Try another specialty or clear the search filter.
            </div>
          )}
        </div>
      )}

      {tab === "departments" && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {departments.map((dept) => (
            <div
              key={dept.id}
              className="bg-white rounded-3xl border border-[#D5E8E3] p-6 sm:p-7 shadow-[0_12px_32px_-12px_rgba(13,92,86,0.10)] hover:shadow-[0_18px_36px_-14px_rgba(13,92,86,0.15)] transition flex flex-col justify-between gap-4"
            >
              <div>
                <div className="w-11 h-11 rounded-full bg-[#E6F4F0] text-[#0D5C56] flex items-center justify-center mb-4">
                  <Building className="w-5 h-5" />
                </div>
                <h3 className="font-display font-bold text-[#132A28] text-base sm:text-lg leading-snug">
                  {dept.name}
                </h3>
                <p className="text-xs sm:text-sm text-[#4B6663] mt-2.5 leading-relaxed">
                  {dept.description || "Comprehensive inpatient and outpatient clinical care."}
                </p>
              </div>
              <div className="pt-3 border-t border-[#E6F4F0] flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#0D5C56]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" /> Accepting Referrals
                </span>
                <Link
                  href={`/contact?type=opd_appointment&subject=${encodeURIComponent(`Department Inquiry: ${dept.name}`)}`}
                  className="text-xs font-semibold text-[#0D5C56] hover:text-[#094540] hover:underline underline-offset-4"
                >
                  Inquire &rarr;
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === "diagnostics" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-3xl border border-[#D5E8E3] p-6 sm:p-8 shadow-[0_12px_32px_-12px_rgba(13,92,86,0.10)] space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 rounded-full bg-[#E0F2FE] text-[#0284C7] flex items-center justify-center">
                <ScanLine className="w-5 h-5" />
              </span>
              <h4 className="font-display font-bold text-[#132A28] text-lg">
                Radiology &amp; Imaging Modalities
              </h4>
            </div>
            <div className="divide-y divide-[#E6F4F0]">
              {radiology.map((r) => (
                <div
                  key={r.id}
                  className="flex items-center justify-between gap-3 py-3.5 first:pt-1 last:pb-0 text-sm"
                >
                  <span className="font-medium text-[#132A28]">{r.name}</span>
                  <span className="shrink-0 text-xs font-semibold px-3 py-1 rounded-full bg-[#E0F2FE] text-[#0284C7]">
                    {r.modality}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-3xl border border-[#D5E8E3] p-6 sm:p-8 shadow-[0_12px_32px_-12px_rgba(13,92,86,0.10)] space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 rounded-full bg-[#E6F4F0] text-[#0D5C56] flex items-center justify-center">
                <Sparkles className="w-5 h-5" />
              </span>
              <h4 className="font-display font-bold text-[#132A28] text-lg">
                Featured Care Packages
              </h4>
            </div>
            <div className="divide-y divide-[#E6F4F0]">
              {services.map((s) => (
                <div key={s.id} className="py-3.5 first:pt-1 last:pb-0">
                  <div className="font-display font-semibold text-[#132A28] text-sm sm:text-base">
                    {s.title}
                  </div>
                  <p className="text-xs sm:text-sm text-[#4B6663] mt-1 leading-relaxed">
                    {s.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {branches.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
          {branches.map((b) => (
            <div
              key={b.id}
              className="rounded-3xl bg-[#E6F4F0]/90 border border-[#D5E8E3] text-[#132A28] p-6 flex items-start gap-4 shadow-[0_10px_28px_-14px_rgba(13,92,86,0.12)]"
            >
              <span className="w-11 h-11 rounded-full bg-[#0D5C56] text-white flex items-center justify-center shrink-0 mt-0.5">
                <MapPin className="w-5 h-5" />
              </span>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <div className="font-display font-bold text-base text-[#132A28]">{b.name}</div>
                  <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-white text-[#0D5C56] border border-[#D5E8E3]">
                    Open Campus
                  </span>
                </div>
                <div className="text-xs sm:text-sm text-[#4B6663] mt-1">{b.address}</div>
                {b.phone && (
                  <div className="text-xs font-semibold text-[#0D5C56] mt-2 inline-flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5" />
                    {b.phone}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
