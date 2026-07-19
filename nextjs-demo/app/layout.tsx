import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "COMP.7214 · Next.js SPA Demo",
  description:
    "A single-page application demo built with Next.js (App Router) and React for COMP.7214.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
