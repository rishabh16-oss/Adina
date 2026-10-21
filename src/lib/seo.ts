import { Metadata } from "next";

export const siteConfig = {
  name: "Adina Solar Solutions",
  legalName: "Adina Solar Solutions Pvt. Ltd.",
  description:
    "Ghaziabad & Delhi NCR's premier solar EPC contractor. Turnkey on-grid rooftop solar installations in Ghaziabad, Noida & Western UP with up to ₹78,000 PM Surya Ghar subsidy.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://adinasolar.com",
  phone: "+91 98260 12345",
  whatsapp: "+919826012345",
  email: "contact@adinasolar.com",
  address: {
    street: "Plot 42, RDC Raj Nagar",
    city: "Ghaziabad",
    state: "Uttar Pradesh",
    postalCode: "201002",
    country: "IN",
  },
  geo: {
    latitude: 28.6692,
    longitude: 77.4538,
  },
  social: {
    facebook: "https://facebook.com/adinasolar",
    instagram: "https://instagram.com/adinasolar",
    linkedin: "https://linkedin.com/company/adinasolar",
  },
};

export function constructMetadata({
  title,
  description,
  image = "/og-image.jpg",
  path = "",
  noIndex = false,
}: {
  title?: string;
  description?: string;
  image?: string;
  path?: string;
  noIndex?: boolean;
} = {}): Metadata {
  const pageTitle = title ? `${title} | Adina Solar` : "Adina Solar Solutions | Rooftop Solar in Ghaziabad & UP";
  const pageDesc = description || siteConfig.description;
  const canonicalUrl = `${siteConfig.url}${path}`;

  return {
    title: pageTitle,
    description: pageDesc,
    metadataBase: new URL(siteConfig.url),
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: pageTitle,
      description: pageDesc,
      url: canonicalUrl,
      siteName: siteConfig.name,
      locale: "en_IN",
      type: "website",
      images: [
        {
          url: image.startsWith("http") ? image : `${siteConfig.url}${image}`,
          width: 1200,
          height: 630,
          alt: pageTitle,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description: pageDesc,
      images: [image.startsWith("http") ? image : `${siteConfig.url}${image}`],
    },
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true, "max-video-preview": -1, "max-image-preview": "large", "max-snippet": -1 },
  };
}
