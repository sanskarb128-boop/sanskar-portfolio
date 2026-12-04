
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sanskar Bhatt | Full-Stack Developer",
  description:
    "Portfolio of Sanskar Bhatt — Full-Stack Developer interested in web development, AI, software engineering and embedded systems.",
  keywords: [
    "Sanskar Bhatt",
    "Full Stack Developer",
    "React Developer",
    "Next.js Developer",
    "Software Engineer",
  ],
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
