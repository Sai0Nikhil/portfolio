import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

const siteTitle = "Sai Nikhil Vukka | Undergraduate Researcher in Speech Technology, ML & Data Science";
const siteDescription =
  "Official academic portfolio and CV of Sai Nikhil Vukka — Dual-degree undergraduate researcher at IIT Madras (B.S. Data Science) and KL University (B.Tech CSE Honors through Research), working on Speech Technology, Clinical AI, Machine Learning, and Data Science.";
const siteKeywords = [
  "Sai Nikhil",
  "Sai Nikhil Vukka",
  "Sai Nikhil Vukka IIT Madras",
  "Sai Nikhil Vukka KL University",
  "Sai Nikhil portfolio",
  "Sai Nikhil research",
  "Sai Nikhil LinkedIn",
  "sai-nikhil-vukka-iitm",
  "Speech Technology Researcher",
  "Clinical AI",
  "Machine Learning",
  "Data Science",
  "Dysarthric Speech",
  "Zenodo"
];

export const metadata: Metadata = {
  metadataBase: new URL("https://portfolio-sainikhil.vercel.app"),
  title: {
    default: siteTitle,
    template: "%s | Sai Nikhil Vukka"
  },
  description: siteDescription,
  keywords: siteKeywords,
  authors: [{ name: "Sai Nikhil Vukka", url: "https://www.linkedin.com/in/sai-nikhil-vukka-iitm" }],
  creator: "Sai Nikhil Vukka",
  publisher: "Sai Nikhil Vukka",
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
    siteName: "Sai Nikhil Vukka Portfolio",
    images: [
      {
        url: "/Portfolio/easlo-laptop.svg",
        width: 800,
        height: 600,
        alt: "Sai Nikhil Vukka Portfolio"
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
    name: "Sai Nikhil Vukka",
    alternateName: "Sai Nikhil",
    jobTitle: "Undergraduate Researcher in Speech Technology, Machine Learning and Data Science",
    email: "mailto:25f2005507@ds.study.iitm.ac.in",
    url: "https://portfolio-sainikhil.vercel.app",
    affiliation: [
      {
        "@type": "CollegeOrUniversity",
        name: "Indian Institute of Technology Madras"
      },
      {
        "@type": "CollegeOrUniversity",
        name: "KL University"
      }
    ],
    sameAs: [
      "https://www.linkedin.com/in/sai-nikhil-vukka-iitm",
      "https://github.com/Sai0Nikhil"
    ],
    knowsAbout: [
      "Speech Technology",
      "Clinical AI",
      "Machine Learning",
      "Data Science",
      "Automatic Speech Recognition",
      "Text-to-Speech",
      "String Matching Algorithms",
      "Spectral Graph Theory"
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
