import type { BlogPost, PostTranslation } from '../types';

// New article 2026-12-16 (ET) (no unused content-plan rows left; new uncovered topic; content_calendar.csv row 89).
// Fallen trees were only mentioned in passing (car city pages, Dec 15 news edition). Facts checked the morning of
// 2026-12-16 against official sources (raw copies in /workspace/fallentree/raw/; notes in
// /workspace/articles/tree-fell-on-house-or-car-florida_sources.md):
// - Florida Senate Judiciary staff analysis of SB 724 (2025), Apr 2, 2025, "Present Situation": the Florida Statutes
//   do not specify who pays for damage from a tree falling onto a neighbor's property; common law applies and ordinary
//   negligence law appears to apply; the damaged owner generally must show the neighbor knew or should have known the
//   tree or limb was dead, dying or otherwise showing signs it was in danger of falling; an apparently healthy tree that
//   falls is generally considered an Act of God; a neighbor may trim encroaching branches/roots at his own expense.
// - SB 724 (2025) "Fallen Tree Act" (strict liability for tree owners) died in Banking and Insurance on 6/16/2025;
//   the proposed s. 768.396 is not in the 2026 Florida Statutes (ch. 768 Part I index checked).
// - Florida Standard Jury Instructions (Civil) 401.4: negligence = failure to use reasonable care.
// - DFS Homeowners' Insurance Toolkit: Coverages A-F (B = other structures like sheds and fences; D = loss of use/ALE);
//   ALE when damage makes the home uninhabitable, keep receipts; personal liability = property damage to others you are
//   legally liable for; claims: file timely, reasonable emergency repairs, photos, keep receipts, don't throw away damaged
//   property until the adjuster says so, insurer may inspect, phone log; "all other peril" deductible.
// - s. 627.4025 (hurricane coverage = windstorm during a hurricane; duration = NHC hurricane warning for any part of
//   Florida until 72 hours after the last watch/warning ends).
// - s. 627.70132 (notice within 1 year of date of loss; supplemental 18 months; for tornadoes/windstorms/other weather
//   events the date of loss is the date NOAA verifies the event). s. 627.70131 (acknowledge within 7 calendar days;
//   physical inspection within 30 days after proof-of-loss statements; pay or deny within 60 days).
// - s. 627.7152(13) (post-loss benefits can't be assigned under residential property policies issued on/after
//   Jan 1, 2023). DFS storm page ("Following storm damage - DON'T SIGN ANYTHING - Call our helpline first!";
//   1-877-MY-FL-CFO).
// - DFS personal auto overview (comprehensive = windstorm, falling objects...); FLHSMV (PIP + PDL to register; PDL pays
//   for damage to other people's property).
// - Miami-Dade Tree Removal or Relocation Permits page (permit for any tree not exempt; Homestead has its own ordinance;
//   proper ANSI A-300 pruning needs no permit; improper pruning that destroys a tree is a violation; Tree Program
//   305-372-6574). s. 163.045 (no local notice/permit/fee/mitigation/replanting for residential tree removal with ISA
//   arborist or FL landscape architect documentation of unacceptable risk). s. 163.3209 (utility right-of-way
//   vegetation maintenance). NWS wind safety (lines on the ground may be live).
// No private insurer named; no premium figures.
const LEG = 'https://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=';
const S = {
  sb724: 'https://www.flsenate.gov/Session/Bill/2025/724',
  sb724ju: 'https://www.flsenate.gov/Session/Bill/2025/724/Analyses/2025s00724.ju.PDF',
  sji: 'https://flcourts-media.flcourts.gov/content/download/243071/file/entire-Document.pdf',
  dfsHo: 'https://www.myfloridacfo.com/docs-sf/consumer-services-libraries/consumerservices-documents/understanding-coverage/consumer-guides/english---homeowners-insurance-toolkit.pdf',
  dfsStorm: 'https://www.myfloridacfo.com/division/consumers/storm',
  dfsAuto: 'https://www.myfloridacfo.com/division/consumers/understanding-insurance/personal-automobile-insurance-overview',
  flhsmv: 'https://www.flhsmv.gov/insurance/',
  s4025: LEG + '0600-0699/0627/Sections/0627.4025.html',
  s70131: LEG + '0600-0699/0627/Sections/0627.70131.html',
  s70132: LEG + '0600-0699/0627/Sections/0627.70132.html',
  s7152: LEG + '0600-0699/0627/Sections/0627.7152.html',
  s163045: LEG + '0100-0199/0163/Sections/0163.045.html',
  s1633209: LEG + '0100-0199/0163/Sections/0163.3209.html',
  mdTree: 'https://www.miamidade.gov/global/permit.page?Mduid_permit=per175995275739630',
  nws: 'https://www.weather.gov/safety/wind-during',
};
const TEL = 'tel:+13058593953';

const en: PostTranslation = {
  title: 'A Tree Fell on Your House or Car in Florida: Who Pays and How to File the Claim',
  metaTitle: 'Tree Fell on Your House in Florida? Who Pays | M&K Agency',
  description: 'In Florida your own policy usually handles a fallen tree, even the neighbor’s. When the neighbor is liable, which deductible applies and claim deadlines.',
  excerpt: 'A storm drops the neighbor’s oak on your roof or your car. Who pays under Florida law, which coverage responds, which deductible applies, and the steps and deadlines for the claim.',
  ogAlt: 'Flat illustration of a fallen tree resting on the roof of a one-story Florida home next to a red car, with a palm, storm clouds and a blue shield with a check mark',
  category: 'Homeowners insurance',
  body: [
    { type: 'p', text: 'The storm line that brought [tornado warnings to Miami-Dade and Broward](/en/news/2026-12-15-overnight-tornado-warnings-insurance-transition-panel-health-deadline) overnight Monday is a reminder of how fast a tree, or a big limb, can end up on a roof, a fence or a car. The first question is almost always “It was the neighbor’s tree, so who pays?” Here is how Florida law and your policies handle it.' },
    { type: 'callout', title: 'In short', text: 'In Florida you usually start with your own coverage: homeowners for the house, fence or shed, and comprehensive for the car, even if the tree grew next door. The neighbor is responsible only if they were negligent, for example by ignoring a tree they knew or should have known was dead or dying.' },

    { type: 'h2', text: 'Whose tree it was matters less than you think' },
    { type: 'p', text: 'No Florida statute says who pays when a tree falls onto a neighbor’s property, so ordinary negligence law applies. As the [Florida Senate’s staff analysis](' + S.sb724ju + ') puts it, the owner of the damaged property generally must show that the neighbor **knew or should have known** the tree or limb was dead, dying or otherwise showing signs it could fall. If an apparently healthy tree comes down in a storm, it is generally treated as an act of God, and no one is at fault.' },
    { type: 'p', text: 'Negligence means failing to use reasonable care, the care a reasonably careful person would use in the same situation ([Florida Standard Jury Instructions, 401.4](' + S.sji + ')). A healthy tree toppled by a severe storm usually doesn’t meet that test. A rotten, leaning tree the owner had been warned about might.' },
    { type: 'p', text: 'A 2025 bill, [SB 724, the “Fallen Tree Act”](' + S.sb724 + '), would have made tree owners liable no matter what, but it died in committee in 2025, and the 2026 Florida Statutes contain no such rule.' },

    { type: 'h2', text: 'Your house, fence or shed: the homeowners policy' },
    { type: 'p', text: 'The [Florida DFS Homeowners’ Insurance Toolkit](' + S.dfsHo + ') lists the usual parts of a homeowners policy. These are the ones that matter after a tree falls:' },
    { type: 'ul', items: [
      '**Coverage A, Dwelling:** the house itself, such as the roof and walls the tree hit.',
      '**Coverage B, Other Structures:** sheds, fences and similar structures.',
      '**Coverage C, Personal Property:** what is inside if the tree breaks through.',
      '**Coverage D, Loss of Use (Additional Living Expense):** some extra costs if the house can’t be lived in during repairs. Keep every receipt; you submit them for reimbursement.',
    ] },
    { type: 'p', text: 'Your deductible comes off first, and every policy has its own conditions and exclusions. Also check how your policy handles cutting up and hauling away the tree itself. Look for debris or tree removal in the additional coverages section, and note any separate limit.' },

    { type: 'h2', text: 'Which deductible: hurricane or regular?' },
    { type: 'p', text: 'Florida’s hurricane deductible applies only to windstorm damage **during a hurricane**, which [s. 627.4025, F.S.](' + S.s4025 + ') defines as the period from the National Hurricane Center’s first hurricane warning for any part of Florida until 72 hours after the last hurricane watch or warning ends. A tree knocked down by a December thunderstorm or tornado that has nothing to do with a hurricane falls outside that window, so the policy’s regular (“all other perils”) deductible normally applies. For the full rules, see our [wind and hurricane deductible guide](/en/florida-home-insurance-wind-deductible).' },

    { type: 'h2', text: 'Your car: only comprehensive pays' },
    { type: 'p', text: 'Comprehensive (“other than collision”) coverage pays for damage from windstorm and **falling objects** ([DFS auto overview](' + S.dfsAuto + ')). The coverage Florida requires to register a car, PIP and property damage liability, does not fix your own car; property damage liability pays for damage to other people’s property ([FLHSMV](' + S.flhsmv + ')). So a car with only the required coverage has no coverage for a tree on the hood. Your homeowners policy doesn’t cover the car either. Our [comprehensive vs. collision guide](/en/blog/comprehensive-vs-collision-florida) explains the difference. The same logic applies to a business vehicle under a commercial auto policy with physical damage coverage.' },

    { type: 'h2', text: 'If your tree lands on the neighbor’s house' },
    { type: 'p', text: 'The same rule runs the other way. The neighbor normally claims on their own policy. Your personal liability coverage comes in only if you are **legally liable** for the damage, for example because you ignored a dead tree ([DFS Toolkit](' + S.dfsHo + ')). For larger liability risks, see our [umbrella insurance guide](/en/blog/umbrella-insurance-explained-florida).' },

    { type: 'h2', text: 'What to do after a tree falls' },
    { type: 'ol', items: [
      '**Stay safe.** Keep away from wires; power lines lying on the ground may be live ([NWS](' + S.nws + ')). Call 911 if anyone is hurt or a line is down.',
      '**Document before cleanup.** Take photos and video of the tree, where it stood, the damage and the stump or roots.',
      '**Prevent further damage.** DFS says you must make reasonable emergency repairs, such as a roof tarp. Keep receipts for materials and labor, and don’t throw away damaged items until the adjuster says so.',
      '**Report the claim promptly.** Florida bars a property claim not reported within **1 year** after the date of loss (18 months for a supplemental claim). For storms and tornadoes, the date of loss is the date NOAA verifies the event ([s. 627.70132](' + S.s70132 + ')).',
      '**Know the insurer’s deadlines.** It must acknowledge your claim communications within 7 days and pay or deny within 60 days after notice, unless factors beyond its control apply ([s. 627.70131](' + S.s70131 + ')).',
      '**Don’t sign anything in a hurry.** DFS advises calling its helpline at 1-877-MY-FL-CFO first ([DFS storm page](' + S.dfsStorm + ')). For residential policies issued on or after January 1, 2023, post-loss benefits cannot be assigned, for example to a repair contractor ([s. 627.7152](' + S.s7152 + ')).',
    ] },
    { type: 'p', text: 'For a step-by-step claim file, use our [hurricane and storm claim checklist](/en/blog/hurricane-claim-checklist-florida).' },

    { type: 'h2', text: 'Preventing the next one: trimming and removal rules' },
    { type: 'ul', items: [
      '**Branches over your yard.** You may trim encroaching branches back to the property line at your own expense ([Senate analysis](' + S.sb724ju + ')). In Miami-Dade, proper pruning to the ANSI A-300 standard needs no permit, but over-pruning that effectively destroys a tree is a code violation ([Miami-Dade tree permits](' + S.mdTree + ')).',
      '**Removing a tree.** Miami-Dade requires a permit to remove any tree that isn’t exempt (Tree Program: 305-372-6574). Some cities, including Homestead, run their own tree programs. Under [s. 163.045, F.S.](' + S.s163045 + '), a local government can’t require a permit, fee or replanting for a tree at a single-family home if a certified arborist or Florida-licensed landscape architect documents that it poses an unacceptable risk.',
      '**Trees near power lines.** Utilities trim vegetation inside their established right-of-way without local permits ([s. 163.3209](' + S.s1633209 + ')). Don’t trim near lines yourself.',
      '**A dead tree next door.** Tell the owner in writing and keep a copy. Under the negligence standard, what the owner knew matters.',
    ] },

    { type: 'h2', text: 'Talk to a local agent' },
    { type: 'p', text: 'This is general information, not legal advice. Coverage depends on your policy, so review your situation with a licensed agent. M&K Agency is at 33550 S Dixie Hwy, Suite 102, Florida City, open Monday to Friday 9 to 6 and Saturday by appointment. See our [homeowners](/en/homeowners-insurance-florida-city) and [car insurance](/en/car-insurance-florida-city) pages, [request a quote](/en/quote) or call [(305) 859-3953](' + TEL + ').' },
  ],
  faq: [
    { q: 'My neighbor’s tree fell on my house. Does their insurance pay?', a: 'Usually not. In Florida you generally claim on your own homeowners policy. The neighbor is responsible only if they were negligent, for example if they knew or should have known the tree was dead or dying and did nothing.' },
    { q: 'Is a tree on my car covered?', a: 'Only if the car has comprehensive coverage, which DFS says includes falling objects and windstorm. The PIP and property damage liability that Florida requires do not pay for your own car.' },
    { q: 'Does the hurricane deductible apply to a tree that fell in a thunderstorm?', a: 'Not if the storm wasn’t a hurricane. The hurricane deductible applies to windstorm during a hurricane as Florida law defines it. Other storm damage normally uses the policy’s regular deductible.' },
    { q: 'How long do I have to report a fallen-tree claim?', a: 'Florida bars a property claim that isn’t reported within 1 year after the date of loss. For storms and tornadoes, that is the date NOAA verifies the event. Report as soon as you can.' },
  ],
  sources: [
    { label: 'Florida Senate: SB 724 (2025) bill analysis, Judiciary Committee staff (PDF)', url: S.sb724ju },
    { label: 'Florida Senate: SB 724 (2025) “Fallen Tree Act” bill history', url: S.sb724 },
    { label: 'Florida Supreme Court: Standard Jury Instructions in Civil Cases, 401.4 Negligence (PDF)', url: S.sji },
    { label: 'Florida DFS: Homeowners’ Insurance Toolkit (PDF)', url: S.dfsHo },
    { label: 'Florida DFS: Storm and hurricane resources', url: S.dfsStorm },
    { label: 'Florida DFS: Personal Automobile Insurance Overview', url: S.dfsAuto },
    { label: 'FLHSMV: Insurance requirements', url: S.flhsmv },
    { label: 'Florida Statutes s. 627.4025 (2026): hurricane coverage defined', url: S.s4025 },
    { label: 'Florida Statutes s. 627.70132 (2026): notice of property insurance claim', url: S.s70132 },
    { label: 'Florida Statutes s. 627.70131 (2026): insurer claim deadlines', url: S.s70131 },
    { label: 'Florida Statutes s. 627.7152 (2026): assignment agreements', url: S.s7152 },
    { label: 'Florida Statutes s. 163.045 (2026): tree removal on residential property', url: S.s163045 },
    { label: 'Florida Statutes s. 163.3209 (2026): utility right-of-way vegetation maintenance', url: S.s1633209 },
    { label: 'Miami-Dade County: Tree Removal or Relocation Permits', url: S.mdTree },
    { label: 'National Weather Service: Wind safety', url: S.nws },
  ],
};

const es: PostTranslation = {
  title: 'Se cayó un árbol sobre su casa o su carro en Florida: quién paga y cómo hacer el reclamo',
  metaTitle: '¿El árbol del vecino cayó sobre su casa? Quién paga | M&K Agency',
  description: 'En Florida, un árbol caído suele ir por su propia póliza, aunque sea del vecino. Cuándo responde el vecino, qué deducible aplica y los plazos del reclamo.',
  excerpt: 'Una tormenta tumba el roble del vecino sobre su techo o su carro. Quién paga según la ley de Florida, qué cobertura responde, qué deducible se aplica y los pasos y plazos del reclamo.',
  ogAlt: 'Ilustración plana de un árbol caído sobre el techo de una casa de una planta en Florida junto a un carro rojo, con una palmera, nubes de tormenta y un escudo azul con una marca de verificación',
  category: 'Seguro de vivienda',
  body: [
    { type: 'p', text: 'La línea de tormentas que trajo [avisos de tornado a Miami-Dade y Broward](/es/news/2026-12-15-overnight-tornado-warnings-insurance-transition-panel-health-deadline) en la noche del lunes recuerda lo rápido que un árbol puede terminar sobre un techo, una cerca o un carro. La primera pregunta suele ser: “El árbol era del vecino, ¿quién paga?”. Así lo resuelven la ley de Florida y sus pólizas.' },
    { type: 'callout', title: 'En resumen', text: 'En Florida, por lo general, se empieza por el propio seguro: el de vivienda para la casa o la cerca y la cobertura integral (comprehensive) para el carro, aunque el árbol fuera del vecino. El vecino solo responde si fue negligente, por ejemplo, si ignoró un árbol que sabía, o debía saber, que estaba muerto.' },

    { type: 'h2', text: 'De quién era el árbol importa menos de lo que parece' },
    { type: 'p', text: 'Ninguna ley de Florida dice quién paga cuando un árbol cae sobre la propiedad del vecino, así que se aplican las reglas generales de negligencia. Según el [análisis del Senado de Florida](' + S.sb724ju + '), el dueño de la propiedad dañada debe demostrar que el vecino **sabía o debía saber** que el árbol o la rama estaba muerto, muriéndose o daba señales de que podía caer. Si cae un árbol aparentemente sano, se considera un hecho de la naturaleza y nadie tiene la culpa.' },
    { type: 'p', text: 'Negligencia es no actuar con el cuidado razonable que tendría una persona prudente en la misma situación ([Instrucciones estándar al jurado de Florida, 401.4](' + S.sji + ')). Un árbol sano derribado por una tormenta casi nunca cumple esa condición; uno podrido e inclinado, del que ya habían avisado al dueño, sí podría.' },
    { type: 'p', text: 'El [proyecto SB 724 de 2025, “Fallen Tree Act”](' + S.sb724 + '), quería que el dueño del árbol respondiera siempre, pero murió en comité, y los Estatutos de 2026 no incluyen esa regla.' },

    { type: 'h2', text: 'La casa, la cerca o el cobertizo: el seguro de vivienda' },
    { type: 'p', text: 'La [guía de seguro de vivienda del DFS](' + S.dfsHo + ') enumera las partes de una póliza. Cuando cae un árbol, cuentan estas:' },
    { type: 'ul', items: [
      '**Cobertura A, Vivienda:** la casa, como el techo y las paredes que golpeó el árbol.',
      '**Cobertura B, Otras estructuras:** cobertizos, cercas y estructuras similares.',
      '**Cobertura C, Bienes personales:** lo que hay adentro.',
      '**Cobertura D, Pérdida de uso:** ciertos gastos extra si no puede vivir en la casa durante la reparación. Guarde los recibos para el reembolso.',
    ] },
    { type: 'p', text: 'Primero se descuenta el deducible, y cada póliza tiene sus condiciones y exclusiones. Revise también el retiro de escombros o de árboles en las coberturas adicionales y si tiene un límite aparte.' },

    { type: 'h2', text: '¿Qué deducible aplica: el de huracán o el normal?' },
    { type: 'p', text: 'El deducible de huracán en Florida solo se aplica a los daños por viento **durante un huracán**, que la [sección 627.4025 de los Estatutos de Florida](' + S.s4025 + ') define como el período que va desde el primer aviso de huracán del Centro Nacional de Huracanes para cualquier parte de Florida hasta 72 horas después de que termine el último aviso o vigilancia. Un árbol derribado por una tormenta o un tornado de diciembre sin relación con un huracán queda fuera, así que normalmente se aplica el deducible regular (“todos los demás riesgos”). Vea nuestra [guía del deducible de viento y huracán](/es/florida-home-insurance-wind-deductible).' },

    { type: 'h2', text: 'El carro: solo paga la cobertura integral' },
    { type: 'p', text: 'La cobertura integral (comprehensive) paga los daños por tormentas de viento y por **objetos que caen** ([resumen de seguro de auto del DFS](' + S.dfsAuto + ')). Lo que Florida exige para registrar un carro, el PIP y la responsabilidad por daños a la propiedad (PDL), no repara su propio vehículo: el PDL paga los daños a la propiedad de otras personas ([FLHSMV](' + S.flhsmv + ')). Con solo la cobertura mínima, nadie le paga el árbol sobre el capó, y el seguro de la casa tampoco cubre el carro. Vea nuestra guía [integral vs. choque](/es/blog/comprehensive-vs-collision-florida). Lo mismo vale para un vehículo de trabajo con póliza comercial que incluya daños físicos.' },

    { type: 'h2', text: 'Si su árbol cae sobre la casa del vecino' },
    { type: 'p', text: 'Al revés funciona igual: el vecino reclama a su propia póliza. Su responsabilidad civil entra solo si usted es **legalmente responsable**, por ejemplo, porque ignoró un árbol muerto ([guía del DFS](' + S.dfsHo + ')). Para riesgos de responsabilidad mayores, vea nuestra [guía del seguro umbrella](/es/blog/umbrella-insurance-explained-florida).' },

    { type: 'h2', text: 'Qué hacer después de que cae un árbol' },
    { type: 'ol', items: [
      '**Primero, la seguridad.** Un cable en el suelo puede tener corriente ([NWS](' + S.nws + ')). Llame al 911 si hay heridos o cables caídos.',
      '**Documente antes de limpiar.** Fotos y video del árbol, los daños y el tronco.',
      '**Evite más daños.** Según el DFS, debe hacer reparaciones de emergencia razonables, como una lona en el techo. Guarde los recibos y no bote nada dañado hasta que lo autorice el ajustador.',
      '**Reporte el reclamo pronto.** En Florida, un reclamo de propiedad que no se reporta dentro de **1 año** desde la fecha de la pérdida queda prescrito (18 meses para un reclamo suplementario). En tormentas y tornados, la fecha de la pérdida es la fecha en que la NOAA verifica el evento ([sección 627.70132](' + S.s70132 + ')).',
      '**Plazos de la aseguradora.** Debe acusar recibo de sus comunicaciones en 7 días y pagar o negar el reclamo en 60 días desde el aviso, salvo factores fuera de su control ([sección 627.70131](' + S.s70131 + ')).',
      '**No firme nada a la carrera.** El DFS recomienda llamar primero a su línea de ayuda, 1-877-MY-FL-CFO ([página de tormentas del DFS](' + S.dfsStorm + ')). En las pólizas de vivienda emitidas desde el 1 de enero de 2023, los beneficios del reclamo no se pueden ceder, por ejemplo, a un contratista ([sección 627.7152](' + S.s7152 + ')).',
    ] },
    { type: 'p', text: 'Para el expediente, use nuestra [lista para reclamos por huracán y tormenta](/es/blog/hurricane-claim-checklist-florida).' },

    { type: 'h2', text: 'Para que no vuelva a pasar: poda y permisos' },
    { type: 'ul', items: [
      '**Ramas sobre su patio.** Puede podar, a su costo, las ramas que pasan a su lado hasta la línea de la propiedad ([análisis del Senado](' + S.sb724ju + ')). En Miami-Dade, la poda correcta según la norma ANSI A-300 no requiere permiso, pero una poda excesiva que destruye el árbol es una infracción ([permisos de árboles de Miami-Dade](' + S.mdTree + ')).',
      '**Quitar un árbol.** Miami-Dade exige permiso para quitar cualquier árbol que no esté exento (Programa de Árboles: 305-372-6574). Algunas ciudades, como Homestead, tienen su propio programa. Según la [sección 163.045](' + S.s163045 + '), en una vivienda unifamiliar no se puede exigir permiso, cargo ni replantar si un arborista certificado o un arquitecto paisajista con licencia de Florida documenta un riesgo inaceptable.',
      '**Árboles junto a los cables.** La compañía eléctrica poda dentro de su servidumbre sin permisos locales ([sección 163.3209](' + S.s1633209 + ')). No pode cerca de los cables.',
      '**Un árbol muerto al lado.** Avísele al dueño por escrito y guarde copia: lo que el dueño sabía es clave.',
    ] },

    { type: 'h2', text: 'Hable con un agente local' },
    { type: 'p', text: 'Esto es información general, no asesoría legal. La cobertura depende de su póliza; revise su caso con un agente con licencia. M&K Agency está en 33550 S Dixie Hwy, Suite 102, Florida City, de lunes a viernes de 9 a 6 y los sábados con cita. Vea nuestras páginas de [seguro de vivienda](/es/homeowners-insurance-florida-city) y [seguro de auto](/es/car-insurance-florida-city), [pida una cotización](/es/quote) o llame al [(305) 859-3953](' + TEL + ').' },
  ],
  faq: [
    { q: 'El árbol del vecino cayó sobre mi casa. ¿Paga su seguro?', a: 'Por lo general, no. En Florida se reclama a la propia póliza de vivienda. El vecino solo responde si fue negligente, por ejemplo, si sabía que el árbol estaba muerto y no hizo nada.' },
    { q: '¿Está cubierto un árbol que cae sobre mi carro?', a: 'Solo si el carro tiene cobertura integral (comprehensive), que según el DFS incluye objetos que caen y tormentas de viento. El PIP y el PDL que exige Florida no pagan su propio carro.' },
    { q: '¿Se aplica el deducible de huracán a un árbol caído en una tormenta eléctrica?', a: 'No, si la tormenta no fue un huracán. El deducible de huracán cubre el viento durante un huracán tal como lo define la ley de Florida. Los demás daños por tormenta normalmente usan el deducible regular de la póliza.' },
    { q: '¿Cuánto tiempo tengo para reportar el reclamo?', a: 'Un año desde la fecha de la pérdida; en tormentas y tornados, la fecha en que la NOAA verifica el evento. Repórtelo cuanto antes.' },
  ],
  sources: [
    { label: 'Senado de Florida: análisis del proyecto SB 724 (2025), Comité Judicial (PDF, en inglés)', url: S.sb724ju },
    { label: 'Senado de Florida: historial del SB 724 (2025), “Fallen Tree Act” (en inglés)', url: S.sb724 },
    { label: 'Corte Suprema de Florida: Instrucciones estándar al jurado en casos civiles, 401.4 Negligencia (PDF, en inglés)', url: S.sji },
    { label: 'DFS de Florida: Homeowners’ Insurance Toolkit (PDF, en inglés)', url: S.dfsHo },
    { label: 'DFS de Florida: recursos para tormentas y huracanes (en inglés)', url: S.dfsStorm },
    { label: 'DFS de Florida: resumen del seguro de auto personal (en inglés)', url: S.dfsAuto },
    { label: 'FLHSMV: requisitos de seguro (en inglés)', url: S.flhsmv },
    { label: 'Estatutos de Florida, sección 627.4025 (2026): definición de cobertura de huracán (en inglés)', url: S.s4025 },
    { label: 'Estatutos de Florida, sección 627.70132 (2026): aviso de reclamo de propiedad (en inglés)', url: S.s70132 },
    { label: 'Estatutos de Florida, sección 627.70131 (2026): plazos de la aseguradora (en inglés)', url: S.s70131 },
    { label: 'Estatutos de Florida, sección 627.7152 (2026): cesión de beneficios (en inglés)', url: S.s7152 },
    { label: 'Estatutos de Florida, sección 163.045 (2026): retiro de árboles en propiedad residencial (en inglés)', url: S.s163045 },
    { label: 'Estatutos de Florida, sección 163.3209 (2026): vegetación en servidumbres eléctricas (en inglés)', url: S.s1633209 },
    { label: 'Condado de Miami-Dade: permisos para quitar o reubicar árboles (en inglés)', url: S.mdTree },
    { label: 'Servicio Nacional de Meteorología: seguridad ante vientos fuertes (en inglés)', url: S.nws },
  ],
};

const ru: PostTranslation = {
  title: 'Дерево упало на дом или машину во Флориде: кто платит и как подать страховое требование',
  metaTitle: 'Дерево соседа упало на ваш дом: кто платит | M&K Agency',
  description: 'Во Флориде ущерб от упавшего дерева обычно покрывает ваш собственный полис, даже если дерево соседское. Когда отвечает сосед, какая франшиза и какие сроки.',
  excerpt: 'Шторм уронил соседский дуб на вашу крышу или машину. Кто платит по закону Флориды, какое покрытие срабатывает, какая франшиза применяется и что делать по шагам и в какие сроки.',
  ogAlt: 'Плоская иллюстрация: упавшее дерево лежит на крыше одноэтажного дома во Флориде рядом с красной машиной, пальма, грозовые тучи и синий щит с галочкой',
  category: 'Страхование жилья',
  body: [
    { type: 'p', text: 'Грозовой фронт, из-за которого в ночь на вторник в Майами-Дейд и Броварде объявляли [штормовые предупреждения о торнадо](/ru/news/2026-12-15-overnight-tornado-warnings-insurance-transition-panel-health-deadline), напоминает, как быстро дерево или крупная ветка может оказаться на крыше, заборе или машине. И первый вопрос почти всегда один: «Дерево было соседское, кто платит?» Разберём, как это решают закон Флориды и ваши полисы.' },
    { type: 'callout', title: 'Коротко', text: 'Во Флориде обычно начинают со своей страховки: полис на дом покрывает дом, забор или сарай, а comprehensive в автополисе покрывает машину, даже если дерево росло у соседа. Сосед отвечает, только если проявил небрежность, например не обращал внимания на дерево, о котором знал или должен был знать, что оно сухое или гибнет.' },

    { type: 'h2', text: 'Чьё дерево, важно меньше, чем кажется' },
    { type: 'p', text: 'Ни один закон Флориды не говорит, кто платит, если дерево падает на участок соседа, поэтому действуют общие правила о небрежности. Как пишут [аналитики Сената Флориды](' + S.sb724ju + '), владелец пострадавшего имущества обычно должен доказать, что сосед **знал или должен был знать**, что дерево или ветка сухие, гибнут или явно могут упасть. Если в шторм падает с виду здоровое дерево, это обычно считается стихийным событием, и виноватых нет.' },
    { type: 'p', text: 'Небрежность — это отсутствие разумной осторожности, которую проявил бы благоразумный человек в той же ситуации ([стандартные инструкции присяжным Флориды, 401.4](' + S.sji + ')). Здоровое дерево, поваленное сильной грозой, под это определение обычно не подпадает. А гнилое, накренившееся дерево, о котором хозяина уже предупреждали, может подпасть.' },
    { type: 'p', text: 'В 2025 году [законопроект SB 724, «Fallen Tree Act»](' + S.sb724 + '), предлагал сделать владельца дерева ответственным в любом случае, но в том же году он умер в комитете, и в Статутах Флориды 2026 года такого правила нет.' },

    { type: 'h2', text: 'Дом, забор, сарай: полис на дом' },
    { type: 'p', text: 'В [справочнике DFS Флориды по страхованию жилья](' + S.dfsHo + ') перечислены обычные разделы полиса. После падения дерева важны вот эти:' },
    { type: 'ul', items: [
      '**Coverage A, жилой дом:** само здание, например крыша и стены, по которым пришёлся удар.',
      '**Coverage B, другие постройки:** сараи, заборы и похожие сооружения.',
      '**Coverage C, личное имущество:** вещи внутри, если дерево пробило крышу.',
      '**Coverage D, потеря возможности пользоваться жильём (ALE):** часть дополнительных расходов, если жить в доме во время ремонта нельзя. Сохраняйте все чеки, возмещение идёт по ним.',
    ] },
    { type: 'p', text: 'Сначала вычитается франшиза, и у каждого полиса свои условия и исключения. Проверьте и то, как полис относится к распилу и вывозу самого дерева: ищите вывоз обломков или деревьев в разделе дополнительных покрытий и обратите внимание на отдельный лимит.' },

    { type: 'h2', text: 'Какая франшиза: ураганная или обычная?' },
    { type: 'p', text: 'Ураганная франшиза во Флориде применяется только к ущербу от ветра **во время урагана**. [Статья 627.4025 Статутов Флориды](' + S.s4025 + ') определяет этот период: от первого предупреждения Национального центра ураганов для любой части Флориды до истечения 72 часов после отмены последнего предупреждения или штормового оповещения. Дерево, поваленное декабрьской грозой или торнадо, не связанными с ураганом, в этот период не попадает, поэтому обычно действует обычная франшиза полиса (all other perils). Подробности — в нашем [гиде по ветровой и ураганной франшизе](/ru/florida-home-insurance-wind-deductible).' },

    { type: 'h2', text: 'Машина: платит только comprehensive' },
    { type: 'p', text: 'Comprehensive покрывает ущерб от сильного ветра и **падающих предметов** ([обзор автострахования DFS](' + S.dfsAuto + ')). То, что Флорида требует для регистрации машины, то есть PIP и ответственность за ущерб имуществу (PDL), вашу машину не ремонтирует: PDL платит за ущерб чужому имуществу ([FLHSMV](' + S.flhsmv + ')). Значит, при одной лишь обязательной страховке дерево на капоте никто не оплатит, а полис на дом машину тоже не покрывает. Разница объяснена в нашем гиде [comprehensive и collision](/ru/blog/comprehensive-vs-collision-florida). То же относится к рабочей машине с коммерческим автополисом, если в нём есть покрытие физического ущерба.' },

    { type: 'h2', text: 'Если ваше дерево упало на дом соседа' },
    { type: 'p', text: 'Правило работает и в обратную сторону: сосед обычно обращается в свою страховую. Ваша страховка личной ответственности подключается, только если вы **юридически отвечаете** за ущерб, например потому что не убрали сухое дерево ([справочник DFS](' + S.dfsHo + ')). О более серьёзных рисках ответственности читайте в нашем [гиде по umbrella-страховке](/ru/blog/umbrella-insurance-explained-florida).' },

    { type: 'h2', text: 'Что делать, когда дерево упало' },
    { type: 'ol', items: [
      '**Сначала безопасность.** Держитесь подальше от проводов: линия на земле может быть под напряжением ([NWS](' + S.nws + ')). Если есть пострадавшие или оборванные провода, звоните 911.',
      '**Снимите всё до уборки.** Фото и видео дерева, места, где оно росло, повреждений, пня или корней.',
      '**Не дайте ущербу вырасти.** По словам DFS, вы обязаны сделать разумный срочный ремонт, например накрыть крышу брезентом. Сохраняйте чеки за материалы и работу и не выбрасывайте повреждённые вещи, пока это не разрешит аджастер.',
      '**Сообщите о страховом случае быстро.** Во Флориде требование по имуществу, о котором не сообщили в течение **1 года** с даты ущерба, уже не принимается (для дополнительного требования — 18 месяцев). Для гроз и торнадо датой ущерба считается дата, когда событие подтвердило NOAA ([ст. 627.70132](' + S.s70132 + ')).',
      '**Знайте сроки страховой.** Она должна подтвердить получение ваших обращений в течение 7 дней и оплатить или отклонить требование в течение 60 дней после уведомления, если не мешают не зависящие от неё обстоятельства ([ст. 627.70131](' + S.s70131 + ')).',
      '**Ничего не подписывайте в спешке.** DFS советует сначала позвонить на горячую линию 1-877-MY-FL-CFO ([страница DFS о штормах](' + S.dfsStorm + ')). По полисам на жильё, выданным с 1 января 2023 года, право на страховую выплату нельзя никому переуступить, в том числе подрядчику ([ст. 627.7152](' + S.s7152 + ')).',
    ] },
    { type: 'p', text: 'Пошаговый список документов — в нашем [чек-листе для требований после урагана и шторма](/ru/blog/hurricane-claim-checklist-florida).' },

    { type: 'h2', text: 'Чтобы не повторилось: обрезка и разрешения' },
    { type: 'ul', items: [
      '**Ветки над вашим двором.** Свисающие к вам ветки можно за свой счёт обрезать до границы участка ([анализ Сената](' + S.sb724ju + ')). В Майами-Дейд правильная обрезка по стандарту ANSI A-300 разрешения не требует, а чрезмерная обрезка, фактически губящая дерево, считается нарушением ([разрешения на деревья в Майами-Дейд](' + S.mdTree + ')).',
      '**Удаление дерева.** Майами-Дейд требует разрешение на удаление любого дерева, если нет исключения (программа по деревьям: 305-372-6574). У некоторых городов, включая Homestead, свои правила. По [статье 163.045](' + S.s163045 + ') местные власти не могут требовать разрешение, сбор или новую посадку для дерева у частного односемейного дома, если сертифицированный арборист или ландшафтный архитектор с лицензией Флориды письменно подтвердил, что дерево представляет недопустимый риск.',
      '**Деревья у линий электропередачи.** В пределах своей полосы отчуждения электрокомпания обрезает растительность без местных разрешений ([ст. 163.3209](' + S.s1633209 + ')). Не обрезайте возле проводов сами.',
      '**Сухое дерево у соседа.** Сообщите хозяину письменно и сохраните копию. При правиле о небрежности важно, что владелец знал.',
    ] },

    { type: 'h2', text: 'Обсудите ситуацию с местным агентом' },
    { type: 'p', text: 'Это общая информация, а не юридическая консультация. Покрытие зависит от полиса, поэтому обсудите свою ситуацию с лицензированным агентом. M&K Agency находится по адресу 33550 S Dixie Hwy, Suite 102, Florida City; мы работаем с понедельника по пятницу с 9 до 6, в субботу по записи, и говорим по-русски ([русскоязычный страховой агент](/ru/russian-speaking-insurance-agent-miami)). Загляните на страницы [страхования дома](/ru/homeowners-insurance-florida-city) и [автострахования](/ru/car-insurance-florida-city), [запросите расчёт](/ru/quote) или позвоните: [(305) 859-3953](' + TEL + ').' },
  ],
  faq: [
    { q: 'Дерево соседа упало на мой дом. Заплатит его страховка?', a: 'Как правило, нет. Во Флориде обычно обращаются в свою страховую по полису на дом. Сосед отвечает, только если проявил небрежность, например знал или должен был знать, что дерево сухое или гибнет, и ничего не сделал.' },
    { q: 'Покрывается ли дерево, упавшее на машину?', a: 'Только если в автополисе есть comprehensive: по данным DFS, оно включает падающие предметы и сильный ветер. Обязательные во Флориде PIP и PDL ремонт вашей машины не оплачивают.' },
    { q: 'Применяется ли ураганная франшиза, если дерево упало в грозу?', a: 'Нет, если гроза не была ураганом. Ураганная франшиза действует для ветра во время урагана в том смысле, как его определяет закон Флориды. Для другого штормового ущерба обычно применяется обычная франшиза полиса.' },
    { q: 'Сколько времени есть, чтобы заявить о страховом случае?', a: 'Во Флориде требование по имуществу, о котором не сообщили в течение 1 года с даты ущерба, уже не принимается. Для гроз и торнадо это дата, когда событие подтвердило NOAA. Сообщайте как можно раньше.' },
  ],
  sources: [
    { label: 'Сенат Флориды: анализ законопроекта SB 724 (2025), юридический комитет (PDF, на англ.)', url: S.sb724ju },
    { label: 'Сенат Флориды: история SB 724 (2025), «Fallen Tree Act» (на англ.)', url: S.sb724 },
    { label: 'Верховный суд Флориды: стандартные инструкции присяжным по гражданским делам, 401.4 (PDF, на англ.)', url: S.sji },
    { label: 'DFS Флориды: Homeowners’ Insurance Toolkit (PDF, на англ.)', url: S.dfsHo },
    { label: 'DFS Флориды: ресурсы на случай штормов и ураганов (на англ.)', url: S.dfsStorm },
    { label: 'DFS Флориды: обзор личного автострахования (на англ.)', url: S.dfsAuto },
    { label: 'FLHSMV: требования к страховке (на англ.)', url: S.flhsmv },
    { label: 'Статуты Флориды, ст. 627.4025 (2026): определение ураганного покрытия (на англ.)', url: S.s4025 },
    { label: 'Статуты Флориды, ст. 627.70132 (2026): уведомление о требовании по имуществу (на англ.)', url: S.s70132 },
    { label: 'Статуты Флориды, ст. 627.70131 (2026): сроки страховой компании (на англ.)', url: S.s70131 },
    { label: 'Статуты Флориды, ст. 627.7152 (2026): переуступка права на выплату (на англ.)', url: S.s7152 },
    { label: 'Статуты Флориды, ст. 163.045 (2026): удаление деревьев на жилых участках (на англ.)', url: S.s163045 },
    { label: 'Статуты Флориды, ст. 163.3209 (2026): растительность в полосе ЛЭП (на англ.)', url: S.s1633209 },
    { label: 'Округ Майами-Дейд: разрешения на удаление и пересадку деревьев (на англ.)', url: S.mdTree },
    { label: 'Национальная метеослужба: безопасность при сильном ветре (на англ.)', url: S.nws },
  ],
};

export const post: BlogPost = {
  slug: 'tree-fell-on-house-or-car-florida',
  datePublished: '2026-12-16',
  translations: { en, es, ru },
};
