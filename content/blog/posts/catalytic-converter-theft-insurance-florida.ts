import type { BlogPost, PostTranslation } from '../types';

// New article 2026-12-28 (ET). Calendar exhausted; new uncovered topic (catalytic converter theft not covered on the site).
// Facts checked 2026-12-28 against official sources (raw copies in /workspace/daily1228/raw/):
// F.S. 860.142, 538.26(5)-(6), 316.2935, 627.7288, 626.9743(3)-(4), 627.745(1)(a) (2026, leg.state.fl.us);
// Florida DFS Personal Automobile Insurance Overview, Automobile Insurance Toolkit, Filing an Auto Claim (July 2024);
// U.S. EPA fact sheet on aftermarket catalytic converters; Irvine Police Department catalytic converter theft prevention page.
// No private insurer is named. No prices. No coverage promises.
const LEG = 'https://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=';
const S = {
  s860142: LEG + '0800-0899/0860/Sections/0860.142.html',
  s53826: LEG + '0500-0599/0538/Sections/0538.26.html',
  s3162935: LEG + '0300-0399/0316/Sections/0316.2935.html',
  s6277288: LEG + '0600-0699/0627/Sections/0627.7288.html',
  s6269743: LEG + '0600-0699/0626/Sections/0626.9743.html',
  s627745: LEG + '0600-0699/0627/Sections/0627.745.html',
  dfs: 'https://www.myfloridacfo.com/division/consumers/understanding-insurance/personal-automobile-insurance-overview',
  toolkit:
    'https://www.myfloridacfo.com/docs-sf/consumer-services-libraries/consumerservices-documents/understanding-coverage/consumer-guides/english---automobile-insurance-toolkit.pdf',
  claim:
    'https://www.myfloridacfo.com/docs-sf/consumer-services-libraries/consumerservices-documents/understanding-coverage/consumer-guides/filing-an-auto-claim_eng.pdf',
  epa: 'https://archive.epa.gov/region02/auto/web/pdf/catcvrts.pdf',
  irvine: 'https://irvinepd.gov/catalytic-converter-theft-prevention/',
};
const TEL = 'tel:+13058593953';

const en: PostTranslation = {
  title:
    'Catalytic Converter Theft in Florida: How to Spot It, the State Law and Your Auto Insurance',
  metaTitle: 'Catalytic Converter Theft in Florida and Insurance | M&K Agency',
  description:
    'Catalytic converter stolen in Florida? Signs to look for, the state antitheft law, how to report it, and how comprehensive auto coverage handles the claim.',
  excerpt:
    'A sudden roar from the exhaust can mean the catalytic converter was cut out overnight. Here is how to recognize the theft, what Florida law says, and which auto coverage usually applies.',
  ogAlt:
    'Flat illustration of a parked car on a Florida street at night with a streetlight, a detached catalytic converter on the pavement and a blue shield',
  category: 'Auto insurance',
  body: [
    {
      type: 'p',
      text: 'You start the car in the morning and the exhaust suddenly roars. If the catalytic converter was cut out overnight, it is a theft, and the first questions are what to do, whether the car is safe to drive, and whether insurance will pay. Here are the signs, Florida’s rules on stolen converters, and how a comprehensive claim usually works.',
    },

    { type: 'h2', text: 'Why thieves target catalytic converters' },
    {
      type: 'p',
      text: 'The catalytic converter is part of the exhaust system and reduces harmful gases before they leave the tailpipe. The U.S. Environmental Protection Agency (EPA) calls it the most important pollution control device on a vehicle ([EPA fact sheet on aftermarket converters](' +
        S.epa +
        ')). Converters contain precious metals such as platinum, rhodium and palladium, which is why stolen ones can be sold for scrap ([Irvine Police Department](' +
        S.irvine +
        ')).',
    },
    {
      type: 'p',
      text: 'The same police department lists several commonly targeted vehicles, including a hybrid and a pickup truck.',
    },

    { type: 'h2', text: 'How to tell if your converter was stolen' },
    {
      type: 'ul',
      items: [
        '**A loud rumbling or roaring** when you start the engine, which gets louder when you press the gas.',
        '**Rougher driving**, sometimes with sputtering as you change speed.',
        '**A gap under the car** where the converter connected two pieces of exhaust pipe, often with cut or damaged pipe ends.',
      ],
    },
    {
      type: 'p',
      text: 'Source: [Irvine PD](' +
        S.irvine +
        '). If you hear sawing or grinding near parked cars at night, or see a theft in progress, call 911.',
    },

    { type: 'h2', text: 'Florida’s Catalytic Converter Antitheft Act' },
    {
      type: 'p',
      text: 'Florida’s Catalytic Converter Antitheft Act dates from 2023 ([s. 860.142](' +
        S.s860142 +
        ')). Under it:',
    },
    {
      type: 'ul',
      items: [
        'Only a registered secondary metals recycler may knowingly purchase a **detached** catalytic converter (one removed from a vehicle).',
        'Knowingly possessing, buying, selling or installing a stolen converter, one removed from a stolen vehicle, or one with a removed, altered or defaced identification number is prohibited.',
        'No one may knowingly possess, purchase, sell or install a detached converter **without proof of ownership**, with exceptions for registered recyclers, salvage motor vehicle dealers and persons exempt under s. 538.22.',
        'A violation is a third-degree felony.',
      ],
    },
    {
      type: 'p',
      text: 'A secondary metals recycler may not buy a catalytic converter, or a nonferrous part of one, unless it is purchased as part of a motor vehicle or the seller shows reasonable proof of ownership or authorization to sell ([s. 538.26(5)](' +
        S.s53826 +
        ')). A recycler must also hold a detached converter it bought for 10 business days.',
    },
    {
      type: 'p',
      text: 'For owners, the practical point is to keep receipts: save the invoice for a replacement converter and note any identifying number a shop engraves on it.',
    },

    { type: 'h2', text: 'Can you drive a car with a missing converter?' },
    {
      type: 'p',
      text: 'Florida prohibits operating a motor vehicle on public roads that has been tampered with. Tampering includes removing an air pollution control device installed by the manufacturer, unless it is replaced with a device equivalent in design and function ([s. 316.2935(1)(a), (2)](' +
        S.s3162935 +
        ')).',
    },
    {
      type: 'p',
      text: 'A car with a missing converter is also loud and drives rougher than usual, so have it towed or inspected rather than driving it while you arrange the claim.',
    },

    { type: 'h2', text: 'Does car insurance cover a stolen catalytic converter?' },
    {
      type: 'p',
      text: 'The Florida Department of Financial Services (DFS) says **comprehensive** coverage, sometimes called **other than collision**, covers damage to your insured vehicle from causes other than a collision, including fire, theft, windstorm, vandalism and flood ([DFS auto overview](' +
        S.dfs +
        ')). A converter cut out of your car is a theft of part of the vehicle, so comprehensive is the coverage to check.',
    },
    {
      type: 'p',
      text: 'Two points matter:',
    },
    {
      type: 'ul',
      items: [
        '**Liability-only policies.** Florida’s required coverages do not include comprehensive, so a policy with only personal injury protection and property damage liability does not cover theft damage to your own car. See [Florida minimum car insurance requirements](/en/blog/florida-minimum-car-insurance-requirements).',
        '**The deductible applies.** Florida law removes the deductible only for windshield damage under comprehensive coverage ([s. 627.7288](' +
          S.s6277288 +
          ')). A converter claim is subject to your comprehensive deductible.',
      ],
    },
    {
      type: 'p',
      text: 'Check your declarations page, or ask your agent whether comprehensive is listed and what deductible applies. Our guide to [comprehensive vs. collision](/en/blog/comprehensive-vs-collision-florida) explains the difference between the two.',
    },

    { type: 'h2', text: 'What to do after the theft' },
    {
      type: 'ol',
      items: [
        '**Report it to police.** Give the location, when you last saw the car intact, and any camera footage or witnesses, and ask for the report number.',
        '**Take photos** of the cut exhaust, the underside of the car and where it was parked.',
        '**Call your insurance company and your agent promptly.** DFS advises calling immediately and notes that payment may be denied if a loss is not reported in a timely manner ([DFS filing an auto claim](' +
          S.claim +
          ')).',
        '**Wait for inspection instructions before repairs.** The insurer may send an adjuster, ask for photos or request an estimate.',
        '**Choose your repair shop.** You may choose the repair shop, although insurers often have preferred shops ([DFS filing an auto claim](' +
          S.claim +
          ')).',
      ],
    },

    { type: 'h2', text: 'Replacement parts and repair quality' },
    {
      type: 'p',
      text: 'Under Florida law, an insurer may not require replacement parts that are not at least equivalent in kind and quality to the damaged parts in fit, appearance and performance ([s. 626.9743(4)](' +
        S.s6269743 +
        ')). If it requires a particular shop, it must restore the vehicle to its pre-loss condition at no extra cost beyond what the policy states ([s. 626.9743(3)](' +
        S.s6269743 +
        ')).',
    },
    {
      type: 'p',
      text: 'EPA also requires aftermarket converters to meet its standards, and a converter that meets them must be properly labeled ([EPA](' +
        S.epa +
        ')). Ask the shop which part it plans to install.',
    },

    { type: 'h2', text: 'Getting around while the car is being repaired' },
    {
      type: 'p',
      text: '**Rental reimbursement** is optional. It helps pay for a rental car when a covered loss creates the need, up to the limits on the policy, and many policies reimburse you after you submit receipts ([DFS auto toolkit](' +
        S.toolkit +
        ')). **Towing and labor** is also optional and covers emergency road service and towing up to the policy limits.',
    },

    { type: 'h2', text: 'If the claim is delayed or denied' },
    {
      type: 'p',
      text: 'Florida law does not set a timeframe for settling an auto claim, but DFS says 30 days is normally ample time ([DFS auto overview](' +
        S.dfs +
        ')). If a claim is denied, the insurer must give written notice. For a motor vehicle property damage claim, either party may demand mediation before litigation ([s. 627.745(1)(a)](' +
        S.s627745 +
        ')).',
    },

    { type: 'h2', text: 'Ways to make your car a harder target' },
    {
      type: 'ul',
      items: [
        'Park in a garage when possible, or in a well-lit area or one covered by surveillance cameras.',
        'Park close to a curb to make it harder to get under the vehicle.',
        'Ask your mechanic about engraving an identifying number, such as the license plate number, on the converter.',
        'Ask about alarms that activate on vibration and security shields or cages for the converter.',
      ],
    },
    {
      type: 'p',
      text: 'These tips come from police prevention guidance ([Irvine PD](' +
        S.irvine +
        ')).',
    },

    { type: 'h2', text: 'Work trucks and business vehicles' },
    {
      type: 'p',
      text: 'If a converter is stolen from a work truck or van, report it the same way and check whether the commercial auto policy includes comprehensive for that vehicle. See [work truck insurance in Florida](/en/work-truck-insurance-florida) and [stolen contractor tools](/en/blog/contractor-tools-stolen-work-truck-florida).',
    },

    { type: 'h2', text: 'Review your coverage before it happens' },
    {
      type: 'p',
      text: 'Coverage depends on the policy, its endorsements and exclusions. M&K Agency Inc, 33550 S Dixie Hwy Ste 102, Florida City, FL 33034, can review your auto policy with you. Call [(305) 859-3953](' +
        TEL +
        '), Monday to Friday 9 a.m. to 6 p.m. or Saturday by appointment, or [request a quote online](/en/quote). See also [stolen car claims in Florida](/en/blog/stolen-car-theft-claim-florida) and [car insurance in Florida City](/en/car-insurance-florida-city).',
    },
  ],
  faq: [
    {
      q: 'Does liability-only car insurance cover a stolen catalytic converter in Florida?',
      a: 'No. Theft damage to your own car falls under comprehensive, which is optional. The required coverages, personal injury protection and property damage liability, do not pay to repair your own vehicle.',
    },
    {
      q: 'Do I pay a deductible for a stolen catalytic converter?',
      a: 'If you have comprehensive coverage, the comprehensive deductible applies. Florida law waives the deductible only for windshield damage under comprehensive coverage.',
    },
    {
      q: 'Is it legal to drive in Florida without a catalytic converter?',
      a: 'Florida prohibits operating a motor vehicle on public roads that has been tampered with, and tampering includes removing a manufacturer-installed pollution control device unless it is replaced with an equivalent one. Have the car towed or inspected and the converter replaced.',
    },
  ],
  sources: [
    { label: 'Florida Statutes 860.142 (2026): Catalytic Converter Antitheft Act', url: S.s860142 },
    { label: 'Florida Statutes 538.26 (2026): secondary metals recyclers, prohibited practices', url: S.s53826 },
    { label: 'Florida Statutes 316.2935 (2026): air pollution control equipment, tampering prohibited', url: S.s3162935 },
    { label: 'Florida Statutes 627.7288 (2026): comprehensive deductible not applied to windshield glass', url: S.s6277288 },
    { label: 'Florida Statutes 626.9743 (2026): motor vehicle claim settlement practices', url: S.s6269743 },
    { label: 'Florida Statutes 627.745 (2026): mediation of motor vehicle claims', url: S.s627745 },
    { label: 'Florida DFS: Personal Automobile Insurance Overview', url: S.dfs },
    { label: 'Florida DFS: Automobile Insurance Toolkit (PDF)', url: S.toolkit },
    { label: 'Florida DFS: Filing an Auto Claim (PDF, July 2024)', url: S.claim },
    { label: 'U.S. EPA: What You Should Know About Using, Installing, or Buying Aftermarket Catalytic Converters (PDF)', url: S.epa },
    { label: 'Irvine Police Department: Catalytic Converter Theft Prevention', url: S.irvine },
  ],
};

const es: PostTranslation = {
  title:
    'Robo del convertidor catalítico en Florida: cómo detectarlo, la ley estatal y su seguro de auto',
  metaTitle: 'Robo del convertidor catalítico en Florida | M&K Agency',
  description:
    '¿Le robaron el convertidor catalítico en Florida? Señales para reconocerlo, la ley estatal, cómo reportarlo y cómo funciona el reclamo con comprehensive.',
  excerpt:
    'Un rugido repentino del escape puede significar que le cortaron el convertidor catalítico durante la noche. Cómo reconocer el robo, qué dice la ley y qué cobertura suele aplicar.',
  ogAlt:
    'Ilustración de un carro estacionado en una calle de Florida de noche junto a un poste de luz, un convertidor catalítico suelto en el pavimento y un escudo azul',
  category: 'Seguro de auto',
  body: [
    {
      type: 'p',
      text: 'Enciende el carro por la mañana y el escape ruge de repente. Si le cortaron el convertidor catalítico durante la noche, es un robo. Aquí explicamos qué hacer, qué dice la ley de Florida y cómo suele funcionar un reclamo con comprehensive.',
    },

    { type: 'h2', text: 'Por qué los ladrones buscan los convertidores catalíticos' },
    {
      type: 'p',
      text: 'El convertidor catalítico es parte del escape y reduce los gases nocivos. La Agencia de Protección Ambiental de EE. UU. (EPA) lo considera el dispositivo de control de contaminación más importante de un vehículo ([EPA](' +
        S.epa +
        ')). Los convertidores contienen metales preciosos como platino, rodio y paladio, por eso los robados se venden como chatarra ([Departamento de Policía de Irvine](' +
        S.irvine +
        ')).',
    },
    { type: 'h2', text: 'Cómo saber si le robaron el convertidor' },
    {
      type: 'ul',
      items: [
        '**Un rugido o estruendo fuerte** al encender el motor, que aumenta al pisar el acelerador.',
        '**El carro funciona de forma más irregular**, a veces con tirones.',
        '**Un espacio vacío debajo del carro**, donde estaba el convertidor, a menudo con los tubos cortados.',
      ],
    },
    {
      type: 'p',
      text: 'Fuente: [Irvine PD](' +
        S.irvine +
        '). Si de noche oye una sierra o un esmeril cerca de carros estacionados, o ve un robo en curso, llame al 911.',
    },

    { type: 'h2', text: 'La Ley contra el robo de convertidores catalíticos de Florida' },
    {
      type: 'p',
      text: 'Florida aprobó en 2023 la Ley contra el robo de convertidores catalíticos (Catalytic Converter Antitheft Act) ([s. 860.142](' +
        S.s860142 +
        ')). Según esta ley:',
    },
    {
      type: 'ul',
      items: [
        'Solo un reciclador de metales secundarios registrado puede comprar a sabiendas un convertidor **separado** (ya retirado de un vehículo).',
        'Nadie puede, a sabiendas, poseer, comprar, vender ni instalar un convertidor robado, uno sacado de un vehículo robado, ni uno con el número de identificación borrado, alterado o desfigurado.',
        'Tampoco se puede tener, comprar, vender ni instalar a sabiendas un convertidor separado **sin prueba de propiedad**, salvo recicladores registrados, concesionarios de salvamento y exentos según la s. 538.22.',
        'La infracción es un delito grave de tercer grado.',
      ],
    },
    {
      type: 'p',
      text: 'Un reciclador de metales secundarios tampoco puede comprar un convertidor catalítico, salvo como parte de un vehículo o si el vendedor presenta prueba razonable de propiedad o de autorización para venderlo ([s. 538.26(5)](' +
        S.s53826 +
        ')). El reciclador también debe guardar 10 días hábiles el convertidor separado que compró.',
    },
    {
      type: 'p',
      text: 'Guarde la factura del convertidor de reemplazo y anote cualquier número que el taller le grabe.',
    },

    { type: 'h2', text: '¿Se puede manejar un carro sin convertidor?' },
    {
      type: 'p',
      text: 'Florida prohíbe operar en vías públicas un vehículo con el equipo anticontaminación alterado, lo que incluye retirar un dispositivo instalado por el fabricante, salvo que se reemplace por uno equivalente en diseño y función ([s. 316.2935(1)(a), (2)](' +
        S.s3162935 +
        ')).',
    },
    {
      type: 'p',
      text: 'Además, un carro sin convertidor hace mucho ruido, así que conviene remolcarlo o llevarlo a revisar mientras organiza el reclamo.',
    },

    { type: 'h2', text: '¿El seguro de auto cubre el robo del convertidor catalítico?' },
    {
      type: 'p',
      text: 'El Departamento de Servicios Financieros de Florida (DFS) indica que la cobertura **comprehensive**, a veces llamada **other than collision**, cubre daños a su vehículo asegurado por causas distintas de un choque, como incendio, robo, vendaval, vandalismo e inundación ([resumen de seguro de auto del DFS](' +
        S.dfs +
        ')). Cortar el convertidor es robar una pieza del vehículo, así que revise si tiene comprehensive.',
    },
    {
      type: 'p',
      text: 'Hay dos puntos importantes:',
    },
    {
      type: 'ul',
      items: [
        '**Pólizas solo de responsabilidad.** Las coberturas que exige Florida no incluyen comprehensive, así que una póliza solo con protección contra lesiones personales (PIP) y responsabilidad por daños a la propiedad no cubre el robo de piezas de su carro. Vea [los requisitos mínimos del seguro de auto en Florida](/es/blog/florida-minimum-car-insurance-requirements).',
        '**Se aplica el deducible.** La ley de Florida elimina el deducible solo para daños al parabrisas bajo la cobertura comprehensive ([s. 627.7288](' +
          S.s6277288 +
          ')). Un reclamo por el convertidor está sujeto al deducible de su cobertura comprehensive.',
      ],
    },
    {
      type: 'p',
      text: 'Revise su página de declaraciones o pregunte a su agente si tiene comprehensive y qué deducible aplica; vea también [comprehensive y collision](/es/blog/comprehensive-vs-collision-florida).',
    },

    { type: 'h2', text: 'Qué hacer después del robo' },
    {
      type: 'ol',
      items: [
        '**Repórtelo a la policía.** Indique el lugar, cuándo vio el carro intacto por última vez y si hay grabaciones o testigos.',
        '**Tome fotos** del escape cortado, de la parte de abajo del carro y del lugar donde estaba.',
        '**Llame pronto a su aseguradora y a su agente.** El DFS recomienda llamar de inmediato, porque el pago puede negarse si la pérdida no se reporta a tiempo. ([DFS, cómo presentar un reclamo de auto](' +
          S.claim +
          ')).',
        '**Espere las instrucciones de inspección antes de reparar.** La aseguradora puede enviar un ajustador, pedir fotos o pedirle un estimado.',
        '**Elija su taller.** Usted puede escoger el taller, aunque las aseguradoras suelen tener talleres preferidos ([DFS, cómo presentar un reclamo de auto](' +
          S.claim +
          ')).',
      ],
    },

    { type: 'h2', text: 'Piezas de repuesto y calidad de la reparación' },
    {
      type: 'p',
      text: 'Según la ley de Florida, la aseguradora no puede exigir piezas de repuesto que no sean al menos equivalentes en tipo y calidad a las dañadas, en ajuste, apariencia y funcionamiento ([s. 626.9743(4)](' +
        S.s6269743 +
        ')). Si exige un taller específico, debe dejar el vehículo como estaba antes de la pérdida sin costo adicional, salvo lo que indique la póliza ([s. 626.9743(3)](' +
        S.s6269743 +
        ')).',
    },
    {
      type: 'p',
      text: 'La EPA también exige que los convertidores de posventa cumplan sus normas y estén debidamente etiquetados ([EPA](' +
        S.epa +
        ')). Pregunte qué pieza usarán.',
    },

    { type: 'h2', text: 'Cómo movilizarse mientras reparan el carro' },
    {
      type: 'p',
      text: 'El **reembolso de alquiler** (rental reimbursement) es opcional. Ayuda a pagar un carro rentado tras una pérdida cubierta, hasta los límites de la póliza; muchas pólizas reembolsan al presentar los recibos ([guía de seguro de auto del DFS](' +
        S.toolkit +
        ')). **Remolque y mano de obra** (towing and labor) también es opcional y cubre asistencia en carretera y remolque hasta los límites de la póliza.',
    },

    { type: 'h2', text: 'Si el reclamo se retrasa o lo niegan' },
    {
      type: 'p',
      text: 'La ley de Florida no fija un plazo para resolver un reclamo de auto, pero según el DFS 30 días suele ser suficiente ([resumen de seguro de auto del DFS](' +
        S.dfs +
        ')). Si niegan un reclamo, la aseguradora debe notificarlo por escrito. En reclamos por daños a la propiedad relacionados con un vehículo, cualquiera de las partes puede pedir mediación antes de demandar ([s. 627.745(1)(a)](' +
        S.s627745 +
        ')).',
    },

    { type: 'h2', text: 'Cómo hacer que su carro sea un blanco más difícil' },
    {
      type: 'ul',
      items: [
        'Estacione en un garaje cuando pueda, o en un lugar iluminado o con cámaras.',
        'Estacione cerca de la acera para dificultar el acceso por debajo.',
        'Pida a su mecánico que grabe en el convertidor un número, como el de la placa.',
        'Pregunte por alarmas que se activan con la vibración y por protectores para el convertidor.',
      ],
    },
    {
      type: 'p',
      text: 'Fuente: recomendaciones policiales ([Irvine PD](' +
        S.irvine +
        ')).',
    },

    { type: 'h2', text: 'Camiones y vehículos de trabajo' },
    {
      type: 'p',
      text: 'Si roban el convertidor de un camión o van de trabajo, repórtelo igual y revise si su póliza de auto comercial incluye comprehensive para ese vehículo. Vea [seguro para camiones de trabajo](/es/work-truck-insurance-florida) y [herramientas robadas a contratistas](/es/blog/contractor-tools-stolen-work-truck-florida).',
    },

    { type: 'h2', text: 'Revise su cobertura antes de que pase' },
    {
      type: 'p',
      text: 'La cobertura depende de la póliza, sus endosos y exclusiones. M&K Agency Inc, 33550 S Dixie Hwy Ste 102, Florida City, FL 33034, puede revisar su póliza de auto con usted. Llame al [(305) 859-3953](' +
        TEL +
        '), de lunes a viernes de 9 a.m. a 6 p.m. o el sábado con cita, o [solicite una cotización en línea](/es/quote). Vea también [carro robado en Florida](/es/blog/stolen-car-theft-claim-florida) y [seguro de auto en Florida City](/es/car-insurance-florida-city).',
    },
  ],
  faq: [
    {
      q: '¿Un seguro de auto solo de responsabilidad cubre el robo del convertidor catalítico en Florida?',
      a: 'No. El daño por robo a su propio carro corresponde a comprehensive, que es opcional. Las coberturas obligatorias, PIP y responsabilidad por daños a la propiedad, no pagan la reparación de su propio vehículo.',
    },
    {
      q: '¿Tengo que pagar deducible si me roban el convertidor catalítico?',
      a: 'Si tiene comprehensive, se aplica su deducible. La ley de Florida lo elimina solo para daños al parabrisas bajo comprehensive.',
    },
    {
      q: '¿Es legal manejar en Florida sin convertidor catalítico?',
      a: 'Florida prohíbe operar en vías públicas un vehículo con el equipo anticontaminación alterado, lo que incluye retirar un dispositivo del fabricante salvo que se reemplace por uno equivalente. Haga remolcar o revisar el carro y cambie el convertidor.',
    },
  ],
  sources: [
    { label: 'Estatutos de Florida 860.142 (2026): Ley contra el robo de convertidores catalíticos', url: S.s860142 },
    { label: 'Estatutos de Florida 538.26 (2026): recicladores de metales secundarios, prácticas prohibidas', url: S.s53826 },
    { label: 'Estatutos de Florida 316.2935 (2026): equipo de control de contaminación, alteración prohibida', url: S.s3162935 },
    { label: 'Estatutos de Florida 627.7288 (2026): el deducible de comprehensive no aplica al parabrisas', url: S.s6277288 },
    { label: 'Estatutos de Florida 626.9743 (2026): prácticas de liquidación de reclamos de vehículos', url: S.s6269743 },
    { label: 'Estatutos de Florida 627.745 (2026): mediación de reclamos de vehículos', url: S.s627745 },
    { label: 'DFS de Florida: resumen del seguro de auto personal (en inglés)', url: S.dfs },
    { label: 'DFS de Florida: guía de seguro de auto (PDF, en inglés)', url: S.toolkit },
    { label: 'DFS de Florida: cómo presentar un reclamo de auto (PDF, julio de 2024, en inglés)', url: S.claim },
    { label: 'EPA de EE. UU.: lo que debe saber sobre convertidores catalíticos de posventa (PDF, en inglés)', url: S.epa },
    { label: 'Departamento de Policía de Irvine: prevención del robo de convertidores catalíticos (en inglés)', url: S.irvine },
  ],
};

const ru: PostTranslation = {
  title:
    'Кража катализатора во Флориде: как её распознать, что говорит закон штата и как работает автостраховка',
  metaTitle: 'Кража катализатора во Флориде и страховка | M&K Agency',
  description:
    'Украли катализатор во Флориде? Признаки кражи, закон штата о катализаторах, как заявить о краже и как работает требование по покрытию comprehensive.',
  excerpt:
    'Внезапный рёв выхлопа может означать, что ночью с машины срезали катализатор. Как распознать кражу, что говорит закон Флориды и какое покрытие обычно применяется.',
  ogAlt:
    'Иллюстрация: припаркованная машина на улице Флориды ночью, фонарь, снятый катализатор на асфальте и синий щит',
  category: 'Автострахование',
  body: [
    {
      type: 'p',
      text: 'Вы заводите машину утром, и выхлоп вдруг начинает реветь. Если ночью с машины срезали катализатор, это кража, и сразу возникают вопросы: что делать, можно ли ехать на такой машине и оплатит ли страховка ремонт. В этой статье разберём признаки кражи, правила Флориды о краденых катализаторах и то, как обычно проходит требование по покрытию comprehensive.',
    },

    { type: 'h2', text: 'Почему воры охотятся за катализаторами' },
    {
      type: 'p',
      text: 'Каталитический нейтрализатор (катализатор) входит в выхлопную систему и снижает содержание вредных газов до того, как они выходят из выхлопной трубы. Агентство по охране окружающей среды США (EPA) называет его самым важным устройством контроля выбросов в автомобиле ([памятка EPA о катализаторах для замены](' +
        S.epa +
        ')). В катализаторах есть драгоценные металлы, такие как платина, родий и палладий, поэтому краденые катализаторы можно продать в металлолом ([полиция города Ирвайн](' +
        S.irvine +
        ')).',
    },
    {
      type: 'p',
      text: 'Та же полиция перечисляет несколько моделей, которые чаще становятся целью таких краж, в том числе гибридный автомобиль и пикап. Катализатор может пропасть с подъездной дорожки у дома, со стоянки многоквартирного дома или с парковки у работы.',
    },

    { type: 'h2', text: 'Как понять, что катализатор украли' },
    {
      type: 'ul',
      items: [
        '**Громкий гул или рёв** при запуске двигателя, который усиливается при нажатии на газ.',
        '**Машина работает менее ровно**, иногда с рывками при изменении скорости.',
        '**Пустое место под машиной** там, где катализатор соединял две части выхлопной трубы; часто видны срезанные или повреждённые концы трубы.',
      ],
    },
    {
      type: 'p',
      text: 'Эти признаки взяты со страницы полиции Ирвайна о профилактике краж ([полиция Ирвайна](' +
        S.irvine +
        ')). Если ночью вы слышите звук пилы или болгарки возле припаркованных машин или видите кражу, которая происходит прямо сейчас, звоните 911 и не приближайтесь к подозреваемым.',
    },

    { type: 'h2', text: 'Закон Флориды о защите катализаторов от кражи' },
    {
      type: 'p',
      text: 'В 2023 году Флорида приняла закон Catalytic Converter Antitheft Act ([ст. 860.142](' +
        S.s860142 +
        ')). Согласно ему:',
    },
    {
      type: 'ul',
      items: [
        'Заведомо покупать **снятый** катализатор, то есть катализатор, демонтированный с автомобиля, может только зарегистрированный переработчик вторичных металлов.',
        'Никто не вправе заведомо хранить, покупать, продавать или устанавливать краденый катализатор, катализатор, снятый с угнанной машины, а также новый или снятый катализатор, идентификационный номер которого удалён, изменён или повреждён.',
        'Никто не вправе заведомо хранить, покупать, продавать или устанавливать снятый катализатор **без подтверждения права собственности**, если это не зарегистрированный переработчик вторичных металлов, не дилер аварийных (salvage) автомобилей и не лицо, подпадающее под исключение по ст. 538.22.',
        'Нарушение является фелонией третьей степени.',
      ],
    },
    {
      type: 'p',
      text: 'Для переработчиков тоже есть ограничения. Переработчик вторичных металлов не может купить катализатор или его часть из цветного металла, если катализатор не продаётся вместе с автомобилем или продавец не представил разумное подтверждение права собственности либо полномочий на продажу ([ст. 538.26(5)](' +
        S.s53826 +
        ')). Купленный снятый катализатор переработчик должен хранить 10 рабочих дней, прежде чем переработать его или вывезти.',
    },
    {
      type: 'p',
      text: 'Для владельца практический вывод простой: храните чеки. Если вы меняете катализатор, сохраните счёт, а если мастер выгравировал на нём идентификационный номер, запишите этот номер.',
    },

    { type: 'h2', text: 'Можно ли ездить без катализатора?' },
    {
      type: 'p',
      text: 'Флорида запрещает эксплуатировать на дорогах общего пользования автомобиль, в котором нарушена система контроля выбросов. Таким нарушением считается снятие устройства контроля загрязнения, установленного производителем, если его не заменили устройством, равноценным по конструкции и функциям ([ст. 316.2935(1)(a), (2)](' +
        S.s3162935 +
        ')).',
    },
    {
      type: 'p',
      text: 'Помимо юридической стороны, машина без катализатора громко шумит и работает менее ровно. Безопаснее отбуксировать её или показать в автосервисе, чем ездить на ней, пока вы оформляете требование.',
    },

    { type: 'h2', text: 'Покрывает ли автостраховка кражу катализатора?' },
    {
      type: 'p',
      text: 'Департамент финансовых услуг Флориды (DFS) объясняет, что покрытие **comprehensive**, которое иногда называют **other than collision**, оплачивает ущерб застрахованному автомобилю от причин, не связанных со столкновением, включая пожар, кражу, ураганный ветер, вандализм и наводнение ([обзор автострахования DFS](' +
        S.dfs +
        ')). Если катализатор срезали с вашей машины, украдена часть автомобиля, поэтому искать нужно именно покрытие comprehensive.',
    },
    {
      type: 'p',
      text: 'Важны два момента:',
    },
    {
      type: 'ul',
      items: [
        '**Полисы только с ответственностью.** Обязательные покрытия Флориды не включают comprehensive. Если в полисе есть только защита от травм (PIP) и ответственность за ущерб имуществу, ущерб вашей собственной машине от кражи не покрывается. См. [минимальные требования к автостраховке во Флориде](/ru/blog/florida-minimum-car-insurance-requirements).',
        '**Франшиза применяется.** Закон Флориды отменяет франшизу только для повреждений лобового стекла по покрытию comprehensive ([ст. 627.7288](' +
          S.s6277288 +
          ')). К требованию о катализаторе применяется франшиза вашего покрытия comprehensive.',
      ],
    },
    {
      type: 'p',
      text: 'Покрытие зависит от полиса. Проверьте страницу деклараций или спросите агента, указано ли в полисе comprehensive и какая франшиза применяется. Разницу между двумя покрытиями объясняет наша статья [comprehensive и collision](/ru/blog/comprehensive-vs-collision-florida).',
    },

    { type: 'h2', text: 'Что делать после кражи' },
    {
      type: 'ol',
      items: [
        '**Заявите в полицию.** Укажите место, время, когда вы в последний раз видели машину целой, и любые записи камер или свидетелей. Попросите номер заявления.',
        '**Сфотографируйте** срезанный выхлоп, днище машины и место, где она стояла.',
        '**Как можно скорее позвоните страховщику и своему агенту.** DFS советует звонить сразу и отмечает, что в выплате могут отказать, если об убытке не сообщили своевременно. Прочитайте полис и разберитесь в своих обязанностях как страхователя ([DFS, как подать требование по автостраховке](' +
          S.claim +
          ')).',
        '**Дождитесь указаний об осмотре, прежде чем ремонтировать.** Страховщик может прислать оценщика, попросить фотографии или предложить получить смету.',
        '**Выберите автосервис.** Вы вправе сами выбрать сервис для ремонта, хотя у страховщиков часто есть рекомендованные мастерские ([DFS, как подать требование по автостраховке](' +
          S.claim +
          ')).',
      ],
    },

    { type: 'h2', text: 'Запасные части и качество ремонта' },
    {
      type: 'p',
      text: 'По закону Флориды страховщик не может требовать установки запасных частей, которые по посадке, внешнему виду и работе не равноценны по виду и качеству повреждённым частям до убытка ([ст. 626.9743(4)](' +
        S.s6269743 +
        ')). Если страховщик требует ремонтировать машину в определённом сервисе, он должен восстановить её до состояния перед убытком без дополнительных расходов, кроме предусмотренных полисом ([ст. 626.9743(3)](' +
        S.s6269743 +
        ')).',
    },
    {
      type: 'p',
      text: 'Для катализаторов на замену действуют и федеральные правила. EPA требует, чтобы катализаторы вторичного рынка соответствовали её стандартам, а соответствующий катализатор должен иметь надлежащую маркировку ([EPA](' +
        S.epa +
        ')). Спросите в сервисе, какую деталь собираются установить.',
    },

    { type: 'h2', text: 'Как передвигаться, пока машину ремонтируют' },
    {
      type: 'p',
      text: '**Возмещение аренды автомобиля** (rental reimbursement) — необязательное покрытие. Оно помогает оплатить аренду, когда необходимость в ней возникла из-за покрываемого убытка, в пределах лимитов полиса; многие полисы возмещают расходы после того, как вы представите чеки ([руководство DFS по автострахованию](' +
        S.toolkit +
        ')). **Буксировка и помощь на дороге** (towing and labor) тоже необязательны и покрывают экстренную помощь на месте и буксировку в пределах лимитов полиса.',
    },

    { type: 'h2', text: 'Если выплату задерживают или в ней отказали' },
    {
      type: 'p',
      text: 'Закон Флориды не устанавливает срок урегулирования требования по автостраховке, но DFS отмечает, что 30 дней обычно достаточно ([обзор автострахования DFS](' +
        S.dfs +
        ')). При отказе страховщик обязан уведомить об этом письменно. По требованию об ущербе имуществу, связанному с автомобилем, любая из сторон может потребовать медиацию до подачи иска ([ст. 627.745(1)(a)](' +
        S.s627745 +
        ')).',
    },

    { type: 'h2', text: 'Как сделать машину менее привлекательной для воров' },
    {
      type: 'ul',
      items: [
        'По возможности ставьте машину в гараж либо на хорошо освещённое место или под видеонаблюдение.',
        'Паркуйтесь близко к бордюру, чтобы под машину было труднее забраться.',
        'Спросите мастера, можно ли выгравировать на катализаторе идентификационный номер, например номерной знак.',
        'Узнайте о сигнализации, срабатывающей от вибрации, и о защитных экранах или решётках для катализатора.',
      ],
    },
    {
      type: 'p',
      text: 'Эти советы взяты из рекомендаций полиции по профилактике краж ([полиция Ирвайна](' +
        S.irvine +
        ')).',
    },

    { type: 'h2', text: 'Рабочие грузовики и служебные автомобили' },
    {
      type: 'p',
      text: 'Если катализатор украли с рабочего грузовика или фургона, заявите о краже так же и проверьте, включает ли полис коммерческого автострахования покрытие comprehensive для этой машины. См. [страхование рабочих грузовиков во Флориде](/ru/work-truck-insurance-florida) и [кражу инструментов у подрядчиков](/ru/blog/contractor-tools-stolen-work-truck-florida).',
    },

    { type: 'h2', text: 'Проверьте покрытие заранее' },
    {
      type: 'p',
      text: 'Покрытие зависит от полиса, его дополнений и исключений. M&K Agency Inc, 33550 S Dixie Hwy Ste 102, Florida City, FL 33034, может вместе с вами проверить автополис и объяснить, включены ли comprehensive, возмещение аренды и буксировка. Звоните [(305) 859-3953](' +
        TEL +
        '), с понедельника по пятницу с 9:00 до 18:00, в субботу по договорённости, или [запросите расчёт онлайн](/ru/quote). См. также [угон автомобиля во Флориде](/ru/blog/stolen-car-theft-claim-florida) и [автострахование во Florida City](/ru/car-insurance-florida-city). Если вам удобнее говорить по-русски, посмотрите страницу [русскоязычного страхового агента в Майами](/ru/russian-speaking-insurance-agent-miami).',
    },
  ],
  faq: [
    {
      q: 'Покрывает ли автостраховка только с ответственностью кражу катализатора во Флориде?',
      a: 'Нет. Ущерб вашей собственной машине от кражи относится к покрытию comprehensive, которое является необязательным. Обязательные покрытия Флориды — защита от травм (PIP) и ответственность за ущерб имуществу — не оплачивают ремонт вашего собственного автомобиля.',
    },
    {
      q: 'Нужно ли платить франшизу, если украли катализатор?',
      a: 'Если у вас есть покрытие comprehensive, применяется его франшиза. Закон Флориды отменяет франшизу только для повреждений лобового стекла по покрытию comprehensive.',
    },
    {
      q: 'Законно ли ездить во Флориде без катализатора?',
      a: 'Флорида запрещает эксплуатировать на дорогах общего пользования автомобиль с нарушенной системой контроля выбросов, а нарушением считается снятие устройства, установленного производителем, если его не заменили равноценным. Отбуксируйте машину или покажите её в сервисе и замените катализатор.',
    },
  ],
  sources: [
    { label: 'Статуты Флориды 860.142 (2026): закон о защите катализаторов от кражи', url: S.s860142 },
    { label: 'Статуты Флориды 538.26 (2026): переработчики вторичных металлов, запрещённые действия', url: S.s53826 },
    { label: 'Статуты Флориды 316.2935 (2026): оборудование контроля выбросов, запрет на вмешательство', url: S.s3162935 },
    { label: 'Статуты Флориды 627.7288 (2026): франшиза comprehensive не применяется к лобовому стеклу', url: S.s6277288 },
    { label: 'Статуты Флориды 626.9743 (2026): урегулирование требований по автострахованию', url: S.s6269743 },
    { label: 'Статуты Флориды 627.745 (2026): медиация автомобильных требований', url: S.s627745 },
    { label: 'DFS Флориды: обзор личного автострахования (на англ.)', url: S.dfs },
    { label: 'DFS Флориды: руководство по автострахованию (PDF, на англ.)', url: S.toolkit },
    { label: 'DFS Флориды: как подать требование по автостраховке (PDF, июль 2024, на англ.)', url: S.claim },
    { label: 'EPA США: что нужно знать о катализаторах вторичного рынка (PDF, на англ.)', url: S.epa },
    { label: 'Полиция города Ирвайн: профилактика краж катализаторов (на англ.)', url: S.irvine },
  ],
};

export const post: BlogPost = {
  slug: 'catalytic-converter-theft-insurance-florida',
  datePublished: '2026-12-28',
  translations: { en, es, ru },
};
