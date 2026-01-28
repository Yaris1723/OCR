import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { FileProvider } from "@/context/file-context";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SmartDoc AI - Convert Documents to Data",
  description: "Turn scanned PDFs, images, and handwritten files into machine-readable data.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} antialiased bg-slate-50 text-slate-900 font-sans`}
      >
        <FileProvider>
          {children}
        </FileProvider>
      </body>
    </html>
  );
}
