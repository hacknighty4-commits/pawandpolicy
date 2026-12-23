// Shared author constants — defined once, used everywhere (byline,
// author box, author page, About page, JSON-LD, sitemap, metadata).
//
// Alex Pratama is an independent researcher. He is NOT a licensed
// insurance agent or broker, and nothing here claims otherwise. No fake
// US address, location, or credentials are used anywhere.

import { ORGANIZATION_ID, SITE_URL } from "@/lib/site";

export const AUTHOR_NAME = "Alex Pratama";

export const AUTHOR_SLUG = "alex-pratama";

export const AUTHOR_URL = `${SITE_URL}/author/${AUTHOR_SLUG}`;

export const AUTHOR_JOB_TITLE = "Independent Insurance Researcher";

export const AUTHOR_BIO =
  "Alex Pratama is an independent researcher focused on US auto & pet insurance costs for first-time buyers. He compares public rate data from NAIC, state insurance departments, and major insurers to explain costs in plain English, without selling insurance.";

export const AUTHOR_ID = `${AUTHOR_URL}#person`;

export const AUTHOR_PERSON_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": AUTHOR_ID,
  name: AUTHOR_NAME,
  jobTitle: AUTHOR_JOB_TITLE,
  description: AUTHOR_BIO,
  url: AUTHOR_URL,
  worksFor: { "@id": ORGANIZATION_ID },
  sameAs: [
    "https://www.linkedin.com/in/alex-pratama-a8890720b/",
    "https://www.quora.com/profile/Alex-Pratama-19/",
  ],
};
