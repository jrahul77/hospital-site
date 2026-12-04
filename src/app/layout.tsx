import type { Metadata } from "next";
import { Outfit, Nunito_Sans } from "next/font/google";
import "./globals.css";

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
  title: "thrumble.hospital — Multi-Specialty Hospital & Unified Clinical Care ERP",
  description:
    "Find specialist doctors across departments, explore NABL-grade laboratory and radiology diagnostics, check hospital branches, and book care inquiries — powered directly by thrumble.hospital ERP.",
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
