import type { BlogPost, PostTranslation } from '../types';

// New article 2026-12-27 (ET). Calendar exhausted; new uncovered topic (e-bikes/e-scooters not covered on the site).
// Facts checked 2026-12-27 against official sources (raw copies in /workspace/daily1227/raw/):
// F.S. 316.003(23),(41),(46),(48); 316.20655; 316.2128; 316.2065; 316.008(7)(a); 627.736; 627.732(3) (2026, leg.state.fl.us);
// Florida DFS Homeowners Insurance Toolkit and Automobile Insurance Toolkit; U.S. CPSC micromobility report (April 2026)
// and CPSC micromobility information center; Insurance Information Institute bicycle safety and insurance.
// No private insurer is named. No prices. No coverage promises.
const LEG = 'https://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=';
const S = {
  s316003: LEG + '0300-0399/0316/Sections/0316.003.html',
  s20655: LEG + '0300-0399/0316/Sections/0316.20655.html',
  s2128: LEG + '0300-0399/0316/Sections/0316.2128.html',
  s2065: LEG + '0300-0399/0316/Sections/0316.2065.html',
  s008: LEG + '0300-0399/0316/Sections/0316.008.html',
  s627736: LEG + '0600-0699/0627/Sections/0627.736.html',
  s627732: LEG + '0600-0699/0627/Sections/0627.732.html',
  dfsHo:
    'https://www.myfloridacfo.com/docs-sf/consumer-services-libraries/consumerservices-documents/understanding-coverage/consumer-guides/english---homeowners-insurance-toolkit.pdf',
  dfsAuto:
    'https://www.myfloridacfo.com/docs-sf/consumer-services-libraries/consumerservices-documents/understanding-coverage/consumer-guides/english---automobile-insurance-toolkit.pdf',
  cpscReport:
    'https://www.cpsc.gov/s3fs-public/Micromobility_Products-Related_Deaths_Injuries_and_Hazard_Patterns_2017-2024.pdf',
  cpscMicro: 'https://www.cpsc.gov/Safety-Education/Safety-Education-Centers/Micromobility-Information-Center',
  iii: 'https://www.iii.org/article/bicycle-safety-and-insurance',
};
const TEL = 'tel:+13058593953';
const en: PostTranslation = {
  title:
    'E-Bikes and Electric Scooters in Florida: Road Rules, Helmets, Battery Safety and Insurance',
  metaTitle: 'E-Bike and E-Scooter Rules in Florida | M&K Agency',
  description:
    'Got an e-bike or electric scooter for the holidays? Florida road rules, helmets and lights, local ordinances, battery fire safety and where insurance fits in.',
  excerpt:
    'Florida treats an electric bicycle much like a regular bicycle, and no license, registration or insurance is required to ride one. That does not answer who pays if a rider is hurt, hurts someone else, or the battery starts a fire.',
  ogAlt:
    'Flat illustration of an electric bicycle and an electric scooter on a sunny Florida path with a palm tree, a bicycle helmet and a blue shield',
  category: 'Auto and home insurance',
  body: [
    {
      type: 'p',
      text: 'The holidays are over, and many Florida garages now hold a new electric bicycle or scooter. An e-bike is treated much like a regular bicycle, and the state requires no license, registration or insurance to ride one. Whether a loss is covered depends on the policy.',
    },

    { type: 'h2', text: 'What counts as an electric bicycle in Florida' },
    {
      type: 'p',
      text: 'Florida defines an electric bicycle as a bicycle or tricycle with fully operable pedals, a seat or saddle, and an electric motor of less than 750 watts in one of three classes ([s. 316.003(23)](' +
        S.s316003 +
        ')):',
    },
    {
      type: 'ul',
      items: [
        '**Class 1:** pedal assist only, stopping at 20 mph.',
        '**Class 2:** the motor can propel the bike on its own, stopping at 20 mph.',
        '**Class 3:** pedal assist only, stopping at 28 mph.',
      ],
    },
    {
      type: 'p',
      text: 'Each e-bike must carry a permanent label with its class, top assisted speed and wattage, replaced if the motor is modified ([s. 316.20655(3)–(4)](' +
        S.s20655 +
        ')). A device without working pedals or faster than these limits may not be an electric bicycle. A motorized scooter is a motor-powered device on no more than three wheels, with or without a seat, not capable of more than 20 mph on level ground, and the term excludes electric bicycles ([s. 316.003(48)](' +
        S.s316003 +
        ')).',
    },

    { type: 'h2', text: 'No license, registration or insurance required by the state' },
    {
      type: 'p',
      text: 'An e-bike or its operator is not subject to Florida laws on financial responsibility, driver licenses, registration or titles ([s. 316.20655(2)](' +
        S.s20655 +
        ')). A motorized scooter or micromobility device need not meet the registration and insurance requirements of s. 320.02, and no driver license is needed ([s. 316.2128(2)–(3)](' +
        S.s2128 +
        ')). Still, a rider can be hit by a car, injure a pedestrian, or lose the bike to theft. That is when insurance questions come up.',
    },

    { type: 'h2', text: 'Road rules, helmets and lights' },
    {
      type: 'p',
      text: 'An e-bike and its rider have the rights and duties of a bicycle and its rider, including s. 316.2065 ([s. 316.20655(1)](' +
        S.s20655 +
        ')). Scooter and micromobility riders have them too, except a few seat and child-carrier rules ([s. 316.2128(1)](' +
        S.s2128 +
        ')).',
    },
    {
      type: 'ul',
      items: [
        '**Helmets under 16:** a rider or passenger under 16 must wear a properly fitted, fastened bicycle helmet meeting 16 C.F.R. part 1203 ([s. 316.2065(3)(d)](' +
          S.s2065 +
          ')).',
        '**Night lights:** between sunset and sunrise, a white front lamp visible from at least 500 feet and a red rear lamp and reflector visible from 600 feet are required ([s. 316.2065(7)](' +
          S.s2065 +
          ')).',
        '**Sidewalks:** a rider on a sidewalk or crosswalk must yield to pedestrians and give an audible signal before passing ([s. 316.2065(10)](' +
          S.s2065 +
          ')).',
        '**Where to ride:** e-bikes may go where bicycles are allowed, including streets, shoulders, bicycle lanes and multiuse paths ([s. 316.20655(7)](' +
          S.s20655 +
          ')).',
      ],
    },
    {
      type: 'p',
      text: 'In a 2024 U.S. Consumer Product Safety Commission (CPSC) study, 40 percent of injured e-bike riders wore a helmet, and 24 percent of e-bike injuries involved a motor vehicle ([CPSC micromobility report, April 2026](' +
        S.cpscReport +
        ')).',
    },

    { type: 'h2', text: 'Local rules can be stricter' },
    {
      type: 'p',
      text: 'Local governments may regulate e-bikes, scooters and micromobility devices on streets, highways and sidewalks ([s. 316.20655(1)](' +
        S.s20655 +
        '); [s. 316.2128(1)](' +
        S.s2128 +
        ')). A county or city may set minimum rider ages and require a government photo ID ([s. 316.20655(8)](' +
        S.s20655 +
        '); [s. 316.2128(7)](' +
        S.s2128 +
        ')). An ordinance allowing e-bikes or motorized scooters on sidewalks must limit them to 15 mph there ([s. 316.008(7)(a)](' +
        S.s008 +
        ')). Check your city or county rules before a teen rides to school.',
    },

    { type: 'h2', text: 'Lithium-ion battery fires at home' },
    {
      type: 'p',
      text: 'Most e-bikes and e-scooters use lithium-ion batteries, and charging is a known fire risk. CPSC staff counted 310 e-bike fatalities nationwide from 2017 through 2024; 19 were tied to lithium-ion battery fires, and in 7 of those deaths flames erupted while charging ([CPSC micromobility report, April 2026](' +
        S.cpscReport +
        ')). CPSC advises being present while charging, never charging while sleeping or away from home, using only the supplied or recommended charger, using only approved replacement batteries, and never using modified battery packs ([CPSC micromobility center](' +
        S.cpscMicro +
        ')).',
    },
    {
      type: 'p',
      text: 'Fire is a listed peril on typical homeowners policies in the Florida Department of Financial Services (DFS) homeowners toolkit ([DFS Homeowners Insurance Toolkit](' +
        S.dfsHo +
        ')). Whether a battery fire is covered depends on the cause, the policy form and its exclusions.',
    },

    { type: 'h2', text: 'Theft: is the e-bike part of your personal property?' },
    {
      type: 'p',
      text: 'DFS explains that homeowners property coverage helps pay for damage to home contents and other personal belongings of you or family members who live with you, caused by covered perils, and theft is listed on common homeowners forms ([DFS Homeowners Insurance Toolkit](' +
        S.dfsHo +
        ')). The Insurance Information Institute says bicycles are covered under the personal property section of standard homeowners and renters policies, subject to the deductible ([Triple-I](' +
        S.iii +
        ')).',
    },
    {
      type: 'p',
      text: 'An e-bike or scooter has a motor, so do not assume every policy treats it like a pedal bicycle. Ask whether yours covers it, including theft away from home, and whether any limit applies. Keep the receipt, photograph the serial number, and add it to your [home inventory](/en/blog/home-inventory-florida-insurance-claims).',
    },

    { type: 'h2', text: 'If a rider injures someone' },
    {
      type: 'p',
      text: 'Personal liability coverage protects against claims or lawsuits for bodily injury or property damage to others for which you are legally liable, and applies to you and family members who live with you. It does not cover liability from an automobile accident ([DFS Homeowners Insurance Toolkit](' +
        S.dfsHo +
        ')). Policies can still have exclusions, so ask how yours treats motorized devices. See also [umbrella insurance](/en/blog/umbrella-insurance-explained-florida).',
    },

    { type: 'h2', text: 'If a car hits an e-bike or scooter rider' },
    {
      type: 'p',
      text: 'Florida’s no-fault law requires personal injury protection (PIP) of $10,000 in medical and disability benefits. For the insured vehicle’s owner, PIP pays for accidental bodily injury in Florida while occupying a motor vehicle, or while not an occupant of a self-propelled vehicle if physical contact with a motor vehicle caused the injury ([s. 627.736(4)(e)1](' +
        S.s627736 +
        ')). For PIP, a motor vehicle has four or more wheels and is designed and required to be licensed for highway use ([s. 627.732(3)](' +
        S.s627732 +
        ')), so an e-bike or scooter is not itself a PIP vehicle. How the “not an occupant of a self-propelled vehicle” wording applies to a rider on a motorized device is a claim question; report the crash and ask.',
    },
    {
      type: 'p',
      text: 'PIP medical benefits require initial treatment within 14 days of the accident ([s. 627.736(1)(a)](' +
        S.s627736 +
        ')). DFS notes that optional Medical Payments coverage follows the named insured and resident relatives as a pedestrian or bicyclist ([DFS Automobile Insurance Toolkit](' +
        S.dfsAuto +
        ')). If the driver is uninsured or underinsured, [uninsured motorist coverage](/en/blog/uninsured-motorist-coverage-florida) may matter. See also [Florida minimum car insurance](/en/blog/florida-minimum-car-insurance-requirements) and [hit-and-run accidents](/en/blog/hit-and-run-car-accident-insurance-florida).',
    },

    { type: 'h2', text: 'A quick checklist' },
    {
      type: 'ul',
      items: [
        'Check the label for class, speed and wattage, and get helmets for riders under 16.',
        'Test the lights, and check local rules on age, ID, sidewalks and paths.',
        'Charge only where someone is present and awake.',
        'Save the receipt and serial number, and ask your agent how your policies treat the device.',
      ],
    },
    {
      type: 'p',
      text: 'Coverage depends on the policy, its endorsements and exclusions. M&K Agency Inc, 33550 S Dixie Hwy Ste 102, Florida City, FL 33034, can review your policies with you. Call [(305) 859-3953](' +
        TEL +
        '), Monday to Friday 9 a.m. to 6 p.m. or Saturday by appointment, or [request a quote online](/en/quote). See also [golf carts on Florida roads](/en/blog/golf-cart-rules-florida-public-roads) and [homeowners insurance in Florida City](/en/homeowners-insurance-florida-city).',
    },
  ],
  faq: [
    {
      q: 'Do I need a license or insurance to ride an e-bike in Florida?',
      a: 'No. Florida law says an electric bicycle or its operator is not subject to laws on financial responsibility, driver licenses, registration or titles. Local governments may still set minimum ages or require photo ID.',
    },
    {
      q: 'Do adults have to wear a helmet on an e-bike in Florida?',
      a: 'State law requires a helmet for a bicycle rider or passenger under 16, and e-bike riders have the duties of bicycle riders. CPSC recommends a bicycle helmet for everyone.',
    },
    {
      q: 'Does homeowners insurance cover a stolen e-bike?',
      a: 'Bicycles are generally covered under the personal property section of standard homeowners and renters policies, subject to the deductible. Because an e-bike has a motor, ask your agent whether your policy covers it and whether any limits apply.',
    },
  ],
  sources: [
    { label: 'Florida Statutes 316.003: definitions (electric bicycle, motorized scooter)', url: S.s316003 },
    { label: 'Florida Statutes 316.20655: electric bicycle regulations', url: S.s20655 },
    { label: 'Florida Statutes 316.2128: micromobility devices and motorized scooters', url: S.s2128 },
    { label: 'Florida Statutes 316.2065: bicycle regulations', url: S.s2065 },
    { label: 'Florida Statutes 316.008: powers of local authorities', url: S.s008 },
    { label: 'Florida Statutes 627.736: required personal injury protection benefits', url: S.s627736 },
    { label: 'Florida Statutes 627.732: definitions (motor vehicle for PIP)', url: S.s627732 },
    { label: 'Florida DFS: Homeowners Insurance Toolkit (PDF)', url: S.dfsHo },
    { label: 'Florida DFS: Automobile Insurance Toolkit (PDF)', url: S.dfsAuto },
    { label: 'U.S. CPSC: Micromobility Products-Related Deaths, Injuries, and Hazard Patterns, 2017–2024 (PDF)', url: S.cpscReport },
    { label: 'U.S. CPSC: Micromobility information center', url: S.cpscMicro },
    { label: 'Insurance Information Institute: Bicycle safety and insurance', url: S.iii },
  ],
};

const es: PostTranslation = {
  title:
    'Bicicletas y scooters eléctricos en Florida: reglas de tránsito, cascos, seguridad de la batería y seguro',
  metaTitle: 'Reglas para e-bikes y scooters en Florida | M&K Agency',
  description:
    '¿Recibió una e-bike o un scooter eléctrico en las fiestas? Reglas de Florida, casco y luces, ordenanzas locales, incendios de baterías y qué revisar del seguro.',
  excerpt:
    'Florida trata la bicicleta eléctrica casi como una bicicleta normal, y el estado no exige licencia, registro ni seguro para usarla. Eso no responde quién paga si el ciclista se lesiona, lesiona a otra persona o la batería provoca un incendio.',
  ogAlt:
    'Ilustración de una bicicleta eléctrica y un scooter eléctrico en un sendero soleado de Florida con una palmera, un casco de ciclista y un escudo azul',
  category: 'Seguro de auto y de vivienda',
  body: [
    {
      type: 'p',
      text: 'Tras las fiestas, muchos garajes de Florida estrenan bicicleta o scooter eléctrico. La e-bike se trata casi como una bicicleta común, y el estado no exige licencia, registro ni seguro para manejarla. Si un daño está cubierto depende de la póliza.',
    },

    { type: 'h2', text: 'Qué se considera una bicicleta eléctrica en Florida' },
    {
      type: 'p',
      text: 'Una bicicleta eléctrica es una bicicleta o triciclo con pedales funcionales, asiento y motor eléctrico de menos de 750 vatios, de una de tres clases ([s. 316.003(23)](' +
        S.s316003 +
        ')):',
    },
    {
      type: 'ul',
      items: [
        '**Clase 1:** asistencia solo al pedalear, hasta 20 mph.',
        '**Clase 2:** el motor puede impulsarla por sí solo, hasta 20 mph.',
        '**Clase 3:** asistencia solo al pedalear, hasta 28 mph.',
      ],
    },
    {
      type: 'p',
      text: 'Cada e-bike debe llevar una etiqueta permanente con clase, velocidad máxima asistida y potencia, y debe reemplazarse si se modifica el motor ([s. 316.20655(3)–(4)](' +
        S.s20655 +
        ')). Sin pedales funcionales o por encima de esos límites, quizá no sea una bicicleta eléctrica. El scooter motorizado es distinto: tiene motor, no más de tres ruedas, con o sin asiento, y no supera las 20 mph en terreno plano; no incluye bicicletas eléctricas ([s. 316.003(48)](' +
        S.s316003 +
        ')).',
    },

    { type: 'h2', text: 'El estado no exige licencia, registro ni seguro' },
    {
      type: 'p',
      text: 'Las e-bikes y sus usuarios no están sujetos a las leyes estatales sobre responsabilidad financiera, licencias, registro ni títulos ([s. 316.20655(2)](' +
        S.s20655 +
        ')). Los scooters motorizados y aparatos de micromovilidad tampoco necesitan el registro y seguro de la s. 320.02 ni licencia de conducir ([s. 316.2128(2)–(3)](' +
        S.s2128 +
        ')). Aun así, un ciclista puede ser atropellado, lesionar a un peatón o sufrir un robo, y ahí surgen las dudas sobre el seguro.',
    },

    { type: 'h2', text: 'Reglas de tránsito, cascos y luces' },
    {
      type: 'p',
      text: 'Las e-bikes tienen los derechos y deberes de las bicicletas, incluida la s. 316.2065 ([s. 316.20655(1)](' +
        S.s20655 +
        ')). Los scooters y aparatos de micromovilidad también, salvo algunas reglas de asientos ([s. 316.2128(1)](' +
        S.s2128 +
        ')).',
    },
    {
      type: 'ul',
      items: [
        '**Casco para menores de 16:** los menores de 16 años deben usar un casco de bicicleta ajustado y abrochado que cumpla la norma 16 C.F.R. parte 1203 ([s. 316.2065(3)(d)](' +
          S.s2065 +
          ')).',
        '**Luces de noche:** entre la puesta y la salida del sol se exige luz blanca delantera visible a 500 pies y luz roja trasera con reflector visibles a 600 pies ([s. 316.2065(7)](' +
          S.s2065 +
          ')).',
        '**Aceras:** en la acera o el cruce peatonal hay que ceder el paso a los peatones y avisar antes de rebasarlos ([s. 316.2065(10)](' +
          S.s2065 +
          ')).',
        '**Dónde circular:** donde se permiten bicicletas, incluidas calles, arcenes, ciclovías y senderos compartidos ([s. 316.20655(7)](' +
          S.s20655 +
          ')).',
      ],
    },
    {
      type: 'p',
      text: 'En un estudio de 2024 de la Comisión de Seguridad de Productos del Consumidor de EE. UU. (CPSC), el 40 por ciento de los lesionados en e-bike llevaba casco, y el 24 por ciento de las lesiones en e-bike tuvo que ver con un vehículo motorizado ([informe de micromovilidad de la CPSC, abril de 2026](' +
        S.cpscReport +
        ')).',
    },

    { type: 'h2', text: 'Las reglas locales pueden ser más estrictas' },
    {
      type: 'p',
      text: 'Los gobiernos locales pueden regular estos aparatos en calles, carreteras y aceras ([s. 316.20655(1)](' +
        S.s20655 +
        '); [s. 316.2128(1)](' +
        S.s2128 +
        ')). Un condado o ciudad puede fijar edades mínimas y exigir una identificación oficial con foto ([s. 316.20655(8)](' +
        S.s20655 +
        '); [s. 316.2128(7)](' +
        S.s2128 +
        ')). Una ordenanza que permita e-bikes o scooters motorizados en las aceras debe limitarlos allí a 15 mph ([s. 316.008(7)(a)](' +
        S.s008 +
        ')). Revise las reglas locales antes de que un adolescente vaya a la escuela en e-bike.',
    },

    { type: 'h2', text: 'Incendios por baterías de iones de litio en casa' },
    {
      type: 'p',
      text: 'La mayoría usa baterías de iones de litio, y cargarlas conlleva riesgo de incendio. La CPSC contabilizó 310 muertes relacionadas con e-bikes en EE. UU. entre 2017 y 2024; 19 se ligaron a incendios de estas baterías, y en 7 de esas muertes las llamas surgieron durante la carga ([informe de micromovilidad de la CPSC, abril de 2026](' +
        S.cpscReport +
        ')). La CPSC recomienda estar presente durante la carga, nunca mientras duerme o está fuera, usar solo el cargador incluido o recomendado y solo baterías de repuesto aprobadas, nunca modificadas ([centro de micromovilidad de la CPSC](' +
        S.cpscMicro +
        ')).',
    },
    {
      type: 'p',
      text: 'El incendio figura entre los riesgos cubiertos por las pólizas de vivienda típicas, según el Departamento de Servicios Financieros de Florida (DFS) ([guía de seguros de vivienda del DFS](' +
        S.dfsHo +
        ')). Si un incendio por batería está cubierto depende de la causa, del tipo de póliza y de sus exclusiones.',
    },

    { type: 'h2', text: 'Robo: ¿la e-bike forma parte de sus pertenencias aseguradas?' },
    {
      type: 'p',
      text: 'Según el DFS, la cobertura de propiedad ayuda a pagar daños al contenido de la casa y a otras pertenencias suyas o de familiares que viven con usted por riesgos cubiertos, y el robo figura entre ellos ([guía de seguros de vivienda del DFS](' +
        S.dfsHo +
        ')). El Insurance Information Institute indica que las bicicletas se cubren como propiedad personal en las pólizas estándar de vivienda e inquilinos, sujeto al deducible ([Triple-I](' +
        S.iii +
        ')).',
    },
    {
      type: 'p',
      text: 'Como la e-bike o el scooter tiene motor, no dé por hecho que su póliza lo trata como una bicicleta de pedales. Pregunte si la suya lo cubre, también fuera de casa, y si hay límites. Guarde el recibo y el número de serie, y agréguelo a su [inventario del hogar](/es/blog/home-inventory-florida-insurance-claims).',
    },

    { type: 'h2', text: 'Si quien maneja lesiona a otra persona' },
    {
      type: 'p',
      text: 'La responsabilidad civil personal protege ante reclamos o demandas por lesiones o daños a otros por los que usted es legalmente responsable, y cubre a usted y a sus familiares residentes. No cubre la responsabilidad derivada de un accidente de automóvil ([guía de seguros de vivienda del DFS](' +
        S.dfsHo +
        ')). Aun así, pregunte si su póliza excluye aparatos motorizados. Vea también el [seguro umbrella](/es/blog/umbrella-insurance-explained-florida).',
    },

    { type: 'h2', text: 'Si un carro atropella a quien va en e-bike o scooter' },
    {
      type: 'p',
      text: 'La ley no-fault de Florida exige protección contra lesiones personales (PIP) de $10,000. Para el dueño del vehículo asegurado, el PIP paga lesiones accidentales en Florida mientras ocupa un vehículo motorizado o, si no es ocupante de un vehículo autopropulsado, cuando la lesión se debe al contacto físico con un vehículo motorizado ([s. 627.736(4)(e)1](' +
        S.s627736 +
        ')). Para el PIP, un vehículo motorizado tiene cuatro o más ruedas y debe tener licencia para circular ([s. 627.732(3)](' +
        S.s627732 +
        ')), así que la e-bike o el scooter no lo es. Cómo aplica esa frase a quien va en un aparato motorizado es cuestión del reclamo; reporte el accidente y pregunte.',
    },
    {
      type: 'p',
      text: 'Los beneficios médicos del PIP exigen atención inicial dentro de los 14 días posteriores al accidente ([s. 627.736(1)(a)](' +
        S.s627736 +
        ')). Según el DFS, la cobertura opcional de pagos médicos (Medical Payments) acompaña al asegurado y a sus familiares residentes como peatones o ciclistas ([guía de seguros de auto del DFS](' +
        S.dfsAuto +
        ')). Si el conductor no tiene seguro suficiente, puede importar la [cobertura de motorista sin seguro](/es/blog/uninsured-motorist-coverage-florida). Vea también los [accidentes con fuga](/es/blog/hit-and-run-car-accident-insurance-florida).',
    },

    { type: 'h2', text: 'Lista rápida' },
    {
      type: 'ul',
      items: [
        'Revise la etiqueta y consiga cascos para los menores de 16.',
        'Pruebe las luces y revise las reglas locales.',
        'Cargue el aparato solo donde haya alguien presente y despierto.',
        'Guarde el recibo y el número de serie, y consulte a su agente sobre sus pólizas.',
      ],
    },
    {
      type: 'p',
      text: 'La cobertura depende de la póliza, sus endosos y sus exclusiones. M&K Agency Inc, 33550 S Dixie Hwy Ste 102, Florida City, FL 33034, puede revisar sus pólizas. Llame al [(305) 859-3953](' +
        TEL +
        '), de lunes a viernes de 9 a. m. a 6 p. m. o los sábados con cita, o [pida una cotización en línea](/es/quote). Vea también el [seguro de vivienda en Florida City](/es/homeowners-insurance-florida-city) y los [carritos de golf en Florida](/es/blog/golf-cart-rules-florida-public-roads).',
    },
  ],
  faq: [
    {
      q: '¿Necesito licencia o seguro para manejar una e-bike en Florida?',
      a: 'No. La ley estatal no sujeta a la e-bike ni a quien la maneja a las normas de responsabilidad financiera, licencias, registro ni títulos. Los gobiernos locales sí pueden fijar edades mínimas o exigir identificación con foto.',
    },
    {
      q: '¿Los adultos deben usar casco en una e-bike en Florida?',
      a: 'La ley estatal exige casco a los menores de 16 años, y la e-bike sigue las reglas de las bicicletas. La CPSC recomienda casco para todos.',
    },
    {
      q: '¿El seguro de vivienda cubre una e-bike robada?',
      a: 'Por lo general, las bicicletas se cubren como propiedad personal en las pólizas estándar de vivienda e inquilinos, sujeto al deducible. Como la e-bike tiene motor, pregunte a su agente si su póliza la cubre y con qué límites.',
    },
  ],
  sources: [
    { label: 'Estatutos de Florida 316.003: definiciones (bicicleta eléctrica, scooter motorizado)', url: S.s316003 },
    { label: 'Estatutos de Florida 316.20655: reglas para bicicletas eléctricas', url: S.s20655 },
    { label: 'Estatutos de Florida 316.2128: aparatos de micromovilidad y scooters motorizados', url: S.s2128 },
    { label: 'Estatutos de Florida 316.2065: reglas para bicicletas', url: S.s2065 },
    { label: 'Estatutos de Florida 316.008: facultades de las autoridades locales', url: S.s008 },
    { label: 'Estatutos de Florida 627.736: beneficios obligatorios de protección contra lesiones personales (PIP)', url: S.s627736 },
    { label: 'Estatutos de Florida 627.732: definiciones (vehículo motorizado para el PIP)', url: S.s627732 },
    { label: 'DFS de Florida: guía de seguros de vivienda (PDF, en inglés)', url: S.dfsHo },
    { label: 'DFS de Florida: guía de seguros de auto (PDF, en inglés)', url: S.dfsAuto },
    { label: 'CPSC de EE. UU.: muertes, lesiones y riesgos de productos de micromovilidad, 2017–2024 (PDF, en inglés)', url: S.cpscReport },
    { label: 'CPSC de EE. UU.: centro de información sobre micromovilidad (en inglés)', url: S.cpscMicro },
    { label: 'Insurance Information Institute: seguridad y seguro para bicicletas (en inglés)', url: S.iii },
  ],
};

const ru: PostTranslation = {
  title:
    'Электровелосипеды и электросамокаты во Флориде: правила дорожного движения, шлемы, безопасность аккумуляторов и страховка',
  metaTitle: 'Электровелосипеды и самокаты во Флориде: правила | M&K Agency',
  description:
    'Получили на праздники электровелосипед или самокат? Правила Флориды, шлемы и фары, местные постановления, пожары из-за аккумуляторов и вопросы к страховке.',
  excerpt:
    'Во Флориде электровелосипед приравнен почти к обычному велосипеду, и штат не требует прав, регистрации или страховки. Но это не отвечает на вопрос, кто платит, если ездок пострадал, травмировал другого человека или аккумулятор вызвал пожар.',
  ogAlt:
    'Иллюстрация: электровелосипед и электросамокат на солнечной дорожке во Флориде, пальма, велосипедный шлем и синий щит',
  category: 'Автострахование и страхование жилья',
  body: [
    {
      type: 'p',
      text: 'Праздники закончились, и во многих гаражах Флориды теперь стоит новый электровелосипед или электросамокат. До первой поездки полезно разобраться, как закон Флориды относится к таким устройствам, что могут регулировать местные власти и о чём спросить по поводу страховки. Электровелосипед приравнен почти к обычному велосипеду, и штат не требует для езды на нём прав, регистрации или страховки. Покроет ли полис ущерб, зависит от самого полиса.',
    },

    { type: 'h2', text: 'Что во Флориде считается электровелосипедом' },
    {
      type: 'p',
      text: 'Флорида определяет электровелосипед как велосипед или трёхколёсный велосипед с полностью работающими педалями, сиденьем или седлом и электромотором мощностью менее 750 Вт одного из трёх классов ([ст. 316.003(23)](' +
        S.s316003 +
        ')):',
    },
    {
      type: 'ul',
      items: [
        '**Класс 1:** мотор помогает только при вращении педалей и отключается на скорости 20 миль/ч.',
        '**Класс 2:** мотор может двигать велосипед сам и отключается на скорости 20 миль/ч.',
        '**Класс 3:** мотор помогает только при вращении педалей и отключается на скорости 28 миль/ч.',
      ],
    },
    {
      type: 'p',
      text: 'На каждом электровелосипеде должна быть постоянная табличка с классом, максимальной скоростью с помощью мотора и мощностью; при изменении мотора её нужно заменить ([ст. 316.20655(3)–(4)](' +
        S.s20655 +
        ')). Устройство без работающих педалей или быстрее этих пределов может не считаться электровелосипедом. Моторизованный самокат — устройство с мотором не более чем на трёх колёсах, с сиденьем или без него, не способное ехать быстрее 20 миль/ч по ровной поверхности; электровелосипеды в это понятие не входят ([ст. 316.003(48)](' +
        S.s316003 +
        ')).',
    },

    { type: 'h2', text: 'Штат не требует прав, регистрации и страховки' },
    {
      type: 'p',
      text: 'На электровелосипед и его ездока не распространяются законы Флориды о финансовой ответственности, водительских правах, регистрации и документах о праве собственности (title) ([ст. 316.20655(2)](' +
        S.s20655 +
        ')). Моторизованный самокат или средство микромобильности не обязано соответствовать требованиям регистрации и страхования по ст. 320.02, и водительские права не нужны ([ст. 316.2128(2)–(3)](' +
        S.s2128 +
        ')). Но ездока может сбить машина, он может травмировать пешехода или лишиться велосипеда из-за кражи. Тогда и возникают вопросы о страховке.',
    },

    { type: 'h2', text: 'Правила дорожного движения, шлемы и фары' },
    {
      type: 'p',
      text: 'Электровелосипед и его ездок имеют права и обязанности велосипеда и велосипедиста, включая ст. 316.2065 ([ст. 316.20655(1)](' +
        S.s20655 +
        ')). Ездоки на самокатах и средствах микромобильности тоже их имеют, кроме нескольких правил о сиденьях и детских креслах ([ст. 316.2128(1)](' +
        S.s2128 +
        ')).',
    },
    {
      type: 'ul',
      items: [
        '**Шлем до 16 лет:** велосипедист или пассажир младше 16 лет должен носить правильно подобранный и застёгнутый велосипедный шлем, соответствующий 16 C.F.R., часть 1203 ([ст. 316.2065(3)(d)](' +
          S.s2065 +
          ')).',
        '**Свет в тёмное время:** от заката до рассвета нужны белая передняя фара, видимая не менее чем с 500 футов, и красный задний фонарь с отражателем, видимые с 600 футов ([ст. 316.2065(7)](' +
          S.s2065 +
          ')).',
        '**Тротуары:** велосипедист на тротуаре или пешеходном переходе обязан уступать дорогу пешеходам и подавать звуковой сигнал перед обгоном ([ст. 316.2065(10)](' +
          S.s2065 +
          ')).',
        '**Где можно ездить:** на электровелосипедах можно ездить там, где разрешены велосипеды, включая улицы, обочины, велополосы и совмещённые дорожки ([ст. 316.20655(7)](' +
          S.s20655 +
          ')).',
      ],
    },
    {
      type: 'p',
      text: 'По данным исследования Комиссии США по безопасности потребительских товаров (CPSC) за 2024 год, шлем был на 40 процентах пострадавших ездоков электровелосипедов, а 24 процента травм на электровелосипедах были связаны с автомобилями ([отчёт CPSC о микромобильности, апрель 2026](' +
        S.cpscReport +
        ')).',
    },

    { type: 'h2', text: 'Местные правила могут быть строже' },
    {
      type: 'p',
      text: 'Местные власти могут регулировать электровелосипеды, самокаты и средства микромобильности на улицах, дорогах и тротуарах ([ст. 316.20655(1)](' +
        S.s20655 +
        '); [ст. 316.2128(1)](' +
        S.s2128 +
        ')). Округ или город может установить минимальный возраст ездоков и обязать иметь при себе государственное удостоверение с фотографией ([ст. 316.20655(8)](' +
        S.s20655 +
        '); [ст. 316.2128(7)](' +
        S.s2128 +
        ')). Постановление, разрешающее электровелосипеды или моторизованные самокаты на тротуарах, должно ограничивать их скорость там 15 милями в час ([ст. 316.008(7)(a)](' +
        S.s008 +
        ')). Проверьте правила своего города или округа, прежде чем подросток поедет в школу на электровелосипеде.',
    },

    { type: 'h2', text: 'Пожары из-за литий-ионных аккумуляторов дома' },
    {
      type: 'p',
      text: 'Большинство электровелосипедов и электросамокатов работают на литий-ионных аккумуляторах, и зарядка — известный риск пожара. Сотрудники CPSC насчитали по стране 310 смертей, связанных с электровелосипедами, за 2017–2024 годы; 19 из них связаны с пожарами литий-ионных аккумуляторов, и в 7 из этих случаев пламя вспыхнуло во время зарядки ([отчёт CPSC о микромобильности, апрель 2026](' +
        S.cpscReport +
        ')). CPSC советует находиться рядом во время зарядки, никогда не заряжать устройство во время сна или в отсутствие дома, использовать только зарядное устройство из комплекта или рекомендованное производителем, использовать только одобренные запасные аккумуляторы и никогда не использовать переделанные аккумуляторы ([раздел CPSC о микромобильности](' +
        S.cpscMicro +
        ')).',
    },
    {
      type: 'p',
      text: 'Пожар входит в перечень рисков типичных полисов страхования жилья по данным руководства Департамента финансовых услуг Флориды (DFS) по страхованию жилья ([руководство DFS по страхованию жилья](' +
        S.dfsHo +
        ')). Покрыт ли пожар из-за аккумулятора, зависит от причины, формы полиса и его исключений.',
    },

    { type: 'h2', text: 'Кража: входит ли электровелосипед в застрахованное имущество?' },
    {
      type: 'p',
      text: 'DFS объясняет, что имущественное покрытие полиса жилья помогает оплатить ущерб содержимому дома и другим личным вещам, принадлежащим вам или живущим с вами членам семьи, если ущерб вызван покрываемым риском, а кража входит в перечень рисков обычных полисов жилья ([руководство DFS по страхованию жилья](' +
        S.dfsHo +
        ')). По данным Insurance Information Institute, велосипеды покрываются разделом личного имущества стандартных полисов владельцев и арендаторов жилья с учётом франшизы ([Triple-I](' +
        S.iii +
        ')).',
    },
    {
      type: 'p',
      text: 'У электровелосипеда или самоката есть мотор, поэтому не стоит считать, что любой полис относится к нему как к обычному велосипеду. Спросите, покрывает ли его ваш полис, в том числе при краже вне дома, и есть ли лимиты. Сохраните чек, сфотографируйте серийный номер и добавьте устройство в [опись домашнего имущества](/ru/blog/home-inventory-florida-insurance-claims).',
    },

    { type: 'h2', text: 'Если ездок травмировал другого человека' },
    {
      type: 'p',
      text: 'Личная ответственность защищает от претензий или исков о телесных повреждениях или ущербе имуществу других лиц, за которые вы несёте юридическую ответственность, и распространяется на вас и живущих с вами членов семьи. Она не покрывает ответственность за автомобильную аварию ([руководство DFS по страхованию жилья](' +
        S.dfsHo +
        ')). Тем не менее в полисах бывают исключения, поэтому спросите, как ваш полис относится к моторизованным устройствам. См. также [зонтичную страховку (umbrella)](/ru/blog/umbrella-insurance-explained-florida).',
    },

    { type: 'h2', text: 'Если машина сбила ездока электровелосипеда или самоката' },
    {
      type: 'p',
      text: 'Закон Флориды о страховании без учёта вины (no-fault) требует покрытия личных травм (PIP) в размере $10,000 на медицинские расходы и выплаты по нетрудоспособности. Владельцу застрахованного автомобиля PIP оплачивает случайные телесные повреждения во Флориде, полученные в автомобиле, либо когда он не находился в самоходном транспортном средстве, если травма вызвана физическим контактом с автомобилем ([ст. 627.736(4)(e)1](' +
        S.s627736 +
        ')). Для PIP транспортным средством считается самоходное средство с четырьмя и более колёсами, предназначенное и обязанное быть зарегистрированным для движения по дорогам ([ст. 627.732(3)](' +
        S.s627732 +
        ')), поэтому сам электровелосипед или самокат не является транспортным средством для PIP. Как формулировка «не находился в самоходном транспортном средстве» применяется к ездоку на моторизованном устройстве — вопрос конкретного страхового случая; сообщите о ДТП и уточните.',
    },
    {
      type: 'p',
      text: 'Для медицинских выплат PIP первичная помощь должна быть оказана в течение 14 дней после ДТП ([ст. 627.736(1)(a)](' +
        S.s627736 +
        ')). DFS отмечает, что дополнительное покрытие медицинских платежей (Medical Payments) распространяется на основного застрахованного и живущих с ним родственников, когда они идут пешком или едут на велосипеде ([руководство DFS по автострахованию](' +
        S.dfsAuto +
        ')). Если у водителя нет страховки или её недостаточно, может иметь значение [покрытие на случай незастрахованного водителя (UM)](/ru/blog/uninsured-motorist-coverage-florida). См. также [минимальную автостраховку во Флориде](/ru/blog/florida-minimum-car-insurance-requirements) и [ДТП, с которых водитель скрылся](/ru/blog/hit-and-run-car-accident-insurance-florida).',
    },

    { type: 'h2', text: 'Короткий чек-лист' },
    {
      type: 'ul',
      items: [
        'Проверьте на табличке класс, скорость и мощность и купите шлемы ездокам младше 16 лет.',
        'Проверьте фары и местные правила о возрасте, удостоверении личности, тротуарах и дорожках.',
        'Заряжайте устройство только там, где кто-то находится рядом и не спит.',
        'Сохраните чек и серийный номер и спросите агента, как ваши полисы относятся к устройству.',
      ],
    },
    {
      type: 'p',
      text: 'Покрытие зависит от полиса, его дополнений и исключений. M&K Agency Inc, 33550 S Dixie Hwy Ste 102, Florida City, FL 33034, поможет проверить ваши полисы. Звоните по телефону [(305) 859-3953](' +
        TEL +
        ') с понедельника по пятницу с 9:00 до 18:00 или в субботу по договорённости либо [запросите расчёт онлайн](/ru/quote). См. также [гольф-кары на дорогах Флориды](/ru/blog/golf-cart-rules-florida-public-roads), [страхование жилья в Florida City](/ru/homeowners-insurance-florida-city) и страницу [русскоязычного страхового агента в Майами](/ru/russian-speaking-insurance-agent-miami).',
    },
  ],
  faq: [
    {
      q: 'Нужны ли права или страховка, чтобы ездить на электровелосипеде во Флориде?',
      a: 'Нет. Закон Флориды говорит, что на электровелосипед и его ездока не распространяются законы о финансовой ответственности, водительских правах, регистрации и документах о праве собственности. При этом местные власти могут установить минимальный возраст или обязать иметь при себе удостоверение с фотографией.',
    },
    {
      q: 'Должны ли взрослые носить шлем на электровелосипеде во Флориде?',
      a: 'Закон штата требует шлем для велосипедиста или пассажира младше 16 лет, а ездок электровелосипеда несёт обязанности велосипедиста. CPSC рекомендует велосипедный шлем всем.',
    },
    {
      q: 'Покроет ли страховка жилья украденный электровелосипед?',
      a: 'Обычно велосипеды покрываются разделом личного имущества стандартных полисов владельцев и арендаторов жилья с учётом франшизы. Поскольку у электровелосипеда есть мотор, спросите агента, покрывает ли его ваш полис и есть ли лимиты.',
    },
  ],
  sources: [
    { label: 'Статуты Флориды 316.003: определения (электровелосипед, моторизованный самокат)', url: S.s316003 },
    { label: 'Статуты Флориды 316.20655: правила для электровелосипедов', url: S.s20655 },
    { label: 'Статуты Флориды 316.2128: средства микромобильности и моторизованные самокаты', url: S.s2128 },
    { label: 'Статуты Флориды 316.2065: правила для велосипедов', url: S.s2065 },
    { label: 'Статуты Флориды 316.008: полномочия местных властей', url: S.s008 },
    { label: 'Статуты Флориды 627.736: обязательные выплаты PIP', url: S.s627736 },
    { label: 'Статуты Флориды 627.732: определения (транспортное средство для PIP)', url: S.s627732 },
    { label: 'DFS Флориды: руководство по страхованию жилья (PDF, на англ.)', url: S.dfsHo },
    { label: 'DFS Флориды: руководство по автострахованию (PDF, на англ.)', url: S.dfsAuto },
    { label: 'CPSC США: смерти, травмы и риски, связанные с микромобильностью, 2017–2024 (PDF, на англ.)', url: S.cpscReport },
    { label: 'CPSC США: информационный раздел о микромобильности (на англ.)', url: S.cpscMicro },
    { label: 'Insurance Information Institute: безопасность и страхование велосипедов (на англ.)', url: S.iii },
  ],
};


export const post: BlogPost = {
  slug: 'electric-bicycle-scooter-rules-insurance-florida',
  datePublished: '2026-12-27',
  translations: { en, es, ru },
};
