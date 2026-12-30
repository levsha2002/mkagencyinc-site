import Link from 'next/link';
import { CITY_PAGES } from '@/content/pages/city';
import s from './City.module.css';

// "Areas we serve" links for the local city/county pages. Server component.
// Grouped by county: Miami-Dade, Broward, Palm Beach, then the longer drives
// (Sarasota, Hillsborough, Pinellas, Flagler, Duval, Orange, St. Johns, Lee). Those eight are remote.
// - variant 'section': two columns (auto / home) on the homepage, the Florida
//   City product pages and the city pages themselves.
// - variant 'footer': compact lines in the site footer.
type Lang = 'en' | 'es' | 'ru';

const L = (lang: string): Lang => (lang === 'es' || lang === 'ru' ? lang : 'en');

const T: Record<Lang, { title: string; auto: string; home: string; intro: string }> = {
  en: { title: 'Areas we serve', auto: 'Car insurance', home: 'Home insurance', intro: 'We serve Miami-Dade, Broward and Palm Beach from our Florida City office, in person by appointment and by phone, WhatsApp, text and email. Sarasota, Hillsborough, Pinellas, Flagler, Duval, Orange, St. Johns and Lee are a much longer drive, so we serve those counties remotely by phone, WhatsApp, text and email.' },
  es: { title: 'Zonas que atendemos', auto: 'Seguro de auto', home: 'Seguro de casa', intro: 'Atendemos Miami-Dade, Broward y Palm Beach desde nuestra oficina en Florida City, en persona con cita y por teléfono, WhatsApp, texto y correo. Sarasota, Hillsborough, Pinellas, Flagler, Duval, Orange, St. Johns y Lee quedan mucho más lejos, así que esos condados los atendemos a distancia por teléfono, WhatsApp, texto y correo.' },
  ru: { title: 'Где мы работаем', auto: 'Автостраховка', home: 'Страховка дома', intro: 'Miami-Dade, Broward и Palm Beach мы обслуживаем из офиса во Florida City — лично по записи, по телефону, в WhatsApp, по SMS и почте. Округа Sarasota, Hillsborough, Pinellas, Flagler, Duval, Orange, St. Johns и Lee намного дальше, поэтому их мы ведём только удалённо: телефон, WhatsApp, SMS и почта.' },
};

const AREA: Record<string, Record<Lang, string>> = {
  'florida-city': { en: 'Florida City', es: 'Florida City', ru: 'Florida City' },
  homestead: { en: 'Homestead', es: 'Homestead', ru: 'Homestead' },
  'cutler-bay': { en: 'Cutler Bay', es: 'Cutler Bay', ru: 'Cutler Bay' },
  kendall: { en: 'Kendall', es: 'Kendall', ru: 'Kendall' },
  miami: { en: 'Miami', es: 'Miami', ru: 'Miami' },
  'sunny-isles-beach': { en: 'Sunny Isles Beach', es: 'Sunny Isles Beach', ru: 'Sunny Isles Beach' },
  aventura: { en: 'Aventura', es: 'Aventura', ru: 'Aventura' },
  'hallandale-beach': { en: 'Hallandale Beach', es: 'Hallandale Beach', ru: 'Hallandale Beach' },
  hollywood: { en: 'Hollywood', es: 'Hollywood', ru: 'Hollywood' },
  davie: { en: 'Davie', es: 'Davie', ru: 'Davie' },
  'pembroke-pines': { en: 'Pembroke Pines', es: 'Pembroke Pines', ru: 'Pembroke Pines' },
  'deerfield-beach': { en: 'Deerfield Beach', es: 'Deerfield Beach', ru: 'Deerfield Beach' },
  'miami-beach': { en: 'Miami Beach', es: 'Miami Beach', ru: 'Miami Beach' },
  'fort-lauderdale': { en: 'Fort Lauderdale', es: 'Fort Lauderdale', ru: 'Fort Lauderdale' },
  'pompano-beach': { en: 'Pompano Beach', es: 'Pompano Beach', ru: 'Pompano Beach' },
  'boca-raton': { en: 'Boca Raton', es: 'Boca Raton', ru: 'Boca Raton' },
  'miami-dade': { en: 'Miami-Dade County', es: 'Condado Miami-Dade', ru: 'Округ Miami-Dade' },
  broward: { en: 'Broward County', es: 'Condado Broward', ru: 'Округ Broward' },
  'palm-beach': { en: 'Palm Beach County', es: 'Condado Palm Beach', ru: 'Округ Palm Beach' },
  'north-port': { en: 'North Port', es: 'North Port', ru: 'North Port' },
  venice: { en: 'Venice', es: 'Venice', ru: 'Venice' },
  sarasota: { en: 'Sarasota County', es: 'Condado Sarasota', ru: 'Округ Sarasota' },
  tampa: { en: 'Tampa', es: 'Tampa', ru: 'Tampa' },
  hillsborough: { en: 'Hillsborough County', es: 'Condado Hillsborough', ru: 'Округ Hillsborough' },
  jacksonville: { en: 'Jacksonville', es: 'Jacksonville', ru: 'Jacksonville' },
  'palm-coast': { en: 'Palm Coast', es: 'Palm Coast', ru: 'Palm Coast' },
  'st-petersburg': { en: 'St. Petersburg', es: 'St. Petersburg', ru: 'St. Petersburg' },
  clearwater: { en: 'Clearwater', es: 'Clearwater', ru: 'Clearwater' },
  duval: { en: 'Duval County', es: 'Condado Duval', ru: 'Округ Duval' },
  flagler: { en: 'Flagler County', es: 'Condado Flagler', ru: 'Округ Flagler' },
  pinellas: { en: 'Pinellas County', es: 'Condado Pinellas', ru: 'Округ Pinellas' },
  largo: { en: 'Largo', es: 'Largo', ru: 'Largo' },
  orlando: { en: 'Orlando', es: 'Orlando', ru: 'Orlando' },
  orange: { en: 'Orange County', es: 'Condado Orange', ru: 'Округ Orange' },
  'st-augustine': { en: 'St. Augustine', es: 'St. Augustine', ru: 'St. Augustine' },
  'st-johns': { en: 'St. Johns County', es: 'Condado St. Johns', ru: 'Округ St. Johns' },
  'cape-coral': { en: 'Cape Coral', es: 'Cape Coral', ru: 'Cape Coral' },
  lee: { en: 'Lee County', es: 'Condado Lee', ru: 'Округ Lee' },
};

const GROUPS: { hub: string; cities: string[] }[] = [
  { hub: 'miami-dade', cities: ['florida-city', 'homestead', 'cutler-bay', 'kendall', 'miami', 'miami-beach', 'sunny-isles-beach', 'aventura'] },
  { hub: 'broward', cities: ['hallandale-beach', 'hollywood', 'fort-lauderdale', 'davie', 'pembroke-pines', 'deerfield-beach', 'pompano-beach'] },
  { hub: 'palm-beach', cities: ['boca-raton'] },
  { hub: 'sarasota', cities: ['north-port', 'venice'] },
  { hub: 'hillsborough', cities: ['tampa'] },
  { hub: 'pinellas', cities: ['st-petersburg', 'clearwater', 'largo'] },
  { hub: 'flagler', cities: ['palm-coast'] },
  { hub: 'duval', cities: ['jacksonville'] },
  { hub: 'orange', cities: ['orlando'] },
  { hub: 'st-johns', cities: ['st-augustine'] },
  { hub: 'lee', cities: ['cape-coral'] },
];

function pathFor(line: 'auto' | 'home', area: string): string | undefined {
  if (area === 'florida-city') return line === 'auto' ? '/car-insurance-florida-city' : '/homeowners-insurance-florida-city';
  return CITY_PAGES.find((p) => p.line === line && p.area === area)?.path;
}

export default function AreasWeServe({ lang, current, variant = 'section' }: { lang: string; current?: string; variant?: 'section' | 'footer' }) {
  const l = L(lang);
  const t = T[l];
  if (variant === 'footer') {
    return (
      <nav className={s.footerAreas} aria-label={t.title}>
        {(['auto', 'home'] as const).map((line) => (
          <div key={line}>
            <strong>{line === 'auto' ? t.auto : t.home}</strong>
            {GROUPS.map((g) => {
              const hub = pathFor(line, g.hub);
              const cities = g.cities.filter((area) => area !== 'florida-city').map((area) => ({ area, path: pathFor(line, area) })).filter((x): x is { area: string; path: string } => !!x.path);
              if (!hub) return null;
              return (
                <span key={g.hub} className={s.footerGroup}>
                  <Link href={`/${l}${hub}`}>{AREA[g.hub][l]}</Link>
                  {cities.map((x) => (
                    <span key={x.path}>
                      {' · '}
                      <Link href={`/${l}${x.path}`}>{AREA[x.area][l]}</Link>
                    </span>
                  ))}
                </span>
              );
            })}
          </div>
        ))}
      </nav>
    );
  }
  return (
    <section className="section" aria-labelledby="areas-we-serve">
      <div className="container">
        <h2 id="areas-we-serve">{t.title}</h2>
        <p style={{ textAlign: 'center', color: 'var(--muted)', maxWidth: '40rem', margin: '0 auto 18px' }}>{t.intro}</p>
        <div className={s.areas}>
          {(['auto', 'home'] as const).map((line) => (
            <div key={line}>
              <h3>{line === 'auto' ? t.auto : t.home}</h3>
              {GROUPS.map((g) => {
                const hub = pathFor(line, g.hub);
                const cities = g.cities.map((area) => ({ area, path: pathFor(line, area) })).filter((x): x is { area: string; path: string } => !!x.path);
                if (!hub) return null;
                return (
                  <div key={g.hub} className={s.areaGroup}>
                    <p className={s.areaCounty}><Link href={`/${l}${hub}`}>{AREA[g.hub][l]}</Link></p>
                    <ul>
                      {cities.map((x) => (
                        <li key={x.path}>
                          <Link href={`/${l}${x.path}`} aria-current={x.path === current ? 'page' : undefined}>{AREA[x.area][l]}</Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
