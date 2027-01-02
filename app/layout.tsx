import type { Metadata } from "next";
import { Bebas_Neue, JetBrains_Mono, Lexend, Newsreader, Unbounded } from "next/font/google";
import "./site.css";
import "./room.css";

const bebasNeue = Bebas_Neue({
  variable: "--font-bebas-neue",
  weight: "400",
  subsets: ["latin"],
});

const wide = Unbounded({
  variable: "--font-wide",
  weight: ["600", "700", "800", "900"],
  subsets: ["latin"],
});

// Xmind font for introduction text
// Lexend ships as a variable font: loading the axis (no fixed weight) keeps
// 400 everywhere it was used and adds the 500/600 the Services page needs.
const xmind = Lexend({
  variable: "--font-xmind",
  subsets: ["latin"],
});

// Markers, counters and labels
const jet = JetBrains_Mono({
  variable: "--font-jet",
  subsets: ["latin"],
});

// Warm editorial serif for the "About me" flipbook and desk letters
const newsreader = Newsreader({
  variable: "--font-serif",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

// Runs before paint: skip the intro if it already played this session,
// and only hide reveal targets when motion is allowed.
const bootScript = `(function(){var d=document.documentElement;try{if(sessionStorage.getItem('pf-intro'))d.classList.add('intro-seen')}catch(e){}if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches){d.classList.add('reduced','intro-seen')}else{d.classList.add('js-motion')}})();`;

const siteUrl = "https://avadhutgiri.in";
const siteName = "Avadhut Giri";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Avadhut Giri | ML Engineer & Full-Stack Developer",
    template: "%s | Avadhut Giri",
  },
  description:
    "Avadhut Giri — Machine Learning Engineer & Full-Stack Developer. Building AI-powered applications, ML systems, and scalable web apps with Next.js, React, Python, and cloud technologies. Portfolio showcasing projects in ML, Computer Vision, and Web Development.",
  keywords: [
    "Avadhut Giri",
    "Machine Learning Engineer",
    "Full-Stack Developer",
    "ML Engineer",
    "AI Developer",
    "Next.js Developer",
    "React Developer",
    "Python Developer",
    "Frontend Designer",
    "Computer Vision",
    "Deep Learning",
    "MLOps",
    "Portfolio",
    "Web Developer",
    "Software Engineer",
  ],
  authors: [{ name: "Avadhut Giri", url: siteUrl }],
  creator: "Avadhut Giri",
  publisher: "Avadhut Giri",
  manifest: "/site.webmanifest",
  icons: {
    icon: [
      { url: "/icon.png", type: "image/png" },
    ]
  },
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: siteUrl,
    languages: {
      en: siteUrl,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName,
    title: "Avadhut Giri | ML Engineer & Full-Stack Developer",
    description:
      "Machine Learning Engineer & Full-Stack Developer building AI-powered applications and scalable web systems.",
    images: [
      {
        url: `${siteUrl}/og-image.png`,
        width: 1200,
        height: 630,
        alt: "Avadhut Giri - ML Engineer & Full-Stack Developer Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@techieaddyy",
    creator: "@techieaddyy",
    title: "Avadhut Giri | ML Engineer & Full-Stack Developer",
    description:
      "Machine Learning Engineer & Full-Stack Developer building AI-powered applications and scalable web systems.",
    images: [`${siteUrl}/og-image.png`],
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
  category: "technology",
  classification: "Portfolio",
  other: {
    "theme-color": "#090b0f",
    "color-scheme": "dark",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // JSON-LD structured data for Person/Portfolio
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Avadhut Giri",
    url: siteUrl,
    image: `${siteUrl}/avatar.png`,
    sameAs: [
      "https://github.com/avadhutgiri12",
      "https://www.linkedin.com/in/avadhutgiri12",
      "https://www.instagram.com/techie.addy/",
      "https://x.com/techieaddyy",
      "https://www.youtube.com/@techieaddyy",
    ],
    jobTitle: "Machine Learning Engineer & Full-Stack Developer",
    worksFor: {
      "@type": "Organization",
      name: "Freelance / Open to opportunities",
    },
    knowsAbout: [
      "Machine Learning",
      "Deep Learning",
      "Computer Vision",
      "Natural Language Processing",
      "Next.js",
      "React",
      "Python",
      "TypeScript",
      "Node.js",
      "MLOps",
      "TensorFlow",
      "PyTorch",
      "Scikit-learn",
      "HTML",
      "CSS",
      "JavaScript",
      "PHP",
      "MySQL",
      "Git",
      "GitHub",
      "Firebase",
    ],
    alumniOf: {
      "@type": "EducationalOrganization",
      name: "Chhatrapati Shivajiraje Mahavidyalaya, Udgir",
    },
    description:
      "Machine Learning Engineer & Full-Stack Developer building AI-powered applications, ML systems, and scalable web apps.",
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/site.webmanifest" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body className={`${bebasNeue.variable} ${wide.variable} ${xmind.variable} ${jet.variable} ${newsreader.variable}`} style={{ margin: 0, background: "#070a1c" }}>
        {children}
      </body>
    </html>
  );
}
