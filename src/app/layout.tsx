import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

const siteTitle = "Sai Nikhil | Software Engineer & Researcher | Portfolio";
const siteDescription =
  "Sai Nikhil's official portfolio and research publication website. Software Engineer and Researcher specializing in distributed systems, web architectures, and full-stack engineering.";
const siteKeywords = [
  "Sai Nikhil",
  "Sai Nikhil portfolio",
  "Sai Nikhil research",
  "Sai Nikhil LinkedIn",
  "Sai Nikhil software engineer",
  "Sai Nikhil researcher",
  "Sai Nikhil full stack",
  "Sai Nikhil GitHub",
  "Software Engineer",
  "Distributed Systems",
  "Web Architecture"
];

export const metadata: Metadata = {
  metadataBase: new URL("https://portfolio-sainikhil.vercel.app"),
  title: {
    default: siteTitle,
    template: "%s | Sai Nikhil"
  },
  description: siteDescription,
  keywords: siteKeywords,
  authors: [{ name: "Sai Nikhil", url: "https://www.linkedin.com" }],
  creator: "Sai Nikhil",
  publisher: "Sai Nikhil",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1
    }
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    title: siteTitle,
    description: siteDescription,
    siteName: "Sai Nikhil Portfolio",
    images: [
      {
        url: "/Portfolio/easlo-laptop.svg",
        width: 800,
        height: 600,
        alt: "Sai Nikhil Portfolio"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: ["/Portfolio/easlo-laptop.svg"]
  },
  icons: {
    icon: "/Portfolio/easlo-laptop.svg"
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLdPerson = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Sai Nikhil",
    jobTitle: "Software Engineer & Researcher",
    url: "https://portfolio-sainikhil.vercel.app",
    sameAs: [
      "https://github.com/Sai0Nikhil",
      "https://www.linkedin.com/in/sai-nikhil",
      "https://www.linkedin.com"
    ],
    knowsAbout: [
      "Software Engineering",
      "Distributed Systems",
      "MongoDB",
      "React",
      "Next.js",
      "Computer Science Research"
    ]
  };

  return (
    <html lang="en">
      <head>
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/npm/katex@0.16.25/dist/katex.min.css"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdPerson) }}
        />
      </head>
      <body className="bg-white text-[#37352f] antialiased selection:bg-[#cde1f8]">
        {children}
      </body>
    </html>
  );
}
