import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sai Chandan Thumma — Creative Developer",
  description:
    "Full-Stack Developer & App Developer specializing in React, Node.js, React Native and Machine Learning. Based in Coimbatore.",
  openGraph: {
    title: "Sai Chandan Thumma — Creative Developer",
    description: "Full-Stack Developer & App Developer Portfolio",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="bg-[#0d0d0d] text-[#e8e8e8] overflow-x-hidden" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
