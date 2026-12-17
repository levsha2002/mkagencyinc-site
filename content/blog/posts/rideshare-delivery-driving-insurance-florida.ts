import type { BlogPost, PostTranslation } from '../types';

// New article 2026-12-17 (ET) (no unused content-plan rows left; new uncovered topic; content_calendar.csv row 90).
// Rideshare/delivery driving was only one bullet on the car city pages. Facts checked the morning of 2026-12-17
// against official sources (raw copies in /workspace/rideshare/raw/; notes in
// /workspace/articles/rideshare-delivery-driving-insurance-florida_sources.md):
// - s. 627.748 F.S. (2026; history ch. 2017-12, 2018-110, 2020-87): definitions (prearranged ride starts when the driver
//   accepts the request and ends when the last rider exits); (2) TNC vehicle need not be registered as a commercial motor
//   vehicle; (7)(a) since July 1, 2017 primary auto insurance that recognizes TNC use, covering while logged on or in a
//   prearranged ride; (7)(b) logged on, no ride: 50,000/100,000/25,000 primary liability + PIP + UM per s. 627.727,
//   driver's, TNC's or combined; (7)(c) prearranged ride: $1 million primary liability, PIP at limousine minimums, UM;
//   (7)(d) TNC insurance first dollar + duty to defend if driver's coverage lapsed/insufficient; (7)(e) no need for a
//   personal insurer to deny first; (7)(h) carry proof (electronic OK, s. 316.646), give it to parties/insurers/police,
//   disclose on request whether logged on or in a ride; (7)(i) TNC comp/collision payments to repair shop or jointly to
//   owner and lienholder; (8)(a) written TNC disclosure (its coverage; own policy might not cover; non-prearranged
//   paid rides -> s. 324.032(1) + s. 324.221 penalties); (8)(b) personal auto insurer may exclude any and all coverage
//   (liability, UM, med pay, comp, collision, PIP) while logged on or providing a prearranged ride, no particular policy
//   language needed; insurer may provide primary or excess coverage by contract or endorsement; exclusions don't affect
//   permissive drivers/resident relatives not occupying the TNC vehicle; (8)(c) existing exclusions for vehicles used to
//   carry persons or property for a charge remain valid; (8)(d) TNC gives log-on/off times 12 h before/after on request.
// - s. 324.032(1) (for-hire passenger vehicles: 125,000/250,000/50,000). FLHSMV insurance page (PIP $10,000 + PDL
//   $10,000 to register; PIP pays 80% of medical up to $10,000; taxis 125/250/50). s. 509.103 (ch. 2024-48): food
//   delivery platform agreements with restaurants must include the insurance requirements for delivery partners and
//   who pays for them. DFS personal auto overview (coverage definitions).
// No private insurer or app company named; no premium figures.
const LEG = 'https://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=';
const S = {
  s748: LEG + '0600-0699/0627/Sections/0627.748.html',
  s324032: LEG + '0300-0399/0324/Sections/0324.032.html',
  s509103: LEG + '0500-0599/0509/Sections/0509.103.html',
  s727: LEG + '0600-0699/0627/Sections/0627.727.html',
  s316646: LEG + '0300-0399/0316/Sections/0316.646.html',
  flhsmv: 'https://www.flhsmv.gov/insurance/',
  dfsAuto: 'https://www.myfloridacfo.com/division/consumers/understanding-insurance/personal-automobile-insurance-overview',
};
const TEL = 'tel:+13058593953';

const en: PostTranslation = {
  title: 'Driving for a Rideshare or Delivery App in Florida: When Your Personal Auto Policy Stops Covering You',
  metaTitle: 'Rideshare and Delivery Driver Insurance in Florida | M&K Agency',
  description: 'Florida’s rideshare law sets insurance minimums for app-on time, and a personal auto policy may exclude it. What it means for rideshare and delivery drivers.',
  excerpt: 'Florida law lets a personal auto policy exclude everything while a rideshare app is on. The three app phases, the legal minimums, why delivery is different, and what to ask before you log on.',
  ogAlt: 'Flat illustration of a red car with a phone showing a map pin, a delivery bag on its roof, a dashed route, a palm tree and a blue shield with a check mark',
  category: 'Car insurance',
  body: [
    { type: 'p', text: 'Holiday season or not, many drivers in Homestead, Florida City and the rest of South Florida give rides or deliver food and packages through an app. The car is the same one you drive to work, but your insurance situation changes the moment the app is on. Here is what Florida law actually says, and why delivery is not the same as rideshare.' },
    { type: 'callout', title: 'In short', text: 'Under Florida’s rideshare law, your personal auto insurer may exclude **all** coverage while you are logged on to a rideshare app or giving a ride, including PIP, liability, collision and comprehensive. The law sets separate minimums for that time. Delivery work is not covered by the rideshare law at all, so check your own policy before you start.' },

    { type: 'h2', text: 'The three moments that matter' },
    { type: 'p', text: 'Florida’s rideshare statute, [s. 627.748, F.S.](' + S.s748 + '), calls ride apps “transportation network companies” (TNCs). Which insurance applies depends on where you are in the app:' },
    { type: 'ul', items: [
      '**App off:** you are a regular driver, and your personal policy applies under its own terms.',
      '**Logged on, waiting for a request:** the law requires primary liability of at least $50,000 per person and $100,000 per incident for death and bodily injury, plus $25,000 for property damage, along with PIP and uninsured/underinsured motorist coverage as required by [s. 627.727](' + S.s727 + '), which lets a named insured reject it in writing. Your own insurance, the app company’s, or a combination can meet it.',
      '**From the moment you accept a ride until the last rider gets out:** at least $1 million of primary liability for death, bodily injury and property damage, PIP at the minimums required of a limousine, and uninsured motorist coverage on the same terms. The drive to the pickup counts.',
    ] },
    { type: 'p', text: 'If the driver’s insurance for those phases has lapsed or doesn’t provide the required coverage, the app company’s insurance must cover the claim from the first dollar and defend it. Its coverage can’t depend on your personal insurer denying the claim first.' },

    { type: 'h2', text: 'Your personal policy can exclude everything while the app is on' },
    { type: 'p', text: 'This is the part most drivers don’t expect. Section 627.748(8) lets a personal auto insurer exclude **any and all** coverage while you are logged on or giving a ride: liability, uninsured motorist, medical payments, comprehensive, collision and personal injury protection. The insurer doesn’t need special policy wording to do it. The same section also keeps older exclusions valid for vehicles used to carry people or property for a charge.' },
    { type: 'p', text: 'None of those minimums pays to repair your own car; that is a separate question. Read the written insurance disclosure the app must give you before your first ride. By law it lists the app company’s coverage and limits and warns that your own policy might not cover you. The statute also allows an insurer to cover the vehicle for rideshare use by contract or endorsement, so ask whether your policy can be adjusted for it.' },
    { type: 'p', text: 'One piece of good news: these exclusions don’t reduce coverage for family members or other permitted drivers on your policy who are not in the car while you are working.' },

    { type: 'h2', text: 'Food and package delivery are different' },
    { type: 'p', text: 'The rideshare law is written around **riders**: prearranged rides for people. It doesn’t set app-on insurance minimums for carrying food, groceries or packages. Florida’s food delivery platform law, [s. 509.103, F.S.](' + S.s509103 + '), only requires the platform’s agreement with each restaurant to spell out the insurance requirements for delivery partners and who pays for that insurance.' },
    { type: 'p', text: 'For a delivery driver, then, what counts is your own policy and the app’s terms. Many personal policies exclude using the car to carry property for a fee, and the rideshare law expressly leaves those exclusions in place. If you deliver for your own business, such as catering or parts runs, that is business use: look at our [work truck](/en/work-truck-insurance-florida) and [commercial insurance](/en/commercial-insurance-florida-city) pages.' },

    { type: 'h2', text: 'Rides that don’t go through the app' },
    { type: 'p', text: 'If a passenger pays you directly for a ride that wasn’t booked through the app, the rideshare rules no longer apply. The app’s required disclosure must warn you that such rides fall under the for-hire requirements of [s. 324.032(1), F.S.](' + S.s324032 + '), and that failing to meet them can lead to penalties up to a second-degree misdemeanor. For taxis, FLHSMV lists $125,000 per person, $250,000 per occurrence and $50,000 for property damage ([FLHSMV](' + S.flhsmv + ')).' },

    { type: 'h2', text: 'If you have a crash while working' },
    { type: 'ol', items: [
      'Get to safety, call 911 if anyone is hurt, and report the crash.',
      'Show proof of the coverage that applies to app-on time. The law requires rideshare drivers to carry it at all times while using the app; an electronic copy on your phone is acceptable ([s. 316.646](' + S.s316646 + ')).',
      'If asked, tell the other drivers, the insurers and the police whether you were logged on or on a ride. The law requires it.',
      'Report the crash both in the app and to your own insurer. In a claim, the app company must give the times you logged on and off during the 12 hours before and after the crash.',
      'If the app company’s insurer pays for your car under comprehensive or collision, the law sends the payment to the repair shop, or jointly to you and your lender.',
    ] },
    { type: 'p', text: 'Our [after-accident guide for Miami-Dade](/en/auto-insurance-after-accident-miami-dade) walks through photos, reports and claim timing.' },

    { type: 'h2', text: 'Questions to ask before you log on' },
    { type: 'ul', items: [
      'Does my policy exclude time when a rideshare or delivery app is on? Can it be endorsed for that use?',
      'What does the app’s written disclosure say about its coverage and limits in each phase?',
      'Is my own car covered for collision and comprehensive while I am working, and under which policy?',
      'Do I have the basics in place: [Florida’s required PIP and property damage liability](/en/blog/florida-minimum-car-insurance-requirements), and [uninsured motorist coverage](/en/blog/uninsured-motorist-coverage-florida)?',
      'Does my lender or lease require specific physical damage coverage? See also [comprehensive vs. collision](/en/blog/comprehensive-vs-collision-florida).',
    ] },
    { type: 'p', text: 'Coverage always depends on the actual policy, its endorsements and the app’s terms. Before your next shift, talk with a licensed agent. M&K Agency in Florida City can review your auto policy with you: [request a quote](/en/quote) or call [(305) 859-3953](' + TEL + '), Monday through Friday 9 to 6, Saturday by appointment.' },
  ],
  faq: [
    { q: 'Does my personal auto insurance cover me when I drive for a rideshare app in Florida?', a: 'Not necessarily. Florida law lets a personal auto insurer exclude all coverage while you are logged on to the app or giving a ride. The law requires other coverage for those periods, which your own policy, the app company or both can provide. Check your policy and the app’s written disclosure.' },
    { q: 'How much insurance does Florida require while the app is on?', a: 'While logged on and waiting: at least $50,000 per person and $100,000 per incident for bodily injury and $25,000 for property damage, plus PIP and uninsured motorist coverage under the usual rules, which allow a written rejection. From accepting a ride until the last rider exits: at least $1 million in primary liability, plus PIP and uninsured motorist coverage on the same terms.' },
    { q: 'Does the rideshare law apply to food delivery drivers?', a: 'No. Section 627.748 covers prearranged rides for riders. For delivery, coverage depends on your own policy and the delivery app’s terms, and many personal policies exclude carrying property for a fee.' },
    { q: 'Do I need to register my car as a commercial vehicle to drive for a rideshare app?', a: 'No. Florida law says a rideshare driver doesn’t have to register the vehicle used for prearranged rides as a commercial motor vehicle. The insurance requirements for app-on time still apply.' },
  ],
  sources: [
    { label: 'Florida Statutes s. 627.748 (2026): transportation network companies', url: S.s748 },
    { label: 'Florida Statutes s. 324.032 (2026): for-hire passenger vehicles', url: S.s324032 },
    { label: 'Florida Statutes s. 509.103 (2026): food delivery platforms', url: S.s509103 },
    { label: 'Florida Statutes s. 316.646 (2026): proof of insurance', url: S.s316646 },
    { label: 'Florida Statutes s. 627.727 (2026): uninsured motorist coverage', url: S.s727 },
    { label: 'FLHSMV: Florida insurance requirements', url: S.flhsmv },
    { label: 'Florida DFS: Personal Automobile Insurance Overview', url: S.dfsAuto },
  ],
};

const es: PostTranslation = {
  title: 'Si maneja para una app de viajes o de entregas en Florida: cuándo su seguro de auto personal deja de cubrirlo',
  metaTitle: 'Seguro para choferes de apps y delivery en Florida | M&K Agency',
  description: 'La ley de Florida fija mínimos de seguro con la app de viajes activa, y su póliza personal puede excluir ese tiempo. Qué significa para choferes y repartidores.',
  excerpt: 'En Florida, una póliza de auto personal puede excluir toda la cobertura mientras la app de viajes está encendida. Las tres etapas, los mínimos de ley, por qué el delivery es distinto y qué preguntar.',
  ogAlt: 'Ilustración de un carro rojo con un teléfono que muestra un mapa, una bolsa de entregas sobre el techo, una palmera y un escudo azul con una marca de verificación',
  category: 'Seguro de auto',
  body: [
    { type: 'p', text: 'Muchos conductores de Homestead, Florida City y el sur de Florida llevan pasajeros o reparten comida y paquetes con una app. El carro es el mismo, pero su situación de seguro cambia en cuanto enciende la aplicación. Esto dice la ley de Florida, y por eso el delivery no es lo mismo que llevar pasajeros.' },
    { type: 'callout', title: 'En resumen', text: 'Según la ley de Florida sobre viajes por aplicación, su aseguradora de auto personal puede excluir **toda** la cobertura mientras usted está conectado a la app o lleva a un pasajero: PIP, responsabilidad civil, choque y cobertura integral. La ley fija mínimos aparte para ese tiempo. El trabajo de delivery no está incluido en esa ley, así que revise su propia póliza antes de empezar.' },

    { type: 'h2', text: 'Los tres momentos que importan' },
    { type: 'p', text: 'La ley de Florida, [s. 627.748, F.S.](' + S.s748 + '), llama a las apps de viajes “compañías de red de transporte” (TNC). El seguro que aplica depende de la etapa en la que usted esté:' },
    { type: 'ul', items: [
      '**App apagada:** es un conductor común y aplica su póliza personal según sus propios términos.',
      '**Conectado, esperando una solicitud:** la ley exige responsabilidad civil primaria de al menos $50,000 por persona y $100,000 por incidente por muerte y lesiones, y $25,000 por daños a la propiedad, además de PIP y cobertura de motorista sin seguro según [s. 627.727](' + S.s727 + '), que permite rechazarla por escrito. Puede cumplirse con su seguro, con el de la compañía de la app o con ambos.',
      '**Desde que acepta un viaje hasta que se baja el último pasajero:** al menos $1 millón de responsabilidad civil primaria por muerte, lesiones y daños a la propiedad, PIP con los mínimos de una limusina y motorista sin seguro en los mismos términos. El trayecto para recoger al pasajero también cuenta.',
    ] },
    { type: 'p', text: 'Si el seguro del conductor para esas etapas está vencido o no da la cobertura exigida, el seguro de la compañía de la app debe pagar el reclamo desde el primer dólar y defenderlo. Y no puede depender de que su aseguradora personal lo niegue primero.' },

    { type: 'h2', text: 'Su póliza personal puede excluirlo todo mientras la app está encendida' },
    { type: 'p', text: 'Casi nadie lo espera. La sección 627.748(8) permite que una aseguradora de auto personal excluya **toda** la cobertura mientras usted está conectado o lleva a un pasajero: responsabilidad civil, motorista sin seguro, gastos médicos, cobertura integral, choque y protección contra lesiones personales (PIP). No necesita una redacción especial en la póliza para hacerlo. La misma sección mantiene vigentes las exclusiones antiguas para vehículos que transportan personas o bienes a cambio de pago.' },
    { type: 'p', text: 'Ninguno de esos mínimos paga la reparación de su propio carro; eso es otro tema. Lea la divulgación escrita sobre seguros que la app debe darle antes de su primer viaje: por ley, indica la cobertura y los límites de la compañía y le advierte que su propia póliza podría no cubrirlo. La ley también permite que una aseguradora cubra el uso para viajes por contrato o endoso, así que pregunte si su póliza se puede ajustar.' },
    { type: 'p', text: 'Eso sí, estas exclusiones no reducen la cobertura de familiares u otros conductores autorizados de su póliza que no van en el carro mientras usted trabaja.' },

    { type: 'h2', text: 'El delivery de comida y paquetes es otra cosa' },
    { type: 'p', text: 'La ley de viajes está pensada para **pasajeros**. No fija mínimos de seguro para llevar comida, compras o paquetes con la app encendida. La ley de plataformas de entrega de comida, [s. 509.103, F.S.](' + S.s509103 + '), solo exige que el contrato de la plataforma con cada restaurante indique los requisitos de seguro de los repartidores y quién paga ese seguro.' },
    { type: 'p', text: 'Para un repartidor, cuentan su póliza y los términos de la app. Muchas pólizas personales excluyen usar el carro para transportar bienes a cambio de pago, y la ley de viajes deja esas exclusiones expresamente en pie. Si hace entregas para su propio negocio, como catering o piezas, eso es uso comercial: vea nuestras páginas de [camionetas de trabajo](/es/work-truck-insurance-florida) y [seguro comercial](/es/commercial-insurance-florida-city).' },

    { type: 'h2', text: 'Viajes que no pasan por la app' },
    { type: 'p', text: 'Si un pasajero le paga directamente por un viaje que no se reservó en la app, las reglas de viajes por aplicación ya no aplican. La divulgación obligatoria de la app debe advertirle que esos viajes quedan sujetos a los requisitos para vehículos de alquiler de [s. 324.032(1), F.S.](' + S.s324032 + '), y que no cumplirlos puede acarrear sanciones de hasta un delito menor de segundo grado. Para los taxis, el FLHSMV indica $125,000 por persona, $250,000 por incidente y $50,000 por daños a la propiedad ([FLHSMV](' + S.flhsmv + ')).' },

    { type: 'h2', text: 'Si choca mientras trabaja' },
    { type: 'ol', items: [
      'Póngase a salvo, llame al 911 si hay heridos y reporte el choque.',
      'Muestre la prueba de la cobertura para el tiempo con la app encendida. La ley exige llevarla siempre mientras usa la app, y una copia electrónica en el teléfono es válida ([s. 316.646](' + S.s316646 + ')).',
      'Si se lo piden, diga a los otros conductores, a las aseguradoras y a la policía si estaba conectado o en un viaje. La ley lo exige.',
      'Reporte el accidente en la app y a su propia aseguradora. En un reclamo, la compañía de la app debe dar las horas en que usted se conectó y desconectó en las 12 horas antes y después del choque.',
      'Si la aseguradora de la app paga su carro bajo choque o cobertura integral, la ley manda el pago al taller o a nombre de usted y de su prestamista.',
    ] },
    { type: 'p', text: 'Nuestra [guía después de un accidente en Miami-Dade](/es/auto-insurance-after-accident-miami-dade) explica fotos, reportes y plazos del reclamo.' },

    { type: 'h2', text: 'Preguntas antes de conectarse' },
    { type: 'ul', items: [
      '¿Mi póliza excluye el tiempo con una app de viajes o de entregas encendida? ¿Se puede agregar un endoso para ese uso?',
      '¿Qué dice la divulgación escrita de la app sobre su cobertura y sus límites en cada etapa?',
      '¿Mi propio carro está cubierto por choque y cobertura integral mientras trabajo, y bajo qué póliza?',
      '¿Tengo lo básico: [el PIP y la responsabilidad por daños a la propiedad que exige Florida](/es/blog/florida-minimum-car-insurance-requirements) y [cobertura de motorista sin seguro](/es/blog/uninsured-motorist-coverage-florida)?',
      '¿Mi préstamo o arrendamiento exige cierta cobertura de daños físicos? Vea también [cobertura integral vs. choque](/es/blog/comprehensive-vs-collision-florida).',
    ] },
    { type: 'p', text: 'La cobertura siempre depende de la póliza real, sus endosos y los términos de la app. Antes de su próximo turno, hable con un agente con licencia. En M&K Agency, en Florida City, revisamos su póliza con usted en español: [pida una cotización](/es/quote) o llame al [(305) 859-3953](' + TEL + '), de lunes a viernes de 9 a 6 y los sábados con cita.' },
  ],
  faq: [
    { q: '¿Mi seguro de auto personal me cubre si manejo para una app de viajes en Florida?', a: 'No necesariamente. La ley de Florida permite que la aseguradora personal excluya toda la cobertura mientras está conectado a la app o lleva a un pasajero. Para esos periodos la ley exige otra cobertura, que puede venir de su póliza, de la compañía de la app o de ambas. Revise su póliza y la divulgación de la app.' },
    { q: '¿Cuánto seguro exige Florida con la app encendida?', a: 'Conectado y esperando: al menos $50,000 por persona y $100,000 por incidente por lesiones y $25,000 por daños a la propiedad, más PIP y motorista sin seguro (rechazable por escrito). Desde que acepta un viaje hasta que se baja el último pasajero: al menos $1 millón de responsabilidad civil primaria, PIP y motorista sin seguro.' },
    { q: '¿La ley de viajes por app aplica a los repartidores de comida?', a: 'No. La sección 627.748 cubre viajes reservados para pasajeros. En el delivery, la cobertura depende de su propia póliza y de los términos de la app, y muchas pólizas personales excluyen transportar bienes a cambio de pago.' },
    { q: '¿Tengo que registrar mi carro como vehículo comercial para manejar con una app de viajes?', a: 'No. La ley de Florida dice que el conductor no tiene que registrar como vehículo motorizado comercial el carro que usa para viajes reservados por la app. Los requisitos de seguro con la app encendida siguen aplicando.' },
  ],
  sources: [
    { label: 'Estatutos de Florida, s. 627.748 (2026): compañías de red de transporte (en inglés)', url: S.s748 },
    { label: 'Estatutos de Florida, s. 324.032 (2026): vehículos de pasajeros de alquiler (en inglés)', url: S.s324032 },
    { label: 'Estatutos de Florida, s. 509.103 (2026): plataformas de entrega de comida (en inglés)', url: S.s509103 },
    { label: 'Estatutos de Florida, s. 316.646 (2026): prueba de seguro (en inglés)', url: S.s316646 },
    { label: 'Estatutos de Florida, s. 627.727 (2026): cobertura de motorista sin seguro (en inglés)', url: S.s727 },
    { label: 'FLHSMV: requisitos de seguro en Florida', url: S.flhsmv },
    { label: 'Florida DFS: resumen del seguro de auto personal (en inglés)', url: S.dfsAuto },
  ],
};

const ru: PostTranslation = {
  title: 'Работаете в такси-приложении или доставке во Флориде: когда личная автостраховка перестаёт действовать',
  metaTitle: 'Страховка для водителей такси и доставки во Флориде | M&K Agency',
  description: 'Закон Флориды задаёт минимумы страховки на время работы в такси-приложении, а личный полис может их исключать. Что важно знать водителям такси и доставки.',
  excerpt: 'Во Флориде личный автополис может полностью исключать покрытие, пока включено такси-приложение. Три этапа работы, минимумы по закону, чем отличается доставка и что спросить у агента.',
  ogAlt: 'Иллюстрация: красная машина, телефон с меткой на карте, сумка для доставки на крыше, пальма и синий щит с галочкой',
  category: 'Автострахование',
  body: [
    { type: 'p', text: 'Многие водители в Хомстеде, Флорида-Сити и по всей Южной Флориде подрабатывают: возят пассажиров или развозят еду и посылки через приложение. Машина та же, на которой вы ездите на работу, но страховая ситуация меняется в момент, когда вы включаете приложение. Разберём, что на самом деле говорит закон Флориды и почему доставка — это не то же самое, что перевозка пассажиров.' },
    { type: 'callout', title: 'Коротко', text: 'По закону Флориды о такси-приложениях страховая компания по вашему личному автополису может исключить **всё** покрытие, пока вы на линии в приложении или везёте пассажира: PIP, ответственность, collision и comprehensive. Для этого времени закон устанавливает отдельные минимумы. Работа в доставке под этот закон не подпадает вообще, поэтому проверьте свой полис до начала работы.' },

    { type: 'h2', text: 'Три этапа, от которых всё зависит' },
    { type: 'p', text: 'Закон Флориды [s. 627.748, F.S.](' + S.s748 + ') называет такси-приложения «транспортными сетевыми компаниями» (TNC). Какая страховка действует, зависит от того, на каком этапе вы находитесь:' },
    { type: 'ul', items: [
      '**Приложение выключено:** вы обычный водитель, действует личный полис на его собственных условиях.',
      '**Вы на линии и ждёте заказ:** закон требует первичную страховку ответственности не меньше $50,000 на человека и $100,000 на происшествие за гибель и травмы, плюс $25,000 за ущерб имуществу, а также PIP и покрытие от незастрахованных водителей по правилам [s. 627.727](' + S.s727 + '), которые позволяют отказаться от него письменно. Требование можно выполнить вашей страховкой, страховкой компании-приложения или их сочетанием.',
      '**С момента, когда вы приняли заказ, и до выхода последнего пассажира:** не меньше $1 млн первичной ответственности за гибель, травмы и ущерб имуществу, PIP в минимумах, установленных для лимузина, и покрытие от незастрахованных водителей на тех же условиях. Дорога к пассажиру тоже считается.',
    ] },
    { type: 'p', text: 'Если страховка водителя на эти этапы прекратилась или не даёт нужного покрытия, страховка компании-приложения обязана оплачивать претензию с первого доллара и защищать по ней. И это покрытие не может зависеть от того, откажет ли сначала ваша личная страховая.' },

    { type: 'h2', text: 'Личный полис может исключить всё, пока приложение включено' },
    { type: 'p', text: 'Этого не ожидает почти никто. Пункт 627.748(8) позволяет страховщику по личному автополису исключить **любое и всё** покрытие, пока вы на линии или везёте пассажира: ответственность, покрытие от незастрахованных водителей, медицинские расходы, comprehensive, collision и PIP. Особые формулировки в полисе для этого не нужны. Тот же пункт сохраняет в силе старые исключения для машин, которые перевозят людей или грузы за плату.' },
    { type: 'p', text: 'Ни один из этих минимумов не оплачивает ремонт вашей собственной машины — это отдельный вопрос. Прочитайте письменное уведомление о страховке, которое приложение обязано дать вам до первой поездки: по закону там указаны покрытие и лимиты компании и предупреждение, что ваш личный полис может не действовать. Закон также разрешает страховщику покрывать работу в такси по договору или дополнению (endorsement) — спросите, можно ли так изменить ваш полис.' },
    { type: 'p', text: 'Хорошая новость: эти исключения не уменьшают покрытие для членов семьи и других разрешённых водителей по вашему полису, если их нет в машине, пока вы работаете.' },

    { type: 'h2', text: 'Доставка еды и посылок — другое дело' },
    { type: 'p', text: 'Закон о такси-приложениях написан про **пассажиров**, то есть про заказанные поездки людей. Минимумов страховки для перевозки еды, продуктов или посылок с включённым приложением он не устанавливает. Закон Флориды о платформах доставки еды, [s. 509.103, F.S.](' + S.s509103 + '), лишь требует, чтобы в договоре платформы с каждым рестораном были прописаны требования к страховке курьеров и кто её оплачивает.' },
    { type: 'p', text: 'Поэтому для курьера главное — собственный полис и условия приложения. Многие личные полисы исключают использование машины для перевозки грузов за плату, и закон о такси-приложениях прямо оставляет такие исключения в силе. Если вы развозите заказы для своего бизнеса — кейтеринг, запчасти и т. п., — это коммерческое использование: смотрите наши страницы о [рабочих машинах](/ru/work-truck-insurance-florida) и [коммерческом страховании](/ru/commercial-insurance-florida-city).' },

    { type: 'h2', text: 'Поездки мимо приложения' },
    { type: 'p', text: 'Если пассажир платит вам напрямую за поездку, заказанную не через приложение, правила для такси-приложений уже не действуют. В обязательном уведомлении приложение должно предупредить, что такие поездки подпадают под требования для машин, перевозящих пассажиров за плату, из [s. 324.032(1), F.S.](' + S.s324032 + '), а их нарушение грозит наказанием вплоть до мисдиминора второй степени. Для такси FLHSMV указывает $125,000 на человека, $250,000 на происшествие и $50,000 за ущерб имуществу ([FLHSMV](' + S.flhsmv + ')).' },

    { type: 'h2', text: 'Если авария случилась во время работы' },
    { type: 'ol', items: [
      'Отойдите в безопасное место, звоните 911, если есть пострадавшие, и сообщите об аварии.',
      'Покажите подтверждение страховки на время работы в приложении. Закон требует всегда иметь его при себе, когда вы пользуетесь приложением; электронная копия на телефоне допускается ([s. 316.646](' + S.s316646 + ')).',
      'Если спросят, скажите другим водителям, страховым компаниям и полиции, были ли вы на линии или в поездке. Этого требует закон.',
      'Сообщите об аварии и в приложении, и своей страховой. При рассмотрении претензии компания-приложение обязана предоставить время ваших входов и выходов с линии за 12 часов до и после аварии.',
      'Если страховщик приложения платит за вашу машину по collision или comprehensive, по закону деньги идут в мастерскую или на имя владельца и кредитора вместе.',
    ] },
    { type: 'p', text: 'В нашем [руководстве после аварии в Майами-Дейд](/ru/auto-insurance-after-accident-miami-dade) — про фотографии, протоколы и сроки претензии.' },

    { type: 'h2', text: 'Что спросить до выхода на линию' },
    { type: 'ul', items: [
      'Исключает ли мой полис время, когда включено такси-приложение или приложение доставки? Можно ли добавить дополнение под такую работу?',
      'Что сказано в письменном уведомлении приложения о его покрытии и лимитах на каждом этапе?',
      'Застрахована ли моя машина по collision и comprehensive, пока я работаю, и по какому полису?',
      'Есть ли у меня основа: [обязательные во Флориде PIP и ответственность за ущерб имуществу](/ru/blog/florida-minimum-car-insurance-requirements) и [покрытие от незастрахованных водителей](/ru/blog/uninsured-motorist-coverage-florida)?',
      'Требует ли кредит или лизинг определённого покрытия ущерба машине? См. также [comprehensive и collision](/ru/blog/comprehensive-vs-collision-florida).',
    ] },
    { type: 'p', text: 'Покрытие всегда зависит от конкретного полиса, его дополнений и условий приложения. Перед следующей сменой поговорите с лицензированным агентом. В M&K Agency во Флорида-Сити мы разберём ваш автополис вместе с вами, по-русски тоже ([о русскоязычном агенте](/ru/russian-speaking-insurance-agent-miami)): [запросите расчёт](/ru/quote) или позвоните [(305) 859-3953](' + TEL + '), с понедельника по пятницу с 9 до 6, в субботу по записи.' },
  ],
  faq: [
    { q: 'Покрывает ли меня личная автостраховка, когда я работаю в такси-приложении во Флориде?', a: 'Не обязательно. Закон Флориды позволяет страховщику по личному полису исключить всё покрытие, пока вы на линии или везёте пассажира. На эти периоды закон требует другое покрытие — его может дать ваш полис, компания-приложение или обе стороны. Проверьте свой полис и письменное уведомление приложения.' },
    { q: 'Какая страховка требуется во Флориде, когда приложение включено?', a: 'На линии в ожидании заказа: не меньше $50,000 на человека и $100,000 на происшествие за травмы и $25,000 за ущерб имуществу, плюс PIP и покрытие от незастрахованных водителей (от него можно письменно отказаться). С принятия заказа до выхода последнего пассажира: не меньше $1 млн первичной ответственности, PIP и покрытие от незастрахованных водителей.' },
    { q: 'Распространяется ли закон о такси-приложениях на курьеров доставки еды?', a: 'Нет. Статья 627.748 касается заказанных поездок пассажиров. При доставке всё зависит от вашего полиса и условий приложения, а многие личные полисы исключают перевозку грузов за плату.' },
    { q: 'Нужно ли регистрировать машину как коммерческую, чтобы работать в такси-приложении?', a: 'Нет. Закон Флориды прямо говорит, что водитель не обязан регистрировать машину для заказанных поездок как коммерческое транспортное средство. Требования к страховке на время работы в приложении при этом действуют.' },
  ],
  sources: [
    { label: 'Статуты Флориды, ст. 627.748 (2026): транспортные сетевые компании (на англ.)', url: S.s748 },
    { label: 'Статуты Флориды, ст. 324.032 (2026): машины для перевозки пассажиров за плату (на англ.)', url: S.s324032 },
    { label: 'Статуты Флориды, ст. 509.103 (2026): платформы доставки еды (на англ.)', url: S.s509103 },
    { label: 'Статуты Флориды, ст. 316.646 (2026): подтверждение страховки (на англ.)', url: S.s316646 },
    { label: 'Статуты Флориды, ст. 627.727 (2026): покрытие от незастрахованных водителей (на англ.)', url: S.s727 },
    { label: 'FLHSMV: требования к страховке во Флориде (на англ.)', url: S.flhsmv },
    { label: 'Florida DFS: обзор личного автострахования (на англ.)', url: S.dfsAuto },
  ],
};

export const post: BlogPost = {
  slug: 'rideshare-delivery-driving-insurance-florida',
  datePublished: '2026-12-17',
  translations: { en, es, ru },
};
