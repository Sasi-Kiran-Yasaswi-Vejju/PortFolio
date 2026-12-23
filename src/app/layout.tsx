import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { ThemeProvider } from "@/components/ThemeProvider";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Vejju Sasi Kiran Yasaswi | Software Engineer & AI/ML Developer",
  description:
    "Portfolio of Vejju Sasi Kiran Yasaswi — B.Tech CSE undergraduate at Amrita Vishwa Vidyapeetham building AI/ML pipelines, Deep Reinforcement Learning cloud schedulers (ICCI 2026), cybersecurity tools, and full-stack software.",
  keywords: [
    "Vejju Sasi Kiran Yasaswi",
    "Software Engineer Portfolio",
    "AI ML Developer",
    "Deep Reinforcement Learning",
    "ADRS Cloud Scheduling",
    "ICCI 2026",
    "Cybersecurity",
    "Zero-Knowledge Proofs",
    "Amrita Vishwa Vidyapeetham",
  ],
  authors: [{ name: "Vejju Sasi Kiran Yasaswi" }],
  openGraph: {
    title: "Vejju Sasi Kiran Yasaswi | Developer Portfolio",
    description:
      "AI/ML, Deep Reinforcement Learning cloud scheduling (ICCI 2026), applied cryptography, robotics, and full-stack engineering projects.",
    type: "website",
  },
};

const themeInitScript = `
(function() {
  try {
    var stored = localStorage.getItem('portfolio-theme');
    var isLight = stored === 'light';
    document.documentElement.classList.toggle('light', isLight);
    document.documentElement.classList.toggle('dark', !isLight);
  } catch (e) {
    document.documentElement.classList.add('dark');
  }
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} dark`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="antialiased">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
