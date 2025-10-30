import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bake Cake - Lead Generation Dashboard",
  description: "AI-powered lead generation for baking tools & accessories",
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
