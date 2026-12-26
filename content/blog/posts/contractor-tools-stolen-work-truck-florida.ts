import type { BlogPost, PostTranslation } from '../types';

// New article 2026-12-26 (ET). Facts checked 2026-12-26 against official sources only:
// F.S. 812.014, 810.09, 810.02 and 624.607 (2026, leg.state.fl.us);
// Fla. Admin. Code R. 69O-167.022; NAIC Nationwide Marine Definition (Model Law 701);
// Florida DFS Small Business Owners' Insurance guide and Commercial Property Insurance Overview;
// U.S. SBA Get Business Insurance.
// No private insurer is named. No cost figures. No coverage promises.
const LEG = 'https://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=';
const S = {
  s812014: LEG + '0800-0899/0812/Sections/0812.014.html',
  s81009: LEG + '0800-0899/0810/Sections/0810.09.html',
  s81002: LEG + '0800-0899/0810/Sections/0810.02.html',
  s624607: LEG + '0600-0699/0624/Sections/0624.607.html',
  rule: 'https://flrules.org/gateway/ruleno.asp?id=69O-167.022',
  naic: 'https://content.naic.org/sites/default/files/model-law-701.pdf',
  dfsGuide:
    'https://myfloridacfo.com/docs-sf/consumer-services-libraries/consumerservices-documents/understanding-coverage/consumer-guides/small-business-guide.pdf',
  dfsProp: 'https://www.myfloridacfo.com/division/consumers/understanding-insurance/commercial-property-insurance',
  sba: 'https://www.sba.gov/business-guide/launch-your-business/get-business-insurance',
};
const TEL = 'tel:+13058593953';

const en: PostTranslation = {
  title:
    'Contractor Tools Stolen From a Work Truck, Van, or Jobsite in Florida: What Each Policy Actually Covers',
  metaTitle: 'Stolen Contractor Tools in Florida | M&K Agency',
  description:
    'Tools stolen from a Florida work truck, van, or jobsite: what commercial auto, liability, homeowners, and inland marine may cover, plus claim steps.',
  excerpt:
    'A smashed van window and an empty toolbox is not one insurance question. Commercial auto, general liability, homeowners, and inland marine each answer a different part of the loss.',
  ogAlt:
    'Flat illustration of a Florida work van with an open rear door, scattered tools, a police report clipboard, and a blue shield',
  category: 'Commercial insurance',
  body: [
    {
      type: 'p',
      text: 'You open the van at a Florida City or Homestead job and the tools are gone. Which policy, if any, was written for tools that travel with the crew? Commercial auto, general liability, homeowners, and inland marine each do a different job. Payment depends on your policy form, endorsements, and exclusions.',
    },
    {
      type: 'callout',
      title: 'In short',
      text: 'Commercial auto covers the vehicle and driving liability. General liability covers harm you cause others. Homeowners policies usually restrict business property. Tools that travel with the crew are what inland marine floaters describe.',
    },

    { type: 'h2', text: 'Florida theft, burglary, and construction-site posting rules' },
    {
      type: 'p',
      text: 'Under [s. 812.014](' +
        S.s812014 +
        '), theft is knowingly obtaining or using another person’s property with intent to deprive or appropriate it. Value sets the degree, with a construction-site exception:',
    },
    {
      type: 'ul',
      items: [
        '**Petit theft, second degree:** under $100 ([s. 812.014(3)(a)](' + S.s812014 + ')).',
        '**Petit theft, first degree:** $100 or more, but less than $750 ([s. 812.014(2)(f)](' + S.s812014 + ')).',
        '**Grand theft, third degree:** $750 or more, but less than $20,000 ([s. 812.014(2)(c)1–3](' +
          S.s812014 +
          ')), **or** property taken from a designated construction site posted under s. 810.09(2)(c) ([s. 812.014(2)(c)10](' +
          S.s812014 +
          ')).',
        '**Grand theft, second degree:** $20,000 or more, but less than $100,000 ([s. 812.014(2)(b)1](' + S.s812014 + ')).',
        '**Grand theft, first degree:** $100,000 or more ([s. 812.014(2)(a)1](' + S.s812014 + ')).',
      ],
    },
    {
      type: 'p',
      text: 'A parked work truck or van is a conveyance. Under [s. 810.02(1)(b) and (4)(b)](' +
        S.s81002 +
        '), entering an unoccupied conveyance with intent to commit an offense therein is burglary of an unoccupied conveyance, a third-degree felony when unarmed and without assault or battery. If the truck itself is taken, see [stolen car theft claims in Florida](/en/blog/stolen-car-theft-claim-florida).',
    },
    {
      type: 'p',
      text: '[Section 810.09(2)(c)](' +
        S.s81009 +
        ') makes trespass on a designated construction site a third-degree felony when posted with substantially this text: “THIS AREA IS A DESIGNATED CONSTRUCTION SITE, AND ANYONE WHO TRESPASSES ON THIS PROPERTY COMMITS A FELONY.” Sites greater than 1 acre must be legally posted. Sites of 1 acre or less may use a prominent sign, letters at least 2 inches high, placed where the construction permits are located. Theft from such a site is grand theft of the third degree. This is general information, not legal advice.',
    },

    { type: 'h2', text: 'Commercial auto: the truck, not the toolbox' },
    {
      type: 'p',
      text: 'The Florida Department of Financial Services (DFS) explains that commercial auto policies cover physical damage to the insured vehicle itself and liability from operating it. Using a personal vehicle for business purposes may not be covered ([DFS small-business guide](' +
        S.dfsGuide +
        ')). A pried van door is a commercial-auto question. Saws in the cargo area are a different property. Review [work truck insurance in Florida](/en/work-truck-insurance-florida), the [commercial auto renewal checklist](/en/blog/commercial-auto-renewal-checklist-florida), and when a [helper drives the work truck](/en/blog/work-truck-helper-driver-florida).',
    },

    { type: 'h2', text: 'General liability: claims by others, not your stolen tools' },
    {
      type: 'p',
      text: 'DFS describes commercial general liability (CGL) as coverage for third-party bodily injury and property damage claims arising from premises and operations — not the contractor’s own stolen tools ([DFS small-business guide](' +
        S.dfsGuide +
        ')). The [SBA](' +
        S.sba +
        ') likewise treats general liability as protection against bodily injury, property damage, and lawsuit costs. A stolen laser level is not a CGL claim. See the [general liability renewal checklist](/en/blog/general-liability-renewal-checklist-florida-trades) and [contractor insurance](/en/contractor-insurance-florida).',
    },

    { type: 'h2', text: 'Homeowners insurance and tools kept at home' },
    {
      type: 'p',
      text: 'DFS warns that a home-based or one-person business should not assume a homeowners policy covers business equipment at home. Most homeowners policies exclude or restrict business property and liability, and undisclosed home-based business activity can lead to claim denial ([DFS small-business guide](' +
        S.dfsGuide +
        ')). The SBA notes that a home-based business rider covers only a small amount of business equipment ([SBA](' +
        S.sba +
        ')). Tools stolen from a garage can fall outside the homeowners form. A [home inventory](/en/blog/home-inventory-florida-insurance-claims) helps prove ownership; it does not rewrite a business-property exclusion.',
    },

    { type: 'h2', text: 'Inland marine and tools-and-equipment floaters' },
    {
      type: 'p',
      text: '[Section 624.607](' +
        S.s624607 +
        ') defines marine insurance to include property in respect of risks of transit or transportation, including while awaiting shipment or during related storage. Inland marine insurance is defined as established by the general custom of the insurance business and promulgated by commission rule ([s. 624.607(3)](' +
        S.s624607 +
        ')). [Rule 69O-167.022](' +
        S.rule +
        ') implements that statute and sets the conditions under which marine and transportation policies, including inland marine, may cover property in Florida.',
    },
    {
      type: 'p',
      text: 'The [NAIC Nationwide Marine Definition (Model Law 701)](' +
        S.naic +
        ') classifies three commercial categories that matter here:',
    },
    {
      type: 'ul',
      items: [
        '**Mobile articles, machinery and equipment floaters** (F(10)): identified commercial property of a mobile nature, excluding highway motor vehicles, customarily used away from where usually kept — the category for contractors’ tools floaters.',
        '**Builders risks or installation risks** (F(9)): machinery, equipment, building materials, or supplies used while installing, building, renovating, or repairing at the jobsite, in transit, and in temporary storage.',
        '**Installment sales and leased property** (F(12)): leased or financed equipment, excluding highway motor vehicles, including in transit, until the seller’s or lessor’s interest ends.',
      ],
    },
    {
      type: 'p',
      text: 'DFS also notes that cargo and transportation insurance covers goods and products in transit, a different exposure from a crew’s working tools ([DFS small-business guide](' +
        S.dfsGuide +
        ')).',
    },

    { type: 'h2', text: 'Commercial property, a BOP, and financed equipment' },
    {
      type: 'p',
      text: 'Commercial property insurance covers business real and personal property. DFS distinguishes named-peril coverage from comprehensive, or all-peril, coverage, and Replacement Cost from Actual Cash Value ([DFS small-business guide](' +
        S.dfsGuide +
        ')). The [SBA](' +
        S.sba +
        ') describes commercial property as protection for company property and a Business Owner’s Policy (BOP) as a package of typical small-business coverages. Tools kept at a described shop are a commercial-property question. Tools that spend the day in a van often are not scheduled that way.',
    },
    {
      type: 'p',
      text: 'Commercial policies rely heavily on endorsements. Admitted insurers hold a FLOIR Certificate of Authority and participate in the Florida Insurance Guaranty Fund. Surplus lines insurers hold a Letter of Eligibility, have no guaranty-fund protection, and can use forms and exclusions that vary widely ([DFS commercial property overview](' +
        S.dfsProp +
        ')). If equipment is financed or leased, the lender or lessor often requires insurance and to be listed as “Loss Payee” ([DFS small-business guide](' +
        S.dfsGuide +
        ')).',
    },

    { type: 'h2', text: 'How to document the loss and file a claim' },
    {
      type: 'ol',
      items: [
        '**Call law enforcement**, report the theft or vehicle burglary, and keep the report number.',
        '**Photograph the scene** before cleanup, including posted construction-site signs and remaining serial-number plates.',
        '**List every missing item** with brand, model, serial number, and receipt. DFS advises keeping copies of receipts needed to settle a claim in another location ([DFS commercial property overview](' +
          S.dfsProp +
          ')).',
        '**Separate the vehicle from the tools.** Report truck damage under auto coverage if it is on the declarations. Report missing tools under the property, homeowners, or inland marine form that schedules them.',
        '**Notify the insurer, your agent, and any Loss Payee.** Payment depends on the policy form, endorsements, and exclusions.',
      ],
    },

    { type: 'h2', text: 'Talk with a local agent' },
    {
      type: 'p',
      text: 'No article can say that a theft claim will be paid. Coverage depends on your policy form, endorsements, and exclusions. M&K Agency Inc, at 33550 S Dixie Hwy Ste 102, Florida City, FL 33034, can review how your truck, tools, and jobsite property are scheduled. See [commercial insurance in Florida City](/en/commercial-insurance-florida-city), call [(305) 859-3953](' +
        TEL +
        ') Monday through Friday, 9 a.m. to 6 p.m., or Saturday by appointment, or [request a quote online](/en/quote).',
    },
  ],
  faq: [
    {
      q: 'Does commercial auto insurance cover tools stolen from my work truck?',
      a: 'Commercial auto covers physical damage to the insured vehicle and liability from operating it. Tools are a separate property question. Coverage depends on your policy form, endorsements, and exclusions.',
    },
    {
      q: 'Does general liability pay if my tools are stolen from a jobsite?',
      a: 'No. Commercial general liability covers third-party bodily injury and property damage from premises and operations, not the contractor’s own stolen tools.',
    },
    {
      q: 'Will my homeowners policy cover contractor tools kept at home?',
      a: 'Do not assume that it will. Most homeowners policies restrict business property, and undisclosed home-based business activity can lead to claim denial.',
    },
    {
      q: 'What is an inland marine tools and equipment floater?',
      a: 'It covers identified commercial property of a mobile nature, excluding highway motor vehicles, customarily used away from where it is usually kept.',
    },
    {
      q: 'Does posting a construction site change the theft charge in Florida?',
      a: 'Yes. Theft from a designated construction site posted as provided in s. 810.09(2)(c) is grand theft of the third degree under s. 812.014(2)(c)10.',
    },
  ],
  sources: [
    { label: 'Florida Statutes 812.014: Theft', url: S.s812014 },
    { label: 'Florida Statutes 810.09: Trespass on property other than structure or conveyance', url: S.s81009 },
    { label: 'Florida Statutes 810.02: Burglary', url: S.s81002 },
    { label: 'Florida Statutes 624.607: Marine and inland marine insurance defined', url: S.s624607 },
    {
      label: 'Florida Administrative Code Rule 69O-167.022: Conditions under which marine and/or transportation policies may cover',
      url: S.rule,
    },
    { label: 'NAIC Nationwide Marine Definition (Model Law 701, PDF)', url: S.naic },
    { label: 'Florida DFS: Small Business Owners’ Insurance — A Guide for Consumers (PDF)', url: S.dfsGuide },
    { label: 'Florida DFS: Commercial Property Insurance Overview', url: S.dfsProp },
    { label: 'U.S. Small Business Administration: Get business insurance', url: S.sba },
  ],
};

const es: PostTranslation = {
  title:
    'Herramientas de contratista robadas de una camioneta, van u obra en Florida: qué cubre cada póliza',
  metaTitle: 'Herramientas robadas en Florida | M&K Agency',
  description:
    'Robaron herramientas de la camioneta, van u obra en Florida: qué pueden cubrir el auto comercial, la responsabilidad civil, el seguro de casa e inland marine.',
  excerpt:
    'Una ventana rota y la caja de herramientas vacía no se resuelven con una sola póliza. El auto comercial, la responsabilidad civil, el seguro de casa e inland marine cubren partes distintas.',
  ogAlt:
    'Ilustración plana de una van de trabajo en Florida con la puerta trasera abierta, herramientas, un parte policial y un escudo azul',
  category: 'Seguro comercial',
  body: [
    {
      type: 'p',
      text: 'Abre la van en una obra y ya no están las herramientas. ¿Qué póliza, si alguna, cubre equipo que viaja con la cuadrilla? El auto comercial, la responsabilidad civil, el seguro de casa e inland marine cumplen funciones distintas. El pago depende del formulario, los endosos y las exclusiones.',
    },
    {
      type: 'callout',
      title: 'En resumen',
      text: 'El auto comercial cubre el vehículo y la responsabilidad al conducirlo. La responsabilidad civil cubre daños a terceros. El seguro de casa suele limitar bienes de negocio. Las herramientas que viajan con la cuadrilla son lo que describen los floaters de inland marine.',
    },

    { type: 'h2', text: 'Hurto, allanamiento y letreros en obras de Florida' },
    {
      type: 'p',
      text: 'Según la [sección 812.014](' +
        S.s812014 +
        '), hay hurto cuando alguien obtiene o usa a sabiendas bienes ajenos para privar a su dueño o apropiárselos. El valor fija el grado, con una excepción en obras:',
    },
    {
      type: 'ul',
      items: [
        '**Hurto menor de segundo grado:** menos de $100 ([s. 812.014(3)(a)](' + S.s812014 + ')).',
        '**Hurto menor de primer grado:** $100 o más, pero menos de $750 ([s. 812.014(2)(f)](' + S.s812014 + ')).',
        '**Hurto mayor de tercer grado:** $750 o más, pero menos de $20,000 ([s. 812.014(2)(c)1–3](' +
          S.s812014 +
          ')), **o** bienes de una obra designada con el letrero de la s. 810.09(2)(c) ([s. 812.014(2)(c)10](' +
          S.s812014 +
          ')).',
        '**Hurto mayor de segundo grado:** $20,000 o más, pero menos de $100,000 ([s. 812.014(2)(b)1](' + S.s812014 + ')).',
        '**Hurto mayor de primer grado:** $100,000 o más ([s. 812.014(2)(a)1](' + S.s812014 + ')).',
      ],
    },
    {
      type: 'p',
      text: 'Una van estacionada es un conveyance. Según la [sección 810.02(1)(b) y (4)(b)](' +
        S.s81002 +
        '), entrar a un conveyance desocupado para cometer un delito adentro es allanamiento (burglary), felonía de tercer grado si no hay arma, agresión ni lesiones. Si se llevan el vehículo, vea [reclamo por auto robado](/es/blog/stolen-car-theft-claim-florida).',
    },
    {
      type: 'p',
      text: 'La [sección 810.09(2)(c)](' +
        S.s81009 +
        ') convierte en felonía de tercer grado el ingreso indebido a una obra designada señalizada, en sustancia, así: “THIS AREA IS A DESIGNATED CONSTRUCTION SITE, AND ANYONE WHO TRESPASSES ON THIS PROPERTY COMMITS A FELONY.” Las obras de más de 1 acre deben estar legalmente señalizadas. Las de 1 acre o menos pueden usar un letrero visible, letras de al menos 2 pulgadas, donde están los permisos. El hurto ahí es hurto mayor de tercer grado. Información general, no asesoría legal.',
    },

    { type: 'h2', text: 'Auto comercial: el vehículo, no la caja de herramientas' },
    {
      type: 'p',
      text: 'El Departamento de Servicios Financieros de Florida (DFS) explica que el auto comercial cubre el daño al vehículo asegurado y la responsabilidad por operarlo. Usar un vehículo personal para el negocio puede no estar cubierto ([guía de DFS](' +
        S.dfsGuide +
        ')). Una puerta forzada es auto comercial. Las sierras en la caja son otro bien. Vea [camionetas de trabajo](/es/work-truck-insurance-florida), [renovación de auto comercial](/es/blog/commercial-auto-renewal-checklist-florida) y [ayudante al volante](/es/blog/work-truck-helper-driver-florida).',
    },

    { type: 'h2', text: 'Responsabilidad civil general: reclamos de terceros, no sus herramientas' },
    {
      type: 'p',
      text: 'DFS describe la responsabilidad civil general comercial (CGL) como cobertura de reclamos de terceros por lesiones y daños derivados de locales y operaciones, no de las herramientas robadas del contratista ([guía de DFS](' +
        S.dfsGuide +
        ')). La [SBA](' +
        S.sba +
        ') también trata la responsabilidad civil general como protección ante lesiones, daños y costos de defensa. Un nivel láser robado no es un reclamo de CGL. Vea la [renovación de responsabilidad civil](/es/blog/general-liability-renewal-checklist-florida-trades) y el [seguro para contratistas](/es/contractor-insurance-florida).',
    },

    { type: 'h2', text: 'Seguro de casa y herramientas guardadas en la vivienda' },
    {
      type: 'p',
      text: 'DFS advierte que un negocio en casa no debe asumir que la póliza de propietarios cubre el equipo de negocio. La mayoría excluyen o limitan esos bienes, y no declarar la actividad puede llevar a negar un reclamo ([guía de DFS](' +
        S.dfsGuide +
        ')). La [SBA](' +
        S.sba +
        ') indica que un anexo para negocio en casa cubre solo poco equipo. Un [inventario del hogar](/es/blog/home-inventory-florida-insurance-claims) ayuda a demostrar qué tenía; no reescribe esa exclusión.',
    },

    { type: 'h2', text: 'Inland marine y floaters de herramientas y equipo' },
    {
      type: 'p',
      text: 'La [sección 624.607](' +
        S.s624607 +
        ') incluye en el seguro marítimo bienes expuestos a riesgos de tránsito o transporte, incluso en espera de envío o en almacenamiento relacionado. El inland marine se define por la costumbre del seguro y la regla de la comisión ([s. 624.607(3)](' +
        S.s624607 +
        ')). La [regla 69O-167.022](' +
        S.rule +
        ') fija las condiciones en que esas pólizas, incluido inland marine, pueden cubrir bienes en Florida.',
    },
    {
      type: 'p',
      text: 'La [definición marina nacional de la NAIC (ley modelo 701)](' +
        S.naic +
        ') clasifica tres categorías comerciales que importan aquí:',
    },
    {
      type: 'ul',
      items: [
        '**Floaters de equipo móvil** (F(10)): bienes comerciales identificados de naturaleza móvil, excepto vehículos de carretera, usados fuera del lugar donde se guardan. Esa es la categoría de herramientas de contratistas.',
        '**Riesgos de constructores o instalación** (F(9)): maquinaria, equipo, materiales o suministros en la obra, en tránsito y en almacenamiento temporal.',
        '**Ventas a plazos y bienes arrendados** (F(12)): equipo arrendado o financiado, excepto vehículos de carretera, incluido en tránsito, hasta que termine el interés del vendedor o arrendador.',
      ],
    },
    {
      type: 'p',
      text: 'DFS también señala que el seguro de carga y transporte cubre bienes y productos en tránsito, un riesgo distinto de las herramientas de la cuadrilla ([guía de DFS](' +
        S.dfsGuide +
        ')).',
    },

    { type: 'h2', text: 'Propiedad comercial, un BOP y equipo financiado' },
    {
      type: 'p',
      text: 'El seguro de propiedad comercial cubre bienes del negocio. DFS distingue riesgos nombrados de cobertura amplia, y costo de reposición de valor real en efectivo ([guía de DFS](' +
        S.dfsGuide +
        ')). La [SBA](' +
        S.sba +
        ') describe la propiedad comercial como protección de bienes de la empresa y el Business Owner’s Policy (BOP) como un paquete de coberturas típicas. Lo que permanece en un taller descrito es propiedad comercial. Lo que pasa el día en la van a menudo no está programado así.',
    },
    {
      type: 'p',
      text: 'Las pólizas comerciales dependen de los endosos. Las admitidas tienen Certificado de Autoridad de FLOIR y participan en el Fondo de Garantía de Seguros de Florida. Las de surplus lines tienen Carta de Elegibilidad, no tienen esa protección y pueden usar formularios muy distintos ([resumen de DFS](' +
        S.dfsProp +
        ')). Si el equipo está financiado o arrendado, el prestamista suele exigir seguro y figurar como “Loss Payee” ([guía de DFS](' +
        S.dfsGuide +
        ')).',
    },

    { type: 'h2', text: 'Cómo documentar la pérdida y presentar el reclamo' },
    {
      type: 'ol',
      items: [
        '**Llame a la policía**, denuncie el hurto o el allanamiento y guarde el número de reporte.',
        '**Fotografíe la escena** antes de limpiar, incluidos letreros de obra y placas de número de serie.',
        '**Liste cada artículo faltante** con marca, modelo, número de serie y recibo. DFS recomienda guardar copias de recibos para liquidar un reclamo en otro lugar ([resumen de DFS](' +
          S.dfsProp +
          ')).',
        '**Separe el vehículo de las herramientas.** El daño de la van va a la póliza de auto si esa cobertura está en las declaraciones. Las herramientas van al formulario de propiedad, de casa o de inland marine que las liste.',
        '**Avise a la aseguradora, a su agente y a cualquier Loss Payee.** El pago depende del formulario, los endosos y las exclusiones.',
      ],
    },

    { type: 'h2', text: 'Hable con un agente local' },
    {
      type: 'p',
      text: 'Ningún artículo puede decir que un reclamo por hurto se pagará. La cobertura depende del formulario, los endosos y las exclusiones. M&K Agency Inc, en 33550 S Dixie Hwy Ste 102, Florida City, FL 33034, puede revisar cómo están programados su camioneta y sus herramientas. Vea [seguro comercial en Florida City](/es/commercial-insurance-florida-city), llame al [(305) 859-3953](' +
        TEL +
        ') de lunes a viernes, de 9 a. m. a 6 p. m., o los sábados con cita, o [solicite una cotización en línea](/es/quote).',
    },
  ],
  faq: [
    {
      q: '¿El seguro de auto comercial cubre herramientas robadas de mi camioneta de trabajo?',
      a: 'Cubre el daño físico al vehículo asegurado y la responsabilidad por operarlo. Las herramientas son un tema aparte. La cobertura depende del formulario, los endosos y las exclusiones.',
    },
    {
      q: '¿La responsabilidad civil general paga si me roban herramientas en la obra?',
      a: 'No. Cubre reclamos de terceros por lesiones y daños derivados de locales y operaciones, no las herramientas robadas del contratista.',
    },
    {
      q: '¿Mi póliza de casa cubre herramientas de contratista guardadas en la vivienda?',
      a: 'No lo dé por hecho. La mayoría limitan los bienes de negocio, y no declarar esa actividad puede llevar a que nieguen un reclamo.',
    },
    {
      q: '¿Qué es un floater inland marine de herramientas y equipo?',
      a: 'Cubre bienes comerciales identificados de naturaleza móvil, excepto vehículos de carretera, usados habitualmente fuera del lugar donde se guardan.',
    },
    {
      q: '¿Señalizar una obra cambia el cargo por hurto en Florida?',
      a: 'Sí. El hurto en una obra designada y señalizada según la s. 810.09(2)(c) es hurto mayor de tercer grado según la s. 812.014(2)(c)10.',
    },
  ],
  sources: [
    { label: 'Estatutos de Florida 812.014: hurto', url: S.s812014 },
    { label: 'Estatutos de Florida 810.09: ingreso indebido a propiedad que no es estructura ni conveyance', url: S.s81009 },
    { label: 'Estatutos de Florida 810.02: burglary', url: S.s81002 },
    { label: 'Estatutos de Florida 624.607: seguro marítimo e inland marine', url: S.s624607 },
    { label: 'Código Administrativo de Florida, regla 69O-167.022 (en inglés)', url: S.rule },
    { label: 'NAIC: definición marina nacional (ley modelo 701, PDF, en inglés)', url: S.naic },
    { label: 'DFS de Florida: guía de seguros para dueños de pequeños negocios (PDF, en inglés)', url: S.dfsGuide },
    { label: 'DFS de Florida: resumen del seguro de propiedad comercial', url: S.dfsProp },
    { label: 'SBA de EE. UU.: cómo obtener seguro de negocio', url: S.sba },
  ],
};

const ru: PostTranslation = {
  title:
    'Кража инструментов подрядчика из рабочего грузовика, фургона или со стройплощадки во Флориде: что на самом деле покрывает каждый полис',
  metaTitle: 'Кража инструментов подрядчика во Флориде | M&K Agency',
  description:
    'Украли инструменты из грузовика, фургона или со стройки во Флориде: что могут покрыть коммерческое авто, ответственность, страховка дома и inland marine.',
  excerpt:
    'Разбитое стекло фургона и пустой ящик с инструментами — это не один страховой вопрос. Коммерческое авто, общая ответственность, страховка жилья и inland marine закрывают разные части убытка.',
  ogAlt:
    'Плоская иллюстрация: рабочий фургон во Флориде с открытой задней дверью, инструменты, бланк заявления в полицию и синий щит',
  category: 'Страхование бизнеса',
  body: [
    {
      type: 'p',
      text: 'Вы открываете фургон на объекте в Florida City или Homestead — и пил и ручного инструмента уже нет. Практический вопрос в том, какой полис, если он есть, оформляли на инструмент, который ездит с бригадой. Коммерческое авто, общая ответственность, страхование жилья и inland marine решают разные задачи. Выплата зависит от формы полиса, эндорсментов и исключений.',
    },
    {
      type: 'callout',
      title: 'Коротко',
      text: 'Коммерческое авто покрывает застрахованный автомобиль и ответственность за его эксплуатацию. Общая ответственность — вред другим людям. Страхование жилья обычно ограничивает имущество бизнеса. Инструмент, который ездит из мастерской на объект, описывают полисы inland marine. Сверьте формулировки с лицензированным агентом.',
    },

    { type: 'h2', text: 'Кража, незаконное проникновение и таблички на стройплощадке' },
    {
      type: 'p',
      text: 'По [статье 812.014](' +
        S.s812014 +
        ') кража — это умышленное получение или использование чужого имущества с намерением лишить владельца этого имущества или присвоить его. Степень зависит от стоимости, с исключением для стройплощадок:',
    },
    {
      type: 'ul',
      items: [
        '**Мелкая кража второй степени:** менее $100 ([ст. 812.014(3)(a)](' + S.s812014 + ')).',
        '**Мелкая кража первой степени:** $100 или больше, но меньше $750 ([ст. 812.014(2)(f)](' + S.s812014 + ')).',
        '**Крупная кража третьей степени:** $750 или больше, но меньше $20 000 ([ст. 812.014(2)(c)1–3](' +
          S.s812014 +
          ')), **либо** имущество с обозначенной стройплощадки по ст. 810.09(2)(c) ([ст. 812.014(2)(c)10](' +
          S.s812014 +
          ')).',
        '**Крупная кража второй степени:** $20 000 или больше, но меньше $100 000 ([ст. 812.014(2)(b)1](' + S.s812014 + ')).',
        '**Крупная кража первой степени:** $100 000 или больше ([ст. 812.014(2)(a)1](' + S.s812014 + ')).',
      ],
    },
    {
      type: 'p',
      text: 'Припаркованный рабочий грузовик или фургон — это conveyance. По [статье 810.02(1)(b) и (4)(b)](' +
        S.s81002 +
        ') проникновение в незанятое conveyance с намерением совершить там правонарушение — незаконное проникновение (burglary), фелония третьей степени, если виновный не вооружён и нет нападения или побоев. Если угнали сам автомобиль, смотрите [страховой случай при угоне](/ru/blog/stolen-car-theft-claim-florida).',
    },
    {
      type: 'p',
      text: '[Статья 810.09(2)(c)](' +
        S.s81009 +
        ') делает незаконное проникновение на обозначенную стройплощадку фелонией третьей степени, если участок отмечен табличкой примерно такого содержания: “THIS AREA IS A DESIGNATED CONSTRUCTION SITE, AND ANYONE WHO TRESPASSES ON THIS PROPERTY COMMITS A FELONY.” Площадки больше 1 акра должны быть обозначены в установленном порядке. На участках 1 акр или меньше достаточно заметной таблички с буквами не менее 2 дюймов у разрешений на строительство. Кража с такой площадки — крупная кража третьей степени. Это общая информация, а не юридическая консультация.',
    },

    { type: 'h2', text: 'Коммерческое авто: грузовик, а не ящик с инструментом' },
    {
      type: 'p',
      text: 'Департамент финансовых услуг Флориды (DFS) поясняет: полис коммерческого авто покрывает физический ущерб самому застрахованному автомобилю и ответственность за его эксплуатацию. Использование личного автомобиля в деловых целях может не покрываться ([руководство DFS](' +
        S.dfsGuide +
        ')). Взломанная дверь фургона — вопрос коммерческого авто. Пилы в грузовом отсеке — другое имущество. Посмотрите [страхование рабочих грузовиков](/ru/work-truck-insurance-florida), [продление коммерческого авто](/ru/blog/commercial-auto-renewal-checklist-florida) и случай, когда [помощник садится за руль](/ru/blog/work-truck-helper-driver-florida).',
    },

    { type: 'h2', text: 'Общая ответственность: претензии других людей, а не ваш инструмент' },
    {
      type: 'p',
      text: 'DFS описывает коммерческую общую ответственность (CGL) как покрытие претензий третьих лиц о телесных повреждениях и ущербе имуществу, связанных с помещением и деятельностью бизнеса, а не собственного украденного инструмента подрядчика ([руководство DFS](' +
        S.dfsGuide +
        ')). Администрация малого бизнеса США (SBA) описывает общую ответственность как защиту от потерь из-за травм, ущерба имуществу и судебных расходов ([SBA](' +
        S.sba +
        ')). Если пострадал посетитель, отвечать может CGL. Если пропал лазерный уровень, CGL — не тот полис. Смотрите [продление общей ответственности](/ru/blog/general-liability-renewal-checklist-florida-trades) и [страхование подрядчиков](/ru/contractor-insurance-florida).',
    },

    { type: 'h2', text: 'Страхование жилья и инструмент, который хранится дома' },
    {
      type: 'p',
      text: 'DFS предупреждает: бизнесу на дому или из одного человека не стоит считать, что полис страхования жилья покрывает деловое оборудование. Большинство таких полисов исключают или ограничивают имущество и ответственность бизнеса, а незаявленная работа на дому может привести к отказу в выплате ([руководство DFS](' +
        S.dfsGuide +
        ')). SBA отмечает, что райдер для домашнего бизнеса покрывает лишь небольшой объём делового оборудования ([SBA](' +
        S.sba +
        ')). Инструмент из гаража может оказаться вне формы. [Домашний инвентарь](/ru/blog/home-inventory-florida-insurance-claims) помогает доказать владение, но не отменяет исключение для имущества бизнеса.',
    },

    { type: 'h2', text: 'Inland marine и полисы на инструменты и оборудование' },
    {
      type: 'p',
      text: '[Статья 624.607](' +
        S.s624607 +
        ') относит к морскому страхованию имущество в связи с рисками перевозки, в том числе пока груз ожидает отправки или находится на связанном хранении. Inland marine определяется обычаем страхового дела и правилом комиссии ([ст. 624.607(3)](' +
        S.s624607 +
        ')). [Правило 69O-167.022](' +
        S.rule +
        ') реализует эту статью и устанавливает условия, при которых морские и транспортные полисы, включая inland marine, могут покрывать имущество во Флориде.',
    },
    {
      type: 'p',
      text: '[Общенациональное морское определение NAIC (модельный закон 701)](' +
        S.naic +
        ') выделяет три коммерческие категории, важные для подрядчиков:',
    },
    {
      type: 'ul',
      items: [
        '**Полисы на мобильные предметы, машины и оборудование** (F(10)): идентифицированное коммерческое имущество мобильного характера, кроме дорожных автотранспортных средств, которое обычно используют вне места хранения. Это категория для страхования инструментов подрядчиков.',
        '**Строительные или монтажные риски** (F(9)): машины, оборудование, стройматериалы или расходники при монтаже, строительстве, ремонте на объекте, в пути и на временном хранении.',
        '**Продажа в рассрочку и арендованное имущество** (F(12)): арендованное или финансируемое оборудование, кроме дорожных автотранспортных средств, включая перевозку, до конца интереса продавца или арендодателя.',
      ],
    },
    {
      type: 'p',
      text: 'DFS также указывает, что страхование грузов и перевозок покрывает товары и продукцию в пути — иной риск, чем рабочий инструмент бригады ([руководство DFS](' +
        S.dfsGuide +
        ')).',
    },

    { type: 'h2', text: 'Коммерческое имущество, BOP и финансируемое оборудование' },
    {
      type: 'p',
      text: 'Страхование коммерческого имущества покрывает недвижимое и движимое имущество бизнеса. DFS различает покрытие поименованных рисков и комплексное покрытие, а также восстановительную стоимость и фактическую денежную стоимость ([руководство DFS](' +
        S.dfsGuide +
        ')). SBA описывает коммерческое имущество как защиту от утраты имущества компании из-за пожара, дыма, ветра, града и вандализма, а Business Owner’s Policy (BOP) — как пакет типичных покрытий малого бизнеса ([SBA](' +
        S.sba +
        ')). Имущество в указанной в полисе мастерской — вопрос коммерческого имущества. Имущество, которое днём ездит в фургоне, часто так не расписано.',
    },
    {
      type: 'p',
      text: 'Коммерческие полисы сильно опираются на эндорсменты. Допущенные страховщики имеют сертификат полномочий FLOIR и участвуют во Florida Insurance Guaranty Fund. Страховщики surplus lines имеют письмо о соответствии требованиям, не защищены этим фондом, и их формы и исключения могут сильно отличаться ([обзор DFS](' +
        S.dfsProp +
        ')). Если оборудование финансируется или арендуется, кредитор или арендодатель часто требует страховку и указания себя как “Loss Payee” ([руководство DFS](' +
        S.dfsGuide +
        ')).',
    },

    { type: 'h2', text: 'Как зафиксировать убыток и подать заявление' },
    {
      type: 'ol',
      items: [
        '**Позвоните в полицию**, заявите о краже или взломе и сохраните номер заявления.',
        '**Сфотографируйте место** до уборки, включая таблички стройплощадки и серийные номера.',
        '**Составьте список пропавшего** с маркой, моделью, серийным номером и чеком. DFS советует хранить копии чеков для урегулирования в другом месте ([обзор DFS](' +
          S.dfsProp +
          ')).',
        '**Отделите автомобиль от инструмента.** Повреждение фургона заявляйте по полису авто, если покрытие есть в декларациях. Пропавший инструмент заявляйте по форме имущества, жилья или inland marine, где он указан.',
        '**Сообщите страховщику, агенту и любому Loss Payee.** Выплата зависит от формы полиса, эндорсментов и исключений.',
      ],
    },

    { type: 'h2', text: 'Поговорите с местным агентом' },
    {
      type: 'p',
      text: 'Ни одна статья не может сказать, что заявление о краже будет оплачено. Покрытие зависит от формы полиса, эндорсментов и исключений. M&K Agency Inc по адресу 33550 S Dixie Hwy Ste 102, Florida City, FL 33034 поможет проверить, как указаны ваш грузовик, инструмент и имущество на объекте. Смотрите [страхование бизнеса в Florida City](/ru/commercial-insurance-florida-city) и страницу [русскоязычного страхового агента в Майами](/ru/russian-speaking-insurance-agent-miami), позвоните по телефону [(305) 859-3953](' +
        TEL +
        ') с понедельника по пятницу с 9:00 до 18:00 или в субботу по договорённости либо [запросите расчёт онлайн](/ru/quote).',
    },
  ],
  faq: [
    {
      q: 'Покрывает ли коммерческое автострахование инструмент, украденный из рабочего грузовика?',
      a: 'Коммерческое авто покрывает ущерб застрахованному автомобилю и ответственность за его эксплуатацию. Инструмент — отдельный вопрос. Покрытие зависит от формы полиса, эндорсментов и исключений.',
    },
    {
      q: 'Заплатит ли общая ответственность, если инструмент украли со стройплощадки?',
      a: 'Нет. Коммерческая общая ответственность покрывает претензии третьих лиц о травмах и ущербе имуществу, связанные с помещением и деятельностью, а не собственный украденный инструмент подрядчика.',
    },
    {
      q: 'Покроет ли полис страхования жилья инструмент подрядчика, который хранится дома?',
      a: 'Не стоит на это рассчитывать. Большинство таких полисов ограничивают имущество бизнеса, а незаявленная работа на дому может привести к отказу в выплате.',
    },
    {
      q: 'Что такое полис inland marine на инструменты и оборудование?',
      a: 'Это покрытие идентифицированного коммерческого имущества мобильного характера, кроме дорожных автотранспортных средств, которое обычно используют вне места хранения.',
    },
    {
      q: 'Меняет ли табличка на стройплощадке квалификацию кражи во Флориде?',
      a: 'Да. Кража с обозначенной стройплощадки, отмеченной по правилам ст. 810.09(2)(c), является крупной кражей третьей степени по ст. 812.014(2)(c)10.',
    },
  ],
  sources: [
    { label: 'Статуты Флориды 812.014: кража', url: S.s812014 },
    { label: 'Статуты Флориды 810.09: незаконное проникновение на территорию, не являющуюся строением или conveyance', url: S.s81009 },
    { label: 'Статуты Флориды 810.02: незаконное проникновение (burglary)', url: S.s81002 },
    { label: 'Статуты Флориды 624.607: морское страхование и inland marine', url: S.s624607 },
    { label: 'Административный кодекс Флориды, правило 69O-167.022 (на англ.)', url: S.rule },
    { label: 'NAIC: общенациональное морское определение (модельный закон 701, PDF, на англ.)', url: S.naic },
    { label: 'DFS Флориды: руководство по страхованию для владельцев малого бизнеса (PDF, на англ.)', url: S.dfsGuide },
    { label: 'DFS Флориды: обзор страхования коммерческого имущества', url: S.dfsProp },
    { label: 'SBA США: как получить страхование бизнеса', url: S.sba },
  ],
};

export const post: BlogPost = {
  slug: 'contractor-tools-stolen-work-truck-florida',
  datePublished: '2026-12-26',
  translations: { en, es, ru },
};
