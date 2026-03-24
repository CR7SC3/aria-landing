import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Aria — Your AI academic assistant",
  description:
    "Aria syncs your Canvas deadlines, Google Calendar, and Gmail to send you daily briefings and alerts over SMS. Never miss a deadline again.",
  openGraph: {
    title: "Aria — Your AI academic assistant",
    description:
      "Daily briefings, deadline alerts, and study reminders — all over SMS. No new app to open.",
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
      <body className={inter.className}>{children}</body>
    </html>
  );
}
