// "Related guides" links from landing pages to supporting articles and guides.
// Pure data, rendered by components/RelatedGuides.tsx. To link a new article,
// add `{ blog: '<slug>' }` to the right group: the block shows only the
// languages the post really has (title comes from the post), so it never links
// to a 404. `page` items are fixed guide pages; list their languages if they
// don't exist in all three.
type Lang = 'en' | 'es' | 'ru';

export type RelatedGuideLink =
  | { blog: string }
  | { page: string; label: Record<Lang, string>; langs?: Lang[] };

export interface RelatedGuideGroup {
  /** Landing-page paths (no language prefix) that show this block. */
  pages: string[];
  links: RelatedGuideLink[];
}

export const RELATED_GUIDES: RelatedGuideGroup[] = [
  {
    // Car insurance page and its 5 city variants.
    pages: [
      '/car-insurance-florida-city',
      '/car-insurance-homestead-fl',
      '/car-insurance-cutler-bay-fl',
      '/car-insurance-kendall-fl',
      '/car-insurance-miami-dade-county-fl',
      '/car-insurance-broward-county-fl',
    ],
    links: [
      { blog: 'florida-minimum-car-insurance-requirements' },
      { blog: 'comprehensive-vs-collision-florida' },
      { blog: 'windshield-claims-florida' },
      { blog: 'flood-damaged-used-car-florida' },
      { blog: 'florida-license-suspended-no-insurance' },
      { blog: 'uninsured-motorist-coverage-florida' },
      { blog: 'florida-headlight-move-over-law' },
      { blog: 'florida-texting-while-driving-law' },
      { blog: 'rideshare-delivery-driving-insurance-florida' },
      { blog: 'hit-and-run-car-accident-insurance-florida' },
      { blog: 'stolen-car-theft-claim-florida' },
      { blog: 'catalytic-converter-theft-insurance-florida' },
      { blog: 'staged-car-accidents-insurance-fraud-florida' },
      { blog: 'rental-car-insurance-florida-holidays' },
      { blog: 'thanksgiving-holiday-driving-florida' },
      { blog: 'lending-your-car-florida-owner-liability' },
      { blog: 'teen-driver-license-rules-florida' },
      { blog: 'buying-car-florida-insurance-registration' },
      { blog: 'selling-car-florida-title-plate-insurance' },
      { blog: 'electronic-proof-of-insurance-florida' },
      { blog: 'winter-residents-florida-license-registration-insurance' },
      { blog: 'seguro-auto-licencia-extranjera-florida' },
    ],
  },
  {
    // Homeowners page and its 5 city variants.
    pages: [
      '/homeowners-insurance-florida-city',
      '/homeowners-insurance-homestead-fl',
      '/homeowners-insurance-cutler-bay-fl',
      '/homeowners-insurance-kendall-fl',
      '/homeowners-insurance-miami-dade-county-fl',
      '/homeowners-insurance-broward-county-fl',
    ],
    links: [
      { blog: 'roof-age-home-insurance-florida' },
      { blog: 'hurricane-claim-checklist-florida' },
      { blog: 'end-of-hurricane-season-checklist-florida' },
      { blog: 'space-heater-fire-safety-florida-homes' },
      { blog: 'new-years-eve-fireworks-florida' },
      { blog: 'sinkhole-insurance-florida' },
      { blog: 'dog-bite-liability-florida' },
      { blog: 'slip-and-fall-liability-insurance-florida' },
      { blog: 'buying-selling-home-flood-insurance-florida' },
      { blog: 'tree-fell-on-house-or-car-florida' },
      { blog: 'hail-lightning-power-surge-home-claims-florida' },
      { blog: 'year-end-homeowners-renewal-checklist-florida' },
      { blog: 'home-inventory-florida-insurance-claims' },
      { blog: 'swimming-pool-safety-homeowners-insurance-florida' },
      { blog: 'four-point-inspection-florida-homeowners-insurance' },
      { blog: 'termite-damage-home-insurance-florida' },
      { blog: 'electric-bicycle-scooter-rules-insurance-florida' },
      { blog: 'homeowners-insurance-nonrenewal-cancellation-florida' },
      { blog: 'florida-insurance-changes-january-2027' },
      { blog: 'nfip-increased-cost-of-compliance-florida' },
      { blog: 'king-tides-flood-insurance-miami-dade' },
      { blog: 'water-backup-vs-flood-insurance-florida' },
      { blog: 'burst-pipes-cold-weather-florida-insurance' },
      { blog: 'wind-mitigation-inspection-florida' },
      { blog: 'my-safe-florida-home-2026' },
      { blog: 'citizens-takeout-offer' },
      { blog: 'citizens-property-insurance-local-agent' },
      {
        page: '/florida-home-insurance-wind-deductible',
        label: {
          en: 'Florida hurricane (wind) deductible explained',
          es: 'Deducible de huracán (viento) en Florida',
          ru: 'Ураганная (ветровая) франшиза во Флориде',
        },
      },
    ],
  },
  {
    pages: ['/sr22-insurance-florida-city'],
    links: [
      { blog: 'florida-license-suspended-no-insurance' },
      { blog: 'non-owner-sr22-florida' },
      { blog: 'sr22-florida-guia' },
      { blog: 'bodily-injury-liability-fr44-florida' },
      { blog: 'sr22-policy-canceled-or-lapsed-florida' },
    ],
  },
  {
    pages: ['/flood-insurance-homestead-fl'],
    links: [
      { blog: 'nfip-increased-cost-of-compliance-florida' },
      { blog: 'nfip-reauthorization-deadline-december-2026' },
      { blog: 'flood-zone-x-elevation-certificate-florida' },
      { blog: 'king-tides-flood-insurance-miami-dade' },
      { blog: 'water-backup-vs-flood-insurance-florida' },
      { blog: 'burst-pipes-cold-weather-florida-insurance' },
      { blog: 'citizens-flood-insurance-requirement-2027' },
      { blog: 'buying-selling-home-flood-insurance-florida' },
      { blog: 'florida-insurance-changes-january-2027' },
    ],
  },
  // Condo page (supporting article from the gap-articles batches).
  {
    pages: ['/condo-insurance-florida-city'],
    links: [{ blog: 'condo-association-vs-ho6-florida' }, { blog: 'condo-milestone-inspection-sirs-florida' }],
  },
  {
    pages: ['/florida-home-insurance-wind-deductible'],
    links: [{ blog: 'hurricane-claim-timeline-florida' }, { blog: 'hurricane-claim-checklist-florida' }, { blog: 'end-of-hurricane-season-checklist-florida' }, { blog: 'year-end-homeowners-renewal-checklist-florida' }, { blog: 'tree-fell-on-house-or-car-florida' }],
  },
  {
    pages: ['/new-construction-home-insurance-florida'],
    links: [
      { blog: 'builder-warranty-vs-homeowners-insurance-florida' },
      { blog: 'roof-age-home-insurance-florida' },
      { blog: 'four-point-inspection-florida-homeowners-insurance' },
    ],
  },
  {
    pages: ['/classic-car-insurance-florida-city'],
    links: [{ blog: 'antique-license-plates-florida' }],
  },
  {
    pages: ['/umbrella-insurance-florida-city'],
    links: [
      { blog: 'umbrella-insurance-explained-florida' },
      { blog: 'lending-your-car-florida-owner-liability' },
      { blog: 'dog-bite-liability-florida' },
      { blog: 'swimming-pool-safety-homeowners-insurance-florida' },
    ],
  },
  {
    pages: ['/commercial-insurance-florida-city'],
    links: [{ blog: 'start-small-business-miami-dade-licenses' }, { blog: 'slip-and-fall-liability-insurance-florida' }],
  },
  // Trade pages (components/business/BusinessServicePage).
  {
    pages: ['/contractor-insurance-florida'],
    links: [
      { blog: 'general-liability-renewal-checklist-florida-trades' },
      { blog: 'certificate-of-insurance-contractors-florida' },
      { blog: 'additional-insured-vs-certificate-florida' },
      { blog: 'subcontractor-insurance-certificates-florida' },
      { blog: 'workers-comp-exemption-florida-construction' },
      { blog: 'chapter-558-notice-contractors-florida' },
      { blog: 'helper-employee-or-1099-florida-workers-comp' },
      { blog: 'construction-stalls-builders-risk-florida' },
      { blog: 'contractor-tools-stolen-work-truck-florida' },
    ],
  },
  {
    pages: ['/landscaping-insurance-florida'],
    links: [{ blog: 'fertilizer-rules-landscapers-miami-dade' }],
  },
  {
    pages: ['/handyman-insurance-florida'],
    links: [
      { blog: 'helper-employee-or-1099-florida-workers-comp' },
      { blog: 'certificate-of-insurance-contractors-florida' },
      { blog: 'subcontractor-insurance-certificates-florida' },
      { blog: 'contractor-tools-stolen-work-truck-florida' },
    ],
  },
  {
    pages: ['/window-cleaning-insurance-florida'],
    links: [
      { blog: 'osha-fall-protection-window-cleaners' },
      { blog: 'certificate-of-insurance-contractors-florida' },
    ],
  },
  {
    pages: ['/painting-contractor-insurance-florida'],
    links: [
      { blog: 'epa-lead-safe-rrp-painters-florida' },
      { blog: 'certificate-of-insurance-contractors-florida' },
    ],
  },
  {
    pages: ['/pressure-washing-insurance-florida'],
    links: [
      { blog: 'certificate-of-insurance-contractors-florida' },
      { blog: 'pressure-washing-runoff-storm-drains-miami-dade' },
    ],
  },
  {
    pages: ['/work-truck-insurance-florida'],
    links: [
      { blog: 'work-truck-helper-driver-florida' },
      { blog: 'commercial-auto-renewal-checklist-florida' },
      { blog: 'usdot-number-florida-work-trucks' },
      { blog: 'contractor-tools-stolen-work-truck-florida' },
    ],
  },
  {
    pages: ['/builders-risk-insurance-florida'],
    links: [
      { blog: 'construction-stalls-builders-risk-florida' },
      { blog: 'builder-warranty-vs-homeowners-insurance-florida' },
      { blog: 'certificate-of-insurance-contractors-florida' },
    ],
  },
];
