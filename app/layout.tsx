import type { Metadata } from "next";
import localFont from "next/font/local";
import { Header } from "./components/header";
import { Footer } from "./components/footer";
import { PartnershipProvider } from "./components/partnership";
import { siteOrigin } from "./site";
import "./globals.css";

const manrope = localFont({
  src: "../node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2",
  variable: "--manrope",
  weight: "200 800",
});
const inter = localFont({
  src: "../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
  variable: "--inter",
  weight: "100 900",
});
const mono = localFont({
  src: [
    {
      path: "../node_modules/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-500-normal.woff2",
      weight: "500",
    },
    {
      path: "../node_modules/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-600-normal.woff2",
      weight: "600",
    },
  ],
  variable: "--plex",
});
const symbols = localFont({
  src: "./material-symbols.ttf",
  variable: "--symbols",
  display: "block",
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin),
  robots: { "max-image-preview": "large" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-US"
      data-scroll-behavior="smooth"
      className={`${manrope.variable} ${inter.variable} ${mono.variable} ${symbols.variable}`}
    >
      <body className="min-h-screen flex flex-col">
        <PartnershipProvider>
          <Header />
          {children}
        </PartnershipProvider>
        <Footer />
      </body>
    </html>
  );
}
