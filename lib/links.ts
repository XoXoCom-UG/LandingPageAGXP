/**
 * Where the landing page sends people.
 *
 * During the closed beta there is no login here, and no form: every door is an
 * email the visitor writes in their own mail app. That keeps the page free of
 * forms, cookies and a backend — a visitor's data only ever reaches us if they
 * choose to write.
 */

/** Same promise the app's beta gate makes: write to us. */
export const BETA_EMAIL = "info@xoxocom.net";

/**
 * A prefilled email. Each one asks for as little as we need to answer — no
 * name, phone or role fields — because whatever is asked for here has to be
 * justified in the privacy policy.
 */
function mailto(subject: string, body: string) {
  return `mailto:${BETA_EMAIL}?${new URLSearchParams({ subject, body })
    .toString()
    // mailto wants %20, not "+", or some mail apps show the plus signs literally.
    .replace(/\+/g, "%20")}`;
}

export const BETA_REQUEST = mailto(
  "AgentiX beta key request",
  "Hi AgentiX team,\n\nI'd like a beta key.\n\nCompany:\nWhat I'd like to use AgentiX for:\n",
);

export const DEMO_REQUEST = mailto(
  "AgentiX demo request",
  "Hi AgentiX team,\n\nI'd like to see a demo of AgentiX.\n\nCompany:\nWhat we'd like to use it for:\n",
);

export const BRIEFING_REQUEST = mailto(
  "AgentiX briefing for our organisation",
  "Hi AgentiX team,\n\nWe'd like a briefing on using AgentiX in our organisation.\n\nCompany:\nArea (IT, AI, business):\nRough number of people who would use it:\n",
);

/** This site's own legal pages — German is the binding version. */
export const LEGAL_LINKS = [
  { label: "Imprint", href: "/impressum" },
  { label: "Privacy", href: "/datenschutz" },
];
