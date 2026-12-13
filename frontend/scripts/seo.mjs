import { CONTACT, SERVICES } from "../src/data.mjs";
import { COLLECTIONS, photos } from "../src/photos.mjs";

export const home = "https://www.goldendecorwedding.com/";
export const gallery = new URL("gallery/", home).href;

const business = {
  "@type": ["LocalBusiness", "Organization"],
  "@id": home + "#business",
  name: "Golden Decor",
  alternateName: "Golden Decor Wedding & Events",
  url: home,
  description: "Wedding planning and event decoration in Mangaluru, Karnataka.",
  logo: home + "golden-decor-logo.png",
  image: [photos.beachfront, photos.gardenMandap, photos.blushStage].map(photo => new URL(photo.src, home).href),
  telephone: "+" + CONTACT.phonesRaw[0],
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "Event enquiries",
    telephone: "+" + CONTACT.phonesRaw[1],
  },
  address: {
    "@type": "PostalAddress",
    streetAddress: "Valencia Church Rd, Valencia, Souterpet, Kankanady",
    addressLocality: "Mangaluru",
    addressRegion: "Karnataka",
    postalCode: "575002",
    addressCountry: "IN",
  },
  areaServed: { "@type": "City", name: "Mangaluru" },
  hasMap: CONTACT.maps,
  sameAs: [CONTACT.googleBusiness, CONTACT.instagram, CONTACT.facebook],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Wedding and event services",
    itemListElement: SERVICES.map(service => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: service.title,
        description: service.desc,
        provider: { "@id": home + "#business" },
      },
    })),
  },
};

const site = {
  "@type": "WebSite",
  "@id": home + "#website",
  url: home,
  name: business.name,
  publisher: { "@id": business["@id"] },
  inLanguage: "en-IN",
};

export function pageSchema(url, title, description) {
  const page = {
    "@type": url === gallery ? "ImageGallery" : "WebPage",
    "@id": url + "#webpage",
    url,
    name: title,
    description,
    inLanguage: site.inLanguage,
    isPartOf: { "@id": site["@id"] },
    about: { "@id": business["@id"] },
  };
  if (url === gallery) {
    page.breadcrumb = {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Golden Decor", item: home },
        { "@type": "ListItem", position: 2, name: "Wedding decor gallery", item: gallery },
      ],
    };
    page.image = COLLECTIONS.map(({ photos: [cover] }) => ({
      "@type": "ImageObject", contentUrl: new URL(cover.src, home).href, caption: cover.label,
    }));
  } else {
    page.mainEntity = { "@id": business["@id"] };
  }
  return JSON.stringify({ "@context": "https://schema.org", "@graph": [business, site, page] })
    .replaceAll("<", "\\u003c");
}

export const llms = `# Golden Decor

> Golden Decor plans weddings and designs event decor in Mangaluru (Mangalore), Karnataka, India.

## Wedding planning and decor

- [Golden Decor](${home}): Planning, coordination, floral decor and event production.
- [Services](${home}#services): ${SERVICES.map(service => service.title).join(", ")}.
- [Wedding gallery](${gallery}): ${COLLECTIONS.map(group => group.title).join(", ")}.
- [Planning questions](${home}#planning): Venue visits, outdoor mandaps and details to share for a quote.
- [Wedding decor checklist (PDF)](${home}wedding-decor-checklist.pdf): A printable worksheet for couples visiting venues.

## Contact and profiles

- [Contact Golden Decor](${home}#contact): ${CONTACT.address}, India. Call ${CONTACT.phones.join(" or ")} for availability and pricing.
- [Google Business Profile](${CONTACT.googleBusiness})
- [Instagram](${CONTACT.instagram})
- [Facebook](${CONTACT.facebook})
`;
