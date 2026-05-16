import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Incident Cost Impact Calculator",
  description: "Calculate the real business cost of incidents. Track duration, affected users, lost revenue, and team time to understand the true impact of outages."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="836e5245-f70d-4c60-9a59-fa245ed181d2"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
