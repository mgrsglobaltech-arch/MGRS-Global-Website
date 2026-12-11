import { site } from "@/content/site";
import { plans } from "@/content/pricing";

const logo = `${site.url}/brand/logo-512.png`;
const sameAs = Object.values(site.socials).filter(Boolean);

export const organizationLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${site.url}/#organization`,
  name: site.name,
  alternateName: ["MGRS", "mgrs global", "MGRS Global Hyderabad"],
  legalName: site.name,
  url: site.url,
  logo,
  image: logo,
  slogan: "Every lead called, qualified and followed up — automatically.",
  description:
    "MGRS Global is a Hyderabad IT company. Its AI Lead Automation product calls every Facebook and Instagram lead with an AI voice agent in Telugu, Hindi or English, qualifies them and follows up on WhatsApp. It also offers software and app development, IT staffing, Meta ads management and ad creatives.",
  knowsAbout: [
    "AI voice agents",
    "AI lead qualification",
    "Meta lead ads automation",
    "WhatsApp Business API automation",
    "CRM",
    "Software development",
    "Mobile app development",
    "IT staffing",
    "Meta ads management",
  ],
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    addressLocality: site.address.locality,
    addressRegion: site.address.region,
    postalCode: site.address.postalCode,
    addressCountry: site.address.countryCode,
  },
  foundingDate: String(site.founded),
  taxID: site.gstin,
  founder: { "@type": "Person", name: site.founder.name, jobTitle: site.founder.role },
  email: site.email,
  telephone: "+919019086169",
  contactPoint: [
    { "@type": "ContactPoint", telephone: "+919019086169", email: site.email, contactType: "sales", areaServed: ["IN", "Worldwide"], availableLanguage: ["en", "hi", "te"] },
  ],
  ...(sameAs.length ? { sameAs } : {}),
};

export const localBusinessLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${site.url}/#localbusiness`,
  name: site.name,
  url: site.url,
  image: logo,
  email: site.email,
  telephone: "+919019086169",
  parentOrganization: { "@id": `${site.url}/#organization` },
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    addressLocality: site.address.locality,
    addressRegion: site.address.region,
    postalCode: site.address.postalCode,
    addressCountry: site.address.countryCode,
  },
  // [TBC] exact coordinates of Innov8 Pranava Business Park — approximate Kondapur centre for now.
  geo: { "@type": "GeoCoordinates", latitude: 17.4615, longitude: 78.3657 },
  areaServed: ["Hyderabad", "India", "Worldwide"],
  priceRange: "₹₹₹",
  hasMap: "https://www.google.com/maps/search/?api=1&query=Innov8+Pranava+Business+Park+Kondapur+Hyderabad",
};

export const websiteLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${site.url}/#website`,
  name: site.name,
  alternateName: "MGRS",
  url: site.url,
  inLanguage: "en-IN",
  publisher: { "@id": `${site.url}/#organization` },
};

/** SoftwareApplication for the product; `offers` only once real prices exist in content/pricing.ts. */
export function productLd() {
  const priced = plans;
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: site.product.nameTbc ? "MGRS Global AI Lead Automation" : site.product.name,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    description: site.supporting,
    url: `${site.url}/product`,
    publisher: { "@id": `${site.url}/#organization` },
    ...(priced.length
      ? {
          offers: priced.map((p) => ({
            "@type": "Offer",
            name: p.name,
            price: p.monthly,
            priceCurrency: "INR",
            priceSpecification: { "@type": "UnitPriceSpecification", price: p.monthly, priceCurrency: "INR", unitCode: "MON" },
          })),
        }
      : {}),
  };
}

export const breadcrumbs = (items: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [{ name: "Home", path: "/" }, ...items].map((it, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: it.name,
    item: `${site.url}${it.path === "/" ? "" : it.path}`,
  })),
});
