import { LocationData } from "@/data/locations";
import { siteConfig } from "@/lib/seo";

export function LocationJsonLd({ location }: { location: LocationData }) {
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${siteConfig.url}/locations/${location.slug}#localbusiness`,
    name: `${siteConfig.name} - ${location.name}`,
    legalName: siteConfig.legalName,
    url: `${siteConfig.url}/locations/${location.slug}`,
    telephone: location.serviceOffice.phone,
    email: location.serviceOffice.email,
    priceRange: "₹₹ - ₹₹₹",
    image: `${siteConfig.url}/og-image.jpg`,
    description: location.metaDescription,
    address: {
      "@type": "PostalAddress",
      streetAddress: location.serviceOffice.address,
      addressLocality: location.name,
      addressRegion: location.state,
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: location.geo.latitude,
      longitude: location.geo.longitude,
    },
    areaServed: [
      {
        "@type": "AdministrativeArea",
        name: location.name,
      },
      {
        "@type": "AdministrativeArea",
        name: location.region,
      },
      ...location.popularNeighborhoods.map((n) => ({
        "@type": "Place",
        name: `${n}, ${location.name}`,
      })),
    ],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "09:00",
        closes: "19:30",
      },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `Solar EPC & Installation Services in ${location.name}`,
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: `Residential Rooftop Solar Installation in ${location.name}`,
            description: `On-grid rooftop solar systems with up to ₹78,000 PM Surya Ghar subsidy in ${location.name}.`,
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: `Commercial Solar Power Plants in ${location.name}`,
            description: `Industrial and commercial solar EPC with 40% tax depreciation for businesses in ${location.name}.`,
          },
        },
      ],
    },
    sameAs: [siteConfig.social.facebook, siteConfig.social.instagram, siteConfig.social.linkedin],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: location.faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.answer,
      },
    })),
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: siteConfig.url,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Locations",
        item: `${siteConfig.url}/locations`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: location.name,
        item: `${siteConfig.url}/locations/${location.slug}`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
    </>
  );
}
