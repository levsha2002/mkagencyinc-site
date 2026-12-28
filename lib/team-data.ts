export type TeamMember = {
  slug: string;
  name: string;
  role: string;
  // Optional so a roster card can stay up after a photo is withdrawn.
  photo?: string;
  // Leave empty until the agent gives you their own words — never invent a quote for them.
  quote?: string;
  // Optional CSS object-position override for the circular photo crop on the
  // /agents page. Defaults to "center 20%" (see .agent-row img in globals.css)
  // when not set — only needed when that default sits a bit too high for a
  // particular photo.
  photoPosition?: string;
};

export const team: TeamMember[] = [
  {
    slug: 'mikhail-kozlov',
    name: 'Mikhail Kozlov',
    role: 'Owner & Founder',
    photo: '/images/mikhail.jpg',
    quote: '',
  },
  {
    slug: 'craig-fernandes',
    name: 'Craig Fernandes',
    role: 'Licensed Insurance Agent',
    photo: '/images/team/craig-fernandes.jpg',
    quote: "Helping a family get back on their feet after a claim is why I do this job.",
  },
  {
    slug: 'shane-henry',
    name: 'Shane Henry',
    role: 'Licensed Insurance Agent',
    photo: '/images/team/shane-henry.jpg',
    quote: "Insurance is about trust. I want every client to feel like they have a friend in this business.",
  },
  {
    slug: 'elena-de-ona',
    name: 'Elena De Oña',
    role: 'Licensed Insurance Agent',
    photo: '/images/team/elena-de-ona.jpg',
    quote: "I love that I can serve our Florida community in English, Spanish, and with a smile.",
  },
  {
    slug: 'carolina-silva',
    name: 'Carolina Silva',
    role: 'Licensed Insurance Agent — Homeowner Policies & Team Lead',
    photo: '/images/team/carolina-silva.jpg',
    quote: "Protecting someone's home is personal to me — it's where their whole life happens.",
  },
  {
    slug: 'juan-pablo-llanos',
    name: 'Juan Pablo Llanos',
    role: 'Licensed Insurance Agent',
    photo: '/images/team/juan-pablo-llanos.jpg',
    quote: "I help individuals and families navigate their insurance options with clarity and confidence. By answering your questions in plain English, I cut through the confusion to find reliable coverage that protects what matters most—without breaking your budget.",
  },
  {
    slug: 'roxana-nunex-triana',
    name: 'Roxana Nunex-Triana',
    role: 'Licensed Insurance Agent',
    photo: '/images/team/roxana-nunex-triana.jpg',
    quote: '',
  },
  {
    slug: 'juan-pablo-orozco',
    name: 'Juan Pablo Orozco',
    role: 'Licensed Insurance Agent',
    quote: '',
  },
];

// Former staff. The build fails if a name comes back onto a team list.
const FORMER_STAFF = /brenda|quiroz|emily|senise|chalela|egues/i;
for (const member of team) {
  if (FORMER_STAFF.test(`${member.name} ${member.slug} ${member.role}`)) {
    throw new Error(`team list must not include ${member.name}`);
  }
}
