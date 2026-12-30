import type { Lang } from '../../types';
import type { CityPage, CityPageCopy } from './types';
import { CAR_HOMESTEAD } from './car-insurance-homestead-fl';
import { CAR_CUTLER_BAY } from './car-insurance-cutler-bay-fl';
import { CAR_KENDALL } from './car-insurance-kendall-fl';
import { CAR_MIAMI } from './car-insurance-miami-fl';
import { CAR_SUNNY_ISLES } from './car-insurance-sunny-isles-beach-fl';
import { CAR_AVENTURA } from './car-insurance-aventura-fl';
import { CAR_HALLANDALE } from './car-insurance-hallandale-beach-fl';
import { CAR_HOLLYWOOD } from './car-insurance-hollywood-fl';
import { CAR_DAVIE } from './car-insurance-davie-fl';
import { CAR_PINES } from './car-insurance-pembroke-pines-fl';
import { CAR_DEERFIELD } from './car-insurance-deerfield-beach-fl';
import { CAR_MIAMI_BEACH } from './car-insurance-miami-beach-fl';
import { CAR_FORT_LAUDERDALE } from './car-insurance-fort-lauderdale-fl';
import { CAR_POMPANO } from './car-insurance-pompano-beach-fl';
import { CAR_BOCA } from './car-insurance-boca-raton-fl';
import { CAR_MIAMI_DADE } from './car-insurance-miami-dade-county-fl';
import { CAR_BROWARD } from './car-insurance-broward-county-fl';
import { CAR_PALM_BEACH } from './car-insurance-palm-beach-county-fl';
import { CAR_SARASOTA } from './car-insurance-sarasota-county-fl';
import { CAR_NORTH_PORT } from './car-insurance-north-port-fl';
import { CAR_VENICE } from './car-insurance-venice-fl';
import { CAR_HILLSBOROUGH } from './car-insurance-hillsborough-county-fl';
import { CAR_TAMPA } from './car-insurance-tampa-fl';
import { CAR_DUVAL } from './car-insurance-duval-county-fl';
import { CAR_JACKSONVILLE } from './car-insurance-jacksonville-fl';
import { CAR_FLAGLER } from './car-insurance-flagler-county-fl';
import { CAR_PALM_COAST } from './car-insurance-palm-coast-fl';
import { CAR_PINELLAS } from './car-insurance-pinellas-county-fl';
import { CAR_ST_PETERSBURG } from './car-insurance-st-petersburg-fl';
import { CAR_CLEARWATER } from './car-insurance-clearwater-fl';
import { CAR_ORANGE } from './car-insurance-orange-county-fl';
import { CAR_ORLANDO } from './car-insurance-orlando-fl';
import { CAR_ST_JOHNS } from './car-insurance-st-johns-county-fl';
import { CAR_ST_AUGUSTINE } from './car-insurance-st-augustine-fl';
import { CAR_LEE } from './car-insurance-lee-county-fl';
import { CAR_CAPE_CORAL } from './car-insurance-cape-coral-fl';
import { CAR_LARGO } from './car-insurance-largo-fl';
import { HOME_HOMESTEAD } from './homeowners-insurance-homestead-fl';
import { HOME_CUTLER_BAY } from './homeowners-insurance-cutler-bay-fl';
import { HOME_KENDALL } from './homeowners-insurance-kendall-fl';
import { HOME_MIAMI } from './homeowners-insurance-miami-fl';
import { HOME_SUNNY_ISLES } from './homeowners-insurance-sunny-isles-beach-fl';
import { HOME_AVENTURA } from './homeowners-insurance-aventura-fl';
import { HOME_HALLANDALE } from './homeowners-insurance-hallandale-beach-fl';
import { HOME_HOLLYWOOD } from './homeowners-insurance-hollywood-fl';
import { HOME_DAVIE } from './homeowners-insurance-davie-fl';
import { HOME_PINES } from './homeowners-insurance-pembroke-pines-fl';
import { HOME_DEERFIELD } from './homeowners-insurance-deerfield-beach-fl';
import { HOME_MIAMI_BEACH } from './homeowners-insurance-miami-beach-fl';
import { HOME_FORT_LAUDERDALE } from './homeowners-insurance-fort-lauderdale-fl';
import { HOME_POMPANO } from './homeowners-insurance-pompano-beach-fl';
import { HOME_BOCA } from './homeowners-insurance-boca-raton-fl';
import { HOME_MIAMI_DADE } from './homeowners-insurance-miami-dade-county-fl';
import { HOME_BROWARD } from './homeowners-insurance-broward-county-fl';
import { HOME_PALM_BEACH } from './homeowners-insurance-palm-beach-county-fl';
import { HOME_SARASOTA } from './homeowners-insurance-sarasota-county-fl';
import { HOME_NORTH_PORT } from './homeowners-insurance-north-port-fl';
import { HOME_VENICE } from './homeowners-insurance-venice-fl';
import { HOME_HILLSBOROUGH } from './homeowners-insurance-hillsborough-county-fl';
import { HOME_TAMPA } from './homeowners-insurance-tampa-fl';
import { HOME_DUVAL } from './homeowners-insurance-duval-county-fl';
import { HOME_JACKSONVILLE } from './homeowners-insurance-jacksonville-fl';
import { HOME_FLAGLER } from './homeowners-insurance-flagler-county-fl';
import { HOME_PALM_COAST } from './homeowners-insurance-palm-coast-fl';
import { HOME_PINELLAS } from './homeowners-insurance-pinellas-county-fl';
import { HOME_ST_PETERSBURG } from './homeowners-insurance-st-petersburg-fl';
import { HOME_CLEARWATER } from './homeowners-insurance-clearwater-fl';
import { HOME_ORANGE } from './homeowners-insurance-orange-county-fl';
import { HOME_ORLANDO } from './homeowners-insurance-orlando-fl';
import { HOME_ST_JOHNS } from './homeowners-insurance-st-johns-county-fl';
import { HOME_ST_AUGUSTINE } from './homeowners-insurance-st-augustine-fl';
import { HOME_LEE } from './homeowners-insurance-lee-county-fl';
import { HOME_CAPE_CORAL } from './homeowners-insurance-cape-coral-fl';
import { HOME_LARGO } from './homeowners-insurance-largo-fl';
import { HERO_IMAGES } from '../../hero/images';

export type { CityPage, CityPageCopy } from './types';

// Local SEO pages: city pages + county hubs. Routes live in app/[lang]/<slug>/.
export const CITY_PAGES: CityPage[] = [
  CAR_MIAMI_DADE, CAR_HOMESTEAD, CAR_CUTLER_BAY, CAR_KENDALL, CAR_MIAMI, CAR_MIAMI_BEACH, CAR_SUNNY_ISLES, CAR_AVENTURA, CAR_BROWARD, CAR_HALLANDALE, CAR_HOLLYWOOD, CAR_DAVIE, CAR_PINES, CAR_DEERFIELD, CAR_FORT_LAUDERDALE, CAR_POMPANO, CAR_PALM_BEACH, CAR_BOCA, CAR_SARASOTA, CAR_NORTH_PORT, CAR_VENICE, CAR_HILLSBOROUGH, CAR_TAMPA, CAR_PINELLAS, CAR_ST_PETERSBURG, CAR_CLEARWATER, CAR_LARGO, CAR_FLAGLER, CAR_PALM_COAST, CAR_DUVAL, CAR_JACKSONVILLE, CAR_ORANGE, CAR_ORLANDO, CAR_ST_JOHNS, CAR_ST_AUGUSTINE, CAR_LEE, CAR_CAPE_CORAL,
  HOME_MIAMI_DADE, HOME_HOMESTEAD, HOME_CUTLER_BAY, HOME_KENDALL, HOME_MIAMI, HOME_MIAMI_BEACH, HOME_SUNNY_ISLES, HOME_AVENTURA, HOME_BROWARD, HOME_HALLANDALE, HOME_HOLLYWOOD, HOME_DAVIE, HOME_PINES, HOME_DEERFIELD, HOME_FORT_LAUDERDALE, HOME_POMPANO, HOME_PALM_BEACH, HOME_BOCA, HOME_SARASOTA, HOME_NORTH_PORT, HOME_VENICE, HOME_HILLSBOROUGH, HOME_TAMPA, HOME_PINELLAS, HOME_ST_PETERSBURG, HOME_CLEARWATER, HOME_LARGO, HOME_FLAGLER, HOME_PALM_COAST, HOME_DUVAL, HOME_JACKSONVILLE, HOME_ORANGE, HOME_ORLANDO, HOME_ST_JOHNS, HOME_ST_AUGUSTINE, HOME_LEE, HOME_CAPE_CORAL,
];

export function getCityPage(path: string): CityPage {
  const p = CITY_PAGES.find((c) => c.path === path);
  if (!p) throw new Error(`city page not found: ${path}`);
  return p;
}

/** Plain text of everything a visitor reads in the main body (for checks/word counts). */
export function cityPageText(c: CityPageCopy): string {
  const blocks = [...c.intro, ...c.body, ...c.office]
    .map((b) => ('text' in b ? b.text : b.items.join(' ')))
    .join(' ');
  return [c.h1a, c.h1b, c.sub, blocks, c.checklistTitle, c.checklist.join(' '), c.faq.map((f) => `${f.q} ${f.a}`).join(' ')].join(' ');
}

// Build-time guard: owner rules for these pages. No carrier or staff names
// (other than the default author), no price-superiority claims.
const FORBIDDEN = /allstate|castle key|citizens|brenda|quiroz|emily|senise|chalela|egues|cheap|lowest|discount|descuento|más barato|скидк|дешев|дешёв/i;
const LANGS: Lang[] = ['en', 'es', 'ru'];
const seen = new Set<string>();
for (const p of CITY_PAGES) {
  if (seen.has(p.path)) throw new Error(`city: duplicate path ${p.path}`);
  seen.add(p.path);
  if (!HERO_IMAGES[p.heroImage]) throw new Error(`city: unknown hero image ${p.heroImage} on ${p.path}`);
  for (const l of LANGS) {
    const c = p.copy[l];
    const text = `${c.metaTitle} ${c.metaDesc} ${cityPageText(c)}`;
    const m = text.match(FORBIDDEN);
    if (m) throw new Error(`city: forbidden term "${m[0]}" in ${p.path} (${l})`);
    if (c.faq.length < 4) throw new Error(`city: ${p.path} (${l}) needs at least 4 FAQs`);
    if (c.metaTitle.length > 65) throw new Error(`city: ${p.path} (${l}) metaTitle too long (${c.metaTitle.length})`);
    if (c.metaDesc.length > 160) throw new Error(`city: ${p.path} (${l}) metaDesc too long (${c.metaDesc.length})`);
    const words = cityPageText(c).split(/\s+/).filter(Boolean).length;
    if (words < 700) throw new Error(`city: ${p.path} (${l}) is short (${words} words)`);
  }
}
