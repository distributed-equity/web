import "./globals.css";
import type { Metadata } from "next";
import ResponsiveFooter from "@/components/ResponsiveFooter";
import ResponsiveHeader from "@/components/ResponsiveHeader";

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
    <html lang="en" data-theme="light">
      <head>
        <script
          defer
          src="https://cloud.umami.is/script.js"
          data-website-id="52b3cf9d-a97e-4331-9b8f-2aba8de47394"
        />
      </head>
      <body className="flex min-h-screen flex-col bg-base-100 text-base-content">
        <ResponsiveHeader />
        <main className="flex-1">{children}</main>
        <ResponsiveFooter />
      </body>
    </html>
  );
}
