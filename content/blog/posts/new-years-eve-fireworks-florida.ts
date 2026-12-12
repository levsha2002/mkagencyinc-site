import type { BlogPost, PostTranslation } from '../types';

// New article 2026-12-12 (ET) (no unused content-plan rows left; new topic; content_calendar.csv row 85).
// Facts checked the morning of 2026-12-12 against official sources (raw copies in /workspace/fireworks/raw/;
// notes in /workspace/articles/new-years-eve-fireworks-florida_sources.md):
// - s. 791.01 F.S. (2026): (4)(a) "fireworks" incl. firecrackers, skyrockets, Roman candles; (4)(b) excludes
//   division-approved sparklers and certain toy caps; (4)(c) snakes/glow worms, smoke devices, party poppers,
//   snappers etc. permitted at all times; (7) seasonal retailer Jun 20-Jul 5 and Dec 10-Jan 2; (8) sparkler
//   definition; an unapproved sparkler is classified as fireworks.
// - s. 791.02(1): unlawful to sell at retail, use or explode fireworks except as provided; permitted public displays.
// - s. 791.08 (ch. 2020-11): designated holidays Jan 1, Jul 4, Dec 31; chapter does not prohibit use solely and
//   exclusively during a designated holiday; does not supersede local regulation per s. 10(5), ch. 2007-67;
//   recorded HOA covenants (ch. 720) not superseded, but an HOA board may not adopt rules abrogating the right.
// - s. 791.013: State Fire Marshal approves sparklers Feb 1; legal for sale until Jan 31 of the following year.
//   SFM Approved Sparkler Lists page: 2026-2027 list (Feb 1, 2026 - Jan 31, 2027).
// - s. 791.06: violation is a first-degree misdemeanor; s. 775.082(4)(a) up to 1 year; s. 775.083(1)(d) up to $1,000.
// - CPSC release Jun 24, 2026: 2025 at least 15 deaths, ~13,000 ED-treated injuries, ~1,300 sparkler injuries;
//   15-24 largest share; sparklers ~2,000 F; don't relight a dud, wait 20 minutes, soak it.
// - Miami-Dade Fire Rescue release Dec 30, 2025: anything that propels itself through the air, detonates or
//   explodes is illegal in Miami-Dade County; three-dates rule; paved surface 25 ft from houses, cars, trees;
//   adults only, one at a time; goggles; soak used fireworks; ABC extinguisher/hose/bucket; no intoxication.
// - FL DFS (Insurance Consumer Advocate) coverage types: dwelling (fire, smoke ...), personal property, personal
//   liability (someone injured on your property, can cover their medical expenses), additional living expenses;
//   every policy has exclusions. FL DFS auto overview: comprehensive / other than collision covers fire, theft,
//   windstorm, vandalism, flood, falling objects.
// - s. 627.70132(2) (2026): property claim notice within 1 year after the date of loss (supplemental 18 months).
// No private insurer named; coverage stated only as "depends on the policy".
const LEG = 'https://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=';
const S = {
  s79101: LEG + '0700-0799/0791/Sections/0791.01.html',
  s79102: LEG + '0700-0799/0791/Sections/0791.02.html',
  s79106: LEG + '0700-0799/0791/Sections/0791.06.html',
  s79108: LEG + '0700-0799/0791/Sections/0791.08.html',
  s791013: LEG + '0700-0799/0791/Sections/0791.013.html',
  s775082: LEG + '0700-0799/0775/Sections/0775.082.html',
  s775083: LEG + '0700-0799/0775/Sections/0775.083.html',
  s62770132: LEG + '0600-0699/0627/Sections/0627.70132.html',
  sfm: 'https://www.myfloridacfo.com/division/sfm/bfp/approved-sparkler-lists',
  cpsc: 'https://www.cpsc.gov/Newsroom/News-Releases/2026/CPSC-Shares-Fireworks-Safety-Tips-as-America-Turns-250',
  mdfr: 'https://www.miamidade.gov/global/release.page?Mduid_release=rel1767112431536587',
  dfsHome: 'https://www.myfloridacfo.com/division/ica/shoppingforinsurance/coverages',
  dfsAuto: 'https://www.myfloridacfo.com/division/consumers/understanding-insurance/personal-automobile-insurance-overview',
};
const TEL = 'tel:+13058593953';

const en: PostTranslation = {
  title: 'New Year’s Eve Fireworks in Florida: What the Law Allows and How Home and Auto Coverage Fit In',
  metaTitle: 'Are Fireworks Legal on New Year’s in Florida? | M&K Agency',
  description: 'Florida allows fireworks on Dec. 31 and Jan. 1, but local rules and HOA covenants still apply. What the law says and what to check on your home and auto policy.',
  excerpt: 'Florida law lets you use fireworks on New Year’s Eve and New Year’s Day. Here is what that rule covers, what it does not override, and how home and auto policies usually respond if something goes wrong.',
  ogAlt: 'Illustration of fireworks bursting in a night sky over a one-story Florida home with a palm tree, a parked car, a bucket of water and a blue shield with a check mark',
  category: 'Homeowners insurance',
  body: [
    { type: 'p', text: 'Every year around Christmas, clients in Florida City and Homestead ask us: “Can I set off fireworks in my driveway on New Year’s Eve, and if something catches fire, am I covered?” Here is what the law and a typical policy say.' },
    { type: 'callout', title: 'In short', text: 'Florida law allows fireworks on December 31, January 1 and July 4; approved sparklers and small novelties are allowed all year. Local rules and recorded HOA covenants still apply. If a firework damages your home, your car or a neighbor, coverage depends on your policy, so check it before the 31st.' },

    { type: 'h2', text: 'What Florida law allows on December 31 and January 1' },
    { type: 'p', text: 'Florida’s fireworks law starts from a ban. Under [s. 791.02](' + S.s79102 + '), it is unlawful to sell at retail, use or explode fireworks (firecrackers, skyrockets, Roman candles and similar items, as defined in [s. 791.01](' + S.s79101 + ')) except as the chapter allows, for example at a permitted public display run by a competent operator.' },
    { type: 'p', text: 'In 2020 the Legislature added [s. 791.08](' + S.s79108 + '). It names three “designated holidays”: New Year’s Day (January 1), Independence Day (July 4) and New Year’s Eve (December 31). The chapter “does not prohibit the use of fireworks solely and exclusively” on those days. The exception is about **using** fireworks on those dates only.' },

    { type: 'h2', text: 'Sparklers and novelties: legal all year, with one condition' },
    { type: 'p', text: 'Some products are not “fireworks” under Florida law at all. Snakes and glow worms, smoke devices, party poppers and snappers within the statute’s limits may be sold and used at any time. Sparklers are also excluded, but only if the State Fire Marshal has approved them. A sparkler that is not approved is classified as fireworks.' },
    { type: 'p', text: 'Under [s. 791.013](' + S.s791013 + '), the State Fire Marshal tests products and approves the list every February 1, and approved products may be sold until January 31 of the following year. The current list covers February 1, 2026 through January 31, 2027 and is posted on the [State Fire Marshal’s approved sparkler page](' + S.sfm + '). If a sparkler is not on the list, it has not been approved. State law defines seasonal sparkler retailers as those selling from June 20 to July 5 and from December 10 to January 2, which is why sales tents appear this time of year.' },

    { type: 'h2', text: 'What the holiday rule does not override' },
    { type: 'ul', items: [
      '**Local rules.** Section 791.08 says it is not meant to supersede local government fireworks regulations preserved under a 2007 state law. Miami-Dade Fire Rescue’s [December 30, 2025 release](' + S.mdfr + ') warns that anything that propels itself through the air, detonates or explodes is illegal in Miami-Dade County, while also noting the three-date rule. If unsure, ask your city or the county before you buy.',
      '**Your HOA’s recorded covenants.** A properly recorded declaration of covenants of a homeowners’ association can still prohibit fireworks. What an HOA board cannot do is adopt new rules that try to take away a homeowner’s right to use fireworks on the designated holidays.',
      '**The other 362 days.** Outside the exceptions, violating chapter 791 is a first-degree misdemeanor ([s. 791.06](' + S.s79106 + ')), punishable by up to one year in jail ([s. 775.082](' + S.s775082 + ')) and a fine of up to $1,000 ([s. 775.083](' + S.s775083 + ')).',
    ] },

    { type: 'h2', text: 'Why fire departments worry about this week' },
    { type: 'p', text: 'The U.S. Consumer Product Safety Commission’s [June 2026 release](' + S.cpsc + ') reports at least 15 deaths and about 13,000 emergency-room-treated injuries linked to fireworks in 2025, about 1,300 of them involving sparklers alone. Sparklers burn at about 2,000 degrees Fahrenheit, so a child should never hold one unsupervised.' },
    { type: 'p', text: 'Miami-Dade Fire Rescue’s holiday checklist is practical:' },
    { type: 'ul', items: [
      'Light fireworks outdoors on a driveway or other paved surface, at least 25 feet from houses, cars, trees and anything that can burn.',
      'Only adults light fireworks, one at a time, then step back quickly. Wear safety goggles.',
      'Do not relight a dud. The CPSC says to wait at least 20 minutes and then soak it in water.',
      'Soak used fireworks in water before they go in the trash, and keep a hose, a bucket of water or an ABC-rated extinguisher nearby.',
      'Never handle fireworks after drinking. A professional public show is the safer choice.',
    ] },

    { type: 'h2', text: 'If a firework damages your home' },
    { type: 'p', text: 'According to the Florida Department of Financial Services’ [guide to homeowners coverages](' + S.dfsHome + '), dwelling coverage repairs or replaces your home after damage caused by fire, smoke and other perils, personal property coverage applies to your belongings, and additional living expenses coverage helps if covered damage forces you out. Every policy has exclusions, so your own policy wording and deductible decide how a claim is handled.' },
    { type: 'p', text: 'If something does catch fire, call 911 first. Then take photos, keep the fire department’s incident information and report the claim promptly. Under [s. 627.70132](' + S.s62770132 + '), a new or reopened property claim in Florida is barred unless notice is given within one year after the date of loss (18 months for a supplemental claim). Our [hurricane claim checklist](/en/blog/hurricane-claim-checklist-florida) shows how to document damage; the same steps work after a fire.' },

    { type: 'h2', text: 'If a guest or a neighbor gets hurt' },
    { type: 'p', text: 'The DFS guide describes personal liability coverage as protection if someone is injured on your property, and it can also cover their medical expenses. Whether a fireworks injury or a burned fence next door is covered depends on the facts and your policy’s terms. If you host a big crowd every New Year’s Eve, review your liability limit and ask whether an [umbrella policy](/en/blog/umbrella-insurance-explained-florida) makes sense.' },

    { type: 'h2', text: 'If a stray rocket lands on your car' },
    { type: 'p', text: 'Florida’s required auto coverages, PIP and property damage liability, pay for injuries to you and for damage you cause to other people’s property. They do not repair your own car ([see the minimum requirements](/en/blog/florida-minimum-car-insurance-requirements)). The DFS [auto insurance overview](' + S.dfsAuto + ') explains that comprehensive, or “other than collision,” coverage pays for damage from incidents other than a collision, including fire, vandalism and falling objects. If you carry only the minimums, park in the garage or away from where the neighborhood shoots fireworks. See [comprehensive vs. collision](/en/blog/comprehensive-vs-collision-florida) for the difference.' },

    { type: 'h2', text: 'A short checklist before December 31' },
    { type: 'ol', items: [
      'Check your city or county rules and your HOA’s recorded covenants.',
      'Buy only consumer products, and make sure any sparklers are on the 2026–2027 approved list.',
      'Pick a paved spot at least 25 feet from the house, cars and trees, with water ready.',
      'Move vehicles into the garage or away from the launch area.',
      'Check your declarations pages: liability limit, deductibles, and comprehensive on your cars.',
    ] },
    { type: 'p', text: 'This is general information, not legal advice. Coverage depends on your policy, so talk with a licensed agent about your situation. M&K Agency is at 33550 S Dixie Hwy, Suite 102, Florida City, open Monday to Friday 9 to 6 and Saturdays by appointment. You can review our [homeowners insurance page](/en/homeowners-insurance-florida-city) or [car insurance page](/en/car-insurance-florida-city), [request a quote](/en/quote), or call [(305) 859-3953](' + TEL + ').' },
  ],
  faq: [
    { q: 'Are fireworks legal in Florida on New Year’s Eve?', a: 'State law does not prohibit using fireworks on December 31, January 1 or July 4, as long as the use is limited to those days (s. 791.08). Local rules and recorded HOA covenants can still restrict them, so check with your city and HOA first.' },
    { q: 'Are sparklers legal in Florida all year?', a: 'Yes, if the State Fire Marshal has approved them. The current approved list runs from February 1, 2026 to January 31, 2027. A sparkler that is not on the list is treated as fireworks under Florida law.' },
    { q: 'Does homeowners insurance cover a fire caused by fireworks?', a: 'Homeowners policies commonly include dwelling coverage for fire and smoke damage, but every policy has exclusions and a deductible. Report damage promptly: Florida bars a new property claim not reported within one year.' },
    { q: 'Will my car insurance pay if fireworks damage my parked car?', a: 'Only if you carry comprehensive coverage, which DFS says covers fire, vandalism and falling objects, subject to your deductible. Florida’s required PIP and property damage liability do not pay to repair your own car.' },
  ],
  sources: [
    { label: 'Florida Statutes s. 791.08 (2026): use during designated holidays', url: S.s79108 },
    { label: 'Florida Statutes s. 791.01 (2026): definitions of fireworks and sparklers', url: S.s79101 },
    { label: 'Florida Statutes s. 791.02 (2026): sale and use of fireworks regulated', url: S.s79102 },
    { label: 'Florida Statutes s. 791.013 (2026): testing and approval of sparklers', url: S.s791013 },
    { label: 'Florida Statutes s. 791.06, s. 775.082 and s. 775.083 (2026): penalties', url: S.s79106 },
    { label: 'Florida State Fire Marshal: approved sparkler lists (2026–2027)', url: S.sfm },
    { label: 'U.S. CPSC: fireworks safety tips and 2025 injury data (June 24, 2026)', url: S.cpsc },
    { label: 'Miami-Dade Fire Rescue: New Year fireworks safety (Dec. 30, 2025)', url: S.mdfr },
    { label: 'Florida DFS: homeowners insurance coverage types', url: S.dfsHome },
    { label: 'Florida DFS: personal automobile insurance overview', url: S.dfsAuto },
    { label: 'Florida Statutes s. 627.70132 (2026): notice of property insurance claim', url: S.s62770132 },
  ],
};

const es: PostTranslation = {
  title: 'Fuegos artificiales en Fin de Año en Florida: qué permite la ley y qué cubre su seguro de casa y de auto',
  metaTitle: '¿Son legales los fuegos artificiales en Florida? | M&K Agency',
  description: 'Florida permite fuegos artificiales el 31 de diciembre y el 1 de enero, pero las reglas locales y de la HOA siguen vigentes. La ley y qué revisar en su póliza.',
  excerpt: 'La ley de Florida permite usar fuegos artificiales en Nochevieja y Año Nuevo. Le explicamos qué abarca esa regla, qué no cambia y cómo suelen responder las pólizas de casa y de auto si algo sale mal.',
  ogAlt: 'Ilustración de fuegos artificiales en el cielo nocturno sobre una casa de un piso en Florida con una palmera, un carro estacionado, un cubo de agua y un escudo azul con una marca de verificación',
  category: 'Seguro de vivienda',
  body: [
    { type: 'p', text: 'Cada diciembre, clientes de Florida City y Homestead nos preguntan: “¿Puedo prender fuegos artificiales frente a mi casa en Nochevieja? Y si algo se quema, ¿el seguro me cubre?”. Esto es lo que dicen la ley y una póliza típica.' },
    { type: 'callout', title: 'En resumen', text: 'En Florida se pueden usar fuegos artificiales el 31 de diciembre, el 1 de enero y el 4 de julio; las bengalas aprobadas y algunos artículos de broma, todo el año. Las reglas locales y las restricciones registradas de la HOA siguen vigentes. Si un cohete daña su casa, su carro o a un vecino, todo depende de su póliza: revísela antes del 31.' },

    { type: 'h2', text: 'Qué permite la ley de Florida el 31 de diciembre y el 1 de enero' },
    { type: 'p', text: 'La ley de Florida parte de una prohibición. Según la [sección 791.02](' + S.s79102 + '), es ilegal vender al detal, usar o hacer explotar fuegos artificiales (petardos, cohetes, velas romanas y artículos similares, según la [sección 791.01](' + S.s79101 + ')) salvo las excepciones del capítulo, como un espectáculo público con permiso.' },
    { type: 'p', text: 'En 2020 la Legislatura agregó la [sección 791.08](' + S.s79108 + '), que define tres “días festivos designados”: el Día de Año Nuevo (1 de enero), el Día de la Independencia (4 de julio) y la Nochevieja (31 de diciembre). El capítulo “no prohíbe el uso de fuegos artificiales única y exclusivamente” en esas fechas.' },

    { type: 'h2', text: 'Bengalas y artículos de broma: legales todo el año, con una condición' },
    { type: 'p', text: 'Las “culebritas”, los dispositivos de humo, los lanzaserpentinas (party poppers) y los “estallidos”, dentro de los límites de la ley, no cuentan como fuegos artificiales y se permiten siempre. Las bengalas (sparklers) tampoco, pero solo si las aprobó el Jefe de Bomberos del Estado (State Fire Marshal); una bengala no aprobada es fuego artificial.' },
    { type: 'p', text: 'Según la [sección 791.013](' + S.s791013 + '), el State Fire Marshal prueba los productos y aprueba la lista cada 1 de febrero, y esos productos pueden venderse hasta el 31 de enero del año siguiente. La lista vigente cubre del 1 de febrero de 2026 al 31 de enero de 2027 y está publicada en la [página de bengalas aprobadas del State Fire Marshal](' + S.sfm + '). Los vendedores de bengalas de temporada venden del 10 de diciembre al 2 de enero (y del 20 de junio al 5 de julio).' },

    { type: 'h2', text: 'Lo que la excepción de los días festivos no cambia' },
    { type: 'ul', items: [
      '**Las reglas locales.** La sección 791.08 aclara que no pretende reemplazar las regulaciones locales sobre fuegos artificiales que preserva una ley estatal de 2007. Miami-Dade Fire Rescue advierte en su [comunicado del 30 de diciembre de 2025](' + S.mdfr + ') que lo que sale disparado, detona o explota es ilegal en el condado, aunque también cita la regla de las tres fechas. Ante la duda, pregunte a su ciudad o al condado.',
      '**Las restricciones registradas de su HOA.** Unos covenants debidamente registrados pueden prohibirlos; lo que la junta de la HOA no puede es aprobar reglas nuevas que le quiten ese derecho al propietario en los días festivos.',
      '**Los otros 362 días.** Fuera de las excepciones, violar el capítulo 791 es un delito menor de primer grado ([sección 791.06](' + S.s79106 + ')), castigado con hasta un año de cárcel ([sección 775.082](' + S.s775082 + ')) y una multa de hasta $1,000 ([sección 775.083](' + S.s775083 + ')).',
    ] },

    { type: 'h2', text: 'Por qué los bomberos se preocupan esta semana' },
    { type: 'p', text: 'Según un [comunicado de junio de 2026](' + S.cpsc + ') de la Comisión para la Seguridad de los Productos de Consumo (CPSC), en 2025 los fuegos artificiales causaron al menos 15 muertes y unas 13,000 lesiones atendidas en emergencias, cerca de 1,300 por bengalas. Una bengala arde a unos 2,000 grados Fahrenheit; un niño nunca debe sostenerla sin supervisión.' },
    { type: 'p', text: 'La lista de Miami-Dade Fire Rescue para las fiestas es muy práctica:' },
    { type: 'ul', items: [
      'Préndalos afuera, sobre una superficie pavimentada, a 25 pies o más de casas, carros, árboles y todo lo que pueda quemarse.',
      'Solo adultos los encienden, uno a la vez, y se alejan rápido. Use gafas de seguridad.',
      'No vuelva a encender uno que falló. La CPSC recomienda esperar al menos 20 minutos y luego remojarlo en agua.',
      'Remoje los fuegos usados antes de botarlos y tenga a mano una manguera, un cubo de agua o un extintor ABC.',
      'No manipule fuegos artificiales si ha tomado. Un espectáculo profesional es más seguro.',
    ] },

    { type: 'h2', text: 'Si un fuego artificial daña su casa' },
    { type: 'p', text: 'Según la [guía de coberturas](' + S.dfsHome + ') del Departamento de Servicios Financieros de Florida (DFS), la cobertura de vivienda repara la casa tras daños por fuego, humo y otros riesgos; la de bienes personales protege sus pertenencias, y la de gastos adicionales ayuda si un daño cubierto lo saca de su casa. Toda póliza tiene exclusiones, así que el texto y el deducible de la suya deciden el reclamo.' },
    { type: 'p', text: 'Si algo se prende, llame primero al 911; luego tome fotos, guarde los datos del reporte de bomberos y reclame pronto. Según la [sección 627.70132](' + S.s62770132 + '), un reclamo de propiedad nuevo o reabierto debe notificarse dentro de un año desde la pérdida (18 meses si es suplementario). Nuestra [lista para reclamos por huracán](/es/blog/hurricane-claim-checklist-florida) explica cómo documentar daños; sirve igual tras un incendio.' },

    { type: 'h2', text: 'Si un invitado o un vecino sale lastimado' },
    { type: 'p', text: 'Según el DFS, la responsabilidad civil personal lo protege si alguien se lesiona en su propiedad y puede cubrir sus gastos médicos. La cobertura de una lesión o de la cerca quemada del vecino depende de los hechos y de su póliza. Si recibe a mucha gente cada Nochevieja, revise su límite de responsabilidad y pregunte por una [póliza paraguas](/es/blog/umbrella-insurance-explained-florida).' },

    { type: 'h2', text: 'Si un cohete cae sobre su carro' },
    { type: 'p', text: 'El PIP y la responsabilidad por daños a la propiedad (PDL), obligatorios en Florida, no reparan su propio carro ([vea los requisitos mínimos](/es/blog/florida-minimum-car-insurance-requirements)). El [resumen de seguros de auto](' + S.dfsAuto + ') del DFS explica que la cobertura comprensiva (“other than collision”) paga daños por hechos distintos de un choque, como fuego, vandalismo y objetos que caen. Si solo tiene el mínimo, guarde el carro en el garaje o lejos de los fuegos. Vea [comprensivo vs. colisión](/es/blog/comprehensive-vs-collision-florida).' },

    { type: 'h2', text: 'Lista rápida antes del 31 de diciembre' },
    { type: 'ol', items: [
      'Revise las reglas de su ciudad o condado y las restricciones registradas de su HOA.',
      'Compre solo productos de consumo y confirme que las bengalas estén en la lista aprobada 2026–2027.',
      'Escoja un lugar pavimentado, lejos de la casa, los carros y los árboles, con agua a mano.',
      'Mire las páginas de declaraciones: límite de responsabilidad, deducibles y si sus carros tienen comprensivo.',
    ] },
    { type: 'p', text: 'Esta es información general, no asesoría legal; la cobertura depende de su póliza, así que consulte a un agente con licencia. M&K Agency está en 33550 S Dixie Hwy, Suite 102, Florida City; atendemos de lunes a viernes de 9 a 6 y los sábados con cita, y hablamos español. Vea [seguro de vivienda](/es/homeowners-insurance-florida-city) y [seguro de auto](/es/car-insurance-florida-city), [pida una cotización](/es/quote) o llame al [(305) 859-3953](' + TEL + ').' },
  ],
  faq: [
    { q: '¿Son legales los fuegos artificiales en Florida en Nochevieja?', a: 'La ley estatal no prohíbe usarlos en esas fechas: el 31 de diciembre, el 1 de enero y el 4 de julio (sección 791.08). Las reglas locales y las restricciones registradas de una HOA pueden limitarlos; consulte primero a su ciudad y a su HOA.' },
    { q: '¿Las bengalas son legales en Florida todo el año?', a: 'Sí, si el State Fire Marshal las aprobó. La lista vigente va del 1 de febrero de 2026 al 31 de enero de 2027. Si no está en la lista, la ley la trata como fuego artificial.' },
    { q: '¿El seguro de casa cubre un incendio causado por fuegos artificiales?', a: 'Las pólizas de vivienda suelen incluir cobertura de la casa por daños de fuego y humo, pero toda póliza tiene exclusiones y un deducible. Reporte el daño cuanto antes: en Florida, un reclamo nuevo de propiedad debe notificarse dentro de un año.' },
    { q: '¿Mi seguro de auto paga si los fuegos artificiales dañan mi carro estacionado?', a: 'Solo si tiene cobertura comprensiva, que según el DFS cubre fuego, vandalismo y objetos que caen, con su deducible.' },
  ],
  sources: [
    { label: 'Estatutos de Florida, sección 791.08 (2026): uso en días festivos designados (en inglés)', url: S.s79108 },
    { label: 'Estatutos de Florida, sección 791.01 (2026): definiciones de fuegos artificiales y bengalas (en inglés)', url: S.s79101 },
    { label: 'Estatutos de Florida, sección 791.02 (2026): venta y uso de fuegos artificiales (en inglés)', url: S.s79102 },
    { label: 'Estatutos de Florida, sección 791.013 (2026): prueba y aprobación de bengalas (en inglés)', url: S.s791013 },
    { label: 'Estatutos de Florida, secciones 791.06, 775.082 y 775.083 (2026): sanciones (en inglés)', url: S.s79106 },
    { label: 'State Fire Marshal de Florida: listas de bengalas aprobadas 2026–2027 (en inglés)', url: S.sfm },
    { label: 'CPSC: consejos de seguridad y datos de lesiones de 2025 (24 de junio de 2026, en inglés)', url: S.cpsc },
    { label: 'Miami-Dade Fire Rescue: seguridad con fuegos artificiales en Año Nuevo (30 de diciembre de 2025, en inglés)', url: S.mdfr },
    { label: 'DFS de Florida: tipos de cobertura del seguro de vivienda (en inglés)', url: S.dfsHome },
    { label: 'DFS de Florida: resumen del seguro de auto personal (en inglés)', url: S.dfsAuto },
    { label: 'Estatutos de Florida, sección 627.70132 (2026): aviso de reclamo de seguro de propiedad (en inglés)', url: S.s62770132 },
  ],
};

const ru: PostTranslation = {
  title: 'Фейерверки на Новый год во Флориде: что разрешает закон и как работают страховки дома и машины',
  metaTitle: 'Фейерверки на Новый год во Флориде: закон | M&K Agency',
  description: 'Во Флориде фейерверки разрешены 31 декабря и 1 января, но местные правила и запреты HOA действуют. Что говорит закон и что проверить в страховке дома и машины.',
  excerpt: 'Закон Флориды разрешает фейерверки в новогоднюю ночь и 1 января. Разбираем, что именно разрешено, что это правило не отменяет и как обычно работают страховки дома и машины, если что-то пошло не так.',
  ogAlt: 'Иллюстрация: фейерверки в ночном небе над одноэтажным домом во Флориде с пальмой, припаркованная машина, ведро с водой и синий щит с галочкой',
  category: 'Страхование жилья',
  body: [
    { type: 'p', text: 'Каждый декабрь клиенты из Florida City и Homestead спрашивают нас: «Можно ли в новогоднюю ночь запускать фейерверки у дома, и если что-то загорится, покроет ли это страховка?» Вот что говорят закон и типичный полис.' },
    { type: 'callout', title: 'Коротко', text: 'Закон Флориды разрешает использовать фейерверки три дня в году: 31 декабря, 1 января и 4 июля. Одобренные бенгальские огни и мелкая пиротехника-«хлопушки» разрешены круглый год. Праздничное исключение не отменяет местных правил, которые сохраняет закон штата, и зарегистрированных ограничений HOA. Если петарда повредит ваш дом, машину или имущество соседа, всё зависит от условий полиса, поэтому проверьте его до 31-го.' },

    { type: 'h2', text: 'Что разрешает закон Флориды 31 декабря и 1 января' },
    { type: 'p', text: 'Закон Флориды о фейерверках исходит из запрета. По [статье 791.02](' + S.s79102 + ') продавать в розницу, использовать или взрывать фейерверки (петарды, ракеты, «римские свечи» и подобные изделия по определению [статьи 791.01](' + S.s79101 + ')) незаконно, кроме случаев, которые прямо предусмотрены главой, например публичного шоу по разрешению под руководством квалифицированного оператора.' },
    { type: 'p', text: 'В 2020 году законодатели добавили [статью 791.08](' + S.s79108 + '). В ней названы три «установленных праздника»: Новый год (1 января), День независимости (4 июля) и канун Нового года (31 декабря). Глава «не запрещает использование фейерверков исключительно» в эти дни. Иначе говоря, исключение касается именно **запуска** фейерверков в эти три даты, а не остального года.' },

    { type: 'h2', text: 'Бенгальские огни и хлопушки: можно круглый год, но с условием' },
    { type: 'p', text: 'Некоторые изделия закон Флориды вообще не считает фейерверками. «Змейки», дымовые шашки, праздничные хлопушки с серпантином (party poppers) и «бомбочки», которые бросают на землю, в пределах установленных законом норм можно продавать и использовать в любое время. Бенгальские огни (sparklers) тоже исключены, но только если их одобрил пожарный маршал штата (State Fire Marshal). Неодобренный бенгальский огонь считается фейерверком.' },
    { type: 'p', text: 'По [статье 791.013](' + S.s791013 + ') пожарный маршал испытывает изделия и каждый год 1 февраля утверждает список, а одобренные изделия можно продавать до 31 января следующего года. Действующий список охватывает период с 1 февраля 2026 года по 31 января 2027 года и опубликован на [странице пожарного маршала штата](' + S.sfm + '). Если изделия в списке нет, оно не одобрено. Сезонными продавцами бенгальских огней закон называет тех, кто торгует с 20 июня по 5 июля и с 10 декабря по 2 января, поэтому в это время и появляются торговые палатки.' },

    { type: 'h2', text: 'Чего праздничное исключение не отменяет' },
    { type: 'ul', items: [
      '**Местные правила.** В статье 791.08 сказано, что она не призвана заменять местные правила о фейерверках, сохранённые законом штата 2007 года. Пожарно-спасательная служба Miami-Dade в [сообщении от 30 декабря 2025 года](' + S.mdfr + ') предупреждает, что всё, что взлетает в воздух, детонирует или взрывается, в округе Miami-Dade незаконно, и одновременно упоминает правило трёх дат. Если сомневаетесь, уточните в своём городе или в округе до покупки.',
      '**Зарегистрированные ограничения вашей HOA.** Надлежащим образом зарегистрированная декларация ограничений (covenants) ассоциации домовладельцев по-прежнему может запрещать фейерверки. А вот совет директоров HOA не может принимать новые правила, которые отнимают у владельца право запускать фейерверки в установленные праздники.',
      '**Остальные 362 дня.** Вне исключений нарушение главы 791 считается мисдиминором первой степени ([статья 791.06](' + S.s79106 + ')): до одного года заключения ([статья 775.082](' + S.s775082 + ')) и штраф до $1,000 ([статья 775.083](' + S.s775083 + ')).',
    ] },

    { type: 'h2', text: 'Почему пожарные волнуются именно на этой неделе' },
    { type: 'p', text: 'По данным Комиссии США по безопасности потребительских товаров (CPSC) из [сообщения за июнь 2026 года](' + S.cpsc + '), в 2025 году фейерверки стали причиной как минимум 15 смертей и примерно 13 000 травм, с которыми обращались в отделения неотложной помощи; около 1 300 из них пришлись только на бенгальские огни. Бенгальский огонь горит при температуре около 2 000 градусов по Фаренгейту, поэтому ребёнку нельзя держать его без присмотра взрослых.' },
    { type: 'p', text: 'Памятка пожарно-спасательной службы Miami-Dade очень практичная:' },
    { type: 'ul', items: [
      'Запускайте фейерверки на улице, на подъездной дорожке или другой асфальтированной площадке, не ближе 25 футов от домов, машин, деревьев и всего, что может загореться.',
      'Поджигают только взрослые, по одному изделию, после чего быстро отходят. Наденьте защитные очки.',
      'Не поджигайте повторно изделие, которое не сработало. CPSC советует подождать не меньше 20 минут и замочить его в воде.',
      'Прежде чем выбросить использованные фейерверки, замочите их в воде; держите рядом шланг, ведро воды или огнетушитель класса ABC.',
      'Не берите фейерверки в руки, если выпили. Безопаснее посмотреть публичное шоу, которое проводят профессионалы.',
    ] },

    { type: 'h2', text: 'Если фейерверк повредил ваш дом' },
    { type: 'p', text: 'Согласно [обзору видов покрытия](' + S.dfsHome + ') Департамента финансовых услуг Флориды (DFS), покрытие жилища предназначено для ремонта или восстановления дома после ущерба от огня, дыма и других рисков, покрытие личного имущества относится к вашим вещам, а покрытие дополнительных расходов на проживание помогает, если из-за страхового ущерба вам пришлось переехать. Там же напоминают, что в любом полисе есть исключения, поэтому как будет рассмотрена претензия, решают формулировки и франшиза именно вашего полиса.' },
    { type: 'p', text: 'Если что-то загорелось, сначала звоните 911. Затем сделайте фотографии, сохраните данные вызова пожарных и как можно скорее заявите о страховом случае. По [статье 627.70132](' + S.s62770132 + ') новая или повторно открытая претензия по страхованию имущества во Флориде не принимается, если о ней не сообщили в течение одного года с даты ущерба (для дополнительной претензии 18 месяцев). Как документировать ущерб, описано в нашем [чек-листе претензии после урагана](/ru/blog/hurricane-claim-checklist-florida); после пожара шаги те же.' },

    { type: 'h2', text: 'Если пострадал гость или сосед' },
    { type: 'p', text: 'DFS описывает покрытие личной гражданской ответственности как защиту на случай, если кто-то получит травму на вашей территории; оно может покрыть и медицинские расходы пострадавшего. Покроет ли полис травму от фейерверка или обгоревший соседский забор, зависит от обстоятельств, условий и исключений вашего полиса. Если каждый Новый год вы собираете у себя много гостей, стоит проверить лимит ответственности и спросить, нужен ли вашей семье [зонтичный полис](/ru/blog/umbrella-insurance-explained-florida).' },

    { type: 'h2', text: 'Если ракета упала на вашу машину' },
    { type: 'p', text: 'Обязательные во Флориде покрытия PIP и ответственность за ущерб имуществу (PDL) оплачивают ваши травмы и ущерб, который вы причинили чужому имуществу, но не ремонт вашей собственной машины ([подробнее о минимальных требованиях](/ru/blog/florida-minimum-car-insurance-requirements)). В [обзоре автострахования](' + S.dfsAuto + ') DFS объясняется, что comprehensive («other than collision») оплачивает ущерб от событий, не связанных со столкновением, в том числе от огня, вандализма и падающих предметов. Если у вас только минимальная страховка, поставьте машину в гараж или подальше от места запуска. Подробнее: [comprehensive и collision](/ru/blog/comprehensive-vs-collision-florida).' },

    { type: 'h2', text: 'Короткий чек-лист до 31 декабря' },
    { type: 'ol', items: [
      'Проверьте правила своего города или округа и зарегистрированные ограничения вашей HOA.',
      'Покупайте только потребительскую пиротехнику и убедитесь, что бенгальские огни есть в одобренном списке на 2026–2027 годы.',
      'Выберите асфальтированное место не ближе 25 футов от дома, машин и деревьев и приготовьте воду.',
      'Поставьте машины в гараж или отгоните их подальше от места запуска.',
      'Посмотрите страницы деклараций полисов: лимит ответственности, франшизы и есть ли у машин comprehensive.',
    ] },
    { type: 'p', text: 'Это общая информация, а не юридическая консультация. Покрытие зависит от полиса, поэтому обсудите свою ситуацию с лицензированным агентом. M&K Agency находится по адресу 33550 S Dixie Hwy, Suite 102, Florida City; мы работаем с понедельника по пятницу с 9 до 6, в субботу по записи, и говорим по-русски ([русскоязычный страховой агент](/ru/russian-speaking-insurance-agent-miami)). Загляните на страницы [страхования дома](/ru/homeowners-insurance-florida-city) и [автострахования](/ru/car-insurance-florida-city), [запросите расчёт](/ru/quote) или позвоните: [(305) 859-3953](' + TEL + ').' },
  ],
  faq: [
    { q: 'Можно ли запускать фейерверки во Флориде в новогоднюю ночь?', a: 'Закон штата не запрещает использовать фейерверки исключительно 31 декабря, 1 января и 4 июля (статья 791.08). Местные правила, сохранённые законом штата, и зарегистрированные ограничения HOA всё равно могут их ограничивать, а пожарные Miami-Dade предупреждают, что взлетающие и взрывающиеся фейерверки в округе незаконны. Сначала уточните правила города и HOA.' },
    { q: 'Бенгальские огни во Флориде разрешены круглый год?', a: 'Да, если их одобрил пожарный маршал штата. Действующий список действует с 1 февраля 2026 года по 31 января 2027 года. Бенгальский огонь, которого нет в списке, по закону Флориды считается фейерверком.' },
    { q: 'Покрывает ли страховка дома пожар от фейерверка?', a: 'Полисы страхования жилья обычно включают покрытие дома от огня и дыма, но в каждом полисе есть исключения и франшиза. Прочитайте полис или спросите агента и сообщайте об ущербе сразу: по закону Флориды новая претензия по имуществу не принимается, если о ней не сообщили в течение года.' },
    { q: 'Заплатит ли автостраховка, если фейерверк повредил припаркованную машину?', a: 'Только если у вас есть comprehensive: по данным DFS, это покрытие распространяется на огонь, вандализм и падающие предметы, с учётом франшизы. Обязательные во Флориде PIP и PDL ремонт вашей машины не оплачивают.' },
  ],
  sources: [
    { label: 'Законы Флориды, статья 791.08 (2026): использование в установленные праздники (на англ.)', url: S.s79108 },
    { label: 'Законы Флориды, статья 791.01 (2026): определения фейерверков и бенгальских огней (на англ.)', url: S.s79101 },
    { label: 'Законы Флориды, статья 791.02 (2026): продажа и использование фейерверков (на англ.)', url: S.s79102 },
    { label: 'Законы Флориды, статья 791.013 (2026): испытание и одобрение бенгальских огней (на англ.)', url: S.s791013 },
    { label: 'Законы Флориды, статьи 791.06, 775.082 и 775.083 (2026): наказания (на англ.)', url: S.s79106 },
    { label: 'Пожарный маршал Флориды: списки одобренных бенгальских огней 2026–2027 (на англ.)', url: S.sfm },
    { label: 'CPSC: советы по безопасности и данные о травмах за 2025 год (24 июня 2026, на англ.)', url: S.cpsc },
    { label: 'Пожарно-спасательная служба Miami-Dade: фейерверки на Новый год (30 декабря 2025, на англ.)', url: S.mdfr },
    { label: 'DFS Флориды: виды покрытия в страховании жилья (на англ.)', url: S.dfsHome },
    { label: 'DFS Флориды: обзор личного автострахования (на англ.)', url: S.dfsAuto },
    { label: 'Законы Флориды, статья 627.70132 (2026): уведомление о претензии по страхованию имущества (на англ.)', url: S.s62770132 },
  ],
};

export const post: BlogPost = {
  slug: 'new-years-eve-fireworks-florida',
  datePublished: '2026-12-12',
  translations: { en, es, ru },
};
