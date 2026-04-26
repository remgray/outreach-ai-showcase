import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Outreach AI · Extension showcase",
  description:
    "UI showcase of an AI-powered LinkedIn outreach Chrome extension — popup, content drawer, templates library. Built with WXT + React + Tailwind v4.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
