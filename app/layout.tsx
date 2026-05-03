import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "HandbookScan – Employee Handbook Compliance Scanner",
  description: "AI scans your employee handbook against state and federal labor laws, flagging missing required policies before they become legal liabilities."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="9ea52dd9-7d38-4e66-a7ef-0f1bb600942f"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
