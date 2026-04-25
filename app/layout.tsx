import type { Metadata } from "next";
import "./globals.css";
import "./components.css";
import { Header } from "@/components/layout/Header";
import { BottomNav } from "@/components/layout/BottomNav";

export const metadata: Metadata = {
  title: "SafeWork — Freelance Platform for Women",
  description:
    "SafeWork is a trusted freelance marketplace built for women. Find safe, verified opportunities and connect with a supportive community.",
  keywords: ["freelance", "women", "remote work", "safe work", "jobs"],
  openGraph: {
    title: "SafeWork — Freelance Platform for Women",
    description: "Find safe, verified freelance opportunities built for women.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main className="page-content">{children}</main>
        <BottomNav />
      </body>
    </html>
  );
}
