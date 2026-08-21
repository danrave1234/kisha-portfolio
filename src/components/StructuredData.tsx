import { profile } from "@/content/profile";

/**
 * schema.org Person data, so search engines can read the page as a résumé
 * rather than as loose prose. Every field here is already visible on the
 * page — nothing is asserted that a reader can't also see.
 */
export default function StructuredData() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    alternateName: profile.shortName,
    url: profile.siteUrl,
    image: `${profile.siteUrl}/images/asean-accreditation.jpg`,
    jobTitle: profile.role,
    email: `mailto:${profile.contact.email}`,
    ...(profile.contact.phone ? { telephone: profile.contact.phone } : {}),
    ...(profile.contact.linkedin ? { sameAs: [profile.contact.linkedin] } : {}),
    address: {
      "@type": "PostalAddress",
      addressLocality: "Cebu City",
      addressRegion: "Cebu",
      addressCountry: "PH",
    },
    alumniOf: profile.education.map((item) => ({
      "@type": "CollegeOrUniversity",
      name: item.org,
    })),
    knowsLanguage: profile.languages.map((lang) => lang.name),
    knowsAbout: profile.skillGroups.flatMap((group) => [...group.items]),
    hasOccupation: profile.experience.map((job) => ({
      "@type": "Occupation",
      name: job.title,
      occupationLocation: { "@type": "Place", name: job.place },
    })),
    seeks: profile.openTo.map((item) => ({
      "@type": "Demand",
      name: item.title,
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
