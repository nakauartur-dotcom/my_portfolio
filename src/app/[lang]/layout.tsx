import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Bitter, Caveat, Golos_Text } from "next/font/google";
import "../globals.css";
import { LanguageProvider } from "@/components/language-provider";
import { SmoothScroll } from "@/components/smooth-scroll";
import {
  SITE_URL,
  SITE_NAME,
  SITE_NAME_PL,
  SITE_PUBLISHED,
  CONTACT,
  absoluteUrl,
  isoDuration,
} from "@/lib/site";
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
  const geo = `${CONTACT.geo.lat};${CONTACT.geo.lng}`;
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
      siteName: lang === "pl" ? SITE_NAME_PL : SITE_NAME,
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
    other: {
      "geo.region": CONTACT.regionCode,
      "geo.placename": CONTACT.city,
      "geo.position": geo,
      ICBM: geo,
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
                  name: lang === "pl" ? SITE_NAME_PL : SITE_NAME,
                  url: SITE_URL,
                  inLanguage: lang,
                },
                {
                  "@type": ["LocalBusiness", "ProfessionalService"],
                  name: lang === "pl" ? SITE_NAME_PL : SITE_NAME,
                  description: translations[lang].seo.description,
                  url: SITE_URL,
                  image: absoluteUrl("/media/hero.webp"),
                  logo: absoluteUrl("/media/hero.webp"),
                  email: `mailto:${CONTACT.email}`,
                  telephone: CONTACT.phone,
                  priceRange: CONTACT.priceRange,
                  address: {
                    "@type": "PostalAddress",
                    addressLocality: CONTACT.city,
                    addressRegion: CONTACT.region,
                    addressCountry: CONTACT.country,
                    streetAddress: CONTACT.streetAddress,
                  },
                  geo: {
                    "@type": "GeoCoordinates",
                    latitude: CONTACT.geo.lat,
                    longitude: CONTACT.geo.lng,
                  },
                  openingHours: CONTACT.openingHours,
                  areaServed: [
                    {
                      "@type": "City",
                      name: "Gdańsk",
                    },
                    {
                      "@type": "AdministrativeArea",
                      name: "Trójmiasto",
                    },
                  ],
                  founder: {
                    "@type": "Person",
                    name: "Artur",
                    jobTitle: "Videographer",
                    url: SITE_URL,
                  },
                  sameAs: CONTACT.socials,
                },
                ...translations[lang].work.items.map((item, i) => ({
                  "@type": "VideoObject",
                  name: item.title,
                  description: `${item.title} — ${item.category}`,
                  thumbnailUrl: absoluteUrl(item.poster),
                  contentUrl: absoluteUrl(item.video),
                  duration: isoDuration(item.duration),
                  uploadDate: SITE_PUBLISHED,
                  inLanguage: lang,
                  position: i + 1,
                })),
              ],
            }),
          }}
        />
      </body>
    </html>
  );
}
