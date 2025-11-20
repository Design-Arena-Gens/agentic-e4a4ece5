import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "How to Make an App",
  description: "A concise, practical guide on building and deploying apps",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
