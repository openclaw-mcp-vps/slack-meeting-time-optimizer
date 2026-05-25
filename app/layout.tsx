import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Slack Meeting Time Optimizer – Find Optimal Meeting Times Across Timezones",
  description: "Analyzes team availability and suggests best meeting times for distributed teams. Perfect for remote team leads and project managers."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="29020181-783e-4e69-ab3e-3f64f1800a1b"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">
        {children}
      </body>
    </html>
  );
}
