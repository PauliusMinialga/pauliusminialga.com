import type { Metadata } from "next";
import { Inter, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { ThemeToggle } from "./components/theme-toggle";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Paulius Minialga — Junior Full-Stack Engineer",
  description:
    "Junior full-stack engineer based in Amsterdam. Shipping production web apps and studying C/C++ systems programming at Codam (42 Network).",
  metadataBase: new URL("https://pauliusminialga.com"),
  openGraph: {
    title: "Paulius Minialga — Junior Full-Stack Engineer",
    description:
      "Junior full-stack engineer based in Amsterdam. Shipping production web apps and studying C/C++ systems programming at Codam.",
    url: "https://pauliusminialga.com",
    siteName: "Paulius Minialga",
    locale: "en_US",
    type: "website",
  },
};

const noFlashScript = `(function(){try{var t=localStorage.getItem('theme');var d=t?t==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches;document.documentElement.setAttribute('data-theme',d?'dark':'light');}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${instrumentSerif.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: noFlashScript }} />
      </head>
      <body className="min-h-full flex flex-col">
        <ThemeToggle />
        {children}
      </body>
    </html>
  );
}
