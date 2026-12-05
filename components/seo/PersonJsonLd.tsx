import { AUTHOR_ALIAS, AUTHOR_JOB_TITLE, AUTHOR_NAME, SITE_NAME, SITE_URL } from '@config/Site';
import { GITHUB_LINK, JETBRAINS_LINK, LINKEDIN_LINK, TWITTER_LINK } from '@config/SocialLinks';
import { dataExperience } from '@data/DataExperience';

/**
 * Datos estructurados (schema.org) que identifican a la persona detrás del sitio.
 * `sameAs` enlaza esta web con los perfiles que ya aparecen en los buscadores, para que
 * se reconozcan como la misma persona.
 */
export function PersonJsonLd() {
  const currentJob = dataExperience.find((experience) => experience.endDate === 'now');

  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': `${SITE_URL}/#person`,
        name: AUTHOR_NAME,
        alternateName: [AUTHOR_ALIAS, 'Luis López Huari', 'Luis Lopez'],
        url: SITE_URL,
        image: `${SITE_URL}/images/me.webp`,
        jobTitle: AUTHOR_JOB_TITLE,
        ...(currentJob && {
          worksFor: {
            '@type': 'Organization',
            name: currentJob.company.name,
            ...(currentJob.company.website && { url: currentJob.company.website }),
          },
        }),
        sameAs: [LINKEDIN_LINK, GITHUB_LINK, JETBRAINS_LINK, TWITTER_LINK],
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: SITE_URL,
        name: SITE_NAME,
        inLanguage: 'es',
        author: { '@id': `${SITE_URL}/#person` },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD generado a partir de constantes propias; se escapa "<"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replaceAll('<', String.raw`\u003c`) }}
    />
  );
}
