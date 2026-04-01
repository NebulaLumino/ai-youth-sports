import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI Youth Sports Coach",
  description: "Age-appropriate training programs and coaching guidance for young athletes",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-900 text-white min-h-screen">{children}</body>
    </html>
  );
}
