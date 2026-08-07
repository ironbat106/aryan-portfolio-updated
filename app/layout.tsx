import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Aryan Ahad Ateeq — Software Engineer",
    template: "%s | Aryan Ahad Ateeq",
  },
  description:
    "Portfolio of Aryan Ahad Ateeq — software engineering, full-stack systems, applied machine learning, and explainable AI research.",
  keywords: [
    "Aryan Ahad Ateeq",
    "Software Engineer",
    "Full Stack Developer",
    "Next.js",
    "TypeScript",
    "Machine Learning",
    "Explainable AI",
    "Bangladesh",
  ],
  authors: [{ name: "Aryan Ahad Ateeq" }],
  creator: "Aryan Ahad Ateeq",
  openGraph: {
    type: "website",
    title: "Aryan Ahad Ateeq — Software Engineer",
    description:
      "Full-stack engineering, systems thinking, and explainable machine learning.",
    url: siteUrl,
    siteName: "Aryan Ahad Ateeq",
    images: [{ url: "/og-card.svg", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Aryan Ahad Ateeq — Software Engineer",
    description:
      "Full-stack engineering, systems thinking, and explainable machine learning.",
    images: ["/og-card.svg"],
  },
  alternates: { canonical: siteUrl },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "dark light",
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0a0b0d" },
    { media: "(prefers-color-scheme: light)", color: "#f2f0ea" },
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Aryan Ahad Ateeq",
    jobTitle: "Software Engineer",
    url: siteUrl,
    email: "mailto:aryanahadateeq02@gmail.com",
    sameAs: [
      "https://github.com/ironbat106",
      "https://www.linkedin.com/in/aryan-ahad-ateeq",
      "https://www.youtube.com/@ironbat106",
      "https://konect.gg/ironbat106",
      "https://www.facebook.com/aryan.ahad.7",
      "https://www.instagram.com/aryan_ironbat106",
    ],
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "American International University-Bangladesh",
    },
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        {children}
      </body>
    </html>
  );
}
