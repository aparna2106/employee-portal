import type { Metadata } from "next";
import { Suspense, type ReactNode } from "react";
import { Navbar } from "../components/Navbar";
import "./globals.css";

export const metadata: Metadata = {
  title: "Employee Portal | Employee Management System",
  description: "Employee Directory with Dynamic Navigation.",
};

function NavbarFallback() {
  return (
    <header className="border-b border-slate-800 bg-slate-950">
      <div className="mx-auto flex max-w-5xl items-center px-4 py-4 sm:px-6">
        <span className="text-lg font-bold tracking-tight text-white">
          Employee Portal
        </span>
      </div>
    </header>
  );
}

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en" className="h-full dark">
      <body className="flex min-h-screen flex-col bg-slate-950 text-slate-100 antialiased">
        <Suspense fallback={<NavbarFallback />}>
          <Navbar />
        </Suspense>

        <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8 sm:px-6 sm:py-10">
          {children}
        </main>

        <footer className="border-t border-slate-800 bg-slate-950">
          <div className="mx-auto max-w-5xl px-4 py-5 text-sm text-slate-400 sm:px-6">
            Employee Management System
          </div>
        </footer>
      </body>
    </html>
  );
}
