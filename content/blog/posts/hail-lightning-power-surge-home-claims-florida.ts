import type { BlogPost, PostTranslation } from '../types';

// New article 2026-12-21 (ET). Facts checked 2026-12-21 against official sources only:
// Florida DFS Homeowners' Insurance Toolkit, Homeowners Insurance Overview, Renters Insurance page,
// Personal Automobile Insurance Overview and Homeowner Claims Bill of Rights; NWS Lightning Indoors and
// NWS Miami 2026 Severe Weather Awareness Week lightning handout; F.S. 627.701, 627.7011, 627.70131,
// 627.70132, 627.7015, 627.7142 (2026, leg.state.fl.us). No private insurer is named. No premium figures.
const LEG = 'https://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=0600-0699/0627/Sections/';
const DFS = 'https://www.myfloridacfo.com/';
const S = {
  kit: DFS + 'docs-sf/consumer-services-libraries/consumerservices-documents/understanding-coverage/consumer-guides/english---homeowners-insurance-toolkit.pdf',
  ho: DFS + 'division/consumers/understanding-insurance/homeownersinsuranceoverview',
  renters: DFS + 'division/consumers/understanding-insurance/renters-insurance',
  auto: DFS + 'division/consumers/understanding-insurance/personal-automobile-insurance-overview',
  bor: DFS + 'docs-sf/consumer-services-libraries/consumerservices-documents/understanding-coverage/consumer-guides/english---homeowner-claims-bill-of-rights.pdf',
  nwsIn: 'https://www.weather.gov/safety/lightning-indoors',
  nwsMfl: 'https://www.weather.gov/media/mfl/news/SWAW2026/LightningWeb_2026.pdf',
  s627701: LEG + '0627.701.html',
  s7011: LEG + '0627.7011.html',
  s70131: LEG + '0627.70131.html',
  s70132: LEG + '0627.70132.html',
  s7015: LEG + '0627.7015.html',
  s7142: LEG + '0627.7142.html',
};
const TEL = 'tel:+13058593953';

const en: PostTranslation = {
  title: 'Lightning, Hail and Power Surge Damage to Your Florida Home: How the Insurance Claim Works',
  metaTitle: 'Lightning and Power Surge Home Claims in Florida | M&K Agency',
  description:
    'Lightning, power surge or hail damage at your Florida home? Which homeowners coverages usually apply, what to document, and the claim deadlines in Florida law.',
  excerpt:
    'Lightning is a listed peril on Florida homeowners forms, and hail is grouped with windstorm. Here is how power surges, electronics, roof deductibles and claim deadlines fit together.',
  ogAlt:
    'Flat illustration of a one-story Florida home under dark storm clouds with a lightning bolt nearby, hailstones on the lawn, a palm tree and a blue shield with a check mark',
  category: 'Homeowners insurance',
  body: [
    {
      type: 'p',
      text: 'The National Weather Service office in Miami calls lightning “a present, year-round danger in South Florida” and cites an average of 305 lightning events per square mile in Florida in 2025 ([NWS Miami](' +
        S.nwsMfl +
        ')). After a strike, a surge or hail, the question is: is this covered, and what do I do first?',
    },
    {
      type: 'callout',
      title: 'In short',
      text: 'The Florida Department of Financial Services (DFS) lists **fire or lightning**, **windstorm or hail** and **sudden and accidental damage from artificially generated electrical current** among the perils homeowners forms may insure against. Whether a specific loss is covered still depends on your policy’s form, conditions and exclusions, so report the damage and ask.',
    },

    { type: 'h2', text: 'Lightning: a listed peril' },
    {
      type: 'p',
      text: 'The [DFS Homeowners’ Insurance Toolkit](' +
        S.kit +
        ') describes the three forms most often sold to owner-occupied single-family homes: Broad Form HO-2, Special Form HO-3 and Modified Coverage Form HO-8. Its list of perils starts with “Fire or Lightning” and “Windstorm or Hail.” The toolkit also notes that the HO-3, the most popular form, covers the home for all causes of loss not specifically excluded.',
    },
    {
      type: 'p',
      text: 'A direct strike can start a fire, crack masonry, split a tree or damage the roof. Lightning can also enter through wires or pipes that extend outside, or through the ground, and travel through the electrical, phone, plumbing and radio/television systems ([NWS, Lightning Indoors](' +
        S.nwsIn +
        ')).',
    },

    { type: 'h2', text: 'Power surges and burned-out electronics' },
    {
      type: 'p',
      text: 'Often nothing is scorched, but the TV, the air-conditioning control board, the garage door opener or the refrigerator stops working after a storm. NWS says lightning “generates electric surges that can damage electronic equipment some distance from the actual strike,” and that typical surge protectors will not protect equipment from a lightning strike ([NWS](' +
        S.nwsIn +
        ')).',
    },
    {
      type: 'p',
      text: 'On the insurance side, the DFS peril list includes “Sudden and Accidental Damage from Artificially Generated Electrical Current” ([DFS Toolkit](' +
        S.kit +
        ')), and the DFS renters insurance page lists the same peril among those named-peril policies may include ([DFS renters](' +
        S.renters +
        ')). That is the wording to look for when electronics or appliances fail after a surge. Because policies differ, ask your adjuster or agent how your policy treats the cause of your loss.',
    },
    {
      type: 'ul',
      items: [
        '**Dwelling items:** wiring, the electrical panel and built-in systems such as central air conditioning are generally part of the house (Coverage A).',
        '**Belongings:** electronics and appliances you own fall under personal property (Coverage C). The DFS inventory checklist names both electronics and major appliances ([DFS Toolkit](' + S.kit + ')).',
        '**Condo owners:** Florida law keeps appliances and electrical fixtures inside the unit out of the association’s master policy, so your HO-6 matters. See our guide to [condo association coverage vs. HO-6](/en/blog/condo-association-vs-ho6-florida).',
      ],
    },

    { type: 'h2', text: 'Hail damage to the roof and the house' },
    {
      type: 'p',
      text: 'DFS states that virtually all homeowners policies are required to cover damage caused by windstorms, hurricanes and hail, unless the policyholder signs a specific dated statement asking to exclude that coverage ([DFS Toolkit](' +
        S.kit +
        ')).',
    },
    {
      type: 'p',
      text: 'Check your declarations page for the deductible that applies. Florida law lets an insurer include a **separate roof deductible** in a personal lines residential policy, but it does not apply to a roof loss that requires repair of less than 50 percent of the roof, among other exceptions, and if it is applied no other deductible can be charged for the same covered peril ([s. 627.701(10)](' +
        S.s627701 +
        ')). See also our [wind and hurricane deductible guide](/en/florida-home-insurance-wind-deductible) and our article on [roof age and home insurance](/en/blog/roof-age-home-insurance-florida).',
    },

    { type: 'h2', text: 'What to do after lightning, a surge or hail' },
    {
      type: 'ol',
      items: [
        '**Stay safe first.** If there is fire, smoke or a downed line, call 911. NWS advises staying indoors until 30 minutes after the last thunder ([NWS Miami](' + S.nwsMfl + ')).',
        '**Document everything.** Photograph and video the damage, including scorch marks, damaged shingles or tiles, and the model and serial numbers of failed electronics and appliances.',
        '**Prevent further damage.** DFS says you must make reasonable emergency repairs, keep receipts for materials and labor, and not throw away damaged property until the adjuster says so ([DFS Toolkit](' + S.kit + ')).',
        '**Keep failed items.** Unplug damaged electronics and keep them for inspection instead of discarding them.',
        '**Contact your insurer before signing a repair contract.** Florida’s Homeowner Claims Bill of Rights advises contacting your insurance company before entering into any contract for repairs, to confirm any managed repair provisions ([s. 627.7142](' + S.s7142 + ')).',
        '**Keep a log.** Write down dates, times and names for every call about the claim ([DFS Toolkit](' + S.kit + ')).',
      ],
    },
    {
      type: 'p',
      text: 'See our [storm claim checklist](/en/blog/hurricane-claim-checklist-florida) for a fuller claim file.',
    },

    { type: 'h2', text: 'Deadlines and what the insurer must do' },
    {
      type: 'ul',
      items: [
        '**Report within 1 year.** A property claim or reopened claim is barred unless notice is given within 1 year after the date of loss; a supplemental claim has 18 months. For tornadoes, windstorms, severe rain or other weather-related events, the date of loss is the date NOAA verifies the event ([s. 627.70132](' + S.s70132 + ')).',
        '**7 days.** The insurer must acknowledge communications about a claim within 7 calendar days ([s. 627.70131](' + S.s70131 + ')).',
        '**60 days.** It must pay or deny the claim, or a portion of it, within 60 days after receiving notice, unless factors beyond its control apply, and explain the decision in writing ([s. 627.70131](' + S.s70131 + ')).',
        '**Bill of rights.** The insurer must send you the Homeowner Claims Bill of Rights within 14 days after your first communication about a claim ([s. 627.7142](' + S.s7142 + ')).',
        '**Disputes.** DFS mediation is available for disputed residential property claims ([s. 627.7015](' + S.s7015 + ')).',
      ],
    },

    { type: 'h2', text: 'How payment is calculated' },
    {
      type: 'p',
      text: 'For a loss insured on a replacement cost basis, the insurer must initially pay at least the actual cash value of the dwelling loss, less the deductible, and then pay the remaining amounts as repairs are performed and expenses incurred ([s. 627.7011(3)(a)](' +
        S.s7011 +
        ')). If your home is mortgaged, DFS notes that a claim payment for repairs to the dwelling is made out to you and the mortgage holder ([DFS Toolkit](' +
        S.kit +
        ')).',
    },

    { type: 'h2', text: 'Cars, renters and other policies' },
    {
      type: 'p',
      text: 'A homeowners policy does not cover your car. For vehicles, DFS says comprehensive (other than collision) coverage pays for damage from incidents other than a collision, including fire, theft, windstorm, vandalism or flood, and falling objects ([DFS auto overview](' +
        S.auto +
        ')). Ask your agent how your auto policy treats hail or lightning damage to the car. Renters can insure their belongings against named perils that may include fire or lightning and windstorm or hail ([DFS renters](' +
        S.renters +
        ')). If a storm also knocked a tree onto your property, see [a tree fell on your house or car](/en/blog/tree-fell-on-house-or-car-florida).',
    },

    { type: 'h2', text: 'Talk to a local agent' },
    {
      type: 'p',
      text: 'This is general information, not legal advice. Coverage depends on your policy, so review your situation with a licensed agent. M&K Agency is at 33550 S Dixie Hwy, Suite 102, Florida City, open Monday to Friday 9 to 6 and Saturday by appointment. See our [homeowners insurance](/en/homeowners-insurance-florida-city) page, [request a quote](/en/quote) or call [(305) 859-3953](' +
        TEL +
        ').',
    },
  ],
  faq: [
    {
      q: 'Does homeowners insurance cover lightning damage in Florida?',
      a: 'Lightning is one of the perils the Florida DFS lists for homeowners forms (“Fire or Lightning”). Whether a particular loss is paid depends on your policy’s terms, conditions and exclusions, so report the damage and ask your insurer or agent.',
    },
    {
      q: 'Are electronics damaged by a power surge covered?',
      a: 'The DFS list of perils includes sudden and accidental damage from artificially generated electrical current, and NWS notes that lightning can send surges that damage electronics some distance away. Policies differ, so ask how yours treats the cause of the failure and keep the damaged items for inspection.',
    },
    {
      q: 'Does the roof deductible apply to hail damage?',
      a: 'Only if your policy has a separate roof deductible, and Florida law says it does not apply to a roof loss requiring repair of less than 50 percent of the roof, among other exceptions. Check your declarations page.',
    },
    {
      q: 'How long do I have to report lightning or hail damage?',
      a: 'Florida bars a property claim that is not reported within 1 year after the date of loss, and gives 18 months for a supplemental claim. Report as soon as you discover the damage.',
    },
  ],
  sources: [
    { label: 'Florida DFS: Homeowners’ Insurance Toolkit (PDF)', url: S.kit },
    { label: 'Florida DFS: Homeowners Insurance Overview', url: S.ho },
    { label: 'Florida DFS: Renters Insurance', url: S.renters },
    { label: 'Florida DFS: Personal Automobile Insurance Overview', url: S.auto },
    { label: 'Florida DFS: Homeowner Claims Bill of Rights (PDF)', url: S.bor },
    { label: 'National Weather Service: Lightning Indoors', url: S.nwsIn },
    { label: 'NWS Miami: 2026 Severe Weather Awareness Week, Lightning Awareness Day (PDF)', url: S.nwsMfl },
    { label: 'Florida Statutes s. 627.701 (2026): deductible provisions, separate roof deductible', url: S.s627701 },
    { label: 'Florida Statutes s. 627.7011 (2026): replacement cost coverage', url: S.s7011 },
    { label: 'Florida Statutes s. 627.70131 (2026): insurer claim deadlines', url: S.s70131 },
    { label: 'Florida Statutes s. 627.70132 (2026): notice of property insurance claim', url: S.s70132 },
    { label: 'Florida Statutes s. 627.7015 (2026): mediation of disputed property claims', url: S.s7015 },
    { label: 'Florida Statutes s. 627.7142 (2026): Homeowner Claims Bill of Rights', url: S.s7142 },
  ],
};


const es: PostTranslation = {
  title: 'Daños por rayos, granizo y subidas de tensión en su casa en Florida: cómo funciona el reclamo',
  metaTitle: 'Rayos y subidas de tensión: reclamos de casa | M&K Agency',
  description:
    '¿Daños por rayo, subida de tensión o granizo en su casa en Florida? Qué coberturas suelen aplicar, qué documentar y los plazos del reclamo.',
  excerpt:
    'El rayo es un riesgo incluido en las pólizas de vivienda de Florida, y el granizo va junto con la tormenta de viento. Así encajan las subidas de tensión, los equipos electrónicos, el deducible del techo y los plazos.',
  ogAlt:
    'Ilustración de una casa de un piso en Florida bajo nubes de tormenta con un rayo cerca, granizo en el césped, una palmera y un escudo azul con una marca de verificación',
  category: 'Seguro de vivienda',
  body: [
    {
      type: 'p',
      text: 'El Servicio Meteorológico Nacional (NWS) en Miami describe los rayos como “un peligro presente durante todo el año en el sur de Florida” y cita un promedio de 305 eventos de rayos por milla cuadrada en 2025 ([NWS Miami](' +
        S.nwsMfl +
        ')). Después de un rayo, una subida de tensión o una granizada, la pregunta es: ¿está cubierto y qué hago primero?',
    },
    {
      type: 'callout',
      title: 'En resumen',
      text: 'El Departamento de Servicios Financieros de Florida (DFS) incluye **incendio o rayo**, **tormenta de viento o granizo** y **daño súbito y accidental por corriente eléctrica generada artificialmente** entre los riesgos que pueden cubrir las pólizas de vivienda. Si una pérdida concreta está cubierta depende de su póliza; reporte el daño y pregunte.',
    },

    { type: 'h2', text: 'El rayo: un riesgo incluido en la lista' },
    {
      type: 'p',
      text: 'La [guía de seguro de vivienda del DFS](' +
        S.kit +
        ') describe los formularios más comunes para casas unifamiliares: HO-2, HO-3 y HO-8. Su lista de riesgos empieza con “Fire or Lightning” (incendio o rayo) y “Windstorm or Hail” (tormenta de viento o granizo). La HO-3, la más popular, cubre todas las causas de pérdida no excluidas expresamente.',
    },
    {
      type: 'p',
      text: 'Un impacto directo puede provocar un incendio, agrietar la mampostería, partir un árbol o dañar el techo. El rayo también puede entrar por cables o tuberías que salen al exterior, o por el suelo, y viajar por los sistemas eléctricos, telefónicos, de plomería y de radio o televisión ([NWS, rayos en interiores](' +
        S.nwsIn +
        ')).',
    },

    { type: 'h2', text: 'Subidas de tensión y equipos electrónicos quemados' },
    {
      type: 'p',
      text: 'A veces nada parece quemado, pero el televisor, la tarjeta de control del aire acondicionado, el motor del garaje o el refrigerador dejan de funcionar después de una tormenta. Según el NWS, el rayo “genera subidas de tensión eléctrica que pueden dañar equipos electrónicos a cierta distancia del impacto”, y los protectores de sobretensión comunes no protegen los equipos de un rayo ([NWS](' +
        S.nwsIn +
        ')).',
    },
    {
      type: 'p',
      text: 'En materia de seguros, la lista de riesgos del DFS incluye el “daño súbito y accidental por corriente eléctrica generada artificialmente” ([guía del DFS](' +
        S.kit +
        ')). Como las pólizas son distintas, pregunte a su ajustador o agente cómo trata la suya la causa de la pérdida.',
    },
    {
      type: 'ul',
      items: [
        '**La vivienda:** el cableado, el panel eléctrico y el aire acondicionado central suelen formar parte de la casa (Cobertura A).',
        '**Pertenencias:** sus equipos electrónicos y electrodomésticos entran en la propiedad personal (Cobertura C).',
        '**Dueños de condominio:** la ley de Florida deja fuera de la póliza maestra de la asociación los electrodomésticos y artefactos eléctricos dentro de la unidad, así que su HO-6 importa. Vea nuestra guía sobre [la cobertura de la asociación frente a la HO-6](/es/blog/condo-association-vs-ho6-florida).',
      ],
    },

    { type: 'h2', text: 'Granizo en el techo y en la casa' },
    {
      type: 'p',
      text: 'Según el DFS, casi todas las pólizas de vivienda deben cubrir daños por tormentas de viento, huracanes y granizo, salvo que el asegurado firme una declaración específica y fechada pidiendo excluir esa cobertura ([guía del DFS](' +
        S.kit +
        ')).',
    },
    {
      type: 'p',
      text: 'Revise qué deducible aplica en su página de declaraciones. La ley de Florida permite un **deducible separado para el techo**, pero, entre otras excepciones, no aplica si hay que reparar menos del 50 por ciento del techo; y si se aplica, no puede cobrarse otro deducible por el mismo riesgo ([sección 627.701(10)](' +
        S.s627701 +
        ')). Vea también nuestra [guía del deducible de viento y huracán](/es/florida-home-insurance-wind-deductible) y el artículo sobre [la edad del techo y el seguro de vivienda](/es/blog/roof-age-home-insurance-florida).',
    },

    { type: 'h2', text: 'Qué hacer después de un rayo, una subida de tensión o granizo' },
    {
      type: 'ol',
      items: [
        '**Primero, su seguridad.** Si hay fuego, humo o un cable caído, llame al 911. El NWS recomienda quedarse adentro hasta 30 minutos después del último trueno ([NWS Miami](' + S.nwsMfl + ')).',
        '**Documente todo.** Tome fotos y videos del daño y anote marca, modelo y número de serie de los equipos que fallaron.',
        '**Evite daños mayores.** Haga reparaciones de emergencia razonables, guarde los recibos y no bote los bienes dañados hasta que el ajustador lo indique ([guía del DFS](' + S.kit + ')).',
        '**Conserve los equipos dañados** para la inspección.',
        '**Consulte a su aseguradora antes de firmar un contrato de reparación.** La Declaración de Derechos del Asegurado recomienda contactar a su compañía antes de firmar un contrato de reparación ([sección 627.7142](' + S.s7142 + ')).',
        '**Lleve un registro** de fechas, horas y nombres de cada llamada.',
      ],
    },
    {
      type: 'p',
      text: 'Vea nuestra [lista para reclamos por tormentas](/es/blog/hurricane-claim-checklist-florida).',
    },

    { type: 'h2', text: 'Plazos y obligaciones de la aseguradora' },
    {
      type: 'ul',
      items: [
        '**Reporte dentro de 1 año.** Un reclamo de propiedad queda prescrito si no se notifica dentro de 1 año después de la fecha de la pérdida; uno suplementario tiene 18 meses. En tornados, tormentas u otros eventos del clima, esa fecha es la que verifica la NOAA ([sección 627.70132](' + S.s70132 + ')).',
        '**7 días.** La aseguradora debe acusar recibo de las comunicaciones sobre un reclamo dentro de 7 días calendario ([sección 627.70131](' + S.s70131 + ')).',
        '**60 días.** Debe pagar o negar el reclamo dentro de 60 días después del aviso, salvo factores fuera de su control, y explicar la decisión por escrito ([sección 627.70131](' + S.s70131 + ')).',
        '**Declaración de derechos.** Debe enviársela dentro de 14 días después de su primera comunicación sobre un reclamo ([sección 627.7142](' + S.s7142 + ')).',
        '**Disputas.** La mediación del DFS está disponible para reclamos residenciales en disputa ([sección 627.7015](' + S.s7015 + ')).',
      ],
    },

    { type: 'h2', text: 'Cómo se calcula el pago' },
    {
      type: 'p',
      text: 'Si la vivienda está asegurada a costo de reemplazo, la aseguradora paga primero al menos el valor real en efectivo (actual cash value) de la pérdida, menos el deducible, y luego el resto a medida que se hacen las reparaciones ([sección 627.7011(3)(a)](' +
        S.s7011 +
        ')). Si su casa tiene hipoteca, el DFS señala que el pago del reclamo por reparaciones de la vivienda se emite a su nombre y al del acreedor hipotecario ([guía del DFS](' +
        S.kit +
        ')).',
    },

    { type: 'h2', text: 'Carros, inquilinos y otras pólizas' },
    {
      type: 'p',
      text: 'El seguro de vivienda no cubre su carro. Para los vehículos, el DFS indica que la cobertura integral (comprehensive, o “distinta de colisión”) paga daños por incidentes que no son una colisión, como incendio, robo, tormenta de viento, vandalismo o inundación, y objetos que caen ([DFS, seguro de auto](' +
        S.auto +
        ')). Pregunte a su agente cómo trata su póliza el granizo o el rayo en el carro. Los inquilinos pueden asegurar sus pertenencias contra riesgos nombrados que pueden incluir incendio o rayo y tormenta de viento o granizo ([DFS, inquilinos](' +
        S.renters +
        ')). Si además cayó un árbol, vea [se cayó un árbol sobre su casa o su carro](/es/blog/tree-fell-on-house-or-car-florida).',
    },

    { type: 'h2', text: 'Hable con un agente local' },
    {
      type: 'p',
      text: 'Esto es información general, no asesoría legal. La cobertura depende de su póliza; revise su caso con un agente con licencia. M&K Agency está en 33550 S Dixie Hwy, Suite 102, Florida City, de lunes a viernes de 9 a 6 y los sábados con cita. Vea nuestra página de [seguro de vivienda](/es/homeowners-insurance-florida-city), [pida una cotización](/es/quote) o llame al [(305) 859-3953](' +
        TEL +
        ').',
    },
  ],
  faq: [
    {
      q: '¿El seguro de vivienda cubre los daños por rayo en Florida?',
      a: 'El rayo es uno de los riesgos que el DFS de Florida enumera para las pólizas de vivienda (“Fire or Lightning”). Que se pague una pérdida concreta depende de los términos y exclusiones de su póliza.',
    },
    {
      q: '¿Están cubiertos los equipos electrónicos dañados por una subida de tensión?',
      a: 'La lista de riesgos del DFS incluye el daño súbito y accidental por corriente eléctrica generada artificialmente, y el NWS señala que el rayo puede provocar subidas de tensión que dañan equipos electrónicos a cierta distancia. Las pólizas varían: pregunte cómo trata la suya la causa de la falla y conserve los equipos dañados.',
    },
    {
      q: '¿El deducible del techo aplica a los daños por granizo?',
      a: 'Solo si su póliza tiene un deducible separado para el techo, y la ley de Florida indica que, entre otras excepciones, no aplica a una pérdida que requiera reparar menos del 50 por ciento del techo. Revise su página de declaraciones.',
    },
    {
      q: '¿Cuánto tiempo tengo para reportar daños por rayo o granizo?',
      a: 'En Florida, un reclamo de propiedad que no se reporta dentro de 1 año después de la fecha de la pérdida queda prescrito; un reclamo suplementario tiene 18 meses. Repórtelo apenas descubra el daño.',
    },
  ],
  sources: [
    { label: 'DFS de Florida: guía de seguro de vivienda (PDF, en inglés)', url: S.kit },
    { label: 'DFS de Florida: resumen del seguro de vivienda (en inglés)', url: S.ho },
    { label: 'DFS de Florida: seguro de inquilinos (en inglés)', url: S.renters },
    { label: 'DFS de Florida: resumen del seguro de auto personal (en inglés)', url: S.auto },
    { label: 'DFS de Florida: Declaración de Derechos del Asegurado (PDF, en inglés)', url: S.bor },
    { label: 'Servicio Meteorológico Nacional: rayos en interiores (en inglés)', url: S.nwsIn },
    { label: 'NWS Miami: Semana de Concientización sobre el Clima Severo 2026, día de los rayos (PDF, en inglés)', url: S.nwsMfl },
    { label: 'Estatutos de Florida, sección 627.701 (2026): deducibles y deducible separado del techo (en inglés)', url: S.s627701 },
    { label: 'Estatutos de Florida, sección 627.7011 (2026): cobertura a costo de reemplazo (en inglés)', url: S.s7011 },
    { label: 'Estatutos de Florida, sección 627.70131 (2026): plazos de la aseguradora (en inglés)', url: S.s70131 },
    { label: 'Estatutos de Florida, sección 627.70132 (2026): aviso de reclamo de propiedad (en inglés)', url: S.s70132 },
    { label: 'Estatutos de Florida, sección 627.7015 (2026): mediación de reclamos en disputa (en inglés)', url: S.s7015 },
    { label: 'Estatutos de Florida, sección 627.7142 (2026): Declaración de Derechos del Asegurado (en inglés)', url: S.s7142 },
  ],
};


const ru: PostTranslation = {
  title: 'Удар молнии, град и скачок напряжения в доме во Флориде: как проходит страховое требование',
  metaTitle: 'Молния и скачок напряжения: страховка дома | M&K Agency',
  description:
    'Молния, скачок напряжения или град повредили дом во Флориде? Какие покрытия обычно применяются, что зафиксировать и какие сроки устанавливает закон.',
  excerpt:
    'Молния входит в перечень рисков страховок дома во Флориде, а град указан вместе с ураганным ветром. Как связаны скачки напряжения, электроника, франшиза на крышу и сроки подачи требования.',
  ogAlt:
    'Иллюстрация: одноэтажный дом во Флориде под грозовыми тучами, рядом молния, град на газоне, пальма и синий щит с галочкой',
  category: 'Страхование жилья',
  body: [
    {
      type: 'p',
      text: 'Офис Национальной метеорологической службы (NWS) в Майами называет молнии «постоянной, круглогодичной опасностью в Южной Флориде» и приводит данные: в 2025 году во Флориде в среднем было 305 случаев молний на квадратную милю ([NWS Майами](' +
        S.nwsMfl +
        ')). После удара молнии, скачка напряжения или града возникает вопрос: покрывается ли ущерб и что делать в первую очередь?',
    },
    {
      type: 'callout',
      title: 'Коротко',
      text: 'Департамент финансовых услуг Флориды (DFS) называет среди рисков, от которых могут защищать полисы страхования дома, **пожар или молнию**, **ураганный ветер или град** и **внезапное и случайное повреждение искусственно созданным электрическим током**. Покрыт ли конкретный случай, зависит от формы, условий и исключений вашего полиса, поэтому сообщите об ущербе и уточните.',
    },

    { type: 'h2', text: 'Молния: риск из перечня' },
    {
      type: 'p',
      text: '[Справочник DFS по страхованию дома](' +
        S.kit +
        ') описывает самые распространённые формы полисов для частных домов, где живут владельцы: HO-2, HO-3 и HO-8. Перечень рисков начинается с «Fire or Lightning» (пожар или молния) и «Windstorm or Hail» (ураганный ветер или град). Там же указано, что HO-3, самая популярная форма, покрывает дом от всех причин убытка, которые прямо не исключены.',
    },
    {
      type: 'p',
      text: 'Прямой удар может вызвать пожар, расколоть кладку, расщепить дерево или повредить крышу. Молния также может попасть в дом по проводам или трубам, выходящим наружу, или через землю и распространиться по электрической, телефонной, водопроводной и радио- или телевизионной системам ([NWS, молния в помещении](' +
        S.nwsIn +
        ')).',
    },

    { type: 'h2', text: 'Скачки напряжения и сгоревшая электроника' },
    {
      type: 'p',
      text: 'Иногда следов огня нет, но после грозы перестают работать телевизор, плата управления кондиционером, привод гаражных ворот или холодильник. По данным NWS, молния «создаёт электрические скачки напряжения, которые могут повредить электронное оборудование на некотором расстоянии от места удара», а обычные сетевые фильтры не защищают технику от удара молнии ([NWS](' +
        S.nwsIn +
        ')).',
    },
    {
      type: 'p',
      text: 'В перечне рисков DFS есть «внезапное и случайное повреждение искусственно созданным электрическим током» ([справочник DFS](' +
        S.kit +
        ')). Именно эту формулировку стоит искать, когда после скачка напряжения выходит из строя электроника или бытовая техника. Поскольку полисы различаются, спросите у аджастера или агента, как ваш полис рассматривает причину убытка.',
    },
    {
      type: 'ul',
      items: [
        '**Сам дом:** проводка, электрощит и центральный кондиционер обычно относятся к дому (покрытие A).',
        '**Имущество:** принадлежащие вам электроника и бытовая техника относятся к личному имуществу (покрытие C).',
        '**Владельцы кондоминиумов:** по закону Флориды бытовая техника и электрические приборы внутри квартиры не входят в основной полис ассоциации, поэтому важен ваш полис HO-6. См. нашу статью о [покрытии ассоциации и HO-6](/ru/blog/condo-association-vs-ho6-florida).',
      ],
    },

    { type: 'h2', text: 'Град: крыша и дом' },
    {
      type: 'p',
      text: 'По данным DFS, практически все полисы страхования дома обязаны покрывать ущерб от ураганного ветра, ураганов и града, если только страхователь не подписал отдельное датированное заявление с просьбой исключить это покрытие ([справочник DFS](' +
        S.kit +
        ')).',
    },
    {
      type: 'p',
      text: 'Посмотрите на странице деклараций, какая франшиза применяется. Закон Флориды разрешает отдельную **франшизу на крышу** в жилищном полисе для физических лиц, но, помимо других исключений, она не применяется, если ремонт требуется менее чем для 50 процентов крыши; а если она применена, другую франшизу за тот же покрытый риск брать нельзя ([ст. 627.701(10)](' +
        S.s627701 +
        ')). См. также наш [разбор ветровой и ураганной франшизы](/ru/florida-home-insurance-wind-deductible) и статью о [возрасте крыши и страховании дома](/ru/blog/roof-age-home-insurance-florida).',
    },

    { type: 'h2', text: 'Что делать после молнии, скачка напряжения или града' },
    {
      type: 'ol',
      items: [
        '**Сначала безопасность.** При пожаре, дыме или оборванном проводе звоните 911. NWS советует оставаться в помещении до 30 минут после последнего грома ([NWS Майами](' + S.nwsMfl + ')).',
        '**Зафиксируйте всё.** Сфотографируйте и снимите на видео повреждения и запишите марку, модель и серийный номер вышедшей из строя техники.',
        '**Не допускайте дальнейшего ущерба.** Сделайте разумный аварийный ремонт, сохраните чеки и не выбрасывайте повреждённое имущество, пока аджастер не разрешит ([справочник DFS](' + S.kit + ')).',
        '**Сохраните сломанную технику** для осмотра.',
        '**Свяжитесь со страховщиком до подписания договора на ремонт.** Билль о правах домовладельца при страховых требованиях (Homeowner Claims Bill of Rights) советует сначала обратиться в страховую компанию ([ст. 627.7142](' + S.s7142 + ')).',
        '**Ведите журнал** дат, времени и имён по каждому звонку о требовании.',
      ],
    },
    {
      type: 'p',
      text: 'См. наш [чек-лист по требованиям после урагана и бури](/ru/blog/hurricane-claim-checklist-florida).',
    },

    { type: 'h2', text: 'Сроки и обязанности страховщика' },
    {
      type: 'ul',
      items: [
        '**Сообщите в течение 1 года.** Требование по имуществу не принимается, если о нём не сообщили в течение 1 года после даты убытка; для дополнительного требования срок 18 месяцев. Для торнадо, бурь и других погодных явлений датой убытка считается дата, когда явление подтверждено NOAA ([ст. 627.70132](' + S.s70132 + ')).',
        '**7 дней.** Страховщик должен подтвердить получение обращений по требованию в течение 7 календарных дней ([ст. 627.70131](' + S.s70131 + ')).',
        '**60 дней.** Он должен выплатить или отклонить требование в течение 60 дней после уведомления, кроме случаев, когда действуют факторы вне его контроля, и письменно объяснить решение ([ст. 627.70131](' + S.s70131 + ')).',
        '**Билль о правах.** Страховщик должен направить вам Билль о правах в течение 14 дней после вашего первого обращения по требованию ([ст. 627.7142](' + S.s7142 + ')).',
        '**Споры.** По спорным жилищным требованиям доступна медиация DFS ([ст. 627.7015](' + S.s7015 + ')).',
      ],
    },

    { type: 'h2', text: 'Как рассчитывается выплата' },
    {
      type: 'p',
      text: 'Если дом застрахован по стоимости восстановления, страховщик сначала выплачивает не меньше фактической стоимости убытка (actual cash value) за вычетом франшизы, а остальное — по мере выполнения ремонта и возникновения расходов ([ст. 627.7011(3)(a)](' +
        S.s7011 +
        ')). Если дом в ипотеке, DFS отмечает, что выплата за ремонт дома выписывается на вас и ипотечного кредитора ([справочник DFS](' +
        S.kit +
        ')).',
    },

    { type: 'h2', text: 'Машины, арендаторы и другие полисы' },
    {
      type: 'p',
      text: 'Страховка дома не покрывает вашу машину. Для автомобилей DFS указывает, что comprehensive (покрытие «кроме столкновения») оплачивает ущерб не от столкновения, в том числе от пожара, кражи, ураганного ветра, вандализма или наводнения, а также от падающих предметов ([DFS, автострахование](' +
        S.auto +
        ')). Спросите агента, как ваш автополис рассматривает град или молнию. Арендаторы могут застраховать имущество от поименованных рисков, среди которых могут быть пожар или молния и ураганный ветер или град ([DFS, страхование арендаторов](' +
        S.renters +
        ')). Если буря ещё и повалила дерево, см. статью [дерево упало на дом или машину](/ru/blog/tree-fell-on-house-or-car-florida).',
    },

    { type: 'h2', text: 'Обсудите ситуацию с местным агентом' },
    {
      type: 'p',
      text: 'Это общая информация, а не юридическая консультация. Покрытие зависит от вашего полиса, поэтому обсудите свою ситуацию с лицензированным агентом. M&K Agency находится по адресу 33550 S Dixie Hwy, Suite 102, Florida City; мы работаем с понедельника по пятницу с 9 до 6, в субботу по записи. Посмотрите страницу [страхования дома](/ru/homeowners-insurance-florida-city), [запросите расчёт](/ru/quote) или позвоните по телефону [(305) 859-3953](' +
        TEL +
        '). Также: [русскоязычный страховой агент в Майами](/ru/russian-speaking-insurance-agent-miami).',
    },
  ],
  faq: [
    {
      q: 'Покрывает ли страховка дома во Флориде ущерб от молнии?',
      a: 'Молния входит в перечень рисков, который DFS Флориды приводит для полисов страхования дома («Fire or Lightning»). Будет ли оплачен конкретный убыток, зависит от условий и исключений вашего полиса; сообщите об ущербе и уточните у страховщика или агента.',
    },
    {
      q: 'Покрывается ли электроника, повреждённая скачком напряжения?',
      a: 'В перечне рисков DFS есть внезапное и случайное повреждение искусственно созданным электрическим током, а NWS отмечает, что молния может вызвать скачки, повреждающие электронику на расстоянии. Полисы различаются: спросите, как ваш полис рассматривает причину поломки, и сохраните повреждённую технику.',
    },
    {
      q: 'Применяется ли франшиза на крышу к ущербу от града?',
      a: 'Только если в полисе есть отдельная франшиза на крышу. Закон Флориды, помимо других исключений, не допускает её применения, если ремонт нужен менее чем для 50 процентов крыши. Проверьте страницу деклараций.',
    },
    {
      q: 'Сколько времени есть, чтобы сообщить об ущербе от молнии или града?',
      a: 'Во Флориде требование по имуществу не принимается, если о нём не сообщили в течение 1 года после даты убытка; для дополнительного требования даётся 18 месяцев. Сообщите, как только обнаружите ущерб.',
    },
  ],
  sources: [
    { label: 'DFS Флориды: справочник по страхованию дома (PDF, на англ.)', url: S.kit },
    { label: 'DFS Флориды: обзор страхования дома (на англ.)', url: S.ho },
    { label: 'DFS Флориды: страхование арендаторов (на англ.)', url: S.renters },
    { label: 'DFS Флориды: обзор личного автострахования (на англ.)', url: S.auto },
    { label: 'DFS Флориды: Билль о правах домовладельца при страховых требованиях (PDF, на англ.)', url: S.bor },
    { label: 'Национальная метеорологическая служба: молния в помещении (на англ.)', url: S.nwsIn },
    { label: 'NWS Майами: Неделя готовности к опасной погоде 2026, день молний (PDF, на англ.)', url: S.nwsMfl },
    { label: 'Статуты Флориды, ст. 627.701 (2026): франшизы, отдельная франшиза на крышу (на англ.)', url: S.s627701 },
    { label: 'Статуты Флориды, ст. 627.7011 (2026): покрытие по стоимости восстановления (на англ.)', url: S.s7011 },
    { label: 'Статуты Флориды, ст. 627.70131 (2026): сроки страховщика (на англ.)', url: S.s70131 },
    { label: 'Статуты Флориды, ст. 627.70132 (2026): уведомление о требовании по имуществу (на англ.)', url: S.s70132 },
    { label: 'Статуты Флориды, ст. 627.7015 (2026): медиация спорных требований (на англ.)', url: S.s7015 },
    { label: 'Статуты Флориды, ст. 627.7142 (2026): Билль о правах домовладельца (на англ.)', url: S.s7142 },
  ],
};

export const post: BlogPost = {
  slug: 'hail-lightning-power-surge-home-claims-florida',
  datePublished: '2026-12-21',
  translations: { en, es, ru },
};
