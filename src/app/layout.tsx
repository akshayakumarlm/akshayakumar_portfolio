import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { Navbar } from "@/components/layout/Navbar";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Akshaya Kumar - Frontend Developer",
  description: "Portfolio of Akshaya Kumar, a frontend developer specialising in Angular and React.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${geist.variable} font-sans antialiased bg-white text-zinc-900`}>
        <Navbar></Navbar>
        <div className="pt-14">
          {children}
        </div>
      </body>
    </html>
  );
}
