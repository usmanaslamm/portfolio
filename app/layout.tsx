import type { Metadata } from "next";
import { Inter, DM_Sans } from "next/font/google";

import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

const siteUrl = "https://portfolio-omega-mocha-99.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Usman Aslam — Agentic AI Engineer & Software Engineer",
    template: "%s | Usman Aslam",
  },
  description:
    "Agentic AI Engineer with 4+ years building production-grade multi-agent AI systems using Google ADK, MCP, and Vertex AI on GCP. Open to senior AI engineering roles globally.",
  keywords: [
    "Agentic AI Engineer",
    "Software Engineer",
    "Google ADK",
    "Model Context Protocol",
    "MCP",
    "Multi-Agent Systems",
    "Agent2Agent",
    "A2A",
    "Vertex AI",
    "Google Cloud Platform",
    "GCP",
    "Python",
    "Java",
    "RAG",
    "LLM Orchestration",
    "AI Governance",
    "HIPAA",
    "Islamabad",
  ],
  authors: [{ name: "Usman Aslam", url: siteUrl }],
  creator: "Usman Aslam",
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    title: "Usman Aslam — Agentic AI Engineer & Software Engineer",
    description:
      "Building production-grade Agentic AI systems with Google ADK, MCP, and Vertex AI. 4+ years of enterprise engineering. Open to senior roles globally.",
    siteName: "Usman Aslam",
  },
  twitter: {
    card: "summary_large_image",
    title: "Usman Aslam — Agentic AI Engineer & Software Engineer",
    description:
      "Building production-grade Agentic AI systems with Google ADK, MCP, and Vertex AI. Open to senior AI roles globally.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Usman Aslam",
  jobTitle: "Agentic AI Engineer",
  description:
    "Agentic AI Engineer specialising in Google ADK, MCP, and multi-agent systems on Google Cloud Platform.",
  url: siteUrl,
  sameAs: ["https://linkedin.com/in/sardar-usman-aslam"],
  email: "usmanaslam1002@gmail.com",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Islamabad",
    addressCountry: "PK",
  },
  knowsAbout: [
    "Agentic AI",
    "Google Agent Development Kit",
    "Model Context Protocol",
    "Agent2Agent Protocol",
    "Multi-Agent Systems",
    "Google Cloud Platform",
    "Vertex AI",
    "RAG",
    "LLM Orchestration",
    "AI Governance",
    "Python",
    "Java",
  ],
  worksFor: {
    "@type": "Organization",
    name: "Z-Axiss (SMC Pvt. Ltd.)",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${dmSans.variable} h-full`}
      suppressHydrationWarning
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var theme = localStorage.getItem('theme');
                  if (theme === 'dark' || (!theme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
                    document.documentElement.classList.add('dark');
                  }
                } catch(e) {}
              })();
            `,
          }}
        />
      </head>
      <body className="min-h-full font-sans antialiased">{children}</body>
    </html>
  );
}
