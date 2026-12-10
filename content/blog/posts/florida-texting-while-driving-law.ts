import type { BlogPost, PostTranslation } from '../types';

// New article 2026-12-10 (ET) (content plan 2026-11, row 2026-12-12, published early as the next unused row;
// content_calendar.csv row 81). Facts checked the morning of 2026-12-10 against official sources
// (notes in /workspace/articles/florida-texting-while-driving-law_sources.md):
// - s. 316.305 F.S. (2026): (3)(a) no manual typing/entering or reading data for nonvoice interpersonal communication
//   while operating; stationary vehicle not operated; (3)(b) exceptions; (3)(c) search/warrant rights; (3)(d) billing
//   records only in a death/personal-injury crash; (4)(a) nonmoving, (4)(b) 2nd within 5 years moving.
// - s. 316.306 F.S. (2026): handheld ban in designated school crossing, school zone, work zone (workers present or
//   operating equipment); hands-free/Bluetooth allowed; device definition; moving violation, 3 points; first-offense
//   FLHSMV-approved safety program (penalty may be waived, points waived); clerk may dismiss with proof of hands-free
//   equipment purchase; billing records only in death/serious-bodily-injury crash.
// - s. 322.27(3) F.S.: 12 points/12 months suspension up to 30 days; wireless use resulting in crash 6 points; other
//   moving violations 3 points; +2 points for moving violation with wireless use in a school safety zone.
// - s. 318.18(2), (3)(a), (12)(a) F.S.: $30 nonmoving, $60 moving base; court costs in addition.
// - FLHSMV distracted-driving and texting pages: primary offense since July 1, 2019; 1st nonmoving no points,
//   2nd moving with 3 points.
// - flsenate.gov: HB 1241 (2026) died in House State Affairs Committee 3/13/2026; SB 1152 (2026) died in
//   Transportation 3/13/2026. No statewide hands-free law in the 2026 statutes.
// - FMCSA distracted driving page: interstate truck/bus drivers and placarded hazmat drivers may not text or use
//   hand-held phones; hands-free phone in close proximity only.
// No insurance-premium consequences stated. No private insurer named, no prices.
const S = {
  s316305: 'https://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=0300-0399/0316/Sections/0316.305.html',
  s316306: 'https://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=0300-0399/0316/Sections/0316.306.html',
  s32227: 'https://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=0300-0399/0322/Sections/0322.27.html',
  s31818: 'https://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=0300-0399/0318/Sections/0318.18.html',
  flhsmvDistracted: 'https://www.flhsmv.gov/safety-center/driving-safety/distracted-driving/',
  flhsmvTexting: 'https://www.flhsmv.gov/safety-center/driving-safety/texting/',
  hb1241: 'https://www.flsenate.gov/Session/Bill/2026/1241',
  sb1152: 'https://www.flsenate.gov/Session/Bill/2026/1152',
  fmcsa: 'https://www.fmcsa.dot.gov/driver-safety/distracted-driving',
};
const TEL = 'tel:+13058593953';

const en: PostTranslation = {
  title: 'Florida’s Texting-While-Driving Law: What Is Banned, School and Work Zones, and Points',
  metaTitle: 'Florida Texting While Driving Law Explained | M&K Agency',
  description: 'What Florida’s texting ban covers, where handheld phone use is banned outright, how tickets and points work, and why there is still no statewide hands-free law.',
  excerpt: 'Florida bans texting behind the wheel, and in school and active work zones the phone has to leave your hand. Here is what the two statutes say and how tickets add points.',
  ogAlt: 'Illustration of a smartphone in a dashboard mount with a crossed-out message bubble, a school zone sign, an orange work zone cone and a blue shield with a check mark',
  category: 'Car insurance',
  body: [
    { type: 'p', text: 'December traffic in South Miami-Dade is heavy: holiday shopping, school pickup lines and road crews at work. It is also when many drivers ask us the same question: “Is it illegal now to hold the phone while driving in Florida?” The honest answer is that it depends on what you are doing with the phone and where you are.' },
    { type: 'p', text: 'Florida has two separate rules. One bans texting everywhere while you drive. The other bans **any** handheld phone use, calls included, in school zones, school crossings and active work zones.' },
    { type: 'callout', title: 'In short', text: 'Typing or reading messages while driving is illegal anywhere in Florida. In a designated school zone, school crossing or active work zone, the phone must be hands-free. A first texting ticket is a nonmoving violation; a second within five years, and any school or work zone ticket, is a moving violation with points. As of December 2026, Florida has no general hands-free law.' },

    { type: 'h2', text: 'The statewide rule: no texting while the car is moving' },
    { type: 'p', text: 'The “Florida Ban on Texting While Driving Law” ([s. 316.305](' + S.s316305 + ')) says you may not operate a motor vehicle while manually typing or entering multiple letters, numbers or symbols into a wireless device, or while sending or reading data for nonvoice communication. The statute names texting, e-mailing and instant messaging, and says the list is not limited to those three.' },
    { type: 'p', text: 'Since July 1, 2019, this has been a primary offense, so an officer can stop you for texting alone, without any other violation ([FLHSMV](' + S.flhsmvDistracted + ')). The statute also says that a vehicle that is stationary is not being operated for purposes of this ban.' },

    { type: 'h2', text: 'What s. 316.305 still allows' },
    { type: 'p', text: 'Outside school and work zones, the law lists exceptions. You are not breaking the texting ban when you are:' },
    { type: 'ul', items: [
      'Using a device or system for navigation.',
      'Communicating in a way that does not require typing multiple characters or reading messages, such as a voice call, other than a touch to activate, deactivate or start a feature.',
      'Receiving navigation, traffic, weather or emergency alerts, data used by the vehicle itself, or radio broadcasts.',
      'Reporting an emergency or criminal or suspicious activity to law enforcement.',
      'Performing official duties as an emergency vehicle operator, law enforcement, fire service or EMS professional.',
    ] },
    { type: 'p', text: 'These exceptions are narrower than they sound. Reading a text while traffic moves, or typing a quick reply while rolling toward a light, is still covered by the ban.' },

    { type: 'h2', text: 'School zones and active work zones: hands-free only' },
    { type: 'p', text: 'The second rule ([s. 316.306](' + S.s316306 + ')) bans using a wireless device **in a handheld manner** in a designated school crossing, school zone or work zone. This covers phone calls too, and the device can be a cell phone, tablet, laptop, two-way messaging device or handheld game. Features built into the car that do not require a handheld device are not included.' },
    { type: 'p', text: 'The work zone part applies only when construction workers are present or operating equipment on or right next to the road. Hands-free use, including a factory or after-market Bluetooth system, is allowed, and so is hands-free navigation. Officers have been able to issue citations under this section since January 1, 2020.' },

    { type: 'h2', text: 'Tickets, fines and points' },
    { type: 'ul', items: [
      '**First texting ticket (s. 316.305):** a noncriminal nonmoving violation. FLHSMV notes that no points are assessed.',
      '**Second texting ticket within five years:** a moving violation. FLHSMV notes that three points are assessed.',
      '**School or work zone handheld ticket (s. 316.306):** a moving violation with three points under [s. 322.27](' + S.s32227 + ').',
      '**Phone use that results in a crash:** unlawful use of a wireless device resulting in a crash carries six points. A moving violation committed while unlawfully using a phone in a school safety zone adds two more.',
    ] },
    { type: 'p', text: 'Under [s. 318.18](' + S.s31818 + '), the base fine is $30 for a nonmoving violation and $60 for most moving violations. Court costs are added on top, so the total on the citation is higher. Points add up: 12 points within 12 months can lead to a license suspension of up to 30 days, and higher totals mean longer suspensions.' },
    { type: 'p', text: 'For a **first** school or work zone ticket, s. 316.306 gives you two options. You can complete a wireless communications device driving safety program approved by FLHSMV, after which the penalty may be waived and the points must be waived. Or the clerk may dismiss the case, with court costs, if you show proof that you bought hands-free equipment for your phone.' },

    { type: 'h2', text: 'Your phone during a traffic stop' },
    { type: 'p', text: 'Both statutes protect the phone itself. An officer who stops you for one of these violations must tell you that you have the right to decline a search of your device, may not access it without a warrant, and may not take it while waiting for one. Phone billing records can be used as evidence only after a crash with death or injury (for the work and school zone rule, death or serious bodily injury).' },

    { type: 'h2', text: 'Work trucks and commercial drivers' },
    { type: 'p', text: 'Federal rules are stricter. The [FMCSA](' + S.fmcsa + ') prohibits interstate truck and bus drivers, and drivers hauling placardable amounts of hazardous materials, from texting or holding a phone while driving. They may only use a hands-free phone located close to the driver. Our guide on [when a helper drives your work truck](/en/blog/work-truck-helper-driver-florida) covers the other driver questions.' },

    { type: 'h2', text: 'Is a hands-free law coming?' },
    { type: 'p', text: 'Not yet. In the 2026 session, [HB 1241](' + S.hb1241 + ') died in the House State Affairs Committee and [SB 1152](' + S.sb1152 + ') died in the Senate Transportation Committee, both on March 13, 2026. New bills may be filed for 2027, but a bill is not law until it passes and takes effect. Read the current statute before believing a post that says the rules changed.' },

    { type: 'h2', text: 'Where insurance fits in' },
    { type: 'p', text: 'A citation goes on your driving record, and a crash caused while looking at a phone is handled like any other crash: your [property damage liability and PIP](/en/blog/florida-minimum-car-insurance-requirements), plus [collision](/en/blog/comprehensive-vs-collision-florida) if you carry it, respond under the terms of your policy. If the other driver was the one on the phone and has little or no coverage, [uninsured motorist coverage](/en/blog/uninsured-motorist-coverage-florida) can matter. How a ticket or a claim affects your policy depends on the policy, so ask your agent instead of guessing. If the crash already happened, see [what to do after a car accident in Miami-Dade](/en/auto-insurance-after-accident-miami-dade).' },
    { type: 'p', text: 'This is general information, not legal advice. Coverage depends on the policy, so review your situation with a licensed agent. M&K Agency is at 33550 S Dixie Hwy, Suite 102, in Florida City, Monday to Friday 9 to 6, Saturday by appointment. See our [car insurance page](/en/car-insurance-florida-city), [request a quote](/en/quote) or call [(305) 859-3953](' + TEL + ').' },
  ],
  faq: [
    { q: 'Is it illegal to hold your phone while driving in Florida?', a: 'Holding a phone is not banned everywhere. Texting, e-mailing and messaging while driving are illegal statewide, and in designated school zones, school crossings and active work zones any handheld use, including calls, is banned. Elsewhere, voice calls are not covered by the texting ban.' },
    { q: 'Can I use GPS on my phone while driving in Florida?', a: 'Yes. The texting ban has an exception for navigation. In school and active work zones, navigation must be hands-free, so mount the phone and set the route before you drive.' },
    { q: 'How many points is a texting ticket in Florida?', a: 'FLHSMV says a first texting violation has no points and a second within five years has three. A handheld ticket in a school or work zone is three points, and unlawful phone use that results in a crash is six.' },
    { q: 'Can I text at a red light in Florida?', a: 'The statute says a stationary vehicle is not being operated for purposes of the texting ban. Traffic can move at any moment, though, and in school and work zones the safer habit is to leave the phone alone until you are parked.' },
  ],
  sources: [
    { label: 'Florida Statutes s. 316.305 (2026), Florida Ban on Texting While Driving Law', url: S.s316305 },
    { label: 'Florida Statutes s. 316.306 (2026), school and work zones, handheld device prohibition', url: S.s316306 },
    { label: 'Florida Statutes s. 322.27 (2026), driver license point system', url: S.s32227 },
    { label: 'Florida Statutes s. 318.18 (2026), amount of penalties and court costs', url: S.s31818 },
    { label: 'FLHSMV, Put It Down: distracted driving', url: S.flhsmvDistracted },
    { label: 'FLHSMV, texting and driving as a primary offense', url: S.flhsmvTexting },
    { label: 'Florida Senate, HB 1241 (2026) Hands-free Driving, bill history', url: S.hb1241 },
    { label: 'Florida Senate, SB 1152 (2026) Hands-free Driving, bill history', url: S.sb1152 },
    { label: 'FMCSA, distracted driving rules for commercial motor vehicle drivers', url: S.fmcsa },
  ],
};

const es: PostTranslation = {
  title: 'La ley de Florida sobre textear al manejar: qué está prohibido, zonas escolares y de obras, y puntos',
  metaTitle: 'Textear y manejar en Florida: lo que dice la ley | M&K Agency',
  description: 'Qué prohíbe la ley de Florida sobre textear al manejar, dónde no puede usar el celular en la mano, cómo suman multas y puntos y por qué no hay ley manos libres.',
  excerpt: 'En Florida no se puede textear al manejar, y en zonas escolares y de obras el celular no puede estar en su mano. Le explicamos las dos leyes y cómo suman puntos las multas.',
  ogAlt: 'Ilustración de un celular en un soporte del tablero con una burbuja de mensaje tachada, una señal de zona escolar, un cono naranja de zona de obras y un escudo azul con una marca de verificación',
  category: 'Seguro de auto',
  body: [
    { type: 'p', text: 'En diciembre el tráfico en el sur de Miami-Dade se pone pesado, y muchos clientes nos preguntan: “¿Ya es ilegal tener el celular en la mano mientras manejo en Florida?”. La respuesta depende de lo que esté haciendo con el teléfono y de dónde esté.' },
    { type: 'p', text: 'Florida tiene dos reglas distintas. Una prohíbe textear al manejar en cualquier lugar. La otra prohíbe **cualquier** uso del celular en la mano, llamadas incluidas, en zonas escolares, cruces escolares y zonas de obras activas.' },
    { type: 'callout', title: 'En resumen', text: 'Escribir o leer mensajes al manejar es ilegal en toda Florida. En zonas escolares, cruces escolares y zonas de obras activas, el celular solo puede usarse manos libres. La primera multa por textear no suma puntos; la segunda en cinco años y cualquier multa en zona escolar o de obras sí. Florida aún no tiene ley general de manos libres.' },

    { type: 'h2', text: 'La regla estatal: no textear con el carro en marcha' },
    { type: 'p', text: 'La ley conocida como “Florida Ban on Texting While Driving Law” ([sección 316.305](' + S.s316305 + ')) dice que no se puede operar un vehículo mientras se escriben a mano varias letras, números o símbolos en un dispositivo inalámbrico, ni mientras se envían o leen datos para comunicarse sin voz. Menciona textos, correos y mensajería instantánea, sin limitarse a ellos.' },
    { type: 'p', text: 'Desde el 1 de julio de 2019 es una infracción primaria: un agente puede detenerlo solo por textear, aunque no haya cometido otra falta ([FLHSMV](' + S.flhsmvDistracted + ')). Un vehículo detenido no se considera en operación para esta prohibición.' },

    { type: 'h2', text: 'Lo que la sección 316.305 todavía permite' },
    { type: 'p', text: 'Fuera de esas zonas, no infringe la prohibición cuando:' },
    { type: 'ul', items: [
      'Usa el teléfono o un sistema para navegar (GPS).',
      'Se comunica de una forma que no exige escribir varios caracteres ni leer mensajes, como una llamada de voz, tocando la pantalla solo para activar, desactivar o iniciar una función.',
      'Recibe alertas de navegación, tráfico, clima o emergencias, datos que usa el propio vehículo o transmisiones de radio.',
      'Reporta una emergencia o una actividad delictiva o sospechosa a la policía.',
      'Es policía, bombero, paramédico o conductor de un vehículo de emergencia en funciones oficiales.',
    ] },
    { type: 'p', text: 'Ojo: leer un texto con el tráfico en movimiento, o contestar rápido mientras se acerca al semáforo, sigue prohibido.' },

    { type: 'h2', text: 'Zonas escolares y de obras: solo manos libres' },
    { type: 'p', text: 'La segunda regla ([sección 316.306](' + S.s316306 + ')) prohíbe usar un dispositivo inalámbrico **en la mano** en un cruce escolar, una zona escolar o una zona de obras designada. Incluye las llamadas y aplica a celulares, tabletas, laptops y videojuegos portátiles, pero no a las funciones integradas del carro que no requieren un aparato en la mano.' },
    { type: 'p', text: 'En las zonas de obras, la regla aplica solo cuando hay trabajadores presentes u operando equipo en la vía o justo al lado. El uso manos libres, incluido el Bluetooth de fábrica o instalado después, está permitido, igual que la navegación manos libres. Se multa bajo esta sección desde el 1 de enero de 2020.' },

    { type: 'h2', text: 'Multas, costos y puntos' },
    { type: 'ul', items: [
      '**Primera multa por textear (sección 316.305):** infracción civil sin movimiento (nonmoving). FLHSMV indica que no se asignan puntos.',
      '**Segunda multa por textear dentro de cinco años:** infracción de movimiento (moving). FLHSMV indica que se asignan tres puntos.',
      '**Celular en la mano en zona escolar o de obras (sección 316.306):** infracción de movimiento con tres puntos según la [sección 322.27](' + S.s32227 + ').',
      '**Uso del celular que termina en un choque:** el uso ilegal de un dispositivo inalámbrico que causa un choque suma seis puntos. Una infracción de movimiento cometida mientras usa el celular ilegalmente en una zona escolar suma dos puntos más.',
    ] },
    { type: 'p', text: 'Según la [sección 318.18](' + S.s31818 + '), la multa base es de $30 para una infracción sin movimiento y de $60 para la mayoría de las infracciones de movimiento. Se suman los costos de corte, así que el total es mayor. Los puntos se acumulan: 12 puntos en 12 meses pueden llevar a una suspensión de la licencia de hasta 30 días, y con más puntos la suspensión es más larga.' },
    { type: 'p', text: 'Para una **primera** multa en zona escolar o de obras, la sección 316.306 da dos opciones. Puede completar un curso de seguridad sobre el uso de dispositivos al manejar aprobado por FLHSMV; al terminarlo, pueden eximirlo de la multa y, en todo caso, no se le asignan los puntos. O el secretario del tribunal puede desestimar el caso, cobrando los costos de corte, si usted demuestra que compró un equipo manos libres para su teléfono.' },

    { type: 'h2', text: 'Su celular durante una parada de tráfico' },
    { type: 'p', text: 'El agente que lo detenga por una de estas infracciones debe informarle que puede negarse a que revisen su celular; sin orden judicial no puede revisarlo ni quitárselo mientras espera la orden. Los registros de facturación del teléfono solo pueden usarse como prueba después de un choque con muertos o heridos (en la regla de zonas escolares y de obras, muerte o lesiones corporales graves).' },

    { type: 'h2', text: 'Camionetas de trabajo y conductores comerciales' },
    { type: 'p', text: 'Las reglas federales son más estrictas. La [FMCSA](' + S.fmcsa + ') prohíbe a los conductores de camiones y autobuses interestatales, y a quienes transportan materiales peligrosos que requieren placas de aviso, textear o sostener el teléfono mientras manejan. Solo pueden usar un teléfono manos libres colocado cerca del conductor. Vea también [cuando un ayudante maneja su camioneta de trabajo](/es/blog/work-truck-helper-driver-florida).' },

    { type: 'h2', text: '¿Viene una ley de manos libres?' },
    { type: 'p', text: 'Todavía no. En la sesión de 2026, el proyecto [HB 1241](' + S.hb1241 + ') murió en el Comité de Asuntos de Estado de la Cámara y el [SB 1152](' + S.sb1152 + ') murió en el Comité de Transporte del Senado, ambos el 13 de marzo de 2026. Un proyecto no es ley hasta que se aprueba y entra en vigor, así que revise el texto actual antes de creer que las reglas cambiaron.' },

    { type: 'h2', text: 'Dónde entra el seguro' },
    { type: 'p', text: 'Una multa queda en su récord de manejo, y un choque causado por mirar el celular se maneja como cualquier otro choque: su [cobertura de daños a la propiedad (PDL) y su PIP](/es/blog/florida-minimum-car-insurance-requirements), más la [cobertura de colisión](/es/blog/comprehensive-vs-collision-florida) si la tiene, responden según los términos de su póliza. Si el otro conductor iba con el celular y tiene poco o ningún seguro, la [cobertura de motorista no asegurado](/es/blog/uninsured-motorist-coverage-florida) puede hacer la diferencia. Cómo afecta una multa o un reclamo depende de su póliza; pregúntele a su agente. Si el choque ya ocurrió, vea [qué hacer después de un accidente de auto en Miami-Dade](/es/auto-insurance-after-accident-miami-dade).' },
    { type: 'p', text: 'Esta es información general, no asesoría legal. La cobertura depende de la póliza, así que revise su caso con un agente con licencia. M&K Agency está en 33550 S Dixie Hwy, Suite 102, en Florida City, de lunes a viernes de 9 a 6 y los sábados con cita. Vea nuestra [página de seguro de auto](/es/car-insurance-florida-city), [pida una cotización](/es/quote) o llame al [(305) 859-3953](' + TEL + ').' },
  ],
  faq: [
    { q: '¿Es ilegal tener el celular en la mano mientras maneja en Florida?', a: 'No en todas partes. Textear, mandar correos y usar mensajería al manejar es ilegal en todo el estado, y en zonas escolares, cruces escolares y zonas de obras activas está prohibido cualquier uso en la mano, incluidas las llamadas.' },
    { q: '¿Puedo usar el GPS del celular mientras manejo en Florida?', a: 'Sí. La prohibición de textear tiene una excepción para la navegación. En zonas escolares y de obras activas, la navegación debe ser manos libres, así que coloque el teléfono en un soporte y programe la ruta antes de salir.' },
    { q: '¿Cuántos puntos tiene una multa por textear en Florida?', a: 'Según FLHSMV, la primera infracción por textear no tiene puntos y la segunda dentro de cinco años tiene tres. Una multa por el celular en la mano en zona escolar o de obras tiene tres puntos, y el uso ilegal del celular que causa un choque tiene seis.' },
    { q: '¿Puedo textear en un semáforo en rojo en Florida?', a: 'La ley dice que un vehículo detenido no se considera en operación para efectos de la prohibición de textear. Aun así, lo más seguro es no tocar el celular hasta estacionarse.' },
  ],
  sources: [
    { label: 'Estatutos de Florida, sección 316.305 (2026): prohibición de textear al manejar', url: S.s316305 },
    { label: 'Estatutos de Florida, sección 316.306 (2026): zonas escolares y de obras, uso del dispositivo en la mano', url: S.s316306 },
    { label: 'Estatutos de Florida, sección 322.27 (2026): sistema de puntos de la licencia', url: S.s32227 },
    { label: 'Estatutos de Florida, sección 318.18 (2026): multas y costos de corte', url: S.s31818 },
    { label: 'FLHSMV, Put It Down: manejo distraído (en inglés)', url: S.flhsmvDistracted },
    { label: 'FLHSMV, textear al manejar como infracción primaria (en inglés)', url: S.flhsmvTexting },
    { label: 'Senado de Florida, HB 1241 (2026) Hands-free Driving, historial', url: S.hb1241 },
    { label: 'Senado de Florida, SB 1152 (2026) Hands-free Driving, historial', url: S.sb1152 },
    { label: 'FMCSA, reglas sobre manejo distraído para conductores comerciales (en inglés)', url: S.fmcsa },
  ],
};

const ru: PostTranslation = {
  title: 'Закон Флориды о переписке за рулём: что запрещено, зоны школ и дорожных работ, штрафные баллы',
  metaTitle: 'Переписка за рулём во Флориде: что говорит закон | M&K Agency',
  description: 'Что запрещает закон Флориды о переписке за рулём, где телефон нельзя держать в руке совсем, как работают штрафы и баллы и почему закона hands-free пока нет.',
  excerpt: 'Во Флориде нельзя писать сообщения за рулём, а в школьных зонах и зонах дорожных работ телефон нельзя даже держать в руке. Разбираем два закона и штрафные баллы.',
  ogAlt: 'Иллюстрация: смартфон в держателе на приборной панели с перечёркнутым облачком сообщения, знак школьной зоны, оранжевый конус зоны дорожных работ и синий щит с галочкой',
  category: 'Автострахование',
  body: [
    { type: 'p', text: 'В декабре на дорогах южного Miami-Dade тесно: праздничные покупки, очереди машин у школ, дорожные бригады на ремонте. Именно в это время нас чаще всего спрашивают: «Правда, что во Флориде теперь нельзя держать телефон в руке за рулём?» Ответ зависит от того, что вы делаете с телефоном и где находитесь.' },
    { type: 'p', text: 'Во Флориде действуют два отдельных правила. Первое запрещает переписку за рулём везде. Второе запрещает **любое** использование телефона в руке, включая звонки, в школьных зонах, на школьных переходах и в зонах дорожных работ, где идут работы. Ниже: что говорит каждый закон, что остаётся разрешённым и как штрафы попадают в вашу историю вождения.' },
    { type: 'callout', title: 'Коротко', text: 'Набирать или читать сообщения за рулём запрещено по всей Флориде. В школьной зоне, на школьном переходе и в действующей зоне дорожных работ телефоном можно пользоваться только в режиме hands-free. Первый штраф за переписку считается нарушением без движения (nonmoving), второй в течение пяти лет и любой штраф в школьной или рабочей зоне идут как нарушения при движении (moving) со штрафными баллами. На декабрь 2026 года общего закона hands-free во Флориде нет.' },

    { type: 'h2', text: 'Общее правило штата: никакой переписки, пока машина едет' },
    { type: 'p', text: 'Закон, который так и называется, «Florida Ban on Texting While Driving Law» ([s. 316.305](' + S.s316305 + ')), запрещает управлять машиной, вручную набирая несколько букв, цифр или символов на беспроводном устройстве, а также отправляя или читая данные для неголосового общения. В законе названы SMS, электронная почта и мессенджеры, и прямо сказано, что этим список не ограничивается.' },
    { type: 'p', text: 'С 1 июля 2019 года это основное нарушение: полицейский может остановить вас только за переписку, даже если других нарушений нет ([FLHSMV](' + S.flhsmvDistracted + ')). В законе также указано, что стоящая машина для целей этого запрета не считается находящейся в управлении.' },

    { type: 'h2', text: 'Что s. 316.305 всё же разрешает' },
    { type: 'p', text: 'За пределами школьных и рабочих зон закон перечисляет исключения. Вы не нарушаете запрет, если:' },
    { type: 'ul', items: [
      'пользуетесь телефоном или системой для навигации;',
      'общаетесь так, что не нужно набирать текст или читать сообщения, например голосом по телефону, а экрана касаетесь только чтобы включить, выключить или запустить функцию;',
      'получаете навигационные подсказки, предупреждения о пробках, погоде или чрезвычайных ситуациях, данные самой машины или радиопередачи;',
      'сообщаете полиции о чрезвычайной ситуации, преступлении или подозрительных действиях;',
      'выполняете служебные обязанности как водитель экстренной машины, полицейский, пожарный или медик скорой помощи.',
    ] },
    { type: 'p', text: 'Эти исключения уже, чем кажется. Прочитать сообщение, пока поток движется, или быстро ответить, подъезжая к светофору, по-прежнему запрещено.' },

    { type: 'h2', text: 'Школьные зоны и зоны дорожных работ: только hands-free' },
    { type: 'p', text: 'Второе правило ([s. 316.306](' + S.s316306 + ')) запрещает пользоваться беспроводным устройством **в руке** на обозначенном школьном переходе, в школьной зоне или в зоне дорожных работ. Сюда относятся и звонки, а устройством считается телефон, планшет, ноутбук, устройство для обмена сообщениями или портативная игра. Встроенные функции машины, для которых не нужно ничего держать в руке, под запрет не попадают.' },
    { type: 'p', text: 'В зоне дорожных работ правило действует, только когда на дороге или прямо рядом с ней находятся рабочие или работает техника. Hands-free, в том числе заводской или установленный позже Bluetooth, разрешён, как и навигация в режиме hands-free. Штрафовать по этой статье начали с 1 января 2020 года.' },

    { type: 'h2', text: 'Штрафы, судебные сборы и баллы' },
    { type: 'ul', items: [
      '**Первый штраф за переписку (s. 316.305):** некриминальное нарушение без движения (nonmoving). По данным FLHSMV, баллы не начисляются.',
      '**Второй штраф за переписку в течение пяти лет:** нарушение при движении (moving). По данным FLHSMV, начисляются три балла.',
      '**Телефон в руке в школьной или рабочей зоне (s. 316.306):** нарушение при движении, три балла по [s. 322.27](' + S.s32227 + ').',
      '**Телефон, из-за которого произошла авария:** незаконное использование беспроводного устройства, повлёкшее ДТП, стоит шесть баллов. Если нарушение при движении совершено с незаконным использованием телефона в школьной зоне, добавляются ещё два балла.',
    ] },
    { type: 'p', text: 'По [s. 318.18](' + S.s31818 + ') базовый штраф составляет $30 за нарушение без движения и $60 за большинство нарушений при движении. Сверху добавляются судебные сборы, поэтому итоговая сумма больше. Баллы накапливаются: 12 баллов за 12 месяцев могут привести к приостановке прав на срок до 30 дней, а при большем количестве баллов срок дольше.' },
    { type: 'p', text: 'Если это **первый** штраф в школьной или рабочей зоне, s. 316.306 даёт два варианта. Можно пройти курс безопасного обращения с мобильными устройствами за рулём, одобренный FLHSMV: после него штраф могут отменить, а баллы снимаются обязательно. Либо секретарь суда может закрыть дело с оплатой судебных сборов, если вы покажете чек на покупку оборудования hands-free для своего телефона.' },

    { type: 'h2', text: 'Ваш телефон при остановке полицией' },
    { type: 'p', text: 'Оба закона защищают сам телефон. Полицейский, остановивший вас за такое нарушение, обязан сообщить, что вы вправе отказаться от обыска устройства. Без ордера он не может открыть телефон и не может забрать его, пока ордер не получен. Детализация счетов за связь может служить доказательством только после аварии с погибшими или пострадавшими (для правила о школьных и рабочих зонах: с погибшими или тяжёлыми травмами).' },

    { type: 'h2', text: 'Рабочие машины и коммерческие водители' },
    { type: 'p', text: 'Федеральные правила строже. [FMCSA](' + S.fmcsa + ') запрещает водителям грузовиков и автобусов в межштатных перевозках, а также тем, кто везёт опасные грузы с обязательной маркировкой, переписываться или держать телефон в руке за рулём. Им можно пользоваться только телефоном hands-free, закреплённым рядом с водителем. Даже если ваши машины не выезжают из Флориды, письменное правило о телефоне для бригады ввести несложно. Другие вопросы о водителях разобраны в статье о том, [что, если вашу рабочую машину ведёт помощник](/ru/blog/work-truck-helper-driver-florida).' },

    { type: 'h2', text: 'Будет ли закон hands-free?' },
    { type: 'p', text: 'Пока нет. На сессии 2026 года законопроект [HB 1241](' + S.hb1241 + ') не вышел из комитета Палаты представителей по делам штата, а [SB 1152](' + S.sb1152 + ') не вышел из транспортного комитета Сената: оба «умерли» 13 марта 2026 года. На 2027 год могут внести новые законопроекты, но законом проект становится только после принятия и вступления в силу. Прежде чем верить посту о том, что правила изменились, проверьте действующий текст закона.' },

    { type: 'h2', text: 'При чём здесь страховка' },
    { type: 'p', text: 'Штраф попадает в историю вождения, а авария из-за телефона рассматривается как любая другая: ваша [ответственность за ущерб имуществу (PDL) и PIP](/ru/blog/florida-minimum-car-insurance-requirements), а также [collision](/ru/blog/comprehensive-vs-collision-florida), если она у вас есть, работают по условиям полиса. Если с телефоном ехал другой водитель, а страховки у него мало или нет совсем, может пригодиться [покрытие от незастрахованных водителей](/ru/blog/uninsured-motorist-coverage-florida). Как штраф или страховой случай отразится на полисе, зависит от самого полиса, поэтому лучше спросить агента, чем гадать. Если авария уже случилась, прочитайте, [что делать после ДТП в Miami-Dade](/ru/auto-insurance-after-accident-miami-dade).' },
    { type: 'p', text: 'Это общая информация, а не юридическая консультация. Покрытие зависит от полиса, поэтому обсудите свою ситуацию с лицензированным агентом. M&K Agency находится по адресу 33550 S Dixie Hwy, Suite 102, Florida City; мы работаем с понедельника по пятницу с 9 до 6, в субботу по записи, и говорим по-русски ([русскоязычный страховой агент](/ru/russian-speaking-insurance-agent-miami)). Загляните на [страницу автострахования](/ru/car-insurance-florida-city), [запросите расчёт](/ru/quote) или позвоните: [(305) 859-3953](' + TEL + ').' },
  ],
  faq: [
    { q: 'Можно ли во Флориде держать телефон в руке за рулём?', a: 'Не везде запрещено. Переписка, почта и мессенджеры за рулём запрещены по всему штату, а в школьных зонах, на школьных переходах и в действующих зонах дорожных работ запрещено любое использование телефона в руке, включая звонки. Вне этих зон голосовые звонки под запрет на переписку не попадают.' },
    { q: 'Можно ли пользоваться навигатором в телефоне за рулём?', a: 'Да, для навигации в законе есть исключение. В школьных зонах и зонах дорожных работ навигация должна работать в режиме hands-free, поэтому закрепите телефон в держателе и задайте маршрут до начала поездки.' },
    { q: 'Сколько баллов дают за переписку за рулём во Флориде?', a: 'По данным FLHSMV, за первое нарушение баллы не начисляются, за второе в течение пяти лет начисляются три. Телефон в руке в школьной или рабочей зоне стоит три балла, а незаконное использование телефона, повлёкшее аварию, шесть.' },
    { q: 'Можно ли писать сообщения на красный свет?', a: 'По закону стоящая машина не считается находящейся в управлении для целей запрета на переписку. Но поток может тронуться в любую секунду, а в школьных и рабочих зонах надёжнее не трогать телефон, пока вы не припарковались.' },
  ],
  sources: [
    { label: 'Законы Флориды, s. 316.305 (2026): запрет на переписку за рулём', url: S.s316305 },
    { label: 'Законы Флориды, s. 316.306 (2026): школьные и рабочие зоны, запрет на устройство в руке', url: S.s316306 },
    { label: 'Законы Флориды, s. 322.27 (2026): система штрафных баллов', url: S.s32227 },
    { label: 'Законы Флориды, s. 318.18 (2026): размеры штрафов и судебных сборов', url: S.s31818 },
    { label: 'FLHSMV, Put It Down: отвлечённое вождение (на англ.)', url: S.flhsmvDistracted },
    { label: 'FLHSMV, переписка за рулём как основное нарушение (на англ.)', url: S.flhsmvTexting },
    { label: 'Сенат Флориды, HB 1241 (2026) Hands-free Driving, история законопроекта', url: S.hb1241 },
    { label: 'Сенат Флориды, SB 1152 (2026) Hands-free Driving, история законопроекта', url: S.sb1152 },
    { label: 'FMCSA, правила об отвлечённом вождении для коммерческих водителей (на англ.)', url: S.fmcsa },
  ],
};

export const post: BlogPost = {
  slug: 'florida-texting-while-driving-law',
  datePublished: '2026-12-10',
  translations: { en, es, ru },
};
