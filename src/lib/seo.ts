import {
  siteConfig,
  experience,
  education,
  recognitions,
  showEmail,
  showPhone,
  showPhoto,
} from '../config/site';

export interface BreadcrumbItem {
  name: string;
  path: string;
}

interface JsonLdOptions {
  siteUrl: URL;
  canonical: URL;
  pageTitle: string;
  description: string;
  imageUrl: URL;
  profilePage?: boolean;
  breadcrumbs?: BreadcrumbItem[];
  extraSchema?: Record<string, unknown>[];
}

/** Builds Schema.org JSON-LD graph for Google identity, ProfilePage, and breadcrumbs. */
export function buildJsonLd({
  siteUrl,
  canonical,
  pageTitle,
  description,
  imageUrl,
  profilePage = false,
  breadcrumbs = [],
  extraSchema = [],
}: JsonLdOptions) {
  const personId = new URL('/#person', siteUrl).href;
  const websiteId = new URL('/#website', siteUrl).href;
  const currentRole = experience[0];

  const personSchema = {
    '@type': 'Person',
    '@id': personId,
    name: siteConfig.name,
    givenName: 'Ravi',
    familyName: 'Prakash',
    alternateName: ['byraviprakash', 'Ravi Prakash Software & Cloud Solutions Engineer'],
    identifier: 'byraviprakash',
    jobTitle: siteConfig.role,
    description: siteConfig.description,
    url: siteUrl.href,
    mainEntityOfPage: siteUrl.href,
    image: {
      '@type': 'ImageObject',
      url: imageUrl.href,
      ...(showPhoto ? { width: 1111, height: 1445 } : {}),
      caption: `${siteConfig.name}, ${siteConfig.role}`,
    },
    ...(showEmail ? { email: `mailto:${siteConfig.email}` } : {}),
    ...(showPhone ? { telephone: siteConfig.phone } : {}),
    address: { '@type': 'PostalAddress', addressLocality: 'New Delhi', addressCountry: 'IN' },
    homeLocation: { '@type': 'Place', name: 'New Delhi, India' },
    knowsLanguage: ['English'],
    worksFor: { '@type': 'Organization', name: currentRole.company },
    hasOccupation: {
      '@type': 'Occupation',
      name: siteConfig.jobTitle,
      occupationalCategory: siteConfig.role,
      skills: siteConfig.knowsAbout.join(', '),
    },
    alumniOf: education.map((edu) => ({ '@type': 'EducationalOrganization', name: edu.institution })),
    hasCredential: education.map((edu) => ({
      '@type': 'EducationalOccupationalCredential',
      credentialCategory: 'degree',
      name: edu.degree,
      recognizedBy: { '@type': 'Organization', name: edu.institution },
    })),
    award: recognitions.slice(0, 3).map((rec) => `${rec.title} — ${rec.issuer}`),
    knowsAbout: siteConfig.knowsAbout,
    sameAs: [siteConfig.social.github, siteConfig.social.linkedin, siteConfig.social.devopsNotes],
  };

  const websiteSchema = {
    '@type': 'WebSite',
    '@id': websiteId,
    url: siteUrl.href,
    name: siteConfig.brand,
    alternateName: ['Ravi Prakash, Software & Cloud Solutions Engineer'],
    author: { '@id': personId },
    inLanguage: 'en',
  };

  const profilePageSchema = profilePage
    ? [
        {
          '@type': 'ProfilePage',
          '@id': `${canonical.href}#profilepage`,
          url: canonical.href,
          name: pageTitle,
          description,
          inLanguage: 'en',
          dateCreated: '2025-01-01T00:00:00+05:30',
          dateModified: new Date().toISOString(),
          isPartOf: { '@id': websiteId },
          about: { '@id': personId },
          mainEntity: { '@id': personId },
        },
      ]
    : [];

  const breadcrumbSchema =
    breadcrumbs.length > 0
      ? [
          {
            '@type': 'BreadcrumbList',
            '@id': `${canonical.href}#breadcrumb`,
            itemListElement: breadcrumbs.map((crumb, index) => ({
              '@type': 'ListItem',
              position: index + 1,
              name: crumb.name,
              item: new URL(crumb.path, siteUrl).href,
            })),
          },
        ]
      : [];

  return {
    '@context': 'https://schema.org',
    '@graph': [personSchema, websiteSchema, ...profilePageSchema, ...breadcrumbSchema, ...extraSchema],
  };
}
