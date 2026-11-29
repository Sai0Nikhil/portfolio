import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Portfolio",
  description: "Personal Portfolio & Research Showcase",
  icons: {
    icon: "/Portfolio/easlo-laptop.svg"
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/npm/katex@0.16.25/dist/katex.min.css"
        />
      </head>
      <body className="bg-white text-[#37352f] antialiased selection:bg-[#cde1f8]">
        {children}
      </body>
    </html>
  );
}
