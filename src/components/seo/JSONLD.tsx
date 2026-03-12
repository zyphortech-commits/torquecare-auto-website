export default function JSONLD() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "AutoRepair",
    name: "TorqueCare Auto Garage",
    image: "https://torquecare.com/logo.png", // Placeholder for logo
    "@id": "https://torquecare.com",
    url: "https://torquecare.com",
    telephone: "+919876543210",
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Shop No. 12, Main Road, Near Station, Thane (W)",
      addressLocality: "Mumbai",
      addressRegion: "Maharashtra",
      postalCode: "400601",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 19.1943,
      longitude: 72.9554,
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "08:00",
      closes: "21:00",
    },
    areaServed: [
      {
        "@type": "City",
        name: "Mumbai",
      },
      {
        "@type": "City",
        name: "Thane",
      },
      {
        "@type": "City",
        name: "Navi Mumbai",
      },
    ],
    sameAs: [
      "https://facebook.com/torquecare",
      "https://instagram.com/torquecare",
      "https://twitter.com/torquecare",
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
