
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LearnWise AI",
  description: "Learn. Play. Level Up.",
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
