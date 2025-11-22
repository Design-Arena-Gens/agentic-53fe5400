import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Business AI Agent - Intelligent Automation for Your Company",
  description: "Deploy AI-powered agents to automate customer service, sales, and business operations.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
