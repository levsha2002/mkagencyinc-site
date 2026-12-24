import type { BlogPost, PostTranslation } from '../types';

// New article 2026-12-24 (ET). Facts checked 2026-12-24 against official sources only:
// F.S. 515.25, 515.27, 515.29, 515.33, 515.37 (2026, leg.state.fl.us);
// Florida Department of Health drowning prevention page;
// Florida DFS Homeowners Insurance Overview and DFS Homeowners' Insurance Toolkit.
// No private insurer is named. No premium or cost figures. No coverage promises.
const LEG = 'https://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=';
const S = {
  s51525: LEG + '0500-0599/0515/Sections/0515.25.html',
  s51527: LEG + '0500-0599/0515/Sections/0515.27.html',
  s51529: LEG + '0500-0599/0515/Sections/0515.29.html',
  s51533: LEG + '0500-0599/0515/Sections/0515.33.html',
  s51537: LEG + '0500-0599/0515/Sections/0515.37.html',
  doh: 'https://www.floridahealth.gov/programs-and-services/prevention/drowning-prevention/index.html',
  dfsOverview: 'https://www.myfloridacfo.com/division/consumers/understanding-insurance/homeownersinsuranceoverview',
  dfsToolkit: 'https://www.myfloridacfo.com/docs-sf/consumer-services-libraries/consumerservices-documents/understanding-coverage/consumer-guides/english---homeowners-insurance-toolkit.pdf',
};
const TEL = 'tel:+13058593953';

const en: PostTranslation = {
  title: 'Swimming Pool Safety Laws and Homeowners Insurance in Florida',
  metaTitle: 'Florida Pool Safety Laws and Home Insurance | M&K Agency',
  description:
    'Florida Chapter 515 pool safety rules, drowning facts, and how a backyard pool or spa can affect homeowners property and liability coverage.',
  excerpt:
    'A backyard pool in South Miami-Dade is a safety question and an insurance question. Here is what Chapter 515 requires, what the Health Department reports about drowning, and what to review on a homeowners policy.',
  ogAlt:
    'Flat illustration of a one-story Florida home with a backyard swimming pool enclosed by a white safety fence and gate, a palm tree, and a blue shield with a check mark',
  category: 'Homeowners insurance',
  body: [
    {
      type: 'p',
      text: 'Backyard pools are common in South Miami-Dade. Chapter 515 sets safety rules for new residential pools. The Florida Department of Health reports that drowning is the leading cause of unintentional death for children ages 1–4, and that home pools are where most children are likely to drown ([Florida Department of Health](' +
        S.doh +
        ')). A homeowners policy is a separate contract. Below are the verified rules and the coverage questions to review with a licensed agent.',
    },
    {
      type: 'callout',
      title: 'In short',
      text: 'A new residential pool needs at least one of five safety features in s. 515.27 to pass final inspection. Insurance is a separate review of property limits, liability and underwriting. Coverage depends on the policy.',
    },

    { type: 'h2', text: 'What Florida counts as a residential swimming pool' },
    {
      type: 'p',
      text: 'Under [s. 515.25](' +
        S.s51525 +
        '), a pool is a residential structure for swimming or bathing with water over 24 inches deep, including in-ground, aboveground and on-ground pools, hot tubs and nonportable spas. “Residential” means a detached one- or two-family dwelling, or a one-family townhouse of no more than three stories. A young child is under 6. A medically frail elderly person is 65 or older with a medical problem affecting balance, vision or judgment. An approved safety pool cover meets ASTM F1346-91.',
    },

    { type: 'h2', text: 'The five safety-feature options for a new residential pool' },
    {
      type: 'p',
      text: '[Section 515.27](' +
        S.s51527 +
        ') says that, to pass final inspection and receive a certificate of completion, a residential swimming pool must meet **at least one** of these requirements:',
    },
    {
      type: 'ol',
      items: [
        'Isolation from the home by a barrier that meets s. 515.29.',
        'An approved safety pool cover (ASTM F1346-91).',
        'Exit alarms of at least 85 dB A at 10 feet on every door and window with direct pool access.',
        'Self-closing, self-latching doors with the release at least 54 inches above the floor.',
        'A pool alarm certified to ASTM F2208. A child-worn alarm does **not** qualify.',
      ],
    },
    {
      type: 'p',
      text: 'Failing to equip a new residential pool with at least one required feature is a second-degree misdemeanor. No penalty applies if the pool is equipped within 45 days after arrest, a summons or a notice to appear, and the person attends a s. 515.31 drowning-prevention program. Education is waived if the program is not offered within 45 days.',
    },

    { type: 'h2', text: 'If the safety feature is a barrier' },
    {
      type: 'p',
      text: '[Section 515.29](' +
        S.s51529 +
        ') requires a barrier at least 4 feet high on the outside, with no gaps a young child could use to crawl under, squeeze through or climb over. It must surround the pool, separate from a yard fence unless that fence meets every s. 515.29 rule, and sit far enough from the water that a young child or medically frail elderly person cannot immediately fall in.',
    },
    {
      type: 'ul',
      items: [
        'An aboveground pool may serve as its own barrier if the rules are met. Ladders or steps must be securable, lockable or removable, or the pool must have a compliant surrounding barrier.',
        'Gates must open outward, self-close and self-latch. The release must be on the pool side, out of a young child’s reach.',
        'A dwelling wall may form part of the barrier only if it has no door or window to the pool. The barrier may not sit where equipment or a structure could be used to climb over it.',
      ],
    },

    { type: 'h2', text: 'What buyers must receive, and what Chapter 515 does not cover' },
    {
      type: 'p',
      text: 'A licensed pool contractor, or a builder selling a house with a residential pool, must give the buyer the Chapter 515 rules and the Health Department drowning-prevention publication ([s. 515.33](' +
        S.s51533 +
        ')). [Section 515.37](' +
        S.s51537 +
        ') exempts public pools, farm and drainage systems, motorless “kiddie pools,” and a portable spa with an ASTM F1346-91 cover. A locality with an equal or stricter ordinance is also exempt. Still check Miami-Dade or city permit rules.',
    },
    {
      type: 'p',
      text: 'The Health Department reports that in 2023 more than 500 Floridians lost their lives from unintentional drowning, and that Florida ranks 5th in the nation for drowning deaths ([Florida Department of Health](' +
        S.doh +
        ')). Those figures are a public-health warning, not a statement about any insurance policy.',
    },

    { type: 'h2', text: 'Why a backyard pool matters for homeowners insurance' },
    {
      type: 'p',
      text: 'Florida DFS says homeowners insurance typically covers the dwelling, including attached structures, certain unattached structures, and personal property. Additional Living Expense (ALE) and liability coverage are also normally included, subject to limits, terms and exclusions ([DFS homeowners overview](' +
        S.dfsOverview +
        ')). DFS advises reviewing coverage with an agent each year. Adding a pool, hot tub or screen enclosure is a practical time for that review.',
    },
    {
      type: 'p',
      text: 'The DFS toolkit lists dwelling, other structures, personal property, ALE, personal liability and medical payments to others ([DFS toolkit](' +
        S.dfsToolkit +
        ')). Policies vary. Read your declarations page; do not assume every contract treats a pool, deck, equipment or screen enclosure the same way.',
    },

    { type: 'h3', text: 'Property side: dwelling, other structures and exclusions' },
    {
      type: 'p',
      text: 'A pool, spa, deck, equipment or screen enclosure may fall under dwelling or other-structures coverage, depending on construction and policy wording. Some policies use separate exclusions or deductibles outdoors. DFS notes that replacement cost and actual cash value differ, and that the insured must judge whether limits are sufficient ([DFS homeowners overview](' +
        S.dfsOverview +
        ')). Standard homeowners policies do not cover flood. See our [year-end renewal checklist](/en/blog/year-end-homeowners-renewal-checklist-florida).',
    },

    { type: 'h3', text: 'Liability side: personal liability and medical payments' },
    {
      type: 'p',
      text: 'Personal liability responds to a claim or lawsuit for injury or damage to others for which you are legally liable, and pays legal fees up to the limit. It covers you and resident family members, not intentional harm. Medical payments to others pays bills, up to its limit, for people accidentally injured at your home, regardless of fault, except you, household members and an at-home business ([DFS toolkit](' +
        S.dfsToolkit +
        ')). Some cities and counties may require liability coverage if you own a pool.',
    },
    {
      type: 'p',
      text: 'Many pool owners review the liability limit and ask about a personal umbrella. Our [umbrella insurance guide](/en/blog/umbrella-insurance-explained-florida) explains that extra layer. See also [dog-bite liability in Florida](/en/blog/dog-bite-liability-florida).',
    },

    { type: 'h3', text: 'Underwriting and inspections' },
    {
      type: 'p',
      text: 'DFS says an insurer may inspect a home before writing a policy and look for hazards such as pools. If it finds certain risks, it may refuse coverage ([DFS homeowners overview](' +
        S.dfsOverview +
        ')). Applications often ask about fencing, self-latching gates, diving boards, slides and other safety features. Tell your agent before you install a pool, hot tub or spa, or right after the work is done.',
    },

    { type: 'h2', text: 'A practical checklist for South Miami-Dade homeowners' },
    {
      type: 'p',
      text: 'This is general information, not legal advice.',
    },
    {
      type: 'ol',
      items: [
        '**Before buying.** Ask which Chapter 515 feature the pool uses. Check barrier height, gaps and the gate. Ask for the permit and certificate of completion. Check local rules and the declarations page.',
        '**Before building or installing.** Confirm the Chapter 515 notice and Health Department publication. Choose at least one safety feature. Pull the local permit. Notify your agent before work starts.',
        '**At renewal.** Recheck gates, alarms, covers and latches. Report a new spa, enclosure, diving board or slide. Review dwelling, other-structures and liability limits on our [homeowners insurance page](/en/homeowners-insurance-florida-city).',
      ],
    },

    { type: 'h2', text: 'Talk with a local agent' },
    {
      type: 'p',
      text: 'Coverage depends on your policy. Talk with a licensed agent about your pool, spa or screen enclosure. M&K Agency in Florida City can review your homeowners coverage. Call [(305) 859-3953](' +
        TEL +
        ') Monday through Friday, 9 a.m. to 6 p.m., or [request a quote online](/en/quote).',
    },
  ],
  faq: [
    {
      q: 'Does every new residential pool in Florida need a fence?',
      a: 'No. Section 515.27 requires at least one of five features: a compliant barrier, an approved safety cover, exit alarms, self-closing and self-latching doors, or a certified pool alarm.',
    },
    {
      q: 'What height does a Florida pool barrier have to be?',
      a: 'At least 4 feet high on the outside, with gates that open outward, self-close and self-latch. Local rules can be stricter.',
    },
    {
      q: 'Does homeowners insurance automatically cover a pool injury?',
      a: 'No policy covers every event. Personal liability and medical payments to others usually come up after an injury to someone else, subject to limits, terms and exclusions. Review your declarations page with a licensed agent.',
    },
    {
      q: 'When should I tell my agent about a pool or spa?',
      a: 'Tell your agent before installation, or as soon as the work is finished. DFS notes that insurers may inspect for hazards such as pools, and limits should be reviewed each year and when the property changes.',
    },
  ],
  sources: [
    { label: 'Florida Statutes 515.25: Definitions (Residential Swimming Pool Safety Act)', url: S.s51525 },
    { label: 'Florida Statutes 515.27: Safety feature options and penalties', url: S.s51527 },
    { label: 'Florida Statutes 515.29: Residential swimming pool barrier requirements', url: S.s51529 },
    { label: 'Florida Statutes 515.33: Information furnished to buyers', url: S.s51533 },
    { label: 'Florida Statutes 515.37: Exemptions', url: S.s51537 },
    { label: 'Florida Department of Health: Drowning Prevention', url: S.doh },
    { label: 'Florida DFS: Homeowners insurance overview', url: S.dfsOverview },
    { label: 'Florida DFS: Homeowners’ Insurance Toolkit (PDF)', url: S.dfsToolkit },
  ],
};

const es: PostTranslation = {
  title: 'Leyes de seguridad de piscinas y seguro de propietarios en Florida',
  metaTitle: 'Piscinas y seguro de casa en Florida | M&K Agency',
  description:
    'Normas del Capítulo 515 sobre piscinas en Florida, datos de ahogamiento y cómo una piscina o un spa pueden afectar el seguro de propietarios.',
  excerpt:
    'Una piscina en el patio, en el sur de Miami-Dade, es a la vez un tema de seguridad y de seguro. Qué exige el Capítulo 515, qué informa el Departamento de Salud y qué conviene revisar en la póliza.',
  ogAlt:
    'Ilustración plana de una casa de una planta en Florida con piscina en el patio, cerca blanca de seguridad y portón, una palmera y un escudo azul con una marca de verificación',
  category: 'Seguro de propietarios',
  body: [
    {
      type: 'p',
      text: 'Las piscinas de patio son comunes en el sur de Miami-Dade. El Capítulo 515 fija las reglas para las piscinas residenciales nuevas. El Departamento de Salud informa que el ahogamiento es la principal causa de muerte no intencional en niños de 1 a 4 años, y que las piscinas de casa son el lugar donde es más probable que se ahogue un niño ([Departamento de Salud de Florida](' +
        S.doh +
        ')). La póliza de propietarios es un contrato aparte. Abajo están las reglas verificadas y las preguntas de cobertura para un agente con licencia.',
    },
    {
      type: 'callout',
      title: 'En resumen',
      text: 'Una piscina residencial nueva necesita al menos una de las cinco medidas de la sección 515.27 para pasar la inspección final. El seguro es otra revisión de límites, responsabilidad y suscripción. La cobertura depende de la póliza.',
    },

    { type: 'h2', text: 'Qué considera Florida una piscina residencial' },
    {
      type: 'p',
      text: 'Según la [sección 515.25](' +
        S.s51525 +
        '), una piscina es una estructura residencial para nadar o bañarse con más de 24 pulgadas de agua, incluidas las enterradas, elevadas, jacuzzis y spas no portátiles. “Residencial” es una vivienda unifamiliar o bifamiliar, o una casa adosada de hasta tres pisos. Un niño pequeño es menor de 6 años. Una persona mayor médicamente frágil tiene 65 años o más y un problema de equilibrio, vista o juicio. La cubierta aprobada cumple ASTM F1346-91.',
    },

    { type: 'h2', text: 'Las cinco opciones de seguridad para una piscina residencial nueva' },
    {
      type: 'p',
      text: 'La [sección 515.27](' +
        S.s51527 +
        ') indica que, para pasar la inspección final y recibir el certificado de terminación, la piscina debe cumplir **al menos uno** de estos requisitos:',
    },
    {
      type: 'ol',
      items: [
        'Aislamiento de la casa con una barrera que cumple la sección 515.29.',
        'Una cubierta de seguridad aprobada (ASTM F1346-91).',
        'Alarmas de salida de al menos 85 dB A a 10 pies en cada puerta y ventana con acceso directo.',
        'Puertas con cierre y pestillo automáticos, con el mecanismo a no menos de 54 pulgadas del piso.',
        'Una alarma certificada según ASTM F2208. Una alarma personal en el niño **no** cuenta.',
      ],
    },
    {
      type: 'p',
      text: 'No equipar una piscina nueva con al menos una medida exigida es un delito menor de segundo grado. No hay pena si se equipa dentro de 45 días tras el arresto, la citación o el aviso de comparecencia, y se asiste a un programa de la sección 515.31. El curso se dispensa si no se ofrece en esos 45 días.',
    },

    { type: 'h2', text: 'Si la medida de seguridad es una barrera' },
    {
      type: 'p',
      text: 'La [sección 515.29](' +
        S.s51529 +
        ') exige una barrera de al menos 4 pies por el exterior, sin huecos para pasar, colarse o trepar. Debe rodear la piscina, aparte de la cerca del patio, salvo que esa cerca cumpla toda la 515.29, y quedar lejos del agua para que un niño pequeño o una persona mayor médicamente frágil no caiga de inmediato.',
    },
    {
      type: 'ul',
      items: [
        'Una piscina elevada puede servir de barrera si cumple las reglas. La escalera debe poder asegurarse, cerrarse o retirarse.',
        'Los portones abren hacia afuera, se cierran solos y tienen pestillo. El mecanismo va del lado de la piscina, fuera del alcance de un niño pequeño.',
        'Una pared de la casa sirve de barrera solo sin puerta ni ventana a la piscina, y la barrera no puede quedar donde se pueda trepar.',
      ],
    },

    { type: 'h2', text: 'Qué deben recibir los compradores y qué no cubre el Capítulo 515' },
    {
      type: 'p',
      text: 'El contratista o el constructor de una casa con piscina debe entregar al comprador el Capítulo 515 y la publicación de prevención ([sección 515.33](' +
        S.s51533 +
        ')). La [sección 515.37](' +
        S.s51537 +
        ') deja fuera piscinas públicas, sistemas agrícolas y de drenaje, “piscinas infantiles” sin motor y un spa portátil con cubierta ASTM F1346-91. También queda exenta una localidad con una ordenanza igual o más estricta. En el sur de Miami-Dade revise igual el permiso local.',
    },
    {
      type: 'p',
      text: 'El Departamento de Salud informa que en 2023 más de 500 floridanos murieron por ahogamiento no intencional, y que Florida ocupa el quinto lugar del país en muertes por ahogamiento ([Departamento de Salud de Florida](' +
        S.doh +
        ')). Esas cifras son una alerta de salud pública, no una descripción de ninguna póliza.',
    },

    { type: 'h2', text: 'Por qué una piscina importa en el seguro de propietarios' },
    {
      type: 'p',
      text: 'El DFS explica que el seguro de propietarios suele cubrir la vivienda, estructuras anexas, ciertas estructuras no anexas y bienes personales. También suelen incluirse el ALE y la responsabilidad civil, según límites y exclusiones ([resumen del DFS](' +
        S.dfsOverview +
        ')). Conviene revisar la cobertura cada año, y al instalar una piscina, un jacuzzi o un cerramiento.',
    },
    {
      type: 'p',
      text: 'La guía del DFS enumera vivienda, otras estructuras, bienes personales, ALE, responsabilidad civil y gastos médicos a terceros ([guía del DFS](' +
        S.dfsToolkit +
        ')). Las pólizas varían. Lea su página de declaraciones; no dé por hecho que todos los contratos tratan igual la piscina, la terraza, el equipo o el cerramiento.',
    },

    { type: 'h3', text: 'Propiedad: vivienda, otras estructuras y exclusiones' },
    {
      type: 'p',
      text: 'Una piscina, un spa, una terraza, el equipo o un cerramiento pueden quedar bajo la vivienda o bajo otras estructuras, según la obra y la póliza. Algunas pólizas usan exclusiones o deducibles distintos afuera. El costo de reemplazo y el valor real no son lo mismo; el asegurado debe evaluar si los montos bastan ([resumen del DFS](' +
        S.dfsOverview +
        ')). El seguro estándar no cubre inundación. Vea nuestra [lista de renovación](/es/blog/year-end-homeowners-renewal-checklist-florida).',
    },

    { type: 'h3', text: 'Responsabilidad: liability personal y gastos médicos' },
    {
      type: 'p',
      text: 'La responsabilidad civil personal responde por lesiones o daños a terceros de los que usted sea responsable, y paga gastos legales hasta el límite. Cubre a usted y a quienes viven con usted, no el daño intencional. Los gastos médicos a terceros pagan, hasta su límite, accidentes en su casa, salvo usted, los residentes y un negocio en casa ([guía del DFS](' +
        S.dfsToolkit +
        ')). Algunas ciudades y condados pueden exigir responsabilidad civil si hay piscina.',
    },
    {
      type: 'p',
      text: 'Muchos dueños revisan el límite de responsabilidad y preguntan por una póliza paraguas. Nuestra [guía de seguro paraguas](/es/blog/umbrella-insurance-explained-florida) explica esa capa. Vea también [mordidas de perro en Florida](/es/blog/dog-bite-liability-florida).',
    },

    { type: 'h3', text: 'Suscripción e inspecciones' },
    {
      type: 'p',
      text: 'El DFS explica que la aseguradora puede inspeccionar la casa y buscar riesgos como piscinas. Si encuentra ciertos riesgos, puede negar la cobertura ([resumen del DFS](' +
        S.dfsOverview +
        ')). Las solicitudes suelen preguntar por cercas, portones, tablas de salto y toboganes. Avise a su agente antes de instalar una piscina, un jacuzzi o un spa, o justo después.',
    },

    { type: 'h2', text: 'Lista práctica para propietarios en el sur de Miami-Dade' },
    {
      type: 'p',
      text: 'Esto es información general, no asesoría legal.',
    },
    {
      type: 'ol',
      items: [
        '**Antes de comprar.** Pregunte qué medida del Capítulo 515 usa la piscina. Revise la barrera y el portón. Pida el permiso y el certificado. Revise las reglas locales y la página de declaraciones.',
        '**Antes de construir o instalar.** Confirme el aviso del Capítulo 515 y la publicación de prevención. Elija al menos una medida. Saque el permiso local. Avise a su agente antes de empezar.',
        '**En la renovación.** Revise portones, alarmas, cubiertas y pestillos. Informe de un spa, cerramiento, tabla de salto o tobogán nuevo. Revise los límites en nuestra [página de seguro de propietarios](/es/homeowners-insurance-florida-city).',
      ],
    },

    { type: 'h2', text: 'Hable con un agente local' },
    {
      type: 'p',
      text: 'La cobertura depende de su póliza. Hable con un agente con licencia sobre su piscina, spa o cerramiento. M&K Agency, en Florida City, puede revisar su seguro de propietarios. Llame al [(305) 859-3953](' +
        TEL +
        ') de lunes a viernes, de 9 a. m. a 6 p. m., o [solicite una cotización](/es/quote).',
    },
  ],
  faq: [
    {
      q: '¿Toda piscina residencial nueva en Florida necesita cerca?',
      a: 'No. La sección 515.27 exige al menos una de cinco medidas: barrera, cubierta aprobada, alarmas de salida, puertas con cierre automático o alarma de piscina certificada.',
    },
    {
      q: '¿Qué altura debe tener la barrera de una piscina en Florida?',
      a: 'Al menos 4 pies por el exterior, con portones que abran hacia afuera, se cierren solos y tengan pestillo automático. Una norma local puede ser más estricta.',
    },
    {
      q: '¿El seguro de casa cubre automáticamente una lesión en la piscina?',
      a: 'Ninguna póliza cubre todos los eventos. Suelen entrar en juego la responsabilidad civil y los gastos médicos a terceros, según límites y exclusiones. Revise su página de declaraciones con un agente.',
    },
    {
      q: '¿Cuándo debo avisar a mi agente de una piscina o un spa?',
      a: 'Avise antes de instalar, o en cuanto termine la obra. El DFS indica que las aseguradoras pueden inspeccionar piscinas, y los límites deben revisarse cada año y cuando cambia la propiedad.',
    },
  ],
  sources: [
    { label: 'Estatutos de Florida 515.25: Definiciones (Ley de seguridad de piscinas residenciales)', url: S.s51525 },
    { label: 'Estatutos de Florida 515.27: Opciones de seguridad y sanciones', url: S.s51527 },
    { label: 'Estatutos de Florida 515.29: Requisitos de barrera', url: S.s51529 },
    { label: 'Estatutos de Florida 515.33: Información que debe entregarse al comprador', url: S.s51533 },
    { label: 'Estatutos de Florida 515.37: Exenciones', url: S.s51537 },
    { label: 'Departamento de Salud de Florida: Prevención de ahogamientos', url: S.doh },
    { label: 'DFS de Florida: Resumen del seguro de propietarios', url: S.dfsOverview },
    { label: 'DFS de Florida: Guía de seguro de propietarios (PDF, en inglés)', url: S.dfsToolkit },
  ],
};

const ru: PostTranslation = {
  title: 'Законы о безопасности бассейнов и страхование жилья во Флориде',
  metaTitle: 'Бассейн и страховка дома во Флориде | M&K Agency',
  description:
    'Правила главы 515 о бассейнах во Флориде, данные об утоплениях и то, как бассейн или спа влияют на страхование жилья и ответственность.',
  excerpt:
    'Бассейн во дворе на юге Майами-Дейд — это вопрос безопасности и вопрос страховки. Что требует глава 515, что сообщает Департамент здравоохранения и что проверить в полисе домовладельца.',
  ogAlt:
    'Плоская иллюстрация: одноэтажный дом во Флориде с бассейном во дворе за белым защитным забором с калиткой, пальма и синий щит с галочкой',
  category: 'Страхование жилья',
  body: [
    {
      type: 'p',
      text: 'Бассейны во дворе обычны на юге Майами-Дейд. Глава 515 Статутов задаёт правила безопасности для новых жилых бассейнов. Департамент здравоохранения сообщает, что утопление — ведущая причина непреднамеренной смерти детей 1–4 лет, и что домашние бассейны — место, где дети тонут чаще всего ([Департамент здравоохранения Флориды](' +
        S.doh +
        ')). Полис домовладельца — отдельный договор. Ниже — проверенные нормы штата и вопросы покрытия для разговора с лицензированным агентом.',
    },
    {
      type: 'callout',
      title: 'Коротко',
      text: 'Чтобы пройти итоговую инспекцию и получить сертификат о завершении работ, новый жилой бассейн должен иметь хотя бы одну из пяти мер безопасности по статье 515.27. Страховка — отдельная проверка: лимиты имущества, личная ответственность, медицинские выплаты третьим лицам и вопросы андеррайтинга. Покрытие зависит от полиса.',
    },

    { type: 'h2', text: 'Что Флорида считает жилым бассейном' },
    {
      type: 'p',
      text: 'По [статье 515.25](' +
        S.s51525 +
        ') «плавательный бассейн» — любая конструкция в жилой зоне для плавания или купания с водой глубже 24 дюймов. Сюда входят бассейны в грунте, наземные и надземные, гидромассажные ванны и непереносные спа. «Жилой» означает участок отдельно стоящего одно- или двухквартирного дома либо одноквартирного таунхауса не выше трёх этажей. «Маленький ребёнок» — лицо младше 6 лет. «Медицински ослабленный пожилой человек» — лицо 65 лет и старше с заболеванием, которое влияет на равновесие, зрение или способность принимать решения. «Одобренное защитное покрытие» соответствует стандарту ASTM F1346-91.',
    },

    { type: 'h2', text: 'Пять вариантов защиты для нового жилого бассейна' },
    {
      type: 'p',
      text: '[Статья 515.27](' +
        S.s51527 +
        ') устанавливает: чтобы пройти итоговую инспекцию и получить сертификат о завершении, жилой бассейн должен соответствовать **хотя бы одному** из следующих требований:',
    },
    {
      type: 'ol',
      items: [
        'Бассейн изолирован от доступа из дома ограждением, которое отвечает требованиям статьи 515.29.',
        'На бассейне установлено одобренное защитное покрытие (ASTM F1346-91).',
        'Все двери и окна с прямым выходом из дома к бассейну оборудованы сигнализацией выхода не менее 85 дБ A на расстоянии 10 футов.',
        'Все двери с прямым выходом из дома к бассейну оснащены самозакрывающимся и самозапирающимся устройством, механизм которого расположен не ниже 54 дюймов от пола.',
        'Сигнализация по ASTM F2208 (движение поверхности, давление, сонар, лазер или инфракрасный датчик). Персональная сигнализация на ребёнке **не** подходит.',
      ],
    },
    {
      type: 'p',
      text: 'Если новый жилой бассейн не оборудован хотя бы одной требуемой мерой, это мисдиминор второй степени. Наказание не применяется, если в течение 45 дней после ареста, повестки или уведомления о явке владелец установит требуемую защиту и пройдёт программу профилактики утоплений по статье 515.31. Обучение не требуется, если программу не предложили в течение этих 45 дней.',
    },

    { type: 'h2', text: 'Если мера безопасности — ограждение' },
    {
      type: 'p',
      text: '[Статья 515.29](' +
        S.s51529 +
        ') требует ограждение не ниже 4 футов снаружи, без щелей и элементов, через которые маленький ребёнок может пролезть, протиснуться или перелезть. Оно должно окружать бассейн отдельно от забора участка, если только этот забор не стоит на периметре бассейна и не отвечает всем требованиям 515.29. Ограждение также должно отстоять от воды так, чтобы маленький ребёнок или медицински ослабленный пожилой человек не упал сразу в бассейн.',
    },
    {
      type: 'ul',
      items: [
        'Надземный бассейн может служить ограждением, если соблюдены правила. Лестницу нужно уметь закрепить, запереть или снять, либо бассейн должен иметь соответствующее ограждение.',
        'Калитки должны открываться наружу, сами закрываться и сами запираться. Механизм — со стороны бассейна, вне досягаемости маленького ребёнка.',
        'Стена дома может быть частью ограждения, только если в ней нет двери или окна к бассейну. Ограждение нельзя ставить там, где оборудование позволяет через него перелезть.',
      ],
    },

    { type: 'h2', text: 'Что должны получить покупатели и на что глава 515 не распространяется' },
    {
      type: 'p',
      text: 'Лицензированный подрядчик или застройщик дома с жилым бассейном обязан передать покупателю требования главы 515 и публикацию Департамента здравоохранения ([статья 515.33](' +
        S.s51533 +
        ')). [Статья 515.37](' +
        S.s51537 +
        ') исключает общественные бассейны, сельскохозяйственные и дренажные системы, временные «детские» бассейны без мотора и переносное спа с покрытием ASTM F1346-91. Исключение действует и для муниципалитета с правилами не мягче главы 515. На юге Майами-Дейд всё равно проверьте разрешение округа или города.',
    },
    {
      type: 'p',
      text: 'Департамент здравоохранения сообщает, что в 2023 году более 500 жителей Флориды погибли от непреднамеренного утопления, и что Флорида занимает 5-е место в стране по числу смертей от утопления ([Департамент здравоохранения Флориды](' +
        S.doh +
        ')). Это предупреждение общественного здравоохранения, а не описание страхового полиса.',
    },

    { type: 'h2', text: 'Почему бассейн важен для страхования жилья' },
    {
      type: 'p',
      text: 'Департамент финансовых услуг Флориды (DFS) поясняет, что страхование жилья обычно покрывает здание, включая пристроенные сооружения, некоторые отдельно стоящие сооружения и личное имущество. Обычно также входят дополнительные расходы на проживание (ALE) и покрытие ответственности — в пределах лимитов, условий и исключений полиса ([обзор DFS](' +
        S.dfsOverview +
        ')). DFS советует ежегодно пересматривать покрытие с агентом. Установка бассейна, гидромассажной ванны или сетчатого ограждения — практичный момент для такой проверки.',
    },
    {
      type: 'p',
      text: 'Руководство DFS перечисляет покрытие A (здание), B (другие сооружения, например сараи и заборы), C (личное имущество), D (ALE), E (личная ответственность) и F (медицинские выплаты третьим лицам) ([руководство DFS](' +
        S.dfsToolkit +
        ')). Полисы различаются. Читайте страницу деклараций и не предполагайте, что бассейн, настил, насос или сетчатый павильон везде учитываются одинаково.',
    },

    { type: 'h3', text: 'Имущество: здание, другие сооружения и исключения' },
    {
      type: 'p',
      text: 'Бассейн, спа, настил, оборудование или сетчатое ограждение могут относиться к покрытию здания или к другим сооружениям — в зависимости от конструкции и текста полиса. Некоторые полисы применяют отдельные исключения или франшизы к наружным сооружениям. DFS отмечает, что восстановительная и фактическая стоимость — разные расчёты, и что страхователь сам оценивает достаточность сумм ([обзор DFS](' +
        S.dfsOverview +
        ')). Стандартный полис жилья наводнение не покрывает. Смотрите наш [чек-лист продления](/ru/blog/year-end-homeowners-renewal-checklist-florida).',
    },

    { type: 'h3', text: 'Ответственность: личная ответственность и медицинские выплаты' },
    {
      type: 'p',
      text: 'Личная ответственность срабатывает при претензии или иске за вред другим людям, за который вы отвечаете по закону, и оплачивает судебные расходы в пределах лимита. Она распространяется на вас и живущих с вами членов семьи, но не на умышленный вред. Медицинские выплаты третьим лицам оплачивают, в пределах лимита, лечение людей, случайно пострадавших у вас дома, независимо от вины. Они не касаются вас, жильцов и домашнего бизнеса ([руководство DFS](' +
        S.dfsToolkit +
        ')). DFS отмечает: если у вас есть бассейн, некоторые города и округа могут требовать покрытие ответственности.',
    },
    {
      type: 'p',
      text: 'Многие владельцы бассейнов пересматривают лимит ответственности и спрашивают о личном зонтичном полисе сверх полиса на дом. Как устроен этот уровень, рассказано в нашем [гиде по зонтичному страхованию](/ru/blog/umbrella-insurance-explained-florida). Бассейн — не единственный вопрос ответственности в доме; см. также статью об [укусах собак во Флориде](/ru/blog/dog-bite-liability-florida).',
    },

    { type: 'h3', text: 'Андеррайтинг и осмотры' },
    {
      type: 'p',
      text: 'DFS указывает, что страховщик может осмотреть дом до оформления полиса и искать риски, например бассейны. Если он находит определённые риски, он может отказать в покрытии ([обзор DFS](' +
        S.dfsOverview +
        ')). В заявлениях часто спрашивают об ограждении, самозапирающихся калитках, трамплинах, горках и других мерах. Сообщите агенту до установки бассейна, гидромассажной ванны или спа либо сразу после работ.',
    },

    { type: 'h2', text: 'Практический чек-лист для домовладельцев юга Майами-Дейд' },
    {
      type: 'p',
      text: 'Этот список — основа для разговора с продавцом, подрядчиком, строительным отделом и агентом. Это общая информация, а не юридическая консультация.',
    },
    {
      type: 'ol',
      items: [
        '**Перед покупкой дома с бассейном.** Уточните, какая мера главы 515 используется. Проверьте высоту, щели и калитку, которая открывается наружу, сама закрывается и запирается. Попросите разрешение и сертификат. Проверьте местные правила. Прочитайте страницу деклараций, включая лимиты ответственности.',
        '**Перед строительством или установкой бассейна, гидромассажной ванны или спа.** Убедитесь, что подрядчик передаст уведомление по главе 515 и публикацию Департамента здравоохранения. Выберите хотя бы одну меру до итоговой инспекции. Получите местное разрешение. Сообщите агенту до начала работ.',
        '**При продлении.** Проверьте калитки, сигнализацию, покрытия и замки. Сообщите о новом спа, ограждении, трамплине или горке. Пересмотрите лимиты здания, других сооружений и ответственности. Отправная точка — страница [страхования жилья](/ru/homeowners-insurance-florida-city).',
      ],
    },

    { type: 'h2', text: 'Обсудите ситуацию с местным агентом' },
    {
      type: 'p',
      text: 'Покрытие зависит от полиса, его лимитов и исключений. Прочитайте договор и обсудите свой бассейн, спа или сетчатое ограждение с лицензированным агентом. M&K Agency в Florida City поможет разобраться в страховании жилья. Мы [говорим по-русски](/ru/russian-speaking-insurance-agent-miami). Звоните по телефону [(305) 859-3953](' +
        TEL +
        ') с понедельника по пятницу с 9:00 до 18:00 или [запросите расчёт онлайн](/ru/quote).',
    },
  ],
  faq: [
    {
      q: 'Нужен ли забор у каждого нового жилого бассейна во Флориде?',
      a: 'Нет. Статья 515.27 требует хотя бы одну из пяти мер: соответствующее ограждение, одобренное покрытие, сигнализацию выхода, самозакрывающиеся двери или сертифицированную сигнализацию бассейна.',
    },
    {
      q: 'Какой высоты должно быть ограждение бассейна во Флориде?',
      a: 'По статье 515.29 ограждение жилого бассейна должно быть высотой не менее 4 футов с внешней стороны, а калитки должны открываться наружу, сами закрываться и сами запираться. Местные нормы могут быть строже, поэтому проверьте правила для вашего адреса.',
    },
    {
      q: 'Покрывает ли страховка дома любую травму у бассейна автоматически?',
      a: 'Ни один полис не покрывает все события. После травмы другого человека обычно рассматривают личную ответственность и медицинские выплаты третьим лицам — в пределах лимитов, условий и исключений.',
    },
    {
      q: 'Когда сообщать агенту о бассейне или спа?',
      a: 'Сообщите до установки или сразу после окончания работ. DFS отмечает, что страховщики могут осматривать объект на предмет таких рисков, как бассейн, а лимиты стоит пересматривать каждый год и при изменениях на участке.',
    },
  ],
  sources: [
    { label: 'Статуты Флориды 515.25: определения (закон о безопасности жилых бассейнов)', url: S.s51525 },
    { label: 'Статуты Флориды 515.27: варианты защиты и санкции', url: S.s51527 },
    { label: 'Статуты Флориды 515.29: требования к ограждению бассейна', url: S.s51529 },
    { label: 'Статуты Флориды 515.33: сведения для покупателя', url: S.s51533 },
    { label: 'Статуты Флориды 515.37: исключения', url: S.s51537 },
    { label: 'Департамент здравоохранения Флориды: профилактика утоплений', url: S.doh },
    { label: 'DFS Флориды: обзор страхования жилья', url: S.dfsOverview },
    { label: 'DFS Флориды: руководство по страхованию жилья (PDF, на англ.)', url: S.dfsToolkit },
  ],
};

export const post: BlogPost = {
  slug: 'swimming-pool-safety-homeowners-insurance-florida',
  datePublished: '2026-12-24',
  translations: { en, es, ru },
};
