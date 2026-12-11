import type { Metadata } from "next";
import "./globals.css";
import { BRAND_LOGO_TEXT } from "@/lib/defaults";

export const metadata: Metadata = {
  title: `${BRAND_LOGO_TEXT} — Multi-Specialty Medical Center & HIPAA-Compliant EHR`,
  description:
    `Find board-certified MD/DO specialists across departments, explore CAP-accredited laboratory and radiology diagnostics, check medical center campuses, and book care inquiries — powered directly by ${BRAND_LOGO_TEXT} ERP.`,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@500;600;700;800&family=Nunito+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-sans bg-white text-[#132A28] antialiased selection:bg-[#E6F4F0] selection:text-[#0D5C56]">
        {children}
      </body>
    </html>
  );
}
