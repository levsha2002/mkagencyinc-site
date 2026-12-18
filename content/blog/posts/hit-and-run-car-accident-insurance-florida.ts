import type { BlogPost, PostTranslation } from '../types';

// New article 2026-12-18 (ET). Facts checked 2026-12-18 against official sources only:
// ss. 316.061, 316.062, 316.063, 316.027, 316.065, 316.066, 627.736 and 627.727 (2026);
// FLHSMV hit-and-run statistics and crash-report pages; Florida DFS personal auto overview.
// No private insurer is named. No premium figures.
const LEG = 'https://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=';
const S = {
  s061: LEG + '0300-0399/0316/Sections/0316.061.html',
  s062: LEG + '0300-0399/0316/Sections/0316.062.html',
  s063: LEG + '0300-0399/0316/Sections/0316.063.html',
  s027: LEG + '0300-0399/0316/Sections/0316.027.html',
  s065: LEG + '0300-0399/0316/Sections/0316.065.html',
  s066: LEG + '0300-0399/0316/Sections/0316.066.html',
  s736: LEG + '0600-0699/0627/Sections/0627.736.html',
  s727: LEG + '0600-0699/0627/Sections/0627.727.html',
  hitrun: 'https://www.flhsmv.gov/safety-center/driving-safety/hitrun/',
  crashReports: 'https://www.flhsmv.gov/traffic-crash-reports/',
  involved: 'https://www.flhsmv.gov/insurance/involved-in-a-crash/',
  dfs: 'https://www.myfloridacfo.com/division/consumers/understanding-insurance/personal-automobile-insurance-overview',
};
const TEL = 'tel:+13058593953';

const en: PostTranslation = {
  title: 'Hit-and-Run Accidents in Florida: What the Law Requires and Which Coverages Apply',
  metaTitle: 'Florida Hit-and-Run: Law and Coverage | M&K Agency',
  description:
    'In 2023 Florida recorded 104,273 hit-and-run crashes. What the law requires after one, and which auto coverages can apply if the other driver leaves.',
  excerpt:
    'PIP and uninsured motorist coverage pay for injuries, not for the car. Collision is what can repair the vehicle after a Florida hit-and-run, if the policy includes it.',
  ogAlt:
    'Silver sedan parked at dusk on a palm-lined Florida street, with a scrape on the rear bumper, as another car drives away under an orange sky',
  category: 'Auto insurance',
  body: [
    {
      type: 'p',
      text: 'A hit-and-run in Florida City, Homestead or elsewhere raises two questions: what the law required at the scene, and which part of your policy can help. PIP and uninsured motorist coverage pay for injuries. Repairing the car is collision, if you have it.',
    },
    {
      type: 'callout',
      title: 'The part most people get wrong',
      text: 'PIP does not repair the car. Uninsured motorist coverage does not either. **Collision** pays after another car hits yours, moving or parked, minus the deductible, up to actual cash value on a total loss. **Comprehensive** is theft, vandalism, flood, falling objects and animals, not that hit.',
    },

    { type: 'h2', text: 'How common hit-and-runs are in Florida' },
    {
      type: 'p',
      text:
        'FLHSMV says nearly 25 percent of Florida crashes are hit-and-runs. In 2023 there were **104,273** hit-and-run crashes, **86,987** of them property damage only. Those crashes killed **271** people and seriously injured **871**. Pedestrians (159) and bicyclists (47) were 76 percent of those killed. More than 81 percent of the deaths happened at dawn, dusk or night ([FLHSMV](' +
        S.hitrun +
        ')).',
    },

    { type: 'h2', text: 'If someone is with the vehicle' },
    {
      type: 'p',
      text:
        'If the crash only damages an attended vehicle or other property, [s. 316.061, F.S.](' +
        S.s061 +
        ') says stop immediately at the scene, or as close as possible, and stay until [s. 316.062](' +
        S.s062 +
        ') is done. Make every reasonable effort not to obstruct traffic. Leaving is a second-degree misdemeanor, and the court may order restitution. Section 316.062 requires a name, address and registration number, your license if asked, and reasonable help, including transport to medical care if needed or requested.',
    },

    { type: 'h2', text: 'If the car is parked and no one is there' },
    {
      type: 'p',
      text:
        '[Section 316.063](' +
        S.s063 +
        ') still requires an immediate stop after damage to an unattended vehicle or other property. Find the owner and give your name, address and registration number, or leave a secure written notice in a conspicuous place with those details. Either way, notify the nearest police authority without unnecessary delay. A note on the glass, with no call, does not finish the statute. Failure to comply is a second-degree misdemeanor.',
    },

    { type: 'h2', text: 'If someone is injured or killed' },
    {
      type: 'p',
      text:
        '[Section 316.027](' +
        S.s027 +
        '), the Aaron Cohen Life Protection Act, covers injury or death on public or private property. Willfully leaving the scene is a felony:',
    },
    {
      type: 'ul',
      items: [
        '**Injury** short of serious bodily injury is a third-degree felony.',
        '**Serious bodily injury** is a second-degree felony.',
        '**Death** is a first-degree felony, with a mandatory minimum of four years in prison.',
      ],
    },
    {
      type: 'p',
      text: 'The court must order restitution unless it states clear and compelling reasons not to. The license is revoked for three years under s. 322.28(4). Reinstatement requires a victim impact panel or a vulnerable-road-user driver improvement course.',
    },

    { type: 'h2', text: 'How the crash is reported' },
    {
      type: 'p',
      text:
        '[Section 316.065(1)](' +
        S.s065 +
        ') requires immediate notice to local police, the county sheriff or the Florida Highway Patrol when there is injury, death, or apparent damage of at least **$2,000**. Skipping that notice is a noncriminal, nonmoving traffic infraction. If an officer investigates, [s. 316.066](' +
        S.s066 +
        ') requires the long-form crash report, submitted within 10 days after the investigation, when there is a death, an injury or a complaint of pain; a violation of s. 316.061(1); DUI under s. 316.193; a vehicle that must be towed because it cannot be driven; or a commercial motor vehicle. FLHSMV says the report may take up to 10 days to appear.',
    },
    {
      type: 'p',
      text:
        'A copy from the Florida Crash Portal costs **$10** per report under s. 321.23, plus a **$2** fee, and the download lasts 48 hours ([Traffic Crash Reports](' +
        S.crashReports +
        ')). Minor crashes the police did not investigate can be self-reported. If the other driver is identified later, form **HSMV 83392** under s. 324.242(2) is how a person involved in the crash requests that driver insurance information ([Involved in a Crash](' +
        S.involved +
        ')).',
    },

    { type: 'h2', text: 'Which coverages can apply when the driver leaves' },

    { type: 'h3', text: 'Personal injury protection does not fix the car' },
    {
      type: 'p',
      text:
        '[Section 627.736](' +
        S.s736 +
        ') pays PIP benefits for injuries regardless of fault, not for the car. Medical benefits are **80 percent** of reasonable, medically necessary expenses if initial care is **within 14 days**: up to **$10,000** with an emergency medical condition, or **$2,500** without one. Lost-income benefits are **60 percent**. The death benefit is **$5,000**. As specified, benefits can extend to the named insured, resident relatives unless excluded, passengers, and pedestrians or cyclists who are struck.',
    },

    { type: 'h3', text: 'Uninsured motorist coverage is for injuries, too' },
    {
      type: 'p',
      text:
        '[Section 627.727](' +
        S.s727 +
        ') pays bodily injury, sickness, disease or death, not vehicle damage, when you are legally entitled to recover from the owner or operator of an uninsured motor vehicle. A hit-and-run can fall here when the at-fault driver is uninsured or unidentified, subject to the policy. With bodily injury liability, UM is included unless a named insured rejects it in writing. See [uninsured motorist coverage in Florida](/en/blog/uninsured-motorist-coverage-florida).',
    },

    { type: 'h3', text: 'Collision repairs the car. Comprehensive does not' },
    {
      type: 'p',
      text:
        'DFS describes **collision** as the coverage that pays to repair your vehicle when it collides with another vehicle or object, regardless of fault, up to actual cash value if the car is a total loss ([DFS](' +
        S.dfs +
        ')). That is what can pay a hit-and-run repair, whether you were driving or the car was parked, minus your deductible. How a total loss is valued is in [when a car is totaled in Florida](/en/blog/when-is-a-car-totaled-florida).',
    },
    {
      type: 'p',
      text: '**Comprehensive** (often other than collision) pays for theft, vandalism, flood, falling objects and animals. A hit by another car is not on that list. See [comprehensive vs. collision in Florida](/en/blog/comprehensive-vs-collision-florida).',
    },

    { type: 'h3', text: 'MedPay, a rental and a tow' },
    {
      type: 'p',
      text: '**MedPay** can pay reasonable medical and funeral expenses regardless of fault. **Rental reimbursement** and **towing and labor** are optional and follow the policy on a covered loss. They do not replace collision. Registration minimums: [Florida minimum car insurance requirements](/en/blog/florida-minimum-car-insurance-requirements).',
    },

    { type: 'h2', text: 'What to do at the scene' },
    {
      type: 'ol',
      items: [
        'Get to safety and turn on the hazard lights. Do not chase the other driver.',
        'Call 911. Section 316.065 requires immediate notice for injury, death, or apparent damage of $2,000 or more. Report a parked-car hit too.',
        'Note the place, time, damage, witnesses and any nearby camera.',
        'If you might be hurt, get checked. PIP medical benefits depend on initial care within 14 days.',
        'Tell your insurer promptly and keep the report number.',
      ],
    },

    { type: 'h2', text: 'Read the declarations page with a licensed agent' },
    {
      type: 'p',
      text:
        'The declarations page lists collision, UM, MedPay, rental, towing, any written UM rejection and the deductible. M&K Agency is at 33550 S Dixie Hwy, Suite 102, Florida City, FL 33034. Call [(305) 859-3953](' +
        TEL +
        ') Monday through Friday, 9 a.m. to 6 p.m. Eastern, or [request a quote](/en/quote). See [car insurance in Florida City](/en/car-insurance-florida-city). Coverage depends on the policy. This article is general information, not legal advice.',
    },
  ],
  faq: [
    {
      q: 'Does PIP repair my car after a hit-and-run?',
      a: 'No. It pays 80 percent of medical bills, up to $10,000 or $2,500, plus 60 percent of lost income and a $5,000 death benefit, if care starts within 14 days. It does not repair the car.',
    },
    {
      q: 'Does uninsured motorist coverage pay for the repair?',
      a: 'No. It covers bodily injury, sickness, disease or death only. It can apply when the at-fault driver is uninsured or unidentified, subject to the policy. The repair question is collision.',
    },
    {
      q: 'Someone hit my parked car and left. Is that comprehensive?',
      a: 'No. A hit by another vehicle is collision, parked or moving. Comprehensive is theft, vandalism, flood, falling objects and animals. Report it under section 316.063.',
    },
    {
      q: 'Do I have to call the police?',
      a: 'Yes, if anyone is hurt or killed or apparent damage is at least $2,000 (s. 316.065). Hitting an unattended car also requires police notice under s. 316.063, even if you leave a note.',
    },
    {
      q: 'How do I get the crash report if the other driver is gone?',
      a: 'Up to 10 days. The portal charges $10 plus a $2 fee, and the file is available for 48 hours. If the driver is identified, use form HSMV 83392.',
    },
  ],
  sources: [
    { label: 'Florida Statutes s. 316.061 (2026): crashes involving damage to a vehicle or property', url: S.s061 },
    { label: 'Florida Statutes s. 316.062 (2026): duty to give information and render aid', url: S.s062 },
    { label: 'Florida Statutes s. 316.063 (2026): duty upon damaging an unattended vehicle or property', url: S.s063 },
    { label: 'Florida Statutes s. 316.027 (2026): crash involving death or personal injury (Aaron Cohen Life Protection Act)', url: S.s027 },
    { label: 'Florida Statutes s. 316.065 (2026): crash reports and penalties', url: S.s065 },
    { label: 'Florida Statutes s. 316.066 (2026): written reports of crashes', url: S.s066 },
    { label: 'Florida Statutes s. 627.736 (2026): required personal injury protection benefits', url: S.s736 },
    { label: 'Florida Statutes s. 627.727 (2026): uninsured and underinsured motor vehicle coverage', url: S.s727 },
    { label: 'FLHSMV: Hit-and-Run Awareness (2023 crash statistics)', url: S.hitrun },
    { label: 'FLHSMV: Traffic Crash Reports', url: S.crashReports },
    { label: 'FLHSMV: Involved in a Crash', url: S.involved },
    { label: 'Florida Department of Financial Services: Personal Automobile Insurance Overview', url: S.dfs },
  ],
};

const es: PostTranslation = {
  title: 'Choques con fuga en Florida: qué exige la ley y qué coberturas de auto aplican',
  metaTitle: 'Choque con fuga en Florida: coberturas | M&K Agency',
  description:
    'En 2023 Florida registró 104,273 choques con fuga. Qué exige la ley después, y qué coberturas de auto pueden aplicar si el otro conductor se va.',
  excerpt:
    'El PIP y el motorista sin seguro pagan lesiones, no el carro. La colisión es la que puede repararlo después de un choque con fuga, si la póliza la incluye.',
  ogAlt:
    'Sedán plateado estacionado al anochecer en una calle de Florida con palmeras, un rasguño en el parachoques trasero y otro carro que se aleja bajo un cielo naranja',
  category: 'Seguro de auto',
  body: [
    {
      type: 'p',
      text: 'Un choque con fuga en Florida City, Homestead o en otro punto del estado deja dos preguntas: qué exigía la ley y qué parte de su póliza puede servir. El PIP y el motorista sin seguro pagan lesiones. Reparar el carro es colisión, si la póliza la incluye.',
    },
    {
      type: 'callout',
      title: 'Donde casi todos se confunden',
      text: 'El PIP no repara el carro. El motorista sin seguro tampoco. La **colisión** paga si otro carro lo choca, en movimiento o estacionado, menos el deducible, hasta el valor real en efectivo si es pérdida total. La **cobertura amplia** es robo, vandalismo, inundación, objetos que caen y animales, no ese golpe.',
    },

    { type: 'h2', text: 'Qué tan frecuentes son los choques con fuga' },
    {
      type: 'p',
      text:
        'El FLHSMV indica que casi el 25 por ciento de los choques en Florida son con fuga. En 2023: **104,273** choques, **86,987** solo con daños, **271** muertos y **871** lesionados graves. De los muertos, 159 peatones y 47 ciclistas son el 76 por ciento. Más del 81 por ciento de las muertes fue al amanecer, al anochecer o de noche ([FLHSMV](' +
        S.hitrun +
        ')).',
    },

    { type: 'h2', text: 'Si hay alguien con el vehículo' },
    {
      type: 'p',
      text:
        'Si el choque solo daña un vehículo o una propiedad y hay alguien presente, la [sección 316.061](' +
        S.s061 +
        ') obliga a detenerse de inmediato en el lugar, o lo más cerca posible, y a quedarse hasta cumplir la [sección 316.062](' +
        S.s062 +
        '). Haga todo lo razonable para no obstruir el tránsito. Irse es un delito menor de segundo grado y puede haber restitución. La sección 316.062 pide nombre, dirección, registro, la licencia si se la piden y ayuda razonable, con transporte médico si hace falta o se pide.',
    },

    { type: 'h2', text: 'Si el carro está estacionado y no hay nadie' },
    {
      type: 'p',
      text:
        'La [sección 316.063](' +
        S.s063 +
        ') exige parar de inmediato si daña un vehículo u otra propiedad sin nadie. Localice al dueño y dé nombre, dirección y registro, o deje un aviso escrito firme y visible con esos datos, y avise a la policía más cercana sin demora. Una nota sin llamada no basta. Incumplir es un delito menor de segundo grado.',
    },

    { type: 'h2', text: 'Si hay heridos o muertos' },
    {
      type: 'p',
      text:
        'La [sección 316.027](' +
        S.s027 +
        '), la Ley Aaron Cohen de Protección de la Vida, cubre lesiones o muerte en propiedad pública o privada. Irse del lugar a propósito es un delito grave:',
    },
    {
      type: 'ul',
      items: [
        '**Lesión** que no sea corporal grave: delito grave de tercer grado.',
        '**Lesión corporal grave:** delito grave de segundo grado.',
        '**Muerte:** delito grave de primer grado, con un mínimo obligatorio de cuatro años de prisión.',
      ],
    },
    {
      type: 'p',
      text: 'El tribunal debe ordenar restitución, salvo razones claras y convincentes en contrario. La licencia se revoca tres años, según la sección 322.28(4). Para devolverla hace falta un panel de impacto a la víctima o un curso para conductores que lesionan a un usuario vulnerable de la vía.',
    },

    { type: 'h2', text: 'Cómo se reporta el choque' },
    {
      type: 'p',
      text:
        'La [sección 316.065(1)](' +
        S.s065 +
        ') exige avisar de inmediato a la policía local, al alguacil o a la Patrulla de Carreteras si hay heridos, muertos o daño aparente de al menos **$2,000**. No avisar es una infracción no penal y no de movimiento. Si investiga un oficial, la [sección 316.066](' +
        S.s066 +
        ') pide el informe largo dentro de 10 días: muerte, lesión o dolor; violación de la 316.061(1); DUI (sección 316.193); vehículo que necesita grúa; o vehículo comercial. Puede tardar hasta 10 días en aparecer.',
    },
    {
      type: 'p',
      text:
        'La copia en el Florida Crash Portal cuesta **$10** por informe, según la sección 321.23, más **$2** por transacción, y la descarga dura 48 horas ([informes de choque](' +
        S.crashReports +
        ')). Si la policía no investigó un choque menor, cabe un autoreporte. Si identifican al conductor, el **HSMV 83392** (sección 324.242(2)) pide los datos de su seguro ([involucrado en un choque](' +
        S.involved +
        ')).',
    },

    { type: 'h2', text: 'Qué coberturas pueden aplicar si el conductor se va' },

    { type: 'h3', text: 'El PIP no arregla el carro' },
    {
      type: 'p',
      text:
        'La [sección 627.736](' +
        S.s736 +
        ') paga PIP por lesiones, sin culpa, y no repara el carro. Lo médico es el **80 por ciento** de gastos razonables y necesarios si la atención inicial es **dentro de 14 días**: hasta **$10,000** con emergencia médica, o **$2,500** sin ella. La incapacidad es el **60 por ciento** del ingreso. Por muerte, **$5,000**. Cubre al asegurado nombrado, familiares residentes salvo exclusión, pasajeros y peatones o ciclistas atropellados.',
    },

    { type: 'h3', text: 'El motorista sin seguro también es por lesiones' },
    {
      type: 'p',
      text:
        'La [sección 627.727](' +
        S.s727 +
        ') paga lesión corporal, enfermedad o muerte, no el daño al vehículo, si usted puede cobrarle al dueño o al conductor de un vehículo sin seguro. En una fuga, eso incluye al culpable sin seguro o sin identificar, según la póliza. Si hay responsabilidad por lesiones, va incluida salvo rechazo escrito. Vea [motorista sin seguro en Florida](/es/blog/uninsured-motorist-coverage-florida).',
    },

    { type: 'h3', text: 'La colisión repara el carro. La cobertura amplia, aquí, no' },
    {
      type: 'p',
      text:
        'El DFS describe la **colisión** como la cobertura que repara el vehículo cuando choca con otro vehículo o con un objeto, sin importar la culpa, hasta el valor real en efectivo si es pérdida total ([DFS](' +
        S.dfs +
        ')). Es la que puede pagar un choque con fuga, haya estado usted manejando o el carro estacionado, menos el deducible. Cómo se valúa la pérdida total está en [cuándo un carro es pérdida total en Florida](/es/blog/when-is-a-car-totaled-florida).',
    },
    {
      type: 'p',
      text: 'La **cobertura amplia** (comprehensive, a menudo other than collision) paga robo, vandalismo, inundación, objetos que caen y animales. El golpe de otro carro no entra. Vea [cobertura amplia y colisión en Florida](/es/blog/comprehensive-vs-collision-florida).',
    },

    { type: 'h3', text: 'MedPay, un alquiler y la grúa' },
    {
      type: 'p',
      text: '**MedPay** puede pagar gastos médicos y funerarios razonables, sin importar la culpa. El **reembolso de alquiler** y el **remolque y mano de obra** son opcionales y siguen la póliza. No reemplazan la colisión. Para registrar: [requisitos mínimos de seguro de auto en Florida](/es/blog/florida-minimum-car-insurance-requirements).',
    },

    { type: 'h2', text: 'Qué hacer en el lugar' },
    {
      type: 'ol',
      items: [
        'Póngase a salvo y encienda las luces de emergencia. No persiga al otro conductor.',
        'Llame al 911. La sección 316.065 exige aviso inmediato si hay heridos, muertos o un daño aparente de $2,000 o más. Reporte también el golpe a un carro estacionado.',
        'Anote lugar, hora, daño, testigos y cámaras cercanas.',
        'Si puede estar herido, hágase ver. El PIP médico depende de la atención inicial dentro de 14 días.',
        'Avise pronto a su aseguradora y guarde el número del informe.',
      ],
    },

    { type: 'h2', text: 'Revise las declaraciones con un agente con licencia' },
    {
      type: 'p',
      text:
        'En las declaraciones figuran colisión, motorista sin seguro, MedPay, alquiler, grúa, cualquier rechazo escrito de la UM y el deducible. M&K Agency: 33550 S Dixie Hwy, Suite 102, Florida City, FL 33034. Llame al [(305) 859-3953](' +
        TEL +
        '), de lunes a viernes de 9 a. m. a 6 p. m., hora del Este, o [pida una cotización](/es/quote). Vea [seguro de auto en Florida City](/es/car-insurance-florida-city). La cobertura depende de la póliza. Este artículo es información general, no asesoría legal.',
    },
  ],
  faq: [
    {
      q: '¿El PIP repara mi carro después de un choque con fuga?',
      a: 'No. Paga el 80 por ciento de los gastos médicos, hasta $10,000 o $2,500, el 60 por ciento del ingreso perdido y $5,000 por muerte, si la atención inicial es dentro de 14 días. No repara el carro.',
    },
    {
      q: '¿El motorista sin seguro paga la reparación?',
      a: 'No. Cubre lesión corporal, enfermedad o muerte. Puede aplicar si el culpable no tiene seguro o no está identificado, según la póliza. La reparación se pregunta por la colisión.',
    },
    {
      q: 'Me golpearon el carro estacionado y se fueron. ¿Eso es cobertura amplia?',
      a: 'No. El golpe de otro vehículo es colisión, en movimiento o estacionado. La cobertura amplia es robo, vandalismo, inundación, objetos que caen y animales. Denúncielo según la sección 316.063.',
    },
    {
      q: '¿Tengo que llamar a la policía?',
      a: 'Sí, si hay heridos o muertos o el daño aparente es de al menos $2,000 (sección 316.065). Dañar un vehículo sin ocupantes también exige avisar a la policía, sección 316.063, aunque deje una nota.',
    },
    {
      q: '¿Cómo pido el informe si el otro conductor ya no está?',
      a: 'Hasta 10 días. El portal cobra $10 más $2, y el archivo dura 48 horas. Si identifican al conductor, use el formulario HSMV 83392.',
    },
  ],
  sources: [
    { label: 'Estatutos de Florida, s. 316.061 (2026): choques con daño a un vehículo o propiedad (en inglés)', url: S.s061 },
    { label: 'Estatutos de Florida, s. 316.062 (2026): deber de dar información y prestar ayuda (en inglés)', url: S.s062 },
    { label: 'Estatutos de Florida, s. 316.063 (2026): daño a un vehículo o propiedad sin ocupantes (en inglés)', url: S.s063 },
    { label: 'Estatutos de Florida, s. 316.027 (2026): choque con muerte o lesiones, Ley Aaron Cohen (en inglés)', url: S.s027 },
    { label: 'Estatutos de Florida, s. 316.065 (2026): reportes de choques y sanciones (en inglés)', url: S.s065 },
    { label: 'Estatutos de Florida, s. 316.066 (2026): informes escritos de choques (en inglés)', url: S.s066 },
    { label: 'Estatutos de Florida, s. 627.736 (2026): beneficios obligatorios de PIP (en inglés)', url: S.s736 },
    { label: 'Estatutos de Florida, s. 627.727 (2026): cobertura de motorista sin seguro (en inglés)', url: S.s727 },
    { label: 'FLHSMV: conciencia sobre choques con fuga (estadísticas de 2023)', url: S.hitrun },
    { label: 'FLHSMV: informes de choques de tránsito', url: S.crashReports },
    { label: 'FLHSMV: involucrado en un choque', url: S.involved },
    { label: 'Departamento de Servicios Financieros de Florida: resumen del seguro de auto personal (en inglés)', url: S.dfs },
  ],
};

const ru: PostTranslation = {
  title: 'ДТП со скрывшимся водителем во Флориде: требования закона и какие покрытия работают',
  metaTitle: 'ДТП со скрывшимся водителем | M&K Agency',
  description:
    'В 2023 году во Флориде было 104 273 ДТП со скрывшимся водителем. Что требует закон и какие покрытия авто могут сработать, если водитель уехал.',
  excerpt:
    'PIP и покрытие от незастрахованных водителей платят за травмы, не за машину. Ремонт после такого ДТП — это collision, если оно есть в полисе.',
  ogAlt:
    'Серебристый седан на закате у пальмовой аллеи во Флориде: царапина на заднем бампере, другая машина уезжает под оранжевым небом',
  category: 'Автострахование',
  body: [
    {
      type: 'p',
      text: 'ДТП со скрывшимся водителем во Флорида-Сити, Хомстеде или в другом месте штата ставит два вопроса: что закон требовал на месте и какая часть полиса может помочь. PIP и покрытие от незастрахованных водителей платят за травмы. Ремонт машины — это collision, если оно есть в полисе.',
    },
    {
      type: 'callout',
      title: 'В чём чаще всего ошибаются',
      text: 'PIP машину не чинит. Покрытие от незастрахованных водителей тоже. **Collision** оплачивает ремонт, если в вас въехала другая машина, на ходу или на стоянке, за вычетом франшизы, не выше фактической денежной стоимости при тотале. **Comprehensive** — угон, вандализм, наводнение, упавшие предметы и животные, не удар другой машины.',
    },

    { type: 'h2', text: 'Насколько это часто во Флориде' },
    {
      type: 'p',
      text:
        'FLHSMV пишет, что почти 25 процентов всех аварий в штате — со скрывшимся водителем. В 2023 году таких ДТП было **104 273**, из них **86 987** — только с ущербом имуществу. Погибли **271** человек, тяжёлые травмы получили **871**. Среди погибших 159 были пешеходами и 47 — велосипедистами: это 76 процентов. Больше 81 процента смертей пришлось на рассвет, сумерки или ночь ([FLHSMV](' +
        S.hitrun +
        ')).',
    },

    { type: 'h2', text: 'Если у машины кто-то есть' },
    {
      type: 'p',
      text:
        'Если повреждена только машина или другое имущество и рядом есть человек, [статья 316.061](' +
        S.s061 +
        ') требует немедленно остановиться на месте или как можно ближе и оставаться, пока не выполнена [статья 316.062](' +
        S.s062 +
        '). Нужно сделать всё разумное, чтобы не перекрывать движение. Уехать — мисдиминор второй степени, и суд может взыскать возмещение. Статья 316.062 требует назвать имя, адрес и регистрационный номер, по просьбе показать права и оказать разумную помощь пострадавшим, включая перевозку к врачу, если она нужна или о ней просят.',
    },

    { type: 'h2', text: 'Если машина стоит и рядом никого нет' },
    {
      type: 'p',
      text:
        '[Статья 316.063](' +
        S.s063 +
        ') всё равно требует немедленно остановиться, если повреждена машина или имущество без людей. Найдите владельца и назовите имя, адрес и номер, либо надёжно закрепите письменное уведомление на видном месте с теми же данными. В обоих случаях без лишней задержки сообщите в ближайшую полицию. Записка на стекле без звонка статью не закрывает. Невыполнение — мисдиминор второй степени.',
    },

    { type: 'h2', text: 'Если есть пострадавшие или погибшие' },
    {
      type: 'p',
      text:
        '[Статья 316.027](' +
        S.s027 +
        '), Закон Аарона Коэна о защите жизни, касается травм и гибели и на общественной, и на частной территории. Умышленно уехать с места — фелония:',
    },
    {
      type: 'ul',
      items: [
        '**Травма** без тяжкого телесного повреждения — фелония третьей степени.',
        '**Тяжкое телесное повреждение** — фелония второй степени.',
        '**Гибель** — фелония первой степени, с обязательным минимумом четыре года лишения свободы.',
      ],
    },
    {
      type: 'p',
      text: 'Суд обязан взыскать возмещение, если не укажет ясные и убедительные причины этого не делать. Права отзывают на три года по статье 322.28(4). Перед восстановлением нужна панель по воздействию на потерпевшего или курс для водителей, которые причинили вред уязвимому участнику движения.',
    },

    { type: 'h2', text: 'Как сообщают об аварии' },
    {
      type: 'p',
      text:
        '[Статья 316.065(1)](' +
        S.s065 +
        ') требует немедленно сообщить в местную полицию, окружному шерифу или дорожному патрулю Флориды, если есть травмы, гибель или видимый ущерб не меньше **$2,000**. Молчание — неуголовное нарушение, которое не считается нарушением в движении. Если полиция расследует аварию, [статья 316.066](' +
        S.s066 +
        ') требует длинную форму отчёта, её подают в течение 10 дней после расследования, когда есть гибель, травма или жалоба на боль; нарушение статьи 316.061(1); вождение в состоянии опьянения по статье 316.193; машина не на ходу и нужен эвакуатор; либо это коммерческий транспорт. FLHSMV пишет, что отчёт может появиться в срок до 10 дней.',
    },
    {
      type: 'p',
      text:
        'Копия в Florida Crash Portal стоит **$10** за отчёт по статье 321.23 плюс **$2** сбора, скачанный файл доступен 48 часов ([отчёты о ДТП](' +
        S.crashReports +
        ')). Небольшую аварию, которую полиция не расследовала, можно сообщить самостоятельно. Если второго водителя позже установят, форма **HSMV 83392** по статье 324.242(2) — способ для участника запросить сведения о его страховке ([если вы попали в аварию](' +
        S.involved +
        ')).',
    },

    { type: 'h2', text: 'Какие покрытия могут сработать, если водитель уехал' },

    { type: 'h3', text: 'PIP машину не чинит' },
    {
      type: 'p',
      text:
        '[Статья 627.736](' +
        S.s736 +
        ') платит PIP за травмы независимо от вины, не за ремонт. Медицинская часть — **80 процентов** разумных и необходимых расходов, если первая помощь получена **в течение 14 дней**: до **$10,000** при неотложном состоянии и **$2,500**, если его нет. По потере заработка — **60 процентов**. Пособие в случае смерти — **$5,000**. Как уточняет статья, выплаты могут относиться к названному страхователю, живущим с ним родственникам, если их не исключили, пассажирам, а также к сбитым пешеходам и велосипедистам.',
    },

    { type: 'h3', text: 'Покрытие UM — тоже про травмы' },
    {
      type: 'p',
      text:
        '[Статья 627.727](' +
        S.s727 +
        ') оплачивает телесные повреждения, болезнь или смерть, не ущерб машине, если вы вправе взыскать с владельца или водителя незастрахованной машины. При скрывшемся водителе это случай, когда виновный не застрахован или не установлен, на условиях полиса. Если есть ответственность за телесные повреждения, UM включено, пока от него письменно не откажутся. См. [покрытие от незастрахованных водителей во Флориде](/ru/blog/uninsured-motorist-coverage-florida).',
    },

    { type: 'h3', text: 'Ремонт — это collision. Comprehensive здесь ни при чём' },
    {
      type: 'p',
      text:
        'DFS описывает **collision** как оплату ремонта, когда ваша машина столкнулась с другой машиной или предметом, независимо от вины, и не выше фактической денежной стоимости, если её признают тоталом ([DFS](' +
        S.dfs +
        ')). Именно оно может оплатить ремонт после такого ДТП, ехали вы или машина стояла, за вычетом франшизы. Как считают тотал — в статье [когда машину признают тоталом во Флориде](/ru/blog/when-is-a-car-totaled-florida).',
    },
    {
      type: 'p',
      text: '**Comprehensive** (часто other than collision) платит за угон, вандализм, наводнение, упавшие предметы и животных. Удар другой машины туда не входит. См. [comprehensive и collision во Флориде](/ru/blog/comprehensive-vs-collision-florida).',
    },

    { type: 'h3', text: 'MedPay, аренда и эвакуатор' },
    {
      type: 'p',
      text: '**MedPay** может оплатить разумные медицинские и похоронные расходы независимо от вины. **Аренда** и **буксировка с помощью на дороге** необязательны и идут по условиям полиса. Они не заменяют collision. Минимум для регистрации: [требования к автостраховке во Флориде](/ru/blog/florida-minimum-car-insurance-requirements).',
    },

    { type: 'h2', text: 'Что делать на месте' },
    {
      type: 'ol',
      items: [
        'Отойдите в безопасное место и включите аварийку. Не преследуйте уехавшего водителя.',
        'Звоните 911. Статья 316.065 требует немедленно сообщить о травме, гибели или видимом ущербе от $2,000. Зафиксируйте и удар по припаркованной машине.',
        'Запишите место, время, повреждения, свидетелей и ближайшие камеры.',
        'Если вы могли пострадать, покажитесь врачу: медицинский PIP зависит от первой помощи в течение 14 дней.',
        'Сразу сообщите страховой и сохраните номер отчёта.',
      ],
    },

    { type: 'h2', text: 'Разберите декларации с лицензированным агентом' },
    {
      type: 'p',
      text:
        'Collision, UM, MedPay, аренда и эвакуатор, а также письменный отказ от UM и франшиза — это строки на странице деклараций. M&K Agency: 33550 S Dixie Hwy, Suite 102, Florida City, FL 33034. Звоните [(305) 859-3953](' +
        TEL +
        ') с понедельника по пятницу с 9:00 до 18:00 по восточному времени или [оставьте заявку на расчёт](/ru/quote). Обзор по месту — [автострахование во Флорида-Сити](/ru/car-insurance-florida-city). Мы говорим по-русски: [русскоязычный страховой агент в Майами](/ru/russian-speaking-insurance-agent-miami). Покрытие зависит от полиса. Это общая информация, а не юридическая консультация.',
    },
  ],
  faq: [
    {
      q: 'PIP отремонтирует машину, если водитель скрылся?',
      a: 'Нет. Он платит 80 процентов медицинских расходов, до $10,000 или $2,500, 60 процентов заработка и $5,000 в случае смерти, если первая помощь получена за 14 дней. Ремонт не входит.',
    },
    {
      q: 'Покрытие от незастрахованного водителя оплатит ремонт?',
      a: 'Нет. Оно покрывает только телесные повреждения, болезнь или смерть. Может применяться, если виновный не застрахован или не установлен, на условиях полиса. Про ремонт спрашивайте collision.',
    },
    {
      q: 'В припаркованную машину въехали и уехали. Это comprehensive?',
      a: 'Нет. Удар другой машины — это collision, на ходу или на стоянке. Comprehensive — угон, вандализм, наводнение, упавшие предметы и животные. Сообщите в полицию по статье 316.063.',
    },
    {
      q: 'Нужно ли вызывать полицию?',
      a: 'Да, если есть пострадавшие, погибшие или видимый ущерб от $2,000 (статья 316.065). Ущерб машине без людей тоже требует сообщения в полицию по статье 316.063, даже с запиской.',
    },
    {
      q: 'Как получить отчёт, если второй водитель уехал?',
      a: 'До 10 дней. Портал берёт $10 плюс $2, файл доступен 48 часов. Если водителя установят, запросите данные его страховки формой HSMV 83392.',
    },
  ],
  sources: [
    { label: 'Статуты Флориды, ст. 316.061 (2026): ДТП с ущербом машине или имуществу (на англ.)', url: S.s061 },
    { label: 'Статуты Флориды, ст. 316.062 (2026): обязанность сообщить данные и оказать помощь (на англ.)', url: S.s062 },
    { label: 'Статуты Флориды, ст. 316.063 (2026): ущерб машине или имуществу без людей (на англ.)', url: S.s063 },
    { label: 'Статуты Флориды, ст. 316.027 (2026): ДТП с гибелью или травмами, закон Аарона Коэна (на англ.)', url: S.s027 },
    { label: 'Статуты Флориды, ст. 316.065 (2026): сообщения об авариях и санкции (на англ.)', url: S.s065 },
    { label: 'Статуты Флориды, ст. 316.066 (2026): письменные отчёты о ДТП (на англ.)', url: S.s066 },
    { label: 'Статуты Флориды, ст. 627.736 (2026): обязательные выплаты PIP (на англ.)', url: S.s736 },
    { label: 'Статуты Флориды, ст. 627.727 (2026): покрытие от незастрахованных водителей (на англ.)', url: S.s727 },
    { label: 'FLHSMV: статистика ДТП со скрывшимся водителем (2023)', url: S.hitrun },
    { label: 'FLHSMV: отчёты о дорожных авариях', url: S.crashReports },
    { label: 'FLHSMV: если вы попали в аварию', url: S.involved },
    { label: 'Департамент финансовых услуг Флориды: обзор личного автострахования (на англ.)', url: S.dfs },
  ],
};

export const post: BlogPost = {
  slug: 'hit-and-run-car-accident-insurance-florida',
  datePublished: '2026-12-18',
  translations: { en, es, ru },
};
