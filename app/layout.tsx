import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "OpenTrack Vision",
  description:
    "Track numbers, visualize live locations, and view open access builder cameras from a single dashboard."
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="bg-slate-950">
      <body className="min-h-screen bg-slate-950 text-slate-100 antialiased">
        {children}
      </body>
    </html>
  );
}
