"use client";

import { useState } from "react";
import Link from "next/link";
import { Stethoscope, Building, ScanLine, Search, CalendarPlus, MapPin } from "lucide-react";

export function ErpShowcase({ erp }: { erp: Record<string, any> }) {
  const [tab, setTab] = useState<"doctors" | "departments" | "diagnostics">("doctors");
  const [query, setQuery] = useState("");

  const doctors: any[] = erp.doctors || [];
  const departments: any[] = erp.departments || [];
  const radiology: any[] = erp.radiology_exams || [];
  const services: any[] = erp.services || [];
  const branches: any[] = erp.branches || [];

  const filteredDoctors = doctors.filter((d) =>
    `${d.name || ""} ${d.department || ""} ${d.profile || ""}`.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="inline-flex flex-wrap rounded-xl bg-teal-100/70 p-1">
          {[
            { id: "doctors", label: "Specialist Doctors", icon: Stethoscope },
            { id: "departments", label: "Clinical Departments", icon: Building },
            { id: "diagnostics", label: "Imaging & Services", icon: ScanLine },
          ].map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                onClick={() => setTab(t.id as any)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition ${
                  tab === t.id ? "bg-white text-teal-950 shadow-xs" : "text-teal-900/75 hover:text-teal-950"
                }`}
              >
                <Icon className="w-4 h-4 text-teal-600" />
                {t.label}
              </button>
            );
          })}
        </div>

        {tab === "doctors" && (
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search doctor or specialty..."
              className="w-full rounded-xl border border-slate-200 bg-white pl-10 pr-4 py-2 text-sm focus:outline-none focus:border-teal-600"
            />
          </div>
        )}
      </div>

      {tab === "doctors" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filteredDoctors.map((doc) => (
            <div key={doc.id} className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs hover:shadow-md transition flex flex-col justify-between gap-4">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-teal-50 text-teal-800 border border-teal-200 flex items-center justify-center font-bold text-base shrink-0">
                  {String(doc.name || "DR").replace(/^Dr\.?\s*/i, "").slice(0, 2).toUpperCase()}
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-lg">{doc.name}</h3>
                  <div className="text-xs font-semibold text-teal-700 mt-0.5">{doc.department || "Specialist Clinician"}</div>
                  {doc.profile && <p className="text-xs text-slate-600 mt-2">{doc.profile}</p>}
                </div>
              </div>
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                <span className="text-xs text-slate-500">{doc.phone || "OPD By Appointment"}</span>
                <Link
                  href={`/contact?type=opd_appointment&subject=${encodeURIComponent(`OPD Appointment with ${doc.name}`)}`}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold transition"
                >
                  <CalendarPlus className="w-3.5 h-3.5" /> Request Slot
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === "departments" && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {departments.map((dept) => (
            <div key={dept.id} className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
              <h3 className="font-bold text-slate-900">{dept.name}</h3>
              <p className="text-xs text-slate-600 mt-2 leading-relaxed">{dept.description || "Comprehensive inpatient and outpatient clinical care."}</p>
            </div>
          ))}
        </div>
      )}

      {tab === "diagnostics" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-3">
            <h4 className="font-bold text-slate-900">Radiology & Imaging Modalities</h4>
            {radiology.map((r) => (
              <div key={r.id} className="flex items-center justify-between py-2 border-b border-slate-100 last:border-0 text-sm">
                <span className="font-medium text-slate-800">{r.name}</span>
                <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-sky-50 text-sky-800">{r.modality}</span>
              </div>
            ))}
          </div>
          <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-3">
            <h4 className="font-bold text-slate-900">Featured Care Packages</h4>
            {services.map((s) => (
              <div key={s.id} className="py-2 border-b border-slate-100 last:border-0">
                <div className="font-semibold text-slate-900 text-sm">{s.title}</div>
                <p className="text-xs text-slate-600 mt-0.5">{s.description}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {branches.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {branches.map((b) => (
            <div key={b.id} className="rounded-xl bg-teal-950 text-white p-5 flex items-start gap-3">
              <MapPin className="w-5 h-5 text-teal-300 shrink-0 mt-0.5" />
              <div>
                <div className="font-bold text-sm">{b.name}</div>
                <div className="text-xs text-teal-200/80 mt-0.5">{b.address}</div>
                {b.phone && <div className="text-xs font-mono text-teal-300 mt-1">{b.phone}</div>}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
