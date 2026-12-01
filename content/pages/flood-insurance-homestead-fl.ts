import type { Block, Faq, Source } from '../types';

// Service page: /en|es|ru/flood-insurance-homestead-fl. Facts first checked
// against official sources on 2026-09-26; refreshed on 2026-10-23 and again on
// 2026-12-01 (NFIP authorization through Dec. 11, 2026, 30-day wait dates,
// Citizens Jan. 1, 2027 step, new Miami-Dade FIRMs effective Feb. 19, 2027).
export const FLOOD_PAGE_DATE = { published: '2026-09-26', modified: '2026-12-01' };

export interface FloodPage {
  metaTitle: string;
  metaDesc: string;
  kicker: string;
  h1a: string;
  h1b: string;
  sub: string;
  cta: string;
  call: string;
  langLine: string;
  body: Block[];
  faqTitle: string;
  faq: Faq[];
  sources: Source[];
  breadcrumb: string;
  ogAlt: string;
}

const U = {
  femaReauth: 'https://www.fema.gov/flood-insurance/rules-legislation/congressional-reauthorization',
  crs: 'https://www.congress.gov/crs-product/IN10835',
  fedReg: 'https://www.federalregister.gov/documents/2026/10/14/2026-20917/final-flood-hazard-determinations',
  msc: 'https://msc.fema.gov/portal/home',
  floodsmart: 'https://www.floodsmart.gov/get-insured/buy-a-policy',
  cfr6111: 'https://www.ecfr.gov/current/title-44/chapter-I/subchapter-B/part-61/section-61.11',
  sfip: 'https://www.ecfr.gov/current/title-44/chapter-I/subchapter-B/part-61/appendix-Appendix%20A(1)%20to%20Part%2061',
  citizens: 'https://www.citizensfla.com/flood',
  mdZones: 'https://www.miamidade.gov/global/economy/building/flood-protection/flood-zone-maps.page',
  mdSurge: 'https://www.miamidade.gov/initiative/weather-ready/flooding/storm-surge.page',
  dfsFlood: 'https://www.myfloridacfo.com/division/ica/fullcoverage/flood',
};

const SOURCES_EN: Source[] = [
  { label: 'FEMA: Congressional Reauthorization for the NFIP (last updated Sept. 28, 2026; checked Dec. 1, 2026)', url: U.femaReauth },
  { label: 'Congressional Research Service IN10835: What Happens If the NFIP Lapses? (updated Sept. 11, 2026)', url: U.crs },
  { label: 'Federal Register, 91 FR 65238: FEMA Final Flood Hazard Determinations, Miami-Dade County and incorporated areas (Oct. 14, 2026)', url: U.fedReg },
  { label: 'FEMA Flood Map Service Center', url: U.msc },
  { label: 'FloodSmart.gov (NFIP): What you need to know about buying flood insurance', url: U.floodsmart },
  { label: 'Code of Federal Regulations, 44 CFR 61.11: NFIP effective dates and waiting periods', url: U.cfr6111 },
  { label: 'Code of Federal Regulations, 44 CFR Part 61, App. A(1): Standard Flood Insurance Policy, Dwelling Form', url: U.sfip },
  { label: 'Citizens Property Insurance Corporation: Flood insurance requirements', url: U.citizens },
  { label: 'Miami-Dade County: Flood Zone Maps', url: U.mdZones },
  { label: 'Miami-Dade County: Storm Surge', url: U.mdSurge },
  { label: 'Florida Department of Financial Services, Insurance Consumer Advocate: Flood insurance', url: U.dfsFlood },
];

const SOURCES_ES: Source[] = [
  { label: 'FEMA: reautorización del NFIP por el Congreso (actualizado el 28 de septiembre de 2026; revisado el 1 de diciembre de 2026, en inglés)', url: U.femaReauth },
  { label: 'Servicio de Investigación del Congreso, IN10835: ¿Qué pasa si el NFIP vence? (actualizado el 11 de septiembre de 2026, en inglés)', url: U.crs },
  { label: 'Federal Register, 91 FR 65238: determinaciones finales de riesgo de inundación de FEMA para el Condado de Miami-Dade y sus municipios (14 de octubre de 2026, en inglés)', url: U.fedReg },
  { label: 'FEMA: Centro de Servicio de Mapas de Inundación (en inglés)', url: U.msc },
  { label: 'FloodSmart.gov (NFIP): lo que debe saber al comprar seguro de inundación (en inglés)', url: U.floodsmart },
  { label: 'Código de Regulaciones Federales, 44 CFR 61.11: fechas de vigencia y períodos de espera del NFIP (en inglés)', url: U.cfr6111 },
  { label: 'Código de Regulaciones Federales, 44 CFR parte 61, apéndice A(1): póliza estándar de inundación para viviendas (en inglés)', url: U.sfip },
  { label: 'Citizens Property Insurance Corporation: requisitos de seguro de inundación (en inglés)', url: U.citizens },
  { label: 'Condado de Miami-Dade: mapas de zonas de inundación (en inglés)', url: U.mdZones },
  { label: 'Condado de Miami-Dade: marejada ciclónica (en inglés)', url: U.mdSurge },
  { label: 'Departamento de Servicios Financieros de Florida, Defensora del Consumidor de Seguros: seguro de inundación (en inglés)', url: U.dfsFlood },
];

const SOURCES_RU: Source[] = [
  { label: 'FEMA: продление полномочий NFIP Конгрессом (обновлено 28 сентября 2026 г.; проверено 1 декабря 2026 г., на английском)', url: U.femaReauth },
  { label: 'Исследовательская служба Конгресса, IN10835: что будет, если полномочия NFIP истекут (обновлено 11 сентября 2026 г., на английском)', url: U.crs },
  { label: 'Federal Register, 91 FR 65238: окончательные решения FEMA о зонах затопления для округа Майами-Дейд и его городов (14 октября 2026 г., на английском)', url: U.fedReg },
  { label: 'FEMA: сервисный центр карт зон затопления (на английском)', url: U.msc },
  { label: 'FloodSmart.gov (NFIP): что нужно знать при покупке страховки от наводнения (на английском)', url: U.floodsmart },
  { label: 'Свод федеральных правил, 44 CFR 61.11: дата вступления в силу и период ожидания полисов NFIP (на английском)', url: U.cfr6111 },
  { label: 'Свод федеральных правил, 44 CFR часть 61, приложение A(1): стандартный полис NFIP для жилого дома (на английском)', url: U.sfip },
  { label: 'Citizens Property Insurance Corporation: требования о страховании от наводнения (на английском)', url: U.citizens },
  { label: 'Округ Майами-Дейд: карты зон затопления (на английском)', url: U.mdZones },
  { label: 'Округ Майами-Дейд: штормовой нагон (на английском)', url: U.mdSurge },
  { label: 'Департамент финансовых услуг Флориды, Уполномоченный по защите прав потребителей страховых услуг: страхование от наводнения (на английском)', url: U.dfsFlood },
];

export const FLOOD_PAGE: Record<'en' | 'es' | 'ru', FloodPage> = {
  en: {
    metaTitle: 'Flood Insurance in Homestead & Florida City, FL | M&K Agency',
    metaDesc: 'Flood insurance in Homestead and Florida City: NFIP authority through Dec. 11, 2026, the 30-day wait, new Miami-Dade flood maps on Feb. 19, 2027 and Citizens.',
    kicker: 'Flood Insurance · Homestead & Florida City',
    h1a: 'Flood insurance in Homestead & Florida City,',
    h1b: 'in place before the water rises.',
    sub: 'Your homeowners policy almost certainly excludes flood. We help South Miami-Dade households check their flood zone, understand the dates and rules that apply this winter and put a separate flood policy in place, in English, Spanish or Russian.',
    cta: 'Have an agent call me',
    call: 'Call',
    langLine: 'English · Español · По-русски',
    breadcrumb: 'Flood insurance',
    ogAlt: 'Illustration of a South Florida house beside floodwater, a calendar page and a flood zone map',
    body: [
      { type: 'h2', text: 'Why flood coverage matters in South Miami-Dade' },
      { type: 'p', text: 'Homestead and Florida City sit between Biscayne Bay, the Everglades and a network of canals, on land close to sea level. Miami-Dade County notes that the underground water supply sits just below the ground surface, so after heavy rain the water sometimes has nowhere to go. The end of hurricane season on Nov. 30 does not end heavy rain or tidal flooding.' },
      { type: 'p', text: '**Standard homeowners policies do not cover flood damage.** FloodSmart, FEMA’s flood insurance site, says most homeowners policies exclude it, and Florida’s Department of Financial Services explains that flood coverage is usually a separate policy. Florida law does not require homeowners to buy it, but a mortgage lender may. If the water came from a backed-up drain rather than rising water outside, read [water backup vs. flood insurance](/en/blog/water-backup-vs-flood-insurance-florida).' },

      { type: 'h2', text: 'Four dates to know this winter' },
      { type: 'ul', items: [
        '**Dec. 11, 2026, 11:59 p.m.:** the NFIP’s current authorization ends unless Congress extends it.',
        '**The 30th day after you apply and pay:** when most new NFIP policies take effect. Under the federal rule, an application paid on Dec. 1 starts at 12:01 a.m. on Dec. 31, and one paid on Dec. 11 starts on Jan. 10.',
        '**Jan. 1, 2027:** the last step of the Citizens flood requirement, which then covers all new and renewing Citizens personal residential policies with wind coverage, whatever the home’s value.',
        '**Feb. 19, 2027:** the effective date FEMA set for new Flood Insurance Rate Maps for Miami-Dade County and its cities, including Florida City and Homestead.',
      ] },
      { type: 'callout', title: 'NFIP authorization status (checked Dec. 1, 2026)', text: 'On Sept. 2, 2026, the president signed an extension that keeps the NFIP authorized until 11:59 p.m. on Dec. 11, 2026. If that authority lapses, FEMA stops selling and renewing NFIP policies; policies already in force continue to the end of their term, and FEMA can still pay valid claims with available funds. If you need a new NFIP policy, or your renewal falls in mid-December, talk to us now rather than after the deadline.' },

      { type: 'h2', text: 'New flood maps for Miami-Dade on Feb. 19, 2027' },
      { type: 'p', text: 'The flood maps in effect in Miami-Dade today date from Sept. 11, 2009. In a Federal Register notice published Oct. 14, 2026, FEMA made its new flood hazard determinations for Miami-Dade County and its incorporated areas final and set Feb. 19, 2027 as the effective date of the new maps. The changes can include new or modified base flood elevations, flood zone boundaries and zone designations, so some addresses may move into or out of a high-risk zone.' },
      { type: 'p', text: 'Until Feb. 19, the 2009 maps remain in effect. FEMA encourages owners to review the new maps through its [Flood Map Service Center](https://msc.fema.gov/portal/home) or at the local offices listed in the notice, including the Florida City Building Department and Homestead City Hall. For a limited time after a map revision, federal rules shorten the usual wait to one day; FloodSmart applies this to homes newly placed in a high-risk zone that buy a policy within 12 months of the update.' },

      { type: 'h2', text: 'Know your flood zone' },
      { type: 'ul', items: [
        '**Zones A, AE, AH and AO** are high-risk Special Flood Hazard Areas (SFHA), where mandatory purchase rules apply.',
        '**Zone VE** covers coastal areas where storm waves add to the risk.',
        '**Zone X** is moderate-to-low risk. Flood insurance is not federally required there, yet Miami-Dade County says these areas submit more than 20% of NFIP claims and receive one-third of disaster assistance for flooding.',
      ] },
      { type: 'p', text: 'Look up your address with [Miami-Dade County’s flood zone map tool](https://www.miamidade.gov/global/economy/building/flood-protection/flood-zone-maps.page) or call the County’s Flood Zone Hotline at 305-372-6466. Don’t confuse flood zones with the County’s storm surge planning zones A through E: surge zones guide evacuation, while FEMA flood zones drive lender requirements.' },

      { type: 'h2', text: 'When flood insurance is required' },
      { type: 'ul', items: [
        '**Mortgage in a high-risk zone.** Flood insurance is required for any federally backed mortgage on a building in a Special Flood Hazard Area. Your lender enforces the rule and will ask for proof.',
        '**Citizens policyholders.** Under Florida Statute 627.715, Citizens Property Insurance Corporation is phasing in a flood requirement for personal residential policies with wind coverage. Homes in an SFHA already need it. Outside the SFHA it has applied to dwelling limits of $400,000 or more since Jan. 1, 2026, and it applies to all remaining wind policies from Jan. 1, 2027. The flood limit must at least equal the Citizens dwelling limit, or the most the NFIP makes available to you ($250,000 in the regular program). Condo unit-owner, tenant contents and wind-excluded policies are exempt. More in our [Citizens flood requirement guide](/en/blog/citizens-flood-insurance-requirement-2027).',
      ] },

      { type: 'h2', text: 'Other waiting-period rules' },
      { type: 'p', text: 'Besides the one-day map exception, there is no wait when the policy is bought while making, increasing, extending or renewing a mortgage, or for coverage changes made at renewal. The NFIP also does not pay for a flood that was already in progress when you applied, so buying once heavy rain or a high tide is in the forecast is too late for that event. Our [king tides guide](/en/blog/king-tides-flood-insurance-miami-dade) explains what a flood policy pays after tidal flooding.' },

      { type: 'h2', text: 'What an NFIP policy covers, and what it doesn’t' },
      { type: 'p', text: 'NFIP building coverage for a home goes up to $250,000 and contents coverage up to $100,000, bought separately with separate deductibles. Building coverage includes the structure, electrical and plumbing systems, water heaters, built-in appliances and a detached garage; contents coverage protects furniture, clothing, electronics and a washer and dryer.' },
      { type: 'p', text: 'NFIP policies do not cover cars, property outside the building (landscaping, fences, pools, decks, septic systems), temporary housing during repairs, or currency and valuable papers. Water damage to a car falls under the comprehensive part of an auto policy; see [comprehensive vs. collision](/en/blog/comprehensive-vs-collision-florida) and [how to spot a flood-damaged title](/en/blog/flood-damaged-used-car-florida). An NFIP policy lasts one year, with a 30-day grace period if you renew and pay in full by its end.' },

      { type: 'h2', text: 'Before and after a flood' },
      { type: 'ul', items: [
        '**Get an Elevation Certificate.** It shows how high your home sits compared with the required flood elevation. It is required for new construction and substantial improvements.',
        '**Know the 50% rule.** In Miami-Dade, a home in a flood zone that is damaged or improved by more than 50% of its market value has to be raised to the current elevation requirement.',
        '**After a loss,** the NFIP dwelling policy asks for a signed proof of loss within 60 days. Our [hurricane claim checklist](/en/blog/hurricane-claim-checklist-florida) walks through the steps.',
      ] },

      { type: 'h2', text: 'How M&K Agency helps' },
      { type: 'p', text: 'Our office is at 33550 S Dixie Hwy, Suite 102, in Florida City, a short drive from Homestead, Leisure City and Naranja. A licensed agent will look up your current and new flood zone with you, explain which requirements apply to your home and help you line up flood coverage alongside your [homeowners insurance](/en/homeowners-insurance-florida-city). Before Jan. 1, see also our [year-end homeowners renewal checklist](/en/blog/year-end-homeowners-renewal-checklist-florida). We are open Monday through Friday, 9 to 6, and on Saturdays by appointment. Call [(305) 859-3953](tel:+13058593953) or [request a quote online](/en/quote).' },
    ],
    faqTitle: 'Flood insurance in Homestead & Florida City: common questions',
    faq: [
      { q: 'Does my homeowners policy cover flood damage?', a: 'Almost never. Standard homeowners policies exclude flood, including storm surge and tidal flooding. You need a separate flood policy from the NFIP or a private flood insurer.' },
      { q: 'Will the new Feb. 19, 2027 flood maps change my zone?', a: 'They might. FEMA’s final notice says the new maps can change flood zone boundaries, zone designations and base flood elevations. Compare your address on the current and new maps through FEMA’s Flood Map Service Center or the County’s Flood Zone Hotline (305-372-6466). If your home moves into a high-risk zone and you have a federally backed mortgage, your lender will require flood insurance.' },
      { q: 'What happens if the NFIP lapses on Dec. 11, 2026?', a: 'FEMA would stop selling and renewing NFIP policies until Congress acts. Policies already in force stay in force to the end of their term, and valid claims can still be paid with available funds.' },
    ],
    sources: SOURCES_EN,
  },
  es: {
    metaTitle: 'Seguro de inundación en Homestead y Florida City | M&K Agency',
    metaDesc: 'Seguro de inundación en Homestead y Florida City: el NFIP hasta el 11 de diciembre de 2026, la espera de 30 días y los nuevos mapas de febrero de 2027.',
    kicker: 'Seguro de inundación · Homestead y Florida City',
    h1a: 'Seguro de inundación en Homestead y Florida City,',
    h1b: 'listo antes de que suba el agua.',
    sub: 'Lo más probable es que su póliza de casa no cubra inundaciones. Ayudamos a las familias del sur de Miami-Dade a conocer su zona de inundación, entender las fechas y reglas de este invierno y contratar una póliza de inundación por separado, en español, inglés o ruso.',
    cta: 'Que me llame un agente',
    call: 'Llame al',
    langLine: 'Español · English · По-русски',
    breadcrumb: 'Seguro de inundación',
    ogAlt: 'Ilustración de una casa del sur de Florida junto al agua de una inundación, con un calendario y un mapa de zonas',
    body: [
      { type: 'h2', text: 'Por qué importa en el sur de Miami-Dade' },
      { type: 'p', text: 'Homestead y Florida City quedan entre la bahía de Biscayne, los Everglades y una red de canales, casi al nivel del mar. Según el Condado de Miami-Dade, el agua subterránea está justo debajo de la superficie, así que después de un aguacero fuerte el agua a veces no tiene por dónde salir. Y el fin de la temporada de huracanes el 30 de noviembre no acaba con los aguaceros ni con las mareas altas.' },
      { type: 'p', text: '**Las pólizas normales de casa no cubren inundación.** Según FloodSmart (FEMA) y el Departamento de Servicios Financieros de Florida, suele ser una póliza aparte. La ley de Florida no obliga a comprarla, pero el banco sí puede exigirla. Si el agua salió de un desagüe tapado, lea [desbordamiento de desagües vs. inundación](/es/blog/water-backup-vs-flood-insurance-florida).' },

      { type: 'h2', text: 'Cuatro fechas para este invierno' },
      { type: 'ul', items: [
        '**11 de diciembre de 2026, 11:59 p.m.:** termina la autorización actual del NFIP, salvo que el Congreso la extienda.',
        '**El día 30 después de solicitar y pagar:** cuando entra en vigor la mayoría de las pólizas nuevas del NFIP. Según la regla federal, una solicitud pagada el 1 de diciembre empieza a las 12:01 a.m. del 31 de diciembre, y una pagada el 11 de diciembre empieza el 10 de enero.',
        '**1 de enero de 2027:** último paso del requisito de inundación de Citizens: todas las pólizas residenciales personales nuevas y renovadas con viento, sin importar el valor de la casa.',
        '**19 de febrero de 2027:** fecha de vigencia que fijó FEMA para los nuevos mapas de tarifas de inundación del Condado de Miami-Dade y sus ciudades, incluidas Florida City y Homestead.',
      ] },
      { type: 'callout', title: 'Autorización del NFIP (revisado el 1 de diciembre de 2026)', text: 'El 2 de septiembre de 2026 el presidente firmó una extensión que mantiene el NFIP autorizado hasta las 11:59 p.m. del 11 de diciembre de 2026. Si esa autorización vence, FEMA deja de vender y de renovar pólizas del NFIP; las vigentes siguen hasta el final de su plazo y FEMA todavía puede pagar reclamos válidos con los fondos disponibles. Si necesita una póliza nueva o su renovación cae a mediados de diciembre, llámenos ahora.' },

      { type: 'h2', text: 'Nuevos mapas de inundación para Miami-Dade el 19 de febrero de 2027' },
      { type: 'p', text: 'Los mapas vigentes hoy en Miami-Dade son del 11 de septiembre de 2009. En un aviso del Federal Register publicado el 14 de octubre de 2026, FEMA dio por finales sus nuevas determinaciones de riesgo de inundación para el Condado de Miami-Dade y sus municipios, y fijó el 19 de febrero de 2027 como fecha de vigencia de los nuevos mapas. Pueden cambiar las elevaciones de inundación base, los límites y las designaciones de zona, así que algunas direcciones podrían entrar o salir de una zona de alto riesgo.' },
      { type: 'p', text: 'Hasta el 19 de febrero siguen vigentes los mapas de 2009. FEMA invita a los dueños a revisar los mapas nuevos en su [Centro de Servicio de Mapas](https://msc.fema.gov/portal/home) o en las oficinas locales que indica el aviso, como el Departamento de Construcción de Florida City y el Ayuntamiento de Homestead. Tras un cambio de mapa, la espera puede bajar a un día: según FloodSmart, para casas que pasan a zona de alto riesgo y compran dentro de 12 meses.' },

      { type: 'h2', text: 'Conozca su zona de inundación' },
      { type: 'ul', items: [
        '**Zonas A, AE, AH y AO:** áreas de alto riesgo (Special Flood Hazard Areas o SFHA), donde aplican las reglas de compra obligatoria.',
        '**Zona VE:** costa con oleaje de tormenta.',
        '**Zona X:** riesgo moderado o bajo. No es obligatorio por ley federal, pero según el condado, de estas zonas sale más del 20% de los reclamos al NFIP y una tercera parte de la ayuda por desastres de inundación.',
      ] },
      { type: 'p', text: 'Busque su dirección en la [herramienta de mapas del Condado de Miami-Dade](https://www.miamidade.gov/global/economy/building/flood-protection/flood-zone-maps.page) o llame a la línea de zonas de inundación del condado, 305-372-6466. Ojo: las zonas de marejada ciclónica (A a E) son para evacuar, no para el seguro.' },

      { type: 'h2', text: '¿Cuándo es obligatorio?' },
      { type: 'ul', items: [
        '**Hipoteca en zona de alto riesgo.** Es obligatorio para cualquier hipoteca respaldada por el gobierno federal sobre un edificio en una SFHA. El banco le pedirá la prueba.',
        '**Asegurados de Citizens.** Por la ley de Florida 627.715, Citizens Property Insurance Corporation exige seguro de inundación por etapas en pólizas residenciales personales con viento: ya en una SFHA, desde 2026 fuera de ella con límites de vivienda de $400,000 o más, y desde el 1 de enero de 2027 en todas las demás. El límite de inundación debe igualar el de vivienda de Citizens o el máximo que le ofrezca el NFIP ($250,000 en el programa regular). Hay excepciones, como las pólizas de unidades de condominio. Vea nuestra [guía sobre el requisito de Citizens](/es/blog/citizens-flood-insurance-requirement-2027).',
      ] },

      { type: 'h2', text: 'Otras reglas de la espera' },
      { type: 'p', text: 'Además de la excepción de un día por cambio de mapa, no hay espera si la póliza se compra al obtener, aumentar, extender o renovar una hipoteca, ni para cambios de cobertura al renovar. El NFIP tampoco paga una inundación que ya había empezado al solicitar la póliza. Vea nuestra [guía sobre las mareas reales](/es/blog/king-tides-flood-insurance-miami-dade).' },

      { type: 'h2', text: 'Qué cubre una póliza del NFIP y qué no' },
      { type: 'p', text: 'Para una vivienda, el NFIP cubre la estructura hasta $250,000 y el contenido hasta $100,000, por separado y cada uno con su deducible. La estructura incluye los sistemas eléctrico y de plomería, el calentador, los electrodomésticos empotrados y el garaje separado; el contenido protege muebles, ropa, electrónicos, lavadora y secadora.' },
      { type: 'p', text: 'El NFIP no cubre carros, lo que está fuera de la casa (jardín, cercas, piscinas, pozos sépticos), alojamiento temporal ni dinero en efectivo. El agua en un carro entra en la parte comprensiva de la póliza de auto: vea [cobertura amplia vs. colisión](/es/blog/comprehensive-vs-collision-florida) y [cómo detectar un título de flood vehicle](/es/blog/flood-damaged-used-car-florida). La póliza dura un año, con 30 días de gracia para renovarla y pagarla completa.' },

      { type: 'h2', text: 'Antes y después de una inundación' },
      { type: 'ul', items: [
        '**Saque un Certificado de Elevación.** Muestra a qué altura está su casa respecto a la elevación requerida. Es obligatorio en construcciones nuevas y mejoras sustanciales.',
        '**Conozca la regla del 50%.** En Miami-Dade, una casa en zona de inundación con daños o mejoras de más del 50% de su valor de mercado debe elevarse al requisito actual.',
        '**Después de un daño,** la póliza del NFIP pide una prueba de pérdida (proof of loss) firmada dentro de 60 días. Siga nuestra [lista de pasos para reclamar después de un huracán](/es/blog/hurricane-claim-checklist-florida).',
      ] },

      { type: 'h2', text: 'Cómo le ayuda M&K Agency' },
      { type: 'p', text: 'Nuestra oficina está en 33550 S Dixie Hwy, Suite 102, en Florida City, muy cerca de Homestead, Leisure City y Naranja. Un agente licenciado revisará con usted su zona actual y la nueva, y le ayudará a coordinar la cobertura de inundación con su [seguro de casa](/es/homeowners-insurance-florida-city). Antes del 1 de enero, revise también nuestra [lista de fin de año para el seguro de casa](/es/blog/year-end-homeowners-renewal-checklist-florida). Abrimos de lunes a viernes de 9 a 6; sábados con cita. Llame al [(305) 859-3953](tel:+13058593953) o [pida una cotización en línea](/es/quote).' },
    ],
    faqTitle: 'Seguro de inundación en Homestead y Florida City: preguntas frecuentes',
    faq: [
      { q: '¿Mi seguro de casa cubre daños por inundación?', a: 'Casi nunca. Las pólizas normales de casa excluyen la inundación, incluida la marejada ciclónica y el agua de la marea. Necesita una póliza de inundación aparte, del NFIP o de una aseguradora privada.' },
      { q: '¿Los nuevos mapas del 19 de febrero de 2027 cambiarán mi zona?', a: 'Es posible. Compare su dirección en el mapa actual y en el nuevo con el Centro de Servicio de Mapas de FEMA o la línea del condado (305-372-6466). Si su casa pasa a zona de alto riesgo y tiene una hipoteca respaldada por el gobierno federal, el banco le exigirá seguro de inundación.' },
      { q: '¿Qué pasa si el NFIP vence el 11 de diciembre de 2026?', a: 'FEMA dejaría de vender y de renovar pólizas del NFIP hasta que el Congreso actúe. Las vigentes siguen hasta el final de su plazo y los reclamos válidos se pueden pagar con los fondos disponibles.' },
    ],
    sources: SOURCES_ES,
  },
  ru: {
    metaTitle: 'Страховка от наводнения в Хомстеде и Флорида-Сити | M&K Agency',
    metaDesc: 'Страховка от наводнения в Хомстеде и Флорида-Сити: NFIP до 11 декабря 2026 г., 30 дней ожидания, новые карты Майами-Дейд с 19 февраля 2027 г. и Citizens.',
    kicker: 'Страхование от наводнения · Хомстед и Флорида-Сити',
    h1a: 'Страховка от наводнения в Хомстеде и Флорида-Сити:',
    h1b: 'оформите её до того, как придёт вода.',
    sub: 'Полис на дом почти наверняка не покрывает наводнение. Мы помогаем жителям юга Майами-Дейд узнать свою зону затопления, разобраться в сроках и правилах этой зимы и оформить отдельный полис от наводнения — на русском, английском или испанском.',
    cta: 'Пусть агент мне перезвонит',
    call: 'Звоните:',
    langLine: 'По-русски · English · Español',
    breadcrumb: 'Страхование от наводнения',
    ogAlt: 'Иллюстрация: дом на юге Флориды рядом с водой, листок календаря и карта зон затопления',
    body: [
      { type: 'h2', text: 'Почему на юге Майами-Дейд важна страховка от наводнения' },
      { type: 'p', text: 'Хомстед и Флорида-Сити расположены между заливом Бискейн, Эверглейдс и сетью каналов, на земле почти на уровне моря. Округ Майами-Дейд отмечает, что подземные воды здесь подходят почти к самой поверхности, поэтому после сильного ливня воде иногда просто некуда уйти. И конец сезона ураганов 30 ноября не означает конца ливней и приливных подтоплений.' },
      { type: 'p', text: '**Обычный полис на дом не покрывает ущерб от наводнения.** FloodSmart, сайт FEMA о страховании от наводнений, пишет, что большинство таких полисов его исключает, а Департамент финансовых услуг Флориды поясняет, что страховка от наводнения обычно оформляется отдельным полисом. Закон Флориды не обязывает домовладельцев её покупать, но банк-кредитор может потребовать. Если вода пришла из забитой канализации, а не поднялась снаружи, прочитайте статью [об обратном потоке канализации и наводнении](/ru/blog/water-backup-vs-flood-insurance-florida).' },

      { type: 'h2', text: 'Четыре даты, которые важны этой зимой' },
      { type: 'ul', items: [
        '**11 декабря 2026 г., 23:59:** истекают текущие полномочия NFIP, если Конгресс их не продлит.',
        '**30-й день после заявки и оплаты:** в этот день вступает в силу большинство новых полисов NFIP. По федеральному правилу заявка, оплаченная 1 декабря, начинает действовать в 00:01 31 декабря, а оплаченная 11 декабря — 10 января.',
        '**1 января 2027 г.:** последний этап требования Citizens о страховке от наводнения — с этой даты оно распространяется на все новые и продлеваемые личные жилищные полисы Citizens с покрытием от ветра, независимо от стоимости дома.',
        '**19 февраля 2027 г.:** дата, которую FEMA установило для вступления в силу новых карт зон затопления (FIRM) для округа Майами-Дейд и его городов, включая Флорида-Сити и Хомстед.',
      ] },
      { type: 'callout', title: 'Полномочия NFIP (проверено 1 декабря 2026 г.)', text: '2 сентября 2026 года президент подписал продление, по которому NFIP действует до 23:59 11 декабря 2026 года. Если полномочия истекут, FEMA перестанет продавать и продлевать полисы NFIP; уже действующие полисы сохранятся до конца срока, а обоснованные выплаты FEMA сможет производить из имеющихся средств. Если вам нужен новый полис NFIP или продление выпадает на середину декабря, обратитесь к нам сейчас, а не после этой даты.' },

      { type: 'h2', text: 'Новые карты зон затопления для Майами-Дейд с 19 февраля 2027 г.' },
      { type: 'p', text: 'Карты, действующие сейчас в Майами-Дейд, вступили в силу 11 сентября 2009 года. В уведомлении в Federal Register от 14 октября 2026 года FEMA утвердило окончательные решения о зонах затопления для округа Майами-Дейд и его городов и назначило дату вступления новых карт в силу — 19 февраля 2027 года. Изменения могут касаться базовых отметок затопления, границ зон и их обозначений, так что часть адресов может попасть в зону высокого риска или, наоборот, выйти из неё.' },
      { type: 'p', text: 'До 19 февраля действуют карты 2009 года. FEMA предлагает владельцам посмотреть новые карты в [сервисном центре карт FEMA](https://msc.fema.gov/portal/home) или в местном офисе, указанном в уведомлении: например, в строительном департаменте Флорида-Сити (404 West Palm Drive) или в отделе строительства и безопасности мэрии Хомстеда (100 Civic Court). Федеральные правила на ограниченное время после изменения карт сокращают ожидание до одного дня: по данным FloodSmart, это касается домов, впервые попавших в зону высокого риска, если полис куплен в течение 12 месяцев после обновления.' },

      { type: 'h2', text: 'Узнайте свою зону затопления' },
      { type: 'ul', items: [
        '**Зоны A, AE, AH и AO** — зоны высокого риска (Special Flood Hazard Areas, SFHA), где действуют правила обязательного страхования.',
        '**Зона VE** — прибрежные районы, где к риску добавляются штормовые волны.',
        '**Зона X** — умеренный или низкий риск. Федеральный закон там страховку не требует, но, по данным округа Майами-Дейд, на такие районы приходится более 20% страховых случаев по NFIP и треть всей помощи при наводнениях.',
      ] },
      { type: 'p', text: 'Проверьте свой адрес в [картографическом сервисе округа Майами-Дейд](https://www.miamidade.gov/global/economy/building/flood-protection/flood-zone-maps.page) или позвоните на горячую линию округа по зонам затопления: 305-372-6466. Не путайте их с зонами штормового нагона A–E: зоны нагона нужны для эвакуации, а для банка важна зона FEMA.' },

      { type: 'h2', text: 'Когда страховка от наводнения обязательна' },
      { type: 'ul', items: [
        '**Ипотека в зоне высокого риска.** Страховка обязательна при любой ипотеке с федеральной поддержкой на здание в SFHA. За этим следит банк, и он попросит подтверждение.',
        '**Клиенты Citizens.** По закону Флориды 627.715 Citizens Property Insurance Corporation поэтапно вводит требование о страховке от наводнения для личных жилищных полисов с покрытием от ветра. Для домов в SFHA оно уже действует. Вне SFHA с 1 января 2026 года оно касается полисов с лимитом на дом от $400,000, а с 1 января 2027 года — всех остальных полисов с покрытием от ветра. Лимит по наводнению должен быть не меньше лимита на дом в Citizens или максимума, доступного вам по NFIP ($250,000 в обычной программе). Исключения: полисы владельцев квартир в кондоминиумах, полисы на имущество арендаторов и полисы без покрытия от ветра. Подробнее — в нашей [статье о требовании Citizens](/ru/blog/citizens-flood-insurance-requirement-2027).',
        '**Все остальные.** Страховка добровольная, но в таком низком и ровном районе, как наш, её стоит обсудить.',
      ] },

      { type: 'h2', text: 'Учитывайте период ожидания' },
      { type: 'p', text: 'Новый полис NFIP, дополнительное покрытие или повышение лимита обычно вступают в силу на 30-й день после заявки и оплаты. Исключения: ожидания нет, если полис покупается при оформлении, увеличении, продлении или пересмотре ипотеки, и при изменении покрытия во время продления; кроме того, после некоторых изменений карт ожидание составляет один день. NFIP также не платит за наводнение, которое уже началось на момент подачи заявки, поэтому покупать полис, когда уже обещают ливни или высокий прилив, для этого события поздно. Что оплачивает полис после приливного подтопления, мы разбирали в [статье о королевских приливах](/ru/blog/king-tides-flood-insurance-miami-dade).' },

      { type: 'h2', text: 'Что покрывает полис NFIP, а что нет' },
      { type: 'p', text: 'По NFIP здание жилого дома можно застраховать на сумму до $250,000, а имущество — до $100,000; это два отдельных покрытия с отдельными франшизами. Покрытие здания включает конструкцию и фундаментные стены, электрику и сантехнику, водонагреватели, встроенную технику, постоянно уложенное ковровое покрытие и встроенные шкафы, а также отдельно стоящий гараж. Покрытие имущества защищает мебель, одежду, электронику, стиральную и сушильную машины, переносные и оконные кондиционеры.' },
      { type: 'p', text: 'Полисы NFIP не покрывают автомобили, имущество вне здания (озеленение, заборы, бассейны, террасы, патио, септики), временное жильё на время ремонта, наличные и ценные бумаги, а также большую часть вещей в подвале. Ущерб автомобилю от воды относится к части comprehensive автостраховки: см. [comprehensive и collision](/ru/blog/comprehensive-vs-collision-florida), а если покупаете подержанную машину после шторма — [как распознать «утопленника»](/ru/blog/flood-damaged-used-car-florida). Полис NFIP действует один год, с льготным периодом 30 дней, если вы продлите и полностью оплатите его до конца этого срока. Во Флориде продаются и частные полисы от наводнения — сравнивайте лимиты и исключения по пунктам.' },

      { type: 'h2', text: 'До и после наводнения' },
      { type: 'ul', items: [
        '**Получите сертификат высоты (Elevation Certificate).** Он показывает, на какой высоте стоит дом относительно требуемой отметки. Он обязателен для нового строительства и существенной реконструкции.',
        '**Помните о правиле 50%.** В Майами-Дейд дом в зоне затопления, ущерб или улучшения которого превышают 50% его рыночной стоимости, нужно поднять до действующей отметки.',
        '**После ущерба** полис NFIP для жилого дома требует подписанное подтверждение убытка (proof of loss) в течение 60 дней. Пошагово — в нашем [чек-листе по страховому случаю после урагана](/ru/blog/hurricane-claim-checklist-florida).',
      ] },

      { type: 'h2', text: 'Чем поможет M&K Agency' },
      { type: 'p', text: 'Наш офис находится по адресу 33550 S Dixie Hwy, Suite 102, во Флорида-Сити, в нескольких минутах езды от Хомстеда, Лежер-Сити и Наранхи. Лицензированный агент вместе с вами проверит текущую и новую зону затопления, объяснит, какие требования относятся к вашему дому, и поможет подобрать страховку от наводнения вместе со [страховкой дома](/ru/homeowners-insurance-florida-city). Если вы пересматриваете полисы до 1 января, остальное — в нашем [чек-листе продления страховки дома в конце года](/ru/blog/year-end-homeowners-renewal-checklist-florida). Мы работаем с понедельника по пятницу с 9 до 18, по субботам — по записи, и говорим по-русски ([русскоязычный агент в Майами](/ru/russian-speaking-insurance-agent-miami)). Звоните по номеру [(305) 859-3953](tel:+13058593953) или [оставьте заявку онлайн](/ru/quote).' },
    ],
    faqTitle: 'Страхование от наводнения в Хомстеде и Флорида-Сити: частые вопросы',
    faq: [
      { q: 'Покрывает ли страховка дома ущерб от наводнения?', a: 'Почти никогда. Обычные полисы на дом исключают наводнение, включая штормовой нагон и приливное затопление. Нужен отдельный полис от наводнения — от NFIP или от частной страховой компании.' },
      { q: 'Изменят ли новые карты с 19 февраля 2027 года мою зону?', a: 'Возможно. В окончательном уведомлении FEMA сказано, что новые карты могут изменить границы зон, их обозначения и базовые отметки затопления. Сравните свой адрес на текущей и новой карте в сервисном центре карт FEMA или по горячей линии округа (305-372-6466). Если дом попадёт в зону высокого риска, а ипотека у вас с федеральной поддержкой, банк потребует страховку от наводнения.' },
      { q: 'Что будет, если полномочия NFIP истекут 11 декабря 2026 года?', a: 'FEMA перестанет продавать и продлевать полисы NFIP, пока Конгресс не примет решение. Действующие полисы сохраняются до конца срока, а обоснованные страховые выплаты по-прежнему возможны из имеющихся средств.' },
    ],
    sources: SOURCES_RU,
  },
};
