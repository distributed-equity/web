import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Distributed Equity",
  description: "Empowering Human Creativity in the Age of AI",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head><script defer src="https://cloud.umami.is/script.js" data-website-id="52b3cf9d-a97e-4331-9b8f-2aba8de47394"></script></head>
      <body>{children}</body>
    </html>
  );
}
