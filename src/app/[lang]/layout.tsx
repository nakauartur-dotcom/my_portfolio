import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Bitter, Caveat, Golos_Text } from "next/font/google";
import "../globals.css";
import { LanguageProvider } from "@/components/language-provider";
import { SmoothScroll } from "@/components/smooth-scroll";
import { SITE_URL } from "@/lib/site";
import { translations, type Language } from "@/i18n/translations";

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

export function generateStaticParams() {
  return [{ lang: "en" }, { lang: "pl" }];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (lang !== "en" && lang !== "pl") notFound();
  const meta = translations[lang].seo;
  return {
    title: meta.title,
    description: meta.description,
    metadataBase: new URL(SITE_URL),
    alternates: {
      canonical: `/${lang}`,
      languages: {
        en: "/en",
        pl: "/pl",
        "x-default": "/en",
      },
    },
    openGraph: {
      title: meta.title,
      description: meta.description,
      type: "website",
      locale: lang === "pl" ? "pl_PL" : "en_US",
      url: `/${lang}`,
      siteName: "Sanctuary",
      images: [
        {
          url: "/media/hero.webp",
          width: 1672,
          height: 940,
          alt: meta.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: meta.title,
      description: meta.description,
      images: ["/media/hero.webp"],
    },
  };
}

export const viewport: Viewport = {
  themeColor: "#141110",
};

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (lang !== "en" && lang !== "pl") notFound();

  return (
    <html
      lang={lang}
      className={`${bitter.variable} ${golos.variable} ${caveat.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body
        className="min-h-full flex flex-col"
        suppressHydrationWarning
      >
        <LanguageProvider lang={lang}>
          <SmoothScroll>{children}</SmoothScroll>
        </LanguageProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "WebSite",
                  name: "Sanctuary · Videography by Artur",
                  url: SITE_URL,
                  inLanguage: lang,
                },
                {
                  "@type": "Person",
                  name: "Artur",
                  jobTitle: "Videographer",
                  url: SITE_URL,
                  email: "mailto:antonsokol1542@mail.ru",
                  sameAs: ["https://instagram.com/san_ctuaryy"],
                },
              ],
            }),
          }}
        />
      </body>
    </html>
  );
}
