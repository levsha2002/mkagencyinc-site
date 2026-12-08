import type { BlogPost, PostTranslation } from '../types';

// New article 2026-12-08 (ET) (content plan 2026-11, row 2026-12-08; content_calendar.csv row 79).
// In-state (intrastate) Florida work only. Facts checked the morning of 2026-12-08 against official sources
// (notes in /workspace/articles/work-truck-helper-driver-florida_sources.md):
// - Fla. House staff analysis, CS/CS/CS/HB 355 (2019): dangerous instrumentality doctrine (owner liable for damage
//   caused by anyone operating the vehicle with the owner's consent; owner fault irrelevant; trucks included;
//   exceptions: repair shop, stolen vehicle, sold but not retitled); respondeat superior definition.
// - s. 324.021(9)(b)3 and (c)1 F.S. (2026): natural-person lender caps; caps do not apply to vehicles used for
//   commercial activity in the owner's ordinary course of business.
// - s. 322.36 F.S.: may not knowingly permit an unlicensed operator; 2nd-degree misdemeanor; 1-year suspension if
//   knowingly loaned to a suspended driver and a bodily-injury/death crash follows. FLHSMV Driver License Check.
// - s. 316.646 F.S.: proof of PIP/PDL security in immediate possession while operating.
// - ss. 316.061, 316.062, 316.065, 316.066 F.S.; FLHSMV Traffic Crash Reports page (self-report form, e-mail).
// - DFS Division of Workers' Compensation coverage requirements (construction 1+, non-construction 4+);
//   s. 440.11 F.S. exclusiveness of liability and the exception when the employer fails to secure compensation.
// Coverage of an unlisted driver is policy-specific: never promised. No private insurer named, no prices.
const S = {
  hb355: 'https://www.flsenate.gov/Session/Bill/2019/355/Analyses/h0355e.JDC.PDF',
  s324021: 'https://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=0300-0399/0324/Sections/0324.021.html',
  s32236: 'https://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=0300-0399/0322/Sections/0322.36.html',
  dlcheck: 'https://mydmvportal.flhsmv.gov/home/en/publicweb/dlcheck',
  s316646: 'https://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=0300-0399/0316/Sections/0316.646.html',
  s316061: 'https://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=0300-0399/0316/Sections/0316.061.html',
  s316062: 'https://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=0300-0399/0316/Sections/0316.062.html',
  s316065: 'https://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=0300-0399/0316/Sections/0316.065.html',
  s316066: 'https://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=0300-0399/0316/Sections/0316.066.html',
  crash: 'https://www.flhsmv.gov/traffic-crash-reports/',
  wc: 'https://www.myfloridacfo.com/division/wc/employer/coverage-requirements',
  s44011: 'https://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=0400-0499/0440/Sections/0440.11.html',
};
const TEL = 'tel:+13058593953';

const en: PostTranslation = {
  title: 'If a Helper Drives Your Florida Work Truck: Owner Liability, Crashes and the Policy (In-State Work)',
  metaTitle: 'When a Helper Drives Your Florida Work Truck | M&K Agency',
  description: 'A helper takes the keys to your work truck. What Florida law says about owner liability, license checks and crash duties, and what to ask your agent first.',
  excerpt: 'The helper moves the truck, runs to the supply house, and something goes wrong. Here is why the owner’s name matters in Florida and what to check before anyone new drives.',
  ogAlt: 'Illustration of a pickup work truck with a ladder rack at a Florida job site, a key on a ring, a clipboard checklist and a blue shield with a check mark',
  category: 'Commercial auto',
  body: [
    { type: 'p', text: 'It happens on every crew. The truck blocks the driveway, materials run low, and a helper grabs the keys to move it or make a quick run to the supply house. If that short trip ends in a crash, the first question is not only who was driving. It is also whose name is on the title and on the policy.' },
    { type: 'p', text: 'This guide is for work trucks that stay inside Florida. It explains what Florida law says about owners, what to check before a helper drives, and what the driver has to do after a crash. Whether a driver who is not listed on your policy has any coverage depends on the policy itself, so the safe habit is simple: talk to your agent **before** someone new drives the truck.' },
    { type: 'callout', title: 'In short', text: 'In Florida the owner of a vehicle can be held responsible when someone drives it with the owner’s permission, and the liability caps for lending a vehicle do not apply to vehicles used in the ordinary course of business. Check the helper’s license, list every regular driver with your agent, and keep proof of insurance and crash steps in the cab.' },

    { type: 'h2', text: 'The owner’s name follows the truck' },
    { type: 'p', text: 'Florida courts apply the **dangerous instrumentality doctrine** to motor vehicles. A [Florida House staff analysis](' + S.hb355 + ') describes it this way: an owner who entrusts a vehicle to someone else is responsible for the damage that person causes while driving it with the owner’s consent, and whether the owner was at fault is irrelevant. The analysis notes that courts have applied the doctrine to trucks as well as cars, with narrow exceptions such as a vehicle left with a repair shop or a stolen vehicle.' },
    { type: 'p', text: 'Florida law limits what a person who lends a vehicle can owe. But under [s. 324.021(9)(c)1](' + S.s324021 + '), those limits **do not apply** to an owner whose vehicles are used for commercial activity in the ordinary course of business. A work truck doing company errands usually fits that description. When the helper is your employee, the same House analysis also describes respondeat superior: an employer is liable for an employee’s wrongful acts committed within the scope of the employment. For how the caps work on a personal car, see our guide to [lending your car in Florida](/en/blog/lending-your-car-florida-owner-liability).' },

    { type: 'h2', text: 'Before the helper drives: four checks' },
    { type: 'ol', items: [
      '**A valid license.** Florida law says you may not authorize or knowingly permit a vehicle you own or control to be driven on a public road by someone who is not licensed to drive it. That is a second-degree misdemeanor, and if you knowingly lend a vehicle to a driver whose license is suspended and it is in a crash that injures or kills someone, your own license is suspended for one year ([s. 322.36](' + S.s32236 + ')). FLHSMV’s free [Driver License Check](' + S.dlcheck + ') shows a license’s status.',
      '**The right license for the truck.** Heavier trucks can require a commercial driver license. Our guide to [adding a driver or a second truck](/en/blog/adding-driver-vehicle-commercial-auto-florida) covers the weight thresholds.',
      '**Your agent knows the driver.** A commercial auto policy is written around the vehicles and drivers you report. Send the helper’s full name, date of birth and license number before the first trip, including for occasional driving. Do not assume an unlisted driver is covered; ask your agent how your policy treats one.',
      '**Proof of insurance in the cab.** Anyone driving a vehicle that needs Florida PIP and property damage liability must have proof of that coverage in their immediate possession, on paper or electronically ([s. 316.646](' + S.s316646 + ')).',
    ] },
    { type: 'p', text: 'Set a clear crew rule: who may drive which truck, for what jobs, and whether it goes home at night. Write it down and control the spare keys.' },

    { type: 'h2', text: 'If the helper has a crash' },
    { type: 'p', text: 'Florida puts these duties on the driver, so make sure everyone who drives your truck knows them:' },
    { type: 'ul', items: [
      '**Stop and stay.** The driver must stop at or as close as possible to the scene and remain there until the information duties are met ([s. 316.061](' + S.s316061 + ')). If a damaged vehicle blocks traffic, the driver must make a reasonable effort to move it.',
      '**Exchange information and help.** The driver must give name, address and the vehicle’s registration number, show a license on request, and give reasonable help to anyone injured ([s. 316.062](' + S.s316062 + ')).',
      '**Call law enforcement when required.** A crash with an injury, a death, or apparent damage of at least $2,000 must be reported right away to the police, the sheriff or the Florida Highway Patrol ([s. 316.065](' + S.s316065 + ')).',
      '**Show proof of insurance.** Each party must give the officer proof of insurance ([s. 316.066](' + S.s316066 + ')). Officers complete a long-form report for crashes with injuries, a vehicle towed by a wrecker, or a commercial motor vehicle, among others.',
      '**Self-report a minor crash.** If no law enforcement report is required, the driver must send a written report to FLHSMV within 10 days. FLHSMV’s [crash reports page](' + S.crash + ') has the Driver Report of a Traffic Crash form.',
    ] },
    { type: 'p', text: 'Then call your agent with the date, the place, who was driving and the other driver’s details, even if the damage looks small. Our page on [what to do after a car accident in Miami-Dade](/en/auto-insurance-after-accident-miami-dade) walks through the claim side.' },

    { type: 'h2', text: 'If the helper is the one who gets hurt' },
    { type: 'p', text: 'An injured employee is usually a workers’ compensation question, not only an auto one. Florida’s Division of Workers’ Compensation says [construction employers with one or more employees, and most other employers with four or more, must carry workers’ comp](' + S.wc + '). When an employer has secured that coverage, its liability to the injured employee is generally limited to workers’ comp; if the employer was required to carry it and did not, the employee may sue instead ([s. 440.11](' + S.s44011 + ')). Paying a helper on a 1099 does not settle whether they count; see [employee or 1099 helper](/en/blog/helper-employee-or-1099-florida-workers-comp).' },

    { type: 'h2', text: 'Quick checklist' },
    { type: 'ol', items: [
      'Run the helper’s license through the FLHSMV Driver License Check.',
      'Send the helper’s details to your agent and ask how the policy treats occasional drivers.',
      'Put proof of insurance and a one-page crash card in every truck.',
      'Write down who may drive which truck and for what.',
      'Confirm your workers’ comp status if the helper is on your payroll.',
    ] },
    { type: 'p', text: 'This is general information, not legal advice. Coverage depends on the policy and liability depends on the facts, so review your situation with a licensed agent. M&K Agency is at 33550 S Dixie Hwy, Suite 102, in Florida City, Monday to Friday 9 to 6, Saturday by appointment. See our [work truck insurance page](/en/work-truck-insurance-florida), [request a quote](/en/quote) or call [(305) 859-3953](' + TEL + ').' },
  ],
  faq: [
    { q: 'Am I liable if my helper crashes my work truck in Florida?', a: 'You can be. Under Florida’s dangerous instrumentality doctrine, the owner can be held responsible for damage caused by someone driving with the owner’s permission, and the statutory caps for lending a vehicle do not apply to vehicles used in the ordinary course of business. The outcome depends on the facts.' },
    { q: 'Is a helper who is not listed on my policy covered?', a: 'It depends on your policy’s wording. Do not assume it. Give your agent the helper’s name, date of birth and license number before the first trip, and ask how the policy handles occasional drivers.' },
    { q: 'What should the helper do right after a crash?', a: 'Stop and stay at the scene, exchange name, address and registration, help anyone injured, and call law enforcement if someone is hurt or the damage appears to be at least $2,000. If no officer report is required, the driver sends a self-report to FLHSMV within 10 days.' },
    { q: 'Does it matter that the trip was short or just on the job site?', a: 'The owner’s responsibility described above comes from giving permission to drive, not from the length of the trip. A crash on private job-site property can raise different questions, so ask your agent how your policy treats job-site and errand use.' },
  ],
  sources: [
    { label: 'Florida House of Representatives: staff analysis of CS/CS/CS/HB 355, Dangerous Instrumentality Doctrine (2019)', url: S.hb355 },
    { label: 'Florida Statutes s. 324.021(9): owner, owner/lessor and application of the caps (2026)', url: S.s324021 },
    { label: 'Florida Statutes s. 322.36: permitting an unauthorized operator to drive (2026)', url: S.s32236 },
    { label: 'FLHSMV: Driver License Check', url: S.dlcheck },
    { label: 'Florida Statutes s. 316.646: proof of security (2026)', url: S.s316646 },
    { label: 'Florida Statutes s. 316.061: crashes involving damage to a vehicle or property (2026)', url: S.s316061 },
    { label: 'Florida Statutes s. 316.062: duty to give information and render aid (2026)', url: S.s316062 },
    { label: 'Florida Statutes s. 316.065: crashes; reports (2026)', url: S.s316065 },
    { label: 'Florida Statutes s. 316.066: written reports of crashes (2026)', url: S.s316066 },
    { label: 'FLHSMV: Traffic Crash Reports (self-report form)', url: S.crash },
    { label: 'Florida DFS, Division of Workers’ Compensation: coverage requirements', url: S.wc },
    { label: 'Florida Statutes s. 440.11: exclusiveness of liability (2026)', url: S.s44011 },
  ],
};

const es: PostTranslation = {
  title: 'Si un ayudante maneja su camión de trabajo en Florida: responsabilidad del dueño, accidentes y la póliza (trabajo dentro del estado)',
  metaTitle: 'Si un ayudante maneja su camión de trabajo | M&K Agency',
  description: 'Su ayudante toma las llaves del camión: qué dice la ley de Florida sobre el dueño, la licencia y los deberes tras un choque, y qué hablar con su agente.',
  excerpt: 'El ayudante mueve el camión o va a buscar material y ocurre un choque. Por qué en Florida importa a nombre de quién está el camión y qué revisar antes de que maneje alguien nuevo.',
  ogAlt: 'Ilustración de una camioneta de trabajo con portaescaleras en una obra en Florida, una llave, una lista de verificación y un escudo azul con una marca de verificación',
  category: 'Auto comercial',
  body: [
    { type: 'p', text: 'Pasa en cualquier cuadrilla: el camión tapa la entrada, se acaba el material y el ayudante agarra las llaves para moverlo o ir rápido a la tienda. Si ese viaje corto termina en un choque, no solo importa quién manejaba, sino a nombre de quién están el título y la póliza.' },
    { type: 'p', text: 'Esta guía es para camiones de trabajo que no salen de Florida: qué dice la ley sobre el dueño, qué revisar antes de que maneje un ayudante y qué debe hacer el conductor tras un choque. Si un conductor que no aparece en su póliza tiene cobertura depende de la póliza, así que hable con su agente **antes** de que alguien nuevo maneje el camión.' },
    { type: 'callout', title: 'En resumen', text: 'En Florida, el dueño puede responder cuando otra persona maneja su vehículo con su permiso, y los topes por prestar un vehículo no se aplican a los que se usan en la actividad normal del negocio. Revise la licencia del ayudante, informe a su agente de cada conductor habitual y deje en la cabina la prueba de seguro y los pasos en caso de choque.' },

    { type: 'h2', text: 'El nombre del dueño va con el camión' },
    { type: 'p', text: 'Los tribunales de Florida aplican a los vehículos de motor la doctrina del **instrumento peligroso** (dangerous instrumentality). Un [análisis del personal de la Cámara de Representantes de Florida](' + S.hb355 + ') la resume así: el dueño que le confía su vehículo a otra persona responde por los daños que esa persona cause al manejarlo con su consentimiento, y no importa si el dueño tuvo culpa. Los tribunales la aplican también a camiones, con pocas excepciones, como un vehículo dejado en un taller o uno robado.' },
    { type: 'p', text: 'La ley de Florida pone un límite a lo que debe pagar una persona que presta un vehículo. Pero según la [sección 324.021(9)(c)1](' + S.s324021 + '), esos límites **no se aplican** al dueño cuyos vehículos se usan en actividades comerciales dentro del curso normal de su negocio, y un camión que hace mandados de la empresa suele entrar ahí. Si el ayudante es su empleado, el mismo análisis describe además la figura de respondeat superior: el empleador responde por los actos ilícitos del empleado cometidos dentro de sus funciones. Para un carro personal, vea nuestra guía sobre [prestar su carro en Florida](/es/blog/lending-your-car-florida-owner-liability).' },

    { type: 'h2', text: 'Antes de que maneje el ayudante: cuatro puntos' },
    { type: 'ol', items: [
      '**Licencia válida.** La ley prohíbe autorizar o permitir a sabiendas que un vehículo suyo o bajo su control circule por la vía pública con alguien que no tenga licencia para manejarlo. Es un delito menor de segundo grado, y si usted presta a sabiendas el vehículo a alguien con la licencia suspendida y hay un choque con lesionados o muertos, le suspenden su propia licencia por un año ([s. 322.36](' + S.s32236 + ')). La [consulta de licencia del FLHSMV](' + S.dlcheck + ') es gratuita y muestra si la licencia está vigente.',
      '**La licencia que corresponde al camión.** Los camiones más pesados pueden exigir licencia comercial (CDL). Nuestra guía sobre [agregar un conductor o un segundo camión](/es/blog/adding-driver-vehicle-commercial-auto-florida) explica los límites de peso.',
      '**Su agente conoce al conductor.** Una póliza de auto comercial se basa en los vehículos y conductores que usted declara. Antes del primer viaje, mande el nombre completo, la fecha de nacimiento y el número de licencia del ayudante, aunque maneje solo de vez en cuando. No dé por hecho que un conductor no declarado está cubierto.',
      '**Prueba de seguro en la cabina.** Quien maneja un vehículo que debe tener PIP y responsabilidad por daños a la propiedad en Florida tiene que llevar consigo la prueba de esa cobertura, en papel o en formato electrónico ([s. 316.646](' + S.s316646 + ')).',
    ] },
    { type: 'p', text: 'Fije una regla clara: quién maneja cada camión, para qué y si se lo puede llevar a casa. Póngalo por escrito y controle las llaves de repuesto.' },

    { type: 'h2', text: 'Si el ayudante tiene un choque' },
    { type: 'p', text: 'La ley pone estos deberes en el conductor; todos los que manejan su camión deben conocerlos:' },
    { type: 'ul', items: [
      '**Detenerse y quedarse.** El conductor debe parar en el lugar o lo más cerca posible y quedarse hasta cumplir con el intercambio de información ([s. 316.061](' + S.s316061 + ')). Si un vehículo dañado bloquea el tráfico, debe hacer un esfuerzo razonable por moverlo.',
      '**Dar sus datos y ayudar.** Debe dar nombre, dirección y número de registro del vehículo, mostrar la licencia si se la piden y ayudar razonablemente a los heridos ([s. 316.062](' + S.s316062 + ')).',
      '**Llamar a la policía cuando corresponde.** Un choque con heridos, con muertos o con daños aparentes de al menos $2,000 se debe avisar de inmediato a la policía, al sheriff o a la Patrulla de Carreteras de Florida ([s. 316.065](' + S.s316065 + ')).',
      '**Mostrar la prueba de seguro.** Cada parte debe entregarle al oficial la prueba de seguro ([s. 316.066](' + S.s316066 + ')). Hay informe largo, entre otros casos, si hay heridos, si una grúa se lleva un vehículo o si participa un vehículo comercial.',
      '**Reportar usted mismo un choque menor.** Si no hace falta informe policial, el conductor debe enviar un informe escrito al FLHSMV dentro de los 10 días. La [página de informes de choques del FLHSMV](' + S.crash + ') tiene el formulario Driver Report of a Traffic Crash.',
    ] },
    { type: 'p', text: 'Luego llame a su agente con la fecha, el lugar, quién manejaba y los datos del otro conductor, aunque el daño parezca menor. Vea también [qué hacer después de un accidente en Miami-Dade](/es/auto-insurance-after-accident-miami-dade).' },

    { type: 'h2', text: 'Si el herido es el ayudante' },
    { type: 'p', text: 'Un empleado lesionado suele ser un tema de workers’ comp (compensación laboral). La División de Compensación Laboral de Florida indica que [los empleadores de construcción con uno o más empleados, y la mayoría de los demás con cuatro o más, deben tener workers’ comp](' + S.wc + '). Si el empleador tiene esa cobertura, su responsabilidad ante el empleado lesionado en general se limita al workers’ comp; si estaba obligado a tenerla y no la tenía, el empleado puede demandarlo ([s. 440.11](' + S.s44011 + ')). Pagar con un 1099 no decide si es empleado; vea [¿empleado o ayudante 1099?](/es/blog/helper-employee-or-1099-florida-workers-comp).' },

    { type: 'h2', text: 'Lista rápida' },
    { type: 'ol', items: [
      'Revise la licencia del ayudante en la consulta del FLHSMV.',
      'Mande los datos del ayudante a su agente.',
      'Deje en cada camión la prueba de seguro y una tarjeta con los pasos en caso de choque.',
      'Ponga por escrito quién puede manejar cada camión y para qué.',
      'Confirme su situación de workers’ comp si el ayudante está en su nómina.',
    ] },
    { type: 'p', text: 'Esto es información general, no asesoría legal. La cobertura depende de la póliza y la responsabilidad depende de los hechos, así que revise su caso con un agente con licencia. M&K Agency está en 33550 S Dixie Hwy, Suite 102, en Florida City, de lunes a viernes de 9 a 6 y los sábados con cita. Vea nuestra [página de seguro para camiones de trabajo](/es/work-truck-insurance-florida), [pida una cotización](/es/quote) o llame al [(305) 859-3953](' + TEL + ').' },
  ],
  faq: [
    { q: '¿Respondo yo si mi ayudante choca mi camión de trabajo en Florida?', a: 'Puede ser. Por la doctrina del instrumento peligroso, el dueño puede responder por los daños de quien maneja con su permiso, y los topes por prestar un vehículo no se aplican a los del negocio. Depende de los hechos.' },
    { q: '¿Está cubierto un ayudante que no aparece en mi póliza?', a: 'Depende de su póliza; no lo dé por hecho. Antes del primer viaje, dele a su agente los datos y la licencia del ayudante y pregunte cómo trata la póliza a los conductores ocasionales.' },
    { q: '¿Qué debe hacer el ayudante justo después de un choque?', a: 'Quedarse en el lugar, dar sus datos, ayudar a los heridos y llamar a la policía si hay lesionados o daños aparentes de al menos $2,000. Si no hace falta informe policial, debe enviar su propio informe al FLHSMV en 10 días.' },
    { q: '¿Importa que el viaje fuera corto o solo cerca de la obra?', a: 'La responsabilidad del dueño que describimos arriba nace de haber dado permiso para manejar, no de lo largo del viaje. Un choque dentro de una obra privada puede plantear otras preguntas; consulte a su agente.' },
  ],
  sources: [
    { label: 'Cámara de Representantes de Florida: análisis de CS/CS/CS/HB 355, doctrina del instrumento peligroso (2019; en inglés)', url: S.hb355 },
    { label: 'Estatutos de Florida, s. 324.021(9): dueño, arrendador y aplicación de los topes (2026; en inglés)', url: S.s324021 },
    { label: 'Estatutos de Florida, s. 322.36: permitir que maneje una persona no autorizada (2026; en inglés)', url: S.s32236 },
    { label: 'FLHSMV: consulta de licencia de conducir (Driver License Check)', url: S.dlcheck },
    { label: 'Estatutos de Florida, s. 316.646: prueba de seguro (2026; en inglés)', url: S.s316646 },
    { label: 'Estatutos de Florida, s. 316.061: choques con daños a vehículos o propiedad (2026; en inglés)', url: S.s316061 },
    { label: 'Estatutos de Florida, s. 316.062: deber de dar información y prestar ayuda (2026; en inglés)', url: S.s316062 },
    { label: 'Estatutos de Florida, s. 316.065: choques e informes (2026; en inglés)', url: S.s316065 },
    { label: 'Estatutos de Florida, s. 316.066: informes escritos de choques (2026; en inglés)', url: S.s316066 },
    { label: 'FLHSMV: informes de choques de tránsito (formulario de autoinforme; en inglés)', url: S.crash },
    { label: 'DFS de Florida, División de Compensación Laboral: requisitos de cobertura (en inglés)', url: S.wc },
    { label: 'Estatutos de Florida, s. 440.11: exclusividad de la responsabilidad (2026; en inglés)', url: S.s44011 },
  ],
};

const ru: PostTranslation = {
  title: 'Если помощник садится за руль рабочего грузовика во Флориде: ответственность владельца, ДТП и полис (поездки внутри штата)',
  metaTitle: 'Помощник за рулём рабочего грузовика во Флориде | M&K Agency',
  description: 'Помощник взял ключи от рабочего грузовика. Что закон Флориды говорит об ответственности владельца, правах и действиях после ДТП и что обсудить с агентом.',
  excerpt: 'Помощник переставляет машину или едет за материалами, и случается авария. Почему во Флориде важно, на кого оформлен грузовик, и что проверить, прежде чем пустить за руль нового человека.',
  ogAlt: 'Иллюстрация: рабочий пикап с багажником для лестниц на объекте во Флориде, ключ, чек-лист и синий щит с галочкой',
  category: 'Коммерческое автострахование',
  body: [
    { type: 'p', text: 'Знакомая ситуация для любой бригады. Грузовик перегородил выезд, заканчиваются материалы, и помощник берёт ключи, чтобы переставить машину или быстро съездить на склад. Если эта короткая поездка заканчивается аварией, вопрос не только в том, кто был за рулём. Важно и то, на чьё имя оформлены грузовик и страховой полис.' },
    { type: 'p', text: 'Эта статья о рабочих машинах, которые ездят только по Флориде. Разберём, что закон штата говорит о владельце автомобиля, что проверить, прежде чем доверить руль помощнику, и что водитель обязан сделать после ДТП. Покрывает ли полис водителя, которого в нём нет, зависит от условий конкретного полиса. Поэтому правило простое: поговорите с агентом **до того**, как за руль сядет новый человек.' },
    { type: 'callout', title: 'Коротко', text: 'Во Флориде владелец машины может отвечать за аварию, если за рулём был человек с его разрешения, а лимиты ответственности за одолженную машину не действуют для транспорта, который используется в обычной работе бизнеса. Проверьте права помощника, сообщите агенту о каждом постоянном водителе и держите в кабине подтверждение страховки и памятку на случай ДТП.' },

    { type: 'h2', text: 'Имя владельца остаётся за машиной' },
    { type: 'p', text: 'Суды Флориды применяют к автомобилям доктрину **«опасного инструмента»** (dangerous instrumentality). В [аналитической записке сотрудников Палаты представителей Флориды](' + S.hb355 + ') она описана так: владелец, который доверил машину другому человеку, отвечает за ущерб, причинённый этим человеком за рулём с согласия владельца, и вина самого владельца значения не имеет. Там же отмечено, что суды применяют доктрину и к грузовикам, а исключения узкие, например машина, оставленная в мастерской, или угнанная машина.' },
    { type: 'p', text: 'Закон Флориды ограничивает, сколько может быть должен человек, одолживший свою машину. Но по [статье 324.021(9)(c)1](' + S.s324021 + ') эти лимиты **не применяются** к владельцу, чьи машины используются в коммерческой деятельности в обычном ходе его бизнеса, а грузовик, который ездит по делам компании, как правило, под это подпадает. Если помощник ваш работник, та же записка описывает принцип respondeat superior: работодатель отвечает за неправомерные действия работника, совершённые в рамках его работы. Как лимиты действуют для личной машины, читайте в статье о том, [что будет, если одолжить машину во Флориде](/ru/blog/lending-your-car-florida-owner-liability).' },

    { type: 'h2', text: 'Прежде чем помощник сядет за руль: четыре проверки' },
    { type: 'ol', items: [
      '**Действующие права.** Закон запрещает разрешать или сознательно допускать, чтобы машиной, которой вы владеете или распоряжаетесь, управлял на дороге человек без права на это. Это мисдиминор второй степени. Если вы сознательно дали машину водителю с приостановленными правами и в аварии кто-то пострадал или погиб, ваши собственные права приостановят на год ([ст. 322.36](' + S.s32236 + ')). Статус прав можно бесплатно проверить через [Driver License Check FLHSMV](' + S.dlcheck + ').',
      '**Права нужной категории.** Для более тяжёлых грузовиков может понадобиться коммерческое удостоверение (CDL). Пороги по весу разобраны в статье о том, [как добавить водителя или второй грузовик](/ru/blog/adding-driver-vehicle-commercial-auto-florida).',
      '**Агент знает водителя.** Коммерческий автополис строится вокруг тех машин и водителей, о которых вы сообщили. До первой поездки пришлите агенту полное имя помощника, дату рождения и номер прав, даже если он будет ездить лишь изредка. Не рассчитывайте, что водитель, которого нет в полисе, застрахован: спросите агента, как это решает ваш полис.',
      '**Подтверждение страховки в кабине.** Тот, кто ведёт машину, для которой во Флориде обязательны PIP и страхование ответственности за ущерб имуществу, должен иметь при себе подтверждение этой страховки на бумаге или в электронном виде ([ст. 316.646](' + S.s316646 + ')).',
    ] },
    { type: 'p', text: 'Полезно ввести в бригаде понятное правило: кто на каком грузовике может ездить, для каких задач и можно ли забирать машину домой на ночь. Запишите его и держите запасные ключи под контролем.' },

    { type: 'h2', text: 'Если помощник попал в аварию' },
    { type: 'p', text: 'Эти обязанности закон возлагает на водителя, поэтому все, кто ездит на вашем грузовике, должны их знать:' },
    { type: 'ul', items: [
      '**Остановиться и остаться.** Водитель должен остановиться на месте аварии или как можно ближе к нему и оставаться там, пока не выполнит обязанность по обмену данными ([ст. 316.061](' + S.s316061 + ')). Если повреждённая машина мешает движению, нужно разумно постараться её убрать.',
      '**Сообщить данные и помочь.** Нужно назвать имя, адрес и регистрационный номер машины, по просьбе показать права и оказать разумную помощь пострадавшим ([ст. 316.062](' + S.s316062 + ')).',
      '**Вызвать полицию, когда это требуется.** Об аварии с пострадавшими, погибшими или видимым ущербом не меньше $2,000 нужно сразу сообщить в полицию, офис шерифа или дорожный патруль Флориды ([ст. 316.065](' + S.s316065 + ')).',
      '**Показать страховку.** Каждый участник обязан предъявить офицеру подтверждение страховки ([ст. 316.066](' + S.s316066 + ')). Полный протокол офицер составляет, в частности, если есть пострадавшие, если машину пришлось увозить эвакуатором или если в аварии участвовал коммерческий транспорт.',
      '**Самостоятельный отчёт о мелкой аварии.** Если полицейский протокол не нужен, водитель в течение 10 дней отправляет в FLHSMV письменный отчёт. Форма Driver Report of a Traffic Crash есть на [странице FLHSMV об отчётах о ДТП](' + S.crash + ').',
    ] },
    { type: 'p', text: 'После этого позвоните агенту: дата, место, кто был за рулём и данные второго водителя, даже если повреждения кажутся небольшими. Как идёт урегулирование, рассказано на странице о том, [что делать после ДТП в Майами-Дейд](/ru/auto-insurance-after-accident-miami-dade).' },

    { type: 'h2', text: 'Если пострадал сам помощник' },
    { type: 'p', text: 'Травма работника обычно вопрос не только автостраховки, но и workers’ comp (страхования работников от несчастных случаев). Отдел компенсаций работникам Флориды указывает, что [работодатели в строительстве с одним и более работником, а большинство остальных с четырьмя и более, обязаны иметь workers’ comp](' + S.wc + '). Если у работодателя такая страховка есть, его ответственность перед пострадавшим работником, как правило, ограничивается workers’ comp; если он был обязан её иметь, но не оформил, работник может подать на него в суд ([ст. 440.11](' + S.s44011 + ')). Оплата по форме 1099 ещё не решает, считается ли помощник работником: см. статью [работник или подрядчик на 1099](/ru/blog/helper-employee-or-1099-florida-workers-comp).' },

    { type: 'h2', text: 'Короткий чек-лист' },
    { type: 'ol', items: [
      'Проверьте права помощника через Driver License Check FLHSMV.',
      'Отправьте агенту данные помощника и спросите, как полис относится к водителям, которые ездят изредка.',
      'Положите в каждую машину подтверждение страховки и памятку на случай аварии.',
      'Запишите, кто на каком грузовике и для чего может ездить.',
      'Уточните свою ситуацию с workers’ comp, если помощник у вас в штате.',
    ] },
    { type: 'p', text: 'Это общая информация, а не юридическая консультация. Покрытие зависит от условий полиса, а ответственность от обстоятельств, поэтому обсудите свою ситуацию с лицензированным агентом. M&K Agency находится по адресу 33550 S Dixie Hwy, Suite 102, Florida City; мы работаем с понедельника по пятницу с 9 до 6, в субботу по записи, и [говорим по-русски](/ru/russian-speaking-insurance-agent-miami). Загляните на страницу о [страховании рабочих грузовиков](/ru/work-truck-insurance-florida), [запросите расчёт](/ru/quote) или позвоните по номеру [(305) 859-3953](' + TEL + ').' },
  ],
  faq: [
    { q: 'Отвечаю ли я, если помощник разбил мой рабочий грузовик во Флориде?', a: 'Можете отвечать. По доктрине «опасного инструмента» владелец может нести ответственность за ущерб, причинённый тем, кто ездил с его разрешения, а законные лимиты для одолженной машины не действуют для транспорта, который используется в обычной работе бизнеса. Итог зависит от обстоятельств.' },
    { q: 'Застрахован ли помощник, которого нет в моём полисе?', a: 'Это зависит от формулировок вашего полиса, поэтому не рассчитывайте на это заранее. До первой поездки сообщите агенту имя, дату рождения и номер прав помощника и спросите, как полис относится к водителям, которые ездят изредка.' },
    { q: 'Что помощник должен сделать сразу после аварии?', a: 'Остановиться и остаться на месте, сообщить имя, адрес и регистрационный номер, помочь пострадавшим и вызвать полицию, если есть пострадавшие или ущерб на вид не меньше $2,000. Если протокол не нужен, водитель сам отправляет отчёт в FLHSMV в течение 10 дней.' },
    { q: 'Важно ли, что поездка была короткой или рядом с объектом?', a: 'Ответственность владельца, о которой говорилось выше, возникает из того, что он разрешил ездить, а не из длины поездки. Авария на частной территории объекта может вызвать другие вопросы, поэтому спросите агента, как ваш полис относится к поездкам по объекту и по рабочим поручениям.' },
  ],
  sources: [
    { label: 'Палата представителей Флориды: аналитическая записка к CS/CS/CS/HB 355, Dangerous Instrumentality Doctrine (2019; на англ.)', url: S.hb355 },
    { label: 'Статуты Флориды, ст. 324.021(9): владелец, арендодатель и применение лимитов (2026; на англ.)', url: S.s324021 },
    { label: 'Статуты Флориды, ст. 322.36: допуск к управлению лица без права вождения (2026; на англ.)', url: S.s32236 },
    { label: 'FLHSMV: Driver License Check, проверка статуса прав (на англ.)', url: S.dlcheck },
    { label: 'Статуты Флориды, ст. 316.646: подтверждение страховки (2026; на англ.)', url: S.s316646 },
    { label: 'Статуты Флориды, ст. 316.061: ДТП с ущербом машине или имуществу (2026; на англ.)', url: S.s316061 },
    { label: 'Статуты Флориды, ст. 316.062: обязанность сообщить данные и оказать помощь (2026; на англ.)', url: S.s316062 },
    { label: 'Статуты Флориды, ст. 316.065: ДТП и сообщения о них (2026; на англ.)', url: S.s316065 },
    { label: 'Статуты Флориды, ст. 316.066: письменные отчёты о ДТП (2026; на англ.)', url: S.s316066 },
    { label: 'FLHSMV: отчёты о ДТП (форма самостоятельного отчёта; на англ.)', url: S.crash },
    { label: 'DFS Флориды, отдел компенсаций работникам: требования к страховке (на англ.)', url: S.wc },
    { label: 'Статуты Флориды, ст. 440.11: исключительность ответственности работодателя (2026; на англ.)', url: S.s44011 },
  ],
};

export const post: BlogPost = {
  slug: 'work-truck-helper-driver-florida',
  datePublished: '2026-12-08',
  translations: { en, es, ru },
};
