import type { BlogPost, PostTranslation } from '../types';

// New article 2026-12-05 (ET) (content plan 2026-11, row 2026-12-05; content_calendar.csv row 76).
// Facts checked 2026-12-05 against official sources (notes in
// /workspace/articles/flood-zone-x-elevation-certificate-florida_sources.md; raw copies in /workspace/zonex/raw/):
// - Miami-Dade Flood Zone Maps page: zone definitions; moderate-to-low-risk (X) areas submit more than 20% of NFIP
//   claims and receive one-third of disaster assistance for flooding; not federally required there but recommended;
//   current FIRMs effective Sept. 11, 2009; Flood Zone Hotline 305-372-6466; flood problems not shown on FEMA maps;
//   EC required for new construction and substantial improvements; 50% rule; county keeps ECs on file since it
//   joined CRS; flood insurance required for federally backed mortgages in an SFHA; 30-day wait.
//   (Its "2021 preliminary maps, not effective" lines are stale; the date comes from the Federal Register.)
// - Federal Register 91 FR 65238 (Oct. 14, 2026), FEMA-B-2166: Feb. 19, 2027 effective date for Miami-Dade County
//   and incorporated areas; map repositories for Florida City, Homestead and unincorporated Miami-Dade.
// - FEMA glossary "Flood Zones": SFHA = 1-percent-annual-chance flood; shaded X / B; unshaded X / C.
// - FEMA "Understanding Elevation Certificates": optional tool; FEMA determines first floor height first; an EC with
//   more detailed data may lead the rating engine to return a lower annual premium; how to find an EC; LOMC needs one.
// - FEMA underwriting forms page: Form FF-206-FY-22-152 and its three uses. FEMA glossary "Elevation Certificate".
// - FEMA "Change Your Flood Zone Designation": LOMA / LOMR-F.
// - FEMA "NFIP's Pricing Approach": FIRMs still used for the mandatory purchase requirement and floodplain management.
// - FEMA Congressional Reauthorization page (last updated Sept. 28, 2026; checked Dec. 5): authorized to 11:59 p.m.
//   Dec. 11, 2026; lapse = no new sales or renewals, valid claims paid with available funds.
// No private insurer named. No rates or premium figures.
const S = {
  md: 'https://www.miamidade.gov/global/economy/building/flood-protection/flood-zone-maps.page',
  fr: 'https://www.federalregister.gov/documents/2026/10/14/2026-20917/final-flood-hazard-determinations',
  zones: 'https://www.fema.gov/about/glossary/flood-zones',
  ecFact: 'https://www.fema.gov/fact-sheet/understanding-elevation-certificates',
  ecForm: 'https://www.fema.gov/flood-insurance/find-form/underwriting',
  ecGloss: 'https://www.fema.gov/glossary/elevation-certificate',
  lomc: 'https://www.fema.gov/flood-maps/change-your-flood-zone',
  rating: 'https://www.fema.gov/flood-insurance/risk-rating',
  reauth: 'https://www.fema.gov/flood-insurance/rules-legislation/congressional-reauthorization',
  msc: 'https://msc.fema.gov/portal/home',
};
const TEL = 'tel:+13058593953';

const en: PostTranslation = {
  title: 'Flood Zone X and Elevation Certificates in Miami-Dade: Why They Still Matter',
  metaTitle: 'Flood Zone X & Elevation Certificates in Miami-Dade | M&K Agency',
  description: 'Zone X is not a no-flood zone. What the label means, why an elevation certificate still matters, and how to check your home before the Feb. 19, 2027 maps.',
  excerpt: 'Being outside a high-risk flood zone does not mean water can’t reach your house. Here is what Zone X really means in Miami-Dade, what an elevation certificate does, and how to find out if one is already on file.',
  ogAlt: 'Illustration of a raised Florida house next to a flood map with colored zones, a measuring staff showing water level, and a document with a check mark',
  category: 'Flood insurance',
  body: [
    { type: 'p', text: 'Many homeowners in Homestead, Florida City and the rest of Miami-Dade hear “you’re in Zone X” and stop there. On FEMA’s flood map, X is the moderate-to-low risk label, and federal law does not require flood insurance there. Yet Miami-Dade County says these areas **submit more than 20 percent of National Flood Insurance Program (NFIP) claims and receive one-third of all disaster assistance for flooding**.' },
    { type: 'p', text: 'Here is what the X label does and doesn’t tell you, and why an elevation certificate deserves a look before Miami-Dade’s new flood maps take effect on **Feb. 19, 2027**.' },
    { type: 'callout', title: 'In short', text: 'Zone X is a map label, not a promise that water stays out. Look up your zone on the current and the new maps, ask the county or your city whether an elevation certificate is already on file, and review your flood coverage with a licensed agent before February.' },

    { type: 'h2', text: 'What “Zone X” actually means' },
    { type: 'p', text: 'FEMA’s Flood Insurance Rate Maps (FIRMs) mark **Special Flood Hazard Areas** (Zones A, AE, AH, AO, V, VE and related labels): land with a 1-percent chance of flooding in any given year, also called the base flood or 100-year flood. Outside those areas, FEMA uses two kinds of X:' },
    { type: 'ul', items: [
      '**Shaded X** (Zone B on older maps): moderate flood hazard, between the limits of the base flood and the 0.2-percent-annual-chance (500-year) flood.',
      '**Unshaded X** (Zone C on older maps): minimal flood hazard, outside the Special Flood Hazard Area and higher than the 500-year flood elevation.',
    ] },
    { type: 'p', text: 'Miami-Dade puts it plainly: in moderate-to-low-risk areas “the chance of being flooded is reduced but not completely removed.” The county recommends flood insurance for all property owners there, even though it is not federally required. The county also points out that some flood problems are not shown on FEMA maps at all, such as past local flooding and king-tide flooding. The county’s Flood Zone Hotline (305-372-6466) can share that history; see also our [king tides guide](/en/blog/king-tides-flood-insurance-miami-dade).' },

    { type: 'h2', text: 'Your zone may change on Feb. 19, 2027' },
    { type: 'p', text: 'The flood maps in effect in Miami-Dade today date from Sept. 11, 2009. In a final notice published in the Federal Register on Oct. 14, 2026 (91 FR 65238), FEMA set **Feb. 19, 2027** as the effective date of the new FIRM and Flood Insurance Study for Miami-Dade County and its cities. Some county pages still call the 2021 preliminary maps “not currently effective”; the Federal Register notice is the later, official word.' },
    { type: 'p', text: 'FEMA encourages owners to review the new maps online through the [FEMA Flood Map Service Center](https://msc.fema.gov/portal/home) or at their community’s map office. For our area the notice lists the Florida City Building Department (404 West Palm Drive), the City of Homestead Building and Safety Division (City Hall, 100 Civic Court); unincorporated areas use the county Water Management Division.' },
    { type: 'p', text: 'Why it matters: FEMA still uses the effective flood map for the mandatory purchase requirement, and Miami-Dade notes that flood insurance is required for any federally backed mortgage in a Special Flood Hazard Area. A move from X into an A zone can change what your lender asks for. Timing details are on our [flood insurance page](/en/flood-insurance-homestead-fl).' },

    { type: 'h2', text: 'What an elevation certificate is' },
    { type: 'p', text: 'An elevation certificate (EC) is a FEMA form, **FEMA Form FF-206-FY-22-152**. FEMA lists three uses: elevation information needed to comply with a community’s floodplain rules, information for the proper insurance rating, and support for a request to remove a building from the Special Flood Hazard Area.' },
    { type: 'p', text: 'It records how high your building sits compared with the map’s flood elevation. Miami-Dade requires one for all new construction and for substantial improvements, and communities in FEMA’s Community Rating System, like Miami-Dade, must use the FEMA form for that record.' },

    { type: 'h2', text: 'Why an EC can still matter in Zone X' },
    { type: 'ul', items: [
      '**Rating.** Under the NFIP’s current rating approach, FEMA first estimates a building’s first floor height from application information and its own data. FEMA calls the EC an optional tool: if an owner provides one with more detailed elevation information, FEMA says “the flood insurance rating engine may return a lower annual premium.” Ask your agent whether it would help your home.',
      '**The new maps.** If the 2027 maps place your home in a Special Flood Hazard Area, the EC is the document that shows where your floor sits compared with the base flood elevation, and FEMA says an EC must accompany a Letter of Map Change request.',
      '**Rebuilding after damage.** In Miami-Dade, a house in a flood zone that is damaged or improved by more than 50% of its market value must be raised to the current elevation requirement (the “50% rule”). An EC shows whether the house meets it.',
    ] },

    { type: 'h2', text: 'How to find out if one is already on file' },
    { type: 'ol', items: [
      '**Ask the county or your city.** Miami-Dade says it has kept elevation certificates on file since it began participating in the Community Rating System. Call the Flood Zone Hotline at 305-372-6466 or 311. FEMA notes that every NFIP community has a floodplain manager, so in Homestead or Florida City also ask the city building department.',
      '**Ask the seller or former owner.** They may have a copy from an earlier purchase or policy.',
      '**Ask the builder.** A developer may have needed one at construction if the lot was in a mapped high-risk area.',
      '**Hire a licensed professional.** A land surveyor, professional engineer or certified architect can prepare a new one for a fee.',
    ] },

    { type: 'h2', text: 'An EC is not the same as a map change' },
    { type: 'p', text: 'An EC is a measurement. It does not change your zone by itself. To have FEMA formally review whether a property is inside the Special Flood Hazard Area, the owner files a **Letter of Map Change**: a **LOMA** for a structure on naturally high ground, or a **LOMR-F** when the land was raised with fill. If FEMA approves, FEMA says the owner may no longer be required to carry flood insurance under the federal rule and can send the letter to the lender.' },

    { type: 'h2', text: 'Keep the NFIP date in mind' },
    { type: 'p', text: 'As of Dec. 5, FEMA’s reauthorization page says Congress must reauthorize the NFIP by **11:59 p.m. on Dec. 11, 2026**. If authority lapses, FEMA says it would stop selling and renewing policies but would still pay valid claims with available funds. If your NFIP policy renews around that date, talk with your agent now.' },

    { type: 'h2', text: 'A five-minute checklist' },
    { type: 'ul', items: [
      'Look up your address on the current and new maps at the FEMA Flood Map Service Center and note both zones.',
      'Ask the county (305-372-6466) or your city whether an EC is on file for your home.',
      'Review your homeowners and flood coverage together ([why flood is a separate policy](/en/homeowners-insurance-florida-city)).',
    ] },
    { type: 'p', text: 'Coverage depends on the policy and your property, so talk with a licensed agent before you decide. M&K Agency can review your flood map results and current coverage with you in English, Spanish or Russian: [request a quote](/en/quote) or call [(305) 859-3953](' + TEL + '). Our Florida City office is open Monday to Friday 9 a.m. to 6 p.m., Saturday by appointment.' },
  ],
  faq: [
    { q: 'Is flood insurance required in Zone X?', a: 'Federal law does not require it, but Miami-Dade recommends it: X areas file more than 20% of NFIP claims. A lender can set its own terms, so check your loan. A new flood policy generally takes effect 30 days after purchase.' },
    { q: 'Do I need an elevation certificate to buy NFIP flood insurance?', a: 'No. FEMA calls it optional: FEMA estimates first floor height from its own data, and an EC with more detailed information can be considered for rating. Ask your agent whether providing one makes sense for your home.' },
    { q: 'Will the Feb. 19, 2027 maps change my zone?', a: 'They might. Compare your address on both maps at the FEMA Flood Map Service Center, or at the city or county map office listed in FEMA’s notice.' },
  ],
  sources: [
    { label: 'Miami-Dade County: Flood Zone Maps', url: S.md },
    { label: 'Federal Register, Oct. 14, 2026 (91 FR 65238): Final Flood Hazard Determinations (Miami-Dade, FEMA-B-2166)', url: S.fr },
    { label: 'FEMA: Flood Zones (glossary)', url: S.zones },
    { label: 'FEMA: Understanding Elevation Certificates', url: S.ecFact },
    { label: 'FEMA: NFIP Underwriting Forms (Elevation Certificate, Form FF-206-FY-22-152)', url: S.ecForm },
    { label: 'FEMA: Elevation Certificate (glossary)', url: S.ecGloss },
    { label: 'FEMA: Change Your Flood Zone Designation (LOMA / LOMR-F)', url: S.lomc },
    { label: 'FEMA: NFIP’s Pricing Approach', url: S.rating },
    { label: 'FEMA: Congressional Reauthorization for the NFIP', url: S.reauth },
    { label: 'FEMA Flood Map Service Center', url: S.msc },
  ],
};

const es: PostTranslation = {
  title: 'Zona X y certificados de elevación en Miami-Dade: por qué siguen importando',
  metaTitle: 'Zona X y certificado de elevación en Miami-Dade | M&K Agency',
  description: 'La zona X no es una zona sin inundaciones. Qué significa, para qué sirve el certificado de elevación y cómo revisar su casa antes de los mapas del 19/2/2027.',
  excerpt: 'Estar fuera de una zona de alto riesgo no significa que el agua no pueda llegar a su casa. Le explicamos qué es la zona X en Miami-Dade, para qué sirve el certificado de elevación y cómo saber si ya existe uno.',
  ogAlt: 'Ilustración de una casa elevada en Florida junto a un mapa de inundación con zonas de colores, una regla que marca el nivel del agua y un documento con una marca de verificación',
  category: 'Seguro de inundación',
  body: [
    { type: 'p', text: 'Muchos propietarios en Homestead, Florida City y el resto de Miami-Dade oyen “usted está en zona X” y no preguntan más. En el mapa de FEMA, la X indica riesgo moderado o bajo, y la ley federal no exige seguro de inundación en esa zona. Pero, según el condado, estas áreas **presentan más del 20 % de los reclamos del Programa Nacional de Seguro contra Inundaciones (NFIP) y reciben un tercio de toda la asistencia por desastre por inundación**.' },
    { type: 'p', text: 'Veamos qué dice y qué no dice la letra X, y por qué conviene revisar el certificado de elevación antes de que entren en vigor los nuevos mapas de Miami-Dade, el **19 de febrero de 2027**.' },
    { type: 'callout', title: 'En resumen', text: 'La zona X es una etiqueta, no una promesa. Revise su zona en ambos mapas, pregunte si hay un certificado de elevación archivado y hable con un agente con licencia antes de febrero.' },

    { type: 'h2', text: 'Qué significa realmente la “zona X”' },
    { type: 'p', text: 'Los mapas de FEMA (FIRM) marcan las **áreas especiales de riesgo de inundación** (zonas A, AE, AH, AO, V, VE y similares), con un 1 % de probabilidad de inundarse cada año: la inundación base o “de 100 años”. Fuera de ellas hay dos tipos de X:' },
    { type: 'ul', items: [
      '**X sombreada** (antes zona B): riesgo moderado, entre el límite de la inundación base y el de la inundación con 0.2 % de probabilidad anual (“de 500 años”).',
      '**X sin sombrear** (antes zona C): riesgo mínimo, fuera del área especial y por encima de la inundación de 500 años.',
    ] },
    { type: 'p', text: 'Según el condado, en las áreas de riesgo moderado o bajo “la probabilidad de inundarse se reduce, pero no desaparece por completo”, y por eso recomienda el seguro de inundación a todos los propietarios. Además, advierte que algunos problemas, como inundaciones locales pasadas o las mareas reales (king tides), no aparecen en los mapas de FEMA; la línea del condado (305-372-6466) puede darle ese historial. Vea también nuestra [guía sobre las mareas reales](/es/blog/king-tides-flood-insurance-miami-dade).' },

    { type: 'h2', text: 'Su zona puede cambiar el 19 de febrero de 2027' },
    { type: 'p', text: 'Los mapas vigentes en Miami-Dade son del 11 de septiembre de 2009. En un aviso final del Registro Federal del 14 de octubre de 2026 (91 FR 65238), FEMA fijó el **19 de febrero de 2027** como fecha de vigencia de los nuevos mapas para el condado y sus ciudades. Algunas páginas del condado aún llaman “no vigentes” a los mapas preliminares de 2021; el aviso del Registro Federal es la palabra oficial más reciente.' },
    { type: 'p', text: 'Los nuevos mapas se pueden ver en el [Centro de Servicio de Mapas de Inundación de FEMA](https://msc.fema.gov/portal/home) o en la oficina de mapas local. Para nuestra zona, el aviso menciona el Departamento de Construcción de Florida City (404 West Palm Drive), la División de Construcción y Seguridad de Homestead (City Hall, 100 Civic Court); las áreas no incorporadas usan la División de Manejo del Agua del condado.' },
    { type: 'p', text: 'Por qué importa: FEMA sigue usando el mapa vigente para la compra obligatoria, y el condado recuerda que el seguro de inundación es obligatorio en cualquier hipoteca con respaldo federal dentro de un área especial de riesgo. Pasar de X a una zona A puede cambiar lo que pide su banco. Los plazos están en nuestra [página de seguro de inundación](/es/flood-insurance-homestead-fl).' },

    { type: 'h2', text: 'Qué es un certificado de elevación' },
    { type: 'p', text: 'El certificado de elevación (Elevation Certificate, EC) es un formulario de FEMA, el **FEMA Form FF-206-FY-22-152**. Sirve para tres cosas, según FEMA: cumplir las normas locales sobre zonas inundables, calcular bien la tarifa del seguro y respaldar una solicitud para sacar un edificio del área especial de riesgo.' },
    { type: 'p', text: 'Registra a qué altura está su casa respecto a la inundación del mapa. Miami-Dade lo exige en toda construcción nueva y en las mejoras sustanciales, y como participa en el Sistema de Clasificación Comunitaria (CRS) de FEMA, debe usar el formulario de FEMA.' },

    { type: 'h2', text: 'Por qué el certificado puede importar en zona X' },
    { type: 'ul', items: [
      '**La tarifa.** Con el método actual del NFIP, FEMA estima primero la altura del primer piso con sus propios datos. El certificado es opcional, pero si aporta datos más precisos, según FEMA “el sistema de tarificación puede devolver una prima anual más baja”. Consulte a su agente si le conviene.',
      '**Los nuevos mapas.** Si los mapas de 2027 ubican su casa en un área especial de riesgo, el certificado muestra dónde queda su piso frente a la inundación base, y FEMA exige adjuntarlo a cualquier solicitud de cambio de mapa (Letter of Map Change).',
      '**Reconstruir después de un daño.** En Miami-Dade, una casa en zona inundable dañada o remodelada por más del 50 % de su valor de mercado debe elevarse al nivel exigido hoy (la “regla del 50 %”); el certificado muestra si ya lo cumple.',
    ] },

    { type: 'h2', text: 'Cómo saber si ya existe uno' },
    { type: 'ol', items: [
      '**Pregunte al condado o a su ciudad.** Miami-Dade guarda certificados de elevación desde que entró en el Sistema de Clasificación Comunitaria. Llame a la línea de zonas de inundación (305-372-6466) o al 311. En Homestead o Florida City, pregunte también al departamento de construcción de la ciudad: según FEMA, toda comunidad del NFIP tiene un administrador de zonas inundables.',
      '**Pregunte al vendedor o al dueño anterior.** Puede tener una copia.',
      '**Pregunte al constructor.** Pudo necesitarlo si el terreno estaba en un área de alto riesgo al construir.',
      '**Contrate a un profesional con licencia.** Un agrimensor, ingeniero o arquitecto certificado puede preparar uno nuevo, con un costo.',
    ] },

    { type: 'h2', text: 'El certificado no es un cambio de mapa' },
    { type: 'p', text: 'El certificado es una medición y no cambia su zona por sí solo. Para que FEMA revise si la propiedad está dentro del área especial de riesgo, el dueño presenta una **Letter of Map Change**: una **LOMA** cuando la casa está en un terreno naturalmente alto, o una **LOMR-F** cuando el terreno se elevó con relleno. Si FEMA la aprueba, el seguro puede dejar de ser obligatorio bajo la regla federal y el dueño puede enviar la carta a su banco.' },

    { type: 'h2', text: 'No olvide la fecha del NFIP' },
    { type: 'p', text: 'Al 5 de diciembre, FEMA indica que el Congreso debe renovar el NFIP a más tardar a las **11:59 p. m. del 11 de diciembre de 2026**. Si vence, FEMA dejaría de vender y renovar pólizas, pero seguiría pagando reclamos válidos con los fondos disponibles. Si su póliza del NFIP se renueva por esas fechas, hable ya con su agente.' },

    { type: 'h2', text: 'Lista rápida de cinco minutos' },
    { type: 'ul', items: [
      'Busque su dirección en ambos mapas de FEMA y anote las dos zonas.',
      'Pregunte al condado (305-372-6466) o a su ciudad si hay un certificado de elevación de su casa.',
      'Revise juntos su seguro de vivienda y el de inundación ([por qué son pólizas aparte](/es/homeowners-insurance-florida-city)).',
    ] },
    { type: 'p', text: 'La cobertura depende de la póliza y de su propiedad; hable con un agente con licencia antes de decidir. En M&K Agency revisamos con usted el mapa y su cobertura, en español, inglés o ruso: [pida una cotización](/es/quote) o llame al [(305) 859-3953](' + TEL + '). Oficina en Florida City: lunes a viernes de 9 a. m. a 6 p. m., sábados con cita.' },
  ],
  faq: [
    { q: '¿Es obligatorio el seguro de inundación en zona X?', a: 'La ley federal no lo exige, pero el condado lo recomienda: las zonas X presentan más del 20 % de los reclamos del NFIP. Su banco puede tener sus propias condiciones; revise su préstamo. Una póliza nueva por lo general entra en vigor 30 días después de comprarla.' },
    { q: '¿Necesito un certificado de elevación para comprar un seguro del NFIP?', a: 'No. FEMA lo considera opcional: calcula la altura del primer piso con sus propios datos, y un certificado con información más precisa se puede tener en cuenta en la tarifa. Pregunte a su agente si le conviene.' },
    { q: '¿Los mapas del 19 de febrero de 2027 cambiarán mi zona?', a: 'Es posible. Compare su dirección en ambos mapas en el Centro de Servicio de Mapas de FEMA o en la oficina de su ciudad o del condado que menciona el aviso de FEMA.' },
  ],
  sources: [
    { label: 'Condado de Miami-Dade: Flood Zone Maps', url: S.md },
    { label: 'Registro Federal, 14/10/2026 (91 FR 65238): Final Flood Hazard Determinations (Miami-Dade, FEMA-B-2166)', url: S.fr },
    { label: 'FEMA: Flood Zones (glosario)', url: S.zones },
    { label: 'FEMA: Understanding Elevation Certificates', url: S.ecFact },
    { label: 'FEMA: formularios de suscripción del NFIP (Elevation Certificate, Form FF-206-FY-22-152)', url: S.ecForm },
    { label: 'FEMA: Elevation Certificate (glosario)', url: S.ecGloss },
    { label: 'FEMA: Change Your Flood Zone Designation (LOMA / LOMR-F)', url: S.lomc },
    { label: 'FEMA: NFIP’s Pricing Approach', url: S.rating },
    { label: 'FEMA: renovación del NFIP por el Congreso', url: S.reauth },
    { label: 'FEMA: Centro de Servicio de Mapas de Inundación', url: S.msc },
  ],
};

const ru: PostTranslation = {
  title: 'Зона X и elevation certificate в Майами-Дейд: зачем они нужны',
  metaTitle: 'Зона X и elevation certificate в Майами-Дейд | M&K Agency',
  description: 'Зона X не значит, что затопления не будет. Что означает эта отметка, зачем нужен сертификат высоты и как проверить дом до новых карт 19 февраля 2027 года.',
  excerpt: 'Дом вне зоны высокого риска всё равно может пострадать от воды. Разбираем, что такое зона X в Майами-Дейд, для чего нужен сертификат высоты (Elevation Certificate) и как узнать, есть ли он уже в архиве.',
  ogAlt: 'Иллюстрация: приподнятый дом во Флориде рядом с картой затопления с цветными зонами, мерная рейка с уровнем воды и документ с галочкой',
  category: 'Страхование от наводнения',
  body: [
    { type: 'p', text: 'Многие владельцы домов в Хомстеде, Флорида-Сити и по всему Майами-Дейд слышат «у вас зона X» — и на этом успокаиваются. На карте FEMA буква X означает умеренный или низкий риск, и федеральный закон не требует там страховки от наводнения. Но, по данным округа Майами-Дейд, на такие районы **приходится более 20% выплат по Национальной программе страхования от наводнений (NFIP) и треть всей помощи пострадавшим от наводнений**.' },
    { type: 'p', text: 'Ниже — что буква X говорит о вашем доме и чего не говорит, что такое сертификат высоты и почему к обоим стоит вернуться до того, как **19 февраля 2027 года** в Майами-Дейд вступят в силу новые карты затопления.' },
    { type: 'callout', title: 'Коротко', text: 'Зона X — это отметка на карте, а не обещание, что вода не придёт. Найдите свою зону на действующей и на новой карте, спросите в округе или в городе, нет ли в архиве сертификата высоты на ваш дом, и до февраля обсудите страховку от наводнения с лицензированным агентом.' },

    { type: 'h2', text: 'Что на самом деле означает «зона X»' },
    { type: 'p', text: 'На картах страховых тарифов FEMA (FIRM) выделены **особо опасные зоны затопления** (A, AE, AH, AO, V, VE и родственные обозначения): земля, где вероятность наводнения в любой год — 1%. Такое наводнение называют базовым, или «столетним». За пределами этих зон FEMA использует два вида X:' },
    { type: 'ul', items: [
      '**Заштрихованная X** (на старых картах — зона B): умеренный риск, полоса между границей базового наводнения и наводнения с вероятностью 0,2% в год («пятисотлетнего»).',
      '**Незаштрихованная X** (на старых картах — зона C): минимальный риск, вне особо опасной зоны и выше уровня «пятисотлетнего» наводнения.',
    ] },
    { type: 'p', text: 'Округ формулирует прямо: в районах умеренного и низкого риска «вероятность затопления снижена, но не исключена». Поэтому он советует страховку от наводнения всем владельцам недвижимости, хотя федеральный закон её там не требует. Округ также предупреждает, что часть проблем с водой на картах FEMA вообще не видна — например, прошлые локальные подтопления и затопления во время королевских приливов (king tides). Эту историю можно узнать на горячей линии округа по зонам затопления: 305-372-6466. О сезонной стороне — в нашей [статье о королевских приливах](/ru/blog/king-tides-flood-insurance-miami-dade).' },

    { type: 'h2', text: '19 февраля 2027 года ваша зона может измениться' },
    { type: 'p', text: 'Действующие сейчас в Майами-Дейд карты вступили в силу 11 сентября 2009 года. В окончательном уведомлении, опубликованном в Federal Register 14 октября 2026 года (91 FR 65238), FEMA назначило **19 февраля 2027 года** датой вступления в силу новой карты FIRM и исследования Flood Insurance Study для округа Майами-Дейд и его городов. На некоторых страницах округа предварительные карты 2021 года до сих пор описаны как «не действующие»; уведомление в Federal Register — более позднее и официальное слово о дате.' },
    { type: 'p', text: 'FEMA предлагает владельцам посмотреть новые карты онлайн в [FEMA Flood Map Service Center](https://msc.fema.gov/portal/home) или в местном отделе, где хранятся карты. Для нашего района в уведомлении указаны строительный департамент Флорида-Сити (404 West Palm Drive), отдел строительства и безопасности Хомстеда (City Hall, 100 Civic Court); для неинкорпорированных территорий — окружной отдел управления водными ресурсами.' },
    { type: 'p', text: 'Почему это важно: FEMA по-прежнему определяет обязательность страховки по действующей карте, а округ напоминает, что для любой ипотеки с федеральной поддержкой в особо опасной зоне страховка от наводнения обязательна. Переход из зоны X в зону A может изменить требования вашего банка. Сроки, включая обычное 30-дневное ожидание, описаны на нашей [странице о страховке от наводнения](/ru/flood-insurance-homestead-fl).' },

    { type: 'h2', text: 'Что такое сертификат высоты' },
    { type: 'p', text: 'Сертификат высоты (Elevation Certificate, EC) — это форма FEMA, **FEMA Form FF-206-FY-22-152**. FEMA называет три её назначения: данные о высоте для соблюдения местных правил строительства в зонах затопления, сведения для правильного расчёта страхового тарифа и обоснование запроса на исключение здания из особо опасной зоны.' },
    { type: 'p', text: 'Проще говоря, в нём записано, на какой высоте стоит ваш дом относительно уровня затопления на карте. Майами-Дейд требует его для любого нового строительства и для существенных перестроек, а сообщества, участвующие в программе FEMA Community Rating System (CRS), как Майами-Дейд, обязаны вести такой учёт именно по форме FEMA.' },

    { type: 'h2', text: 'Зачем сертификат в зоне X' },
    { type: 'ul', items: [
      '**Расчёт тарифа.** По нынешней методике NFIP FEMA сначала само оценивает высоту первого этажа по данным заявки и своим источникам. FEMA называет сертификат необязательным инструментом: если владелец предоставит его с более точными данными о высоте, то, по словам FEMA, «система расчёта может выдать более низкую годовую премию». Всё зависит от конкретного дома, поэтому прежде чем заказывать сертификат, посоветуйтесь с агентом.',
      '**Новые карты.** Если по картам 2027 года дом окажется в особо опасной зоне, именно сертификат покажет, где ваш пол относительно уровня базового наводнения. Кроме того, по правилам FEMA он обязательно прилагается к запросу на изменение карты (Letter of Map Change).',
      '**Восстановление после ущерба.** В Майами-Дейд дом в зоне затопления, который повреждён или перестраивается более чем на 50% рыночной стоимости, придётся поднять до нынешней требуемой высоты («правило 50%»). Округ поясняет, что сертификат показывает, стоит ли дом на требуемой высоте или выше.',
    ] },

    { type: 'h2', text: 'Как узнать, есть ли сертификат на ваш дом' },
    { type: 'ol', items: [
      '**Спросите в округе или в городе.** Майами-Дейд хранит сертификаты высоты с тех пор, как вступил в Community Rating System. Звоните на горячую линию по зонам затопления (305-372-6466) или по номеру 311. FEMA отмечает, что в каждом сообществе NFIP есть ответственный за зоны затопления, поэтому в Хомстеде или Флорида-Сити спросите и в строительном департаменте города.',
      '**Спросите продавца или прежнего владельца.** У них может остаться копия от прошлой сделки или полиса.',
      '**Спросите застройщика.** Если при строительстве участок был в зоне высокого риска, застройщику, возможно, пришлось оформить сертификат.',
      '**Наймите лицензированного специалиста.** Новый сертификат за плату подготовит геодезист, инженер или сертифицированный архитектор. FEMA требует, чтобы сертификат был заверен специалистом и сопровождался фотографиями.',
    ] },

    { type: 'h2', text: 'Сертификат — ещё не изменение карты' },
    { type: 'p', text: 'Сертификат — это замер; сам по себе он вашу зону не меняет. Чтобы FEMA официально проверило, находится ли участок в особо опасной зоне, владелец подаёт **Letter of Map Change**: **LOMA**, если дом стоит на естественной возвышенности, или **LOMR-F**, если участок подняли насыпью. Если FEMA одобрит запрос, то, по словам FEMA, федеральное требование страховать дом может больше не действовать, и письмо можно отправить в банк.' },

    { type: 'h2', text: 'Помните о дате NFIP' },
    { type: 'p', text: 'На 5 декабря на странице FEMA сказано, что Конгресс должен продлить полномочия NFIP не позднее **23:59 11 декабря 2026 года**. Если полномочия истекут, FEMA прекратит продавать и продлевать полисы, но продолжит оплачивать обоснованные претензии из имеющихся средств. Если ваш полис NFIP продлевается примерно в эти дни, поговорите с агентом уже сейчас.' },

    { type: 'h2', text: 'Проверка за пять минут' },
    { type: 'ul', items: [
      'Найдите свой адрес на действующей и на новой карте в FEMA Flood Map Service Center и запишите обе зоны.',
      'Спросите в округе (305-372-6466) или в городе, есть ли сертификат высоты на ваш дом.',
      'Посмотрите страховку дома и страховку от наводнения вместе; на нашей [странице о страховании дома](/ru/homeowners-insurance-florida-city) объясняем, почему наводнение оформляется отдельным полисом.',
    ] },
    { type: 'p', text: 'Покрытие зависит от условий полиса и вашей недвижимости, поэтому перед решением поговорите с лицензированным агентом. В M&K Agency мы вместе с вами разберём результаты проверки по карте и нынешнее покрытие — по-русски, по-английски или по-испански ([русскоязычный агент в Майами](/ru/russian-speaking-insurance-agent-miami)). [Запросите расчёт](/ru/quote) или позвоните: [(305) 859-3953](' + TEL + '). Офис: 33550 S Dixie Hwy, Ste 102, Florida City; с понедельника по пятницу с 9:00 до 18:00, в субботу — по записи.' },
  ],
  faq: [
    { q: 'Обязательна ли страховка от наводнения в зоне X?', a: 'Федеральный закон её там не требует, но округ Майами-Дейд её рекомендует: на зоны X приходится более 20% выплат NFIP. Банк может ставить свои условия, поэтому проверьте кредитный договор. Округ напоминает, что новый полис от наводнения обычно вступает в силу через 30 дней после покупки.' },
    { q: 'Нужен ли сертификат высоты, чтобы купить страховку NFIP?', a: 'Нет. FEMA считает его необязательным: высоту первого этажа агентство оценивает по своим данным, а сертификат с более точными сведениями может быть учтён при расчёте тарифа. Спросите агента, есть ли смысл предоставлять его для вашего дома.' },
    { q: 'Изменят ли карты 19 февраля 2027 года мою зону?', a: 'Возможно. Сравните свой адрес на действующей и новой карте в FEMA Flood Map Service Center или посмотрите новые карты в городском или окружном отделе, указанном в уведомлении FEMA от 14 октября 2026 года.' },
  ],
  sources: [
    { label: 'Округ Майами-Дейд: Flood Zone Maps', url: S.md },
    { label: 'Federal Register, 14.10.2026 (91 FR 65238): Final Flood Hazard Determinations (Майами-Дейд, FEMA-B-2166)', url: S.fr },
    { label: 'FEMA: Flood Zones (глоссарий)', url: S.zones },
    { label: 'FEMA: Understanding Elevation Certificates', url: S.ecFact },
    { label: 'FEMA: формы NFIP (Elevation Certificate, Form FF-206-FY-22-152)', url: S.ecForm },
    { label: 'FEMA: Elevation Certificate (глоссарий)', url: S.ecGloss },
    { label: 'FEMA: Change Your Flood Zone Designation (LOMA / LOMR-F)', url: S.lomc },
    { label: 'FEMA: NFIP’s Pricing Approach', url: S.rating },
    { label: 'FEMA: продление полномочий NFIP Конгрессом', url: S.reauth },
    { label: 'FEMA Flood Map Service Center', url: S.msc },
  ],
};

export const post: BlogPost = {
  slug: 'flood-zone-x-elevation-certificate-florida',
  datePublished: '2026-12-05',
  translations: { en, es, ru },
};
