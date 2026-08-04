import type { Metadata, Viewport } from "next";
import { Bitter, Caveat, Golos_Text } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/components/language-provider";
import { SmoothScroll } from "@/components/smooth-scroll";

const bitter = Bitter({
  subsets: ["latin", "cyrillic"],
  variable: "--font-bitter",
  display: "swap",
});

const golos = Golos_Text({
  subsets: ["latin", "cyrillic"],
  variable: "--font-golos",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-caveat",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sanctuary · Videography by Artur",
  description:
    "Sanctuary videography by Artur. Gdańsk-based videographer. A sanctuary for your memories: films, directs and edits stories for those who want to keep the feeling.",
  metadataBase: new URL("https://sanctuary.example.com"),
  openGraph: {
    title: "Sanctuary · Videography by Artur",
    description:
      "Sanctuary videography by Artur. Gdańsk-based videographer. A sanctuary for your memories: films, directs and edits stories for those who want to keep the feeling.",
    type: "website",
    locale: "en_US",
  },
};

export const viewport: Viewport = {
  themeColor: "#141110",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bitter.variable} ${golos.variable} ${caveat.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body
        className="min-h-full flex flex-col"
        suppressHydrationWarning
      >
        <LanguageProvider>
          <SmoothScroll>{children}</SmoothScroll>
        </LanguageProvider>
      </body>
    </html>
  );
}
