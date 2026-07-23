const structuredData = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Kinga Nagiewicz — Events Atelier",
  alternateName: "Events Atelier",
  description:
    "Luxury event planning studio led by Kinga Nagiewicz, specializing in weddings, private celebrations, corporate events, and destination events across Europe.",
  url: "https://www.kinganagiewicz.com",
  telephone: "+48-22-000-00-00",
  email: "hello@kinganagiewicz.com",
  image: "https://www.kinganagiewicz.com/images/hero.jpg",
  priceRange: "$$$$",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Warsaw",
    addressCountry: "PL",
  },
  areaServed: "Europe",
  founder: {
    "@type": "Person",
    name: "Kinga Nagiewicz",
    jobTitle: "Founder & Lead Planner",
  },
  sameAs: ["https://www.instagram.com/kinganagiewicz.ateliers"],
  makesOffer: [
    { "@type": "Offer", itemOffered: { "@type": "Service", name: "Luxury Weddings" } },
    { "@type": "Offer", itemOffered: { "@type": "Service", name: "Private Events" } },
    { "@type": "Offer", itemOffered: { "@type": "Service", name: "Corporate Events" } },
    { "@type": "Offer", itemOffered: { "@type": "Service", name: "Destination Events" } },
  ],
};

/** Injects the site's JSON-LD structured data for search engines. */
export default function StructuredData() {
  return (
    <script
      type="application/ld+json"
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}
