// All site copy lives here so it can be edited without touching layout code.
// Figures and citations come from the Urchinator pitch deck (Feb 2026).

export const site = {
  name: 'AOR LAB',
  product: 'Urchinator',
  title: 'AOR LAB | Restoring kelp forests with Urchinator',
  description:
    'AOR LAB is restoring the kelp forests of the Great Southern Reef. Urchinator, our AI-guided robot, removes invasive sea urchins so kelp can grow back.',
  email: 'contact@aorlab.com',
};

// Cloudflare Web Analytics site token (public, safe to commit).
// Get it from Cloudflare dashboard → Analytics & Logs → Web Analytics → Add a site → aorlab.com.
// Leave empty to turn analytics off.
export const cfAnalyticsToken = '84ff68284aab44de8a76c8a84126842b';

export const nav = [
  { href: '#stakes', label: 'The reef' },
  { href: '#threat', label: 'The threat' },
  { href: '#goals', label: 'Our goals' },
  { href: '#urchinator', label: 'Urchinator' },
  { href: '#team', label: 'Team' },
];

export const stakes = {
  // each entry is one line of the heading
  headline: ['One of the richest marine ecosystems', 'on Earth is on our doorstep.'],
  intro: [
    'The Great Southern Reef runs along Australia’s southern coastline. Its kelp forests',
    'shelter thousands of species, support fisheries and tourism, and draw down carbon.',
  ],
  stats: [
    { value: '$10B', label: 'contributed to the Australian economy each year', source: 'Wernberg et al., 2025' },
    { value: '1,500+', label: 'seaweed species', source: 'Great Southern Reef, 2025' },
    { value: '731', label: 'fish species', source: 'Great Southern Reef, 2025' },
    { value: '1,000', label: 'sponge species', source: 'Great Southern Reef, 2025' },
  ],
};

export const threat = {
  headline: ['Warming water has let sea urchins', 'turn forests into barrens.'],
  intro:
    'The long-spined sea urchin (Centrostephanus rodgersii) has spread south from New South Wales as the ocean warms. Urchins graze kelp down to bare rock, leaving “urchin barrens” where little else can live.',
  stats: [
    { value: '3%', label: 'of the Great Southern Reef is already urchin barren', source: 'Vergés et al., 2023' },
    { value: '150', label: 'marine species lost in Tasmania', source: 'Keane and Ling, 2023' },
    { value: '$50M', label: 'lost in abalone production each year', source: 'Keane and Ling, 2023' },
    { value: '$100M', label: 'lost in lobster production each year', source: 'Keane and Ling, 2023' },
  ],
  // Polaroid of barren footage (graded, stabilised, muted web loop).
  footage: {
    src: '/footage/urchin-barren.mp4',
    poster: '/footage/urchin-barren-poster.jpg',
    place: 'Urchin Barren in Victoria, Australia',
  },
  limits: {
    title: 'Why current methods fall short',
    points: [
      'Removal relies on commercial divers harvesting by hand.',
      'Hand harvesting cannot reach the scale restoration needs.',
      'Divers earn more harvesting other species, and costs exceed revenue.',
    ],
  },
};

export const goals = [
  {
    title: 'Reduce invasive urchin populations',
    body: 'Bring urchin densities below the point where kelp can recover, and keep them there.',
  },
  {
    title: 'Regrow kelp forests',
    body: 'Give kelp the space to return, restoring habitat for fish, molluscs and sponges and rebuilding natural carbon sinks.',
  },
  {
    title: 'Open up reef data',
    body: 'Every dive collects imagery and survey data that can support further marine research into kelp restoration.',
  },
];

export const urchinator = {
  headline: 'Urchinator: autonomous, selective urchin removal.',
  intro:
    'Urchinator pairs AI computer vision with a purpose-built underwater harvester, so restoration can work at a scale that divers cannot reach.',
  vision: {
    src: '/urchinator/urchin-detection.jpg',
    alt: 'Grid of seabed video frames with blue boxes labelled sea_urchin and a confidence score around each urchin the model has found',
    caption: 'How Urchinator sees the seafloor',
  },
  steps: [
    {
      n: '01',
      title: 'Detect',
      body: 'A computer vision model trained specifically on sea urchins finds them on the reef in real time, with post-processing for higher confidence.',
    },
    {
      n: '02',
      title: 'Remove',
      body: 'A purpose-built harvester lifts each urchin off the reef and stores it for collection, designed to leave the surrounding habitat intact.',
    },
    {
      n: '03',
      title: 'Monitor',
      body: 'Camera and survey data track urchin densities and kelp recovery over time, so each site’s progress can be measured.',
    },
  ],
  specs: [
    { value: '500 mm', label: 'harvester length' },
    { value: '180 mm', label: 'maximum urchin diameter' },
    { value: '3-axis', label: 'thruster control' },
  ],
};

export const team = [
  {
    name: 'Kate Shield',
    role: 'CEO and Co-founder',
    photo: '/team/kate-shield.jpg',
    bio: 'Leads strategy and operations. Holds an MBA, with a background spanning biosecurity, business strategy, data management and startup management. Brings experience turning data and engineering work into delivered outcomes.',
  },
  {
    name: 'Tristan Roberts',
    role: 'CTO and Co-founder',
    photo: '/team/tristan-roberts.jpg',
    bio: 'Leads engineering and robotics, with a background in software engineering and building robotic systems and startups. Brings hands-on experience taking automated detection from prototype to the field.',
  },
];

// DRAFT: confirm stages and timing with Kate before publishing.
export const roadmap = [
  { stage: 'Now', title: 'Detection model', body: 'Urchin detection model trained and harvester designed.' },
  { stage: 'Next', title: 'Prototype and trials', body: 'Build the harvester prototype and run controlled water trials.' },
  { stage: 'Then', title: 'Sea trials', body: 'Field trials on urchin barrens with research and conservation partners.' },
  { stage: 'Scale', title: 'Restoration at scale', body: 'Removal contracts across the Great Southern Reef, then kelp coasts worldwide.' },
];

export const involve = {
  headline: 'Help us bring the kelp back.',
  intro:
    'We are an early-stage team looking for people who share the goal: impact investors, conservation and fisheries partners, researchers and grant bodies.',
  audiences: [
    { title: 'Investors', body: 'Contact us to hear about where we are heading.' },
    { title: 'Partners', body: 'Fisheries, agencies and NGOs with sites that need restoring.' },
    { title: 'Researchers', body: 'Collaborate on trials, data and kelp recovery science.' },
  ],
};

// Numbered sources, in order of first appearance on the page.
// Figures show a superscript number that links to the Sources list near the footer.
export const sources: string[] = [...new Set([...stakes.stats, ...threat.stats].map((x) => x.source).filter(Boolean) as string[])];
export const refNo = (src?: string) => sources.indexOf(src ?? '') + 1;
