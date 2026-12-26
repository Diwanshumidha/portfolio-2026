import { experience, links, tools } from "@/lib/content";
import { siteDescription, siteName, siteUrl } from "@/lib/site";

/**
 * schema.org data for search engines: who this site is about (name, role, where
 * they work, their profiles) and the site itself. Built from lib/content.ts so it
 * always matches what the page says.
 */
export function StructuredData() {
  const current = experience[0];
  const person = {
    "@type": "Person",
    "@id": `${siteUrl}/#person`,
    name: siteName,
    url: `${siteUrl}/`,
    image: `${siteUrl}/img/hero-tall.jpg`,
    description: siteDescription,
    jobTitle: current.role,
    worksFor: { "@type": "Organization", name: current.company },
    address: { "@type": "PostalAddress", addressCountry: "IN" },
    sameAs: [links.github, links.linkedin],
    knowsAbout: tools.map((t) => t.name),
  };
  const website = {
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    url: `${siteUrl}/`,
    name: siteName,
    description: siteDescription,
    inLanguage: "en",
    publisher: { "@id": person["@id"] },
  };
  const json = JSON.stringify({ "@context": "https://schema.org", "@graph": [person, website] }).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
