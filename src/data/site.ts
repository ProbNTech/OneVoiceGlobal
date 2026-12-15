/**
 * Site-wide content for the redesigned pages (`src/app/(site)/`): brand
 * lines, the brief's main menu, footer and contact.
 *
 * The menu is the brief's V.2 menu (24 October 2026: HOME to CONTACT, with
 * its sub-menus), and every label is written as the brief writes it, except
 * Programmes (see below). V.2 renames SERVICES to OUR WORK and adds SEMINARS &
 * WORKSHOPS and EVENTS 2027. Each top-level item points at the route its
 * page lives on, and each sub-item at a section anchor on that page. Until a
 * page exists the link lands on the site's not-found page.
 *
 * Contact details: the brief's CONTACT US block gives the labels (Address,
 * Telephone, Email, Website) with no values, and names four social platforms
 * without links. The address, telephone and email were supplied by the user
 * on 30 October 2026 as interim details, and the LinkedIn and Facebook links
 * on 14 November 2026 (an Instagram link supplied then was removed on 12
 * December 2026, and the LinkedIn link on 15 December 2026). The website
 * stays blank until the client gives it, and empty values are simply not
 * rendered.
 */

export type NavLink = { label: string; href: string };
export type NavItem = NavLink & { children?: NavLink[] };

export const brand = {
  /* The brief calls it "OneVoice Global Foundation". On 17 November 2026 the
     client asked for "Foundation" to become "Organisation" everywhere, after
     the registered company (`company` below), spelt in British English as
     Companies House spells it. (Before that, the client tried "OneVoice
     Community Foundation" from 27 to 30 October.) Every page takes the name
     from here. */
  name: "OneVoice Global Organisation",
  centre: "OneVoice Skill Development Centre",
  tagline: "Stronger Communities, Shared Opportunities, One World",
  initiative: "Community Empowerment, Skills and Social Inclusion Initiative",
  headline: "Empowering People. Building Skills. Creating Opportunities.",
  motto: ["Learn", "Develop", "Connect", "Progress"],
  closing: "One Person. One Voice. One Opportunity at a Time.",
} as const;

/**
 * The client's OneVoice logo, used exactly as supplied: never cropped,
 * recoloured or rearranged. This is the client's final file of 17 November
 * 2026, whose wordmark reads "Global Organisation" in British English, as
 * the site's text does. It replaced a same-day version spelt "Organization"
 * and the 30 October file, which read "Global Foundation"; each new logo
 * gets a new file name so cached copies of the old one are not served. It
 * is one stacked file, emblem over
 * wordmark, on a transparent ground, so on dark bands it sits on a white
 * plate rather than in a reversed version. `mark` is the same file, kept as
 * its own name for the small brand seals on cards and badges.
 */
const logoFile = { src: "/onevoice-global-organisation-logo.png", width: 1080, height: 804 } as const;

export const logo = {
  colour: logoFile,
  mark: logoFile,
} as const;

export const routes = {
  home: "/",
  about: "/about-us",
  ourWork: "/our-work",
  /* The client's Refugee & Asylum Seeker Support document (11 November
     2026), a new service: its own page under Our Work, reached from the
     Our Work menu, the Our Work page and the footer, not the top bar. */
  refugeeSupport: "/our-work/refugee-and-asylum-seeker-support",
  programmes: "/programmes",
  /* The client's Scholarship & Educational Grants Programme (4 November
     2026): its own page, in the full menu and the footer, not the top bar. */
  scholarships: "/scholarships",
  seminars: "/seminars-and-workshops",
  events: "/events",
  /* The client's Community Iftar 2027 document (4 November 2026): the
     calendar's first event, on a page of its own under Events 2027. */
  iftar: "/events/community-iftar-2027",
  community: "/community",
  partners: "/partners",
  impact: "/impact",
  news: "/news-resources",
  getInvolved: "/get-involved",
  /* The short landing page the client sends round on WhatsApp (24 November
     2026): people leave their name and numbers, then join the community
     group. Not in the menu, so the link can be shared on its own. */
  join: "/join",
  contact: "/contact",
  privacy: "/privacy-policy",
  terms: "/terms-and-conditions",
  cookies: "/cookie-policy",
} as const;

/** Turns a menu label into the anchor id it will have on its page. */
function anchor(base: string, label: string) {
  const slug = label
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
  return { label, href: `${base}#${slug}` };
}

const sub = (base: string, labels: string[]) => labels.map((label) => anchor(base, label));

/** The Refugee & Asylum Seeker Support page, named as its document names the service. */
const refugeeSupportLink: NavLink = { label: "Refugee & Asylum Seeker Support", href: routes.refugeeSupport };

export const navigation: NavItem[] = [
  { label: "Home", href: routes.home },
  {
    label: "About Us",
    href: routes.about,
    children: sub(routes.about, [
      "Who We Are",
      "Vision & Mission",
      "Our Values",
      "Our Approach",
      "Our Team",
      "Safeguarding",
      "Policies",
      "Accessibility",
    ]),
  },
  {
    label: "Our Work",
    href: routes.ourWork,
    children: sub(routes.ourWork, [
      "Education, Skills and Digital Inclusion",
      "Livelihoods, Employment and Entrepreneurship",
      "Mental Wellbeing and Family Support",
      "Community Inclusion and Advocacy",
      "Youth, Women and Family Empowerment",
      "Community Partnerships and Diaspora Engagement",
      "International Network",
    ]).concat(
      /* The new service has a page of its own, which the Our Work page
         introduces too, so the dropdown leads straight to it. */
      refugeeSupportLink,
    ),
  },
  {
    label: "Programmes",
    href: routes.programmes,
    // The brief's menu names nineteen programmes, but its copy comes in
    // twenty-three blocks under other names, and some of the nineteen have
    // no copy at all. As agreed on 27 October 2026, the page is built from
    // the blocks, grouped into these seven themes (see src/data/programmes-page.ts).
    children: sub(routes.programmes, [
      "Education & English",
      "Digital OneVoice",
      "Employment & Careers",
      "Enterprise & Mentoring",
      "Women, Men & Youth",
      "Wellbeing & Family",
      "Safety & Advice",
    ]).concat(
      /* The scholarship programme has a page of its own, which the Programmes
         page introduces too, so the dropdown leads straight to it. */
      { label: "Scholarships", href: routes.scholarships },
    ),
  },
  /* Listed in the full menu and the footer; the top bar keeps its six. */
  { label: "Scholarships", href: routes.scholarships },
  {
    label: "Seminars & Workshops",
    href: routes.seminars,
    children: sub(routes.seminars, [
      "Priority Workshops for 2027",
      "Mental Health & Wellbeing",
      "Rights & Empowerment",
      "Healthy Relationships",
    ]),
  },
  {
    label: "Events 2027",
    href: routes.events,
    children: sub(routes.events, [
      "Community Iftar & Official Launch",
      "International Women's Day",
      // The brief's Eid Bazaar and Pakistan Independence Day came here; the client withdrew them on 12 and 13 November 2026.
      "East London Community Marathon Walks",
      // The brief writes "Yearbook 2027-100"; the dash is spaced so it does not read as a range.
      "Yearbook 2027 – 100 Inspiring Personalities",
      "OneVoice Achievement Awards 2027",
    ]),
  },
  {
    label: "Community",
    href: routes.community,
    // The brief's V.2 (24 October 2026) menu. It moves Events and the
    // Achievement Awards out of Community and onto its new Events 2027 page.
    children: sub(routes.community, ["Outreach", "Community Hub & Networks", "Volunteering", "Community Voice"]),
  },
  {
    label: "Partners",
    href: routes.partners,
    children: sub(routes.partners, [
      "Employers",
      "Training Providers",
      "Community Organisations",
      "Public Sector",
      "Corporate Partners",
      "Funders",
    ]),
  },
  {
    label: "Impact",
    href: routes.impact,
    children: sub(routes.impact, ["Our Impact", "Success Stories", "Reports"]),
  },
  { label: "News & Resources", href: routes.news },
  {
    label: "Get Involved",
    href: routes.getInvolved,
    children: sub(routes.getInvolved, [
      "Refer Someone",
      "Volunteer",
      "Donate",
      "Become a Partner",
      "Sponsor a Programme",
    ]),
  },
  { label: "Contact", href: routes.contact },
];

/**
 * The kinds of enquiry the Contact page's form takes (its labels and lines
 * are in src/data/contact.ts). A call to act that ends at the form opens it
 * with its own kind already chosen, through `enquiryHref`.
 */
export type EnquiryTopic = "support" | "interest" | "refer" | "volunteer" | "partner" | "sponsor" | "donate";

/**
 * Pages that carry the enquiry form themselves. An enquiry sent from one is
 * recorded under its kind and the page's name, e.g. "Volunteer (Community
 * Iftar 2027)", so the team can tell where it came from.
 */
export const enquiryContexts = [
  "Community Iftar 2027",
  "Scholarship Programme",
  "Refugee & Asylum Seeker Support",
] as const;
export type EnquiryContext = (typeof enquiryContexts)[number];

/** The Contact page, scrolled to its form, with one kind of enquiry chosen. */
export const enquiryHref = (topic: EnquiryTopic) => `${routes.contact}?enquiry=${topic}#contact-us`;

export const ctas = {
  support: { label: "Get Support", href: enquiryHref("support") },
  // The homepage hero's label in the brief; it leads to Our Work.
  services: { label: "Explore Our Services", href: routes.ourWork },
  partner: { label: "Become a Partner", href: `${routes.getInvolved}#become-a-partner` },
  donate: { label: "Donate", href: `${routes.getInvolved}#donate` },
} satisfies Record<string, NavLink>;

export type SocialPlatform = "linkedin" | "facebook" | "instagram" | "youtube";

export const contact = {
  /* Interim details supplied by the user on 30 October 2026 ("use these as
     contact details for now"); the brief leaves all four blank. Empty values
     are not rendered. The client changed the email on 14 November 2026. */
  address: "134-136 Westbourne Terrace, London W2 6QB",
  telephone: "+44 7920 550000",
  email: "info@onevoiceglobal.org.uk",
  /* Supplied by the user on 24 November 2026. */
  website: "https://onevoiceglobal.org.uk/",
  /* Links supplied by the user on 14 November 2026. The brief also names
     YouTube, but no account has been given, so it is left out: only platforms
     with a link are shown. Add it back here, with its link, if one arrives.
     The Instagram account was removed at the user's request on 12 December
     2026, and the LinkedIn account on 15 December 2026: the client is updating
     its pages and will send the links again. Add them back here only then. */
  social: [
    { platform: "facebook", label: "Facebook", href: "https://www.facebook.com/profile.php?id=61596220752927" },
  ] satisfies { platform: SocialPlatform; label: string; href: string }[],
};

/**
 * The community WhatsApp group, supplied by the client on 24 November 2026.
 * WhatsApp lets nobody but the person themselves join a group, so the Join
 * page shows this as a link once their details are in (app/(site)/join).
 */
export const whatsappGroup = {
  href: "https://chat.whatsapp.com/DD2me331DeZI7CCKyHrBuK",
  label: "Join our WhatsApp group",
} as const;

/** The registered company, as Companies House lists it (supplied by the client on 17 November 2026). */
export const company = {
  name: "One Voice Global Organisation Limited",
  numberLabel: "Company number",
  number: "17585475",
} as const;

/** Footer columns, drawn from the same menu so the two never disagree. */
const byLabel = (label: string) => navigation.find((item) => item.label === label)!;

export const footerColumns: { heading: string; links: NavLink[] }[] = [
  {
    heading: "Explore",
    links: [
      "About Us",
      "Our Work",
      "Programmes",
      "Scholarships",
      "Seminars & Workshops",
      "Events 2027",
      "Community",
      "Partners",
      "Impact",
      "News & Resources",
    ]
      .map((label) => {
        const { href } = byLabel(label);
        return { label, href };
      })
      // The new service sits under Our Work in the menu, so it follows Our Work here.
      .flatMap((link) => (link.label === "Our Work" ? [link, refugeeSupportLink] : [link])),
  },
  { heading: "Get Involved", links: byLabel("Get Involved").children ?? [] },
  {
    heading: "About",
    links: (byLabel("About Us").children ?? []).filter((link) =>
      ["Who We Are", "Vision & Mission", "Our Values", "Safeguarding", "Policies", "Accessibility"].includes(
        link.label,
      ),
    ),
  },
];

/**
 * The footer's disclaimer, as the Commonwealth Entrepreneurs Forum's and the
 * Asia Swiss Business Summit's footers carry one (the user's request, 18
 * November 2026). Where those state what the organisation is not, this one
 * states what OneVoice's help is not, in the brief's own sentences: the close
 * of its Information & Signposting block (contact.ts), its Safeguarding,
 * Confidentiality & Professional Support note on the workshops (seminars.ts)
 * and its emergency line.
 */
export const footerDisclaimer = {
  label: "Disclaimer",
  text: [
    "OneVoice does not replace regulated professional advice and will refer participants to appropriate specialist providers.",
    "Our workshops provide general education and awareness. They do not replace individual legal advice, regulated financial advice, specialist domestic abuse support or emergency services.",
    "If someone is in immediate danger in the UK, they should call 999.",
  ].join(" "),
} as const;

export const copyrightYear = 2026;
