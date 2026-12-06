import type { Metadata } from "next";
import { Outfit, Nunito_Sans } from "next/font/google";
import "./globals.css";
import { BRAND_LOGO_TEXT } from "@/lib/defaults";

const fontDisplay = Outfit({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-display",
});

const fontBody = Nunito_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
});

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
    <html lang="en" className={`${fontDisplay.variable} ${fontBody.variable}`}>
      <body className="font-sans bg-white text-[#132A28] antialiased selection:bg-[#E6F4F0] selection:text-[#0D5C56]">
        {children}
      </body>
    </html>
  );
}
