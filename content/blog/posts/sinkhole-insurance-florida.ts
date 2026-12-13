import type { BlogPost, PostTranslation } from '../types';

// New article 2026-12-13 (ET) (no unused content-plan rows left; new uncovered topic; content_calendar.csv row 86).
// Facts checked the morning of 2026-12-13 against official sources (raw copies in /workspace/sinkhole/raw/;
// notes in /workspace/articles/sinkhole-insurance-florida_sources.md):
// - s. 627.706 F.S. (2026): (1)(a) every authorized property insurer must cover catastrophic ground cover collapse;
//   (1)(b) must make sinkhole loss coverage available for an additional premium, may require inspection, residential
//   sinkhole deductible options 1/2/5/10% of dwelling limits; (1)(c) may restrict both to the principal building;
//   (2)(a) CGCC = abrupt collapse + visible depression + structural damage incl. foundation + structure condemned and
//   ordered vacated; contents apply; mere settling/cracking is not CGCC; (2)(h)-(k) sinkhole, sinkhole activity,
//   sinkhole loss (contents + ALE only with structural damage), structural damage; (3) required bold notice when
//   sinkhole is excluded; (5) sinkhole claims barred unless notice within 2 years after policyholder knew or
//   reasonably should have known.
// - s. 627.707: insurer must inspect; engineer/geologist testing at insurer's cost when damage consistent with
//   sinkhole or cause unknown (if sinkhole covered); written notice after inspection; demand testing in writing
//   within 60 days of denial, pay 50% of costs or $2,500 whichever is less, reimbursed if sinkhole loss certified;
//   (5) stabilization + foundation repair per engineer; ACV limit until repair contract; contract within 90 days of
//   coverage confirmation; repairs within 12 months (exceptions); no rebates (third-degree felony for offeror).
// - s. 627.7073: sinkhole reports go to insurer and policyholder; paid-claim reports recorded with clerk of court;
//   (2)(c) seller must disclose a paid sinkhole claim and whether proceeds were used for repairs; (3) engineer's
//   repair certification recorded.
// - s. 627.7074 + DFS "Settling Your Sinkhole Claim": neutral evaluation needs a sinkhole report; nonbinding but
//   mandatory if either party requests; insurer pays reasonable costs; DFS list, 14 business days to agree.
// - s. 627.70132(2): property claim notice within 1 year after date of loss.
// - FDEP / Florida Geological Survey Sinkholes page + Sinkhole FAQ: whole state underlain by carbonate rock,
//   sinkholes could theoretically form anywhere, some regions much higher risk; look-alike causes (broken pipes,
//   septic tanks, poorly compacted fill, buried debris, organic layers); what to do (stay out, mark the hole,
//   no water in the hole, call the insurer, law enforcement for road holes, subsidence report, helpline
//   850-245-2118); no agency inspects sinkholes; DFS helpline 1-877-693-5236.
// No private insurer named; coverage stated only as "depends on the policy".
const LEG = 'https://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=';
const S = {
  s706: LEG + '0600-0699/0627/Sections/0627.706.html',
  s707: LEG + '0600-0699/0627/Sections/0627.707.html',
  s7073: LEG + '0600-0699/0627/Sections/0627.7073.html',
  s7074: LEG + '0600-0699/0627/Sections/0627.7074.html',
  s70132: LEG + '0600-0699/0627/Sections/0627.70132.html',
  fgs: 'https://floridadep.gov/fgs/sinkholes',
  fgsFaq: 'https://floridadep.gov/fgs/sinkholes/content/sinkhole-faq',
  dfsGuide: 'https://www.myfloridacfo.com/docs-sf/consumer-services-libraries/consumerservices-documents/understanding-coverage/consumer-guides/english---settling-your-sinkhole-claim.pdf',
  dfsMediation: 'https://www.myfloridacfo.com/division/consumers/mediation',
};
const TEL = 'tel:+13058593953';

const en: PostTranslation = {
  title: 'Sinkhole vs. Catastrophic Ground Cover Collapse: What Florida Home Insurance Covers',
  metaTitle: 'Sinkhole Coverage in Florida Home Insurance | M&K Agency',
  description: 'Florida home policies must cover catastrophic ground cover collapse, but sinkhole coverage is optional. What each one means, how claims work and what to ask.',
  excerpt: 'Florida law splits ground movement into two coverages: catastrophic ground cover collapse, which every home policy includes, and sinkhole loss, which you have to add. Here is the difference and what to do if the ground starts to move.',
  ogAlt: 'Flat illustration of a one-story Florida home on layered limestone ground with a small depression in the yard, a palm tree and a blue shield with a check mark',
  category: 'Homeowners insurance',
  body: [
    { type: 'p', text: 'When a new crack shows up in a wall or a low spot appears in the yard, Florida homeowners often ask us the same thing: “Is a sinkhole covered by my home insurance?” The honest answer is “it depends which coverage you have,” because Florida law treats ground movement under two very different headings.' },
    { type: 'callout', title: 'In short', text: 'Every Florida property insurer must cover a catastrophic ground cover collapse, a narrow event that ends with the home condemned. Broader sinkhole loss coverage is optional and has to be added to the policy. Look at your declarations page or ask your agent which one you have before you need it.' },

    { type: 'h2', text: 'Two coverages, two very different triggers' },
    { type: 'p', text: 'Under [s. 627.706](' + S.s706 + '), every insurer that writes property insurance in Florida **must** cover a catastrophic ground cover collapse. Sinkhole loss coverage is different: the insurer must **make it available** for an additional premium, may inspect the home before adding it, and may limit both coverages to the principal building, so a detached garage, pool or fence may not be included. A residential policy can carry a separate sinkhole deductible of 1, 2, 5 or 10 percent of the dwelling limit.' },
    { type: 'p', text: 'If your policy excludes sinkhole losses, the law requires a bold notice saying that the policy covers a catastrophic ground cover collapse that leaves the property condemned and uninhabitable, does not otherwise cover sinkhole losses, and that you may buy sinkhole coverage for an additional premium. If you saw that wording at renewal, you likely have only the narrower coverage.' },

    { type: 'h2', text: 'What counts as a catastrophic ground cover collapse' },
    { type: 'p', text: 'The statute requires **all four** of these:' },
    { type: 'ol', items: [
      'The ground cover collapses abruptly.',
      'There is a depression in the ground clearly visible to the naked eye.',
      'The covered building has structural damage, including the foundation.',
      'The government agency with authority has condemned the structure and ordered it vacated.',
    ] },
    { type: 'p', text: 'Contents coverage applies when there is a collapse loss. The law also says plainly that settling or cracking of a foundation or structure, by itself, is not a catastrophic ground cover collapse. That is why a home with cracked tile and sticking doors usually does not fit this coverage, even if a sinkhole is the cause.' },

    { type: 'h2', text: 'What “sinkhole loss” coverage adds' },
    { type: 'p', text: 'Sinkhole loss means structural damage to the covered building, including the foundation, caused by sinkhole activity: settlement or weakening of the ground that comes from soil or rock moving into underground voids created when water dissolves limestone. The home does not need to be condemned. The statute defines “structural damage” in engineering terms, such as floor or foundation movement beyond Florida Building Code tolerances, load-bearing walls that lean or buckle, or a real risk of imminent collapse. Contents and additional living expenses apply only when there is that kind of structural damage.' },

    { type: 'h2', text: 'Can a sinkhole happen in South Florida?' },
    { type: 'p', text: 'The Florida Geological Survey’s [sinkhole FAQ](' + S.fgsFaq + ') says that, technically, no part of Florida is completely without risk, because the whole state sits on carbonate rock, although some regions have a much higher risk than others. It also lists look-alikes: broken sewer or drain pipes, failed septic tanks, poorly compacted fill after construction, buried debris and compressing organic soil can all cause holes or settling. Insurance treats these causes differently, so the cause matters as much as the hole itself.' },

    { type: 'h2', text: 'If the ground opens up or new cracks appear' },
    { type: 'ul', items: [
      '**Safety first.** If walls are sinking, sagging or cracking, stay out. If a hole opens in a road, call local law enforcement. According to the Florida Geological Survey, no Florida agency is responsible for inspecting sinkholes.',
      '**Mark the hole and keep people away.** Keep children and pets back, and do not pour water into the hole, since that can make it bigger.',
      '**Call your insurer right away** and take dated photos of the hole, cracks and doors or windows that no longer close.',
      '**Mind the deadlines.** A new property claim is barred unless reported within one year after the date of loss ([s. 627.70132](' + S.s70132 + ')), and the sinkhole statute bars a sinkhole claim not reported within two years after you knew or should have known about the loss. Report promptly rather than testing either limit.',
      '**Report the incident** to the Florida Geological Survey, which keeps a database of subsidence incidents and runs a sinkhole helpline at 850-245-2118 ([FGS sinkhole page](' + S.fgs + ')).',
    ] },

    { type: 'h2', text: 'How a sinkhole claim works in Florida' },
    { type: 'p', text: 'Under [s. 627.707](' + S.s707 + '), the insurer must inspect the home. If your policy covers sinkhole loss and the damage looks consistent with a sinkhole, or the cause cannot be identified, the insurer must hire a professional engineer or geologist to test the site at its own cost and issue a written report to you and the insurer ([s. 627.7073](' + S.s7073 + ')). If the claim is denied without testing, you can demand testing in writing within 60 days; you pay half the cost or $2,500, whichever is less, and you are reimbursed if a sinkhole loss is confirmed.' },
    { type: 'p', text: 'If a sinkhole loss is verified, the insurer pays to stabilize the land and repair the foundation following its engineer’s recommendations, subject to your policy. It may pay only actual cash value until you sign a repair contract, which you must do within 90 days after the insurer confirms coverage, and repairs generally must be finished within 12 months. The law voids coverage if you accept a rebate from the repair contractor. If you disagree with the report, either side can request the Department of Financial Services [neutral evaluation program](' + S.dfsGuide + '): it is nonbinding, but mandatory once requested, and the insurer pays its reasonable costs ([s. 627.7074](' + S.s7074 + ')).' },

    { type: 'h2', text: 'Buying a home? Ask about sinkhole history' },
    { type: 'p', text: 'A seller whose sinkhole claim was paid must tell the buyer before closing, including whether the money was used for repairs. Paid-claim reports and the engineer’s certification that repairs were completed are recorded with the county clerk of court, so ask the seller and your title company for them. For a new home, also see our guide on [builder warranties versus homeowners insurance](/en/blog/builder-warranty-vs-homeowners-insurance-florida).' },

    { type: 'h2', text: 'Questions to ask at your next renewal' },
    { type: 'ul', items: [
      'Does my policy include sinkhole loss coverage, or only catastrophic ground cover collapse?',
      'If sinkhole coverage is included, what is the sinkhole deductible?',
      'Does the coverage apply only to the main house, or to other structures too?',
      'Would adding sinkhole coverage require an inspection?',
    ] },
    { type: 'p', text: 'See also our [year-end renewal checklist](/en/blog/year-end-homeowners-renewal-checklist-florida) and the [hurricane claim timeline](/en/blog/hurricane-claim-timeline-florida).' },
    { type: 'p', text: 'This is general information, not legal or engineering advice. Coverage depends on your policy, so talk with a licensed agent about your home. M&K Agency is at 33550 S Dixie Hwy, Suite 102, Florida City, open Monday to Friday 9 to 6 and Saturdays by appointment. See our [homeowners insurance page](/en/homeowners-insurance-florida-city), [request a quote](/en/quote), or call [(305) 859-3953](' + TEL + ').' },
  ],
  faq: [
    { q: 'Does Florida homeowners insurance cover sinkholes?', a: 'Every policy must cover a catastrophic ground cover collapse, which requires an abrupt collapse, a visible depression, structural damage and a government order to vacate. Broader sinkhole loss coverage is optional and is added for an additional premium.' },
    { q: 'Are cracks in my foundation covered as a ground cover collapse?', a: 'No. Florida law says settling or cracking of a foundation or structure alone is not a catastrophic ground cover collapse. Cracks caused by sinkhole activity may be covered only if you have sinkhole loss coverage and the damage meets the statute’s definition of structural damage.' },
    { q: 'How long do I have to report a sinkhole claim in Florida?', a: 'The sinkhole statute bars a claim not reported within two years after you knew or reasonably should have known about the loss, and the general property statute requires notice within one year after the date of loss. Report as soon as you notice damage.' },
  ],
  sources: [
    { label: 'Florida Statutes s. 627.706 (2026): sinkhole insurance and catastrophic ground cover collapse', url: S.s706 },
    { label: 'Florida Statutes s. 627.707 (2026): investigation of sinkhole claims and insurer payment', url: S.s707 },
    { label: 'Florida Statutes s. 627.7073 (2026): sinkhole reports and seller disclosure', url: S.s7073 },
    { label: 'Florida Statutes s. 627.7074 (2026): neutral evaluation of disputed sinkhole claims', url: S.s7074 },
    { label: 'Florida Statutes s. 627.70132 (2026): notice of property insurance claim', url: S.s70132 },
    { label: 'Florida DEP, Florida Geological Survey: Sinkholes', url: S.fgs },
    { label: 'Florida DEP, Florida Geological Survey: Sinkhole FAQ', url: S.fgsFaq },
    { label: 'Florida DFS: Settling Your Sinkhole Claim (consumer guide, PDF)', url: S.dfsGuide },
    { label: 'Florida DFS: mediation and neutral evaluation programs', url: S.dfsMediation },
  ],
};

const es: PostTranslation = {
  title: 'Sumidero o colapso catastrófico del terreno: qué cubre su seguro de casa en Florida',
  metaTitle: '¿Su seguro de casa cubre sumideros en Florida? | M&K Agency',
  description: 'En Florida toda póliza de vivienda cubre el colapso catastrófico del terreno, pero la cobertura de sumideros es opcional. Diferencias, reclamos y qué preguntar.',
  excerpt: 'La ley de Florida separa el movimiento del suelo en dos coberturas: el colapso catastrófico del terreno, incluido en toda póliza de vivienda, y la pérdida por sumidero, que hay que agregar. Le explicamos la diferencia y qué hacer si el suelo empieza a ceder.',
  ogAlt: 'Ilustración plana de una casa de una planta en Florida sobre capas de roca caliza, con un pequeño hundimiento en el patio, una palmera y un escudo azul con una marca de verificación',
  category: 'Seguro de vivienda',
  body: [
    { type: 'p', text: 'Cuando aparece una grieta nueva o un hundimiento en el patio, muchos propietarios nos preguntan: “¿Mi seguro de casa cubre un sumidero (sinkhole)?”. Depende de qué cobertura tenga, porque la ley de Florida trata el movimiento del suelo bajo dos conceptos distintos.' },
    { type: 'callout', title: 'En resumen', text: 'Toda aseguradora de propiedad en Florida debe cubrir el colapso catastrófico del terreno (catastrophic ground cover collapse), un evento muy limitado que termina con la casa declarada inhabitable. La cobertura más amplia de pérdida por sumidero es opcional. Revise su página de declaraciones o pregunte a su agente cuál tiene.' },

    { type: 'h2', text: 'Dos coberturas que se activan de forma muy distinta' },
    { type: 'p', text: 'Según la [sección 627.706](' + S.s706 + '), toda compañía que vende seguros de propiedad en Florida **tiene que** cubrir el colapso catastrófico del terreno. La de sumideros es distinta: la aseguradora solo debe **ofrecerla** por una prima adicional, puede inspeccionar antes la casa y puede limitar ambas coberturas al edificio principal, dejando fuera un garaje separado, la piscina o la cerca. Una póliza residencial puede tener un deducible propio para sumideros del 1, 2, 5 o 10 por ciento del límite de la vivienda.' },
    { type: 'p', text: 'Si su póliza excluye los sumideros, la ley exige un aviso en negrita: la póliza cubre el colapso catastrófico que deja la propiedad condenada e inhabitable, no cubre otras pérdidas por sumidero y usted puede comprar esa cobertura por una prima adicional. Si vio ese texto al renovar, probablemente solo tenga la cobertura limitada.' },

    { type: 'h2', text: 'Qué se considera colapso catastrófico del terreno' },
    { type: 'p', text: 'La ley exige que se cumplan **las cuatro** condiciones:' },
    { type: 'ol', items: [
      'El terreno colapsa de forma repentina.',
      'Queda un hundimiento claramente visible a simple vista.',
      'El edificio asegurado sufre daño estructural, incluida la cimentación.',
      'La autoridad gubernamental competente declara la estructura condenada y ordena desalojarla.',
    ] },
    { type: 'p', text: 'En un colapso también se cubren sus pertenencias. Pero la ley aclara que el simple asentamiento o agrietamiento de la cimentación o la estructura no es un colapso catastrófico. Por eso una casa con losas rajadas y puertas que se traban normalmente no encaja aquí, aunque la causa sea un sumidero.' },

    { type: 'h2', text: 'Qué añade la cobertura de “pérdida por sumidero”' },
    { type: 'p', text: 'La pérdida por sumidero es el daño estructural al edificio asegurado, incluida la cimentación, causado por actividad de sumidero: el asentamiento o debilitamiento del suelo cuando tierra o roca se desplazan hacia cavidades subterráneas que el agua abre al disolver la piedra caliza. No hace falta que la casa sea declarada inhabitable. La ley define el “daño estructural” en términos de ingeniería: movimiento del piso o la cimentación fuera de las tolerancias del Código de Construcción de Florida, paredes de carga inclinadas o pandeadas, o riesgo de colapso inminente. Pertenencias y gastos adicionales de vivienda solo se cubren con ese tipo de daño.' },

    { type: 'h2', text: '¿Puede haber sumideros en el sur de Florida?' },
    { type: 'p', text: 'Según las [preguntas frecuentes](' + S.fgsFaq + ') del Servicio Geológico de Florida, técnicamente ninguna zona está libre de riesgo, porque todo el estado descansa sobre roca carbonatada, aunque en algunas regiones el riesgo es mucho mayor. También hay causas que se parecen a un sumidero: tuberías rotas, tanques sépticos dañados, relleno mal compactado, escombros enterrados o suelo orgánico que se comprime. El seguro trata cada causa de manera distinta, así que el origen importa.' },

    { type: 'h2', text: 'Si se abre un hueco o aparecen grietas nuevas' },
    { type: 'ul', items: [
      '**Primero, la seguridad.** Si las paredes se hunden, se comban o se agrietan, no entre a la casa. Si el hueco está en la calle, llame a la policía local. Según el Servicio Geológico de Florida, ninguna agencia del estado tiene la responsabilidad de inspeccionar sumideros.',
      '**Marque el hueco y mantenga a todos lejos,** sobre todo a niños y mascotas. No eche agua dentro: puede agrandarlo.',
      '**Llame a su aseguradora de inmediato** y tome fotos con fecha del hueco y las grietas.',
      '**Cuide los plazos.** Un reclamo nuevo de propiedad queda prescrito si no se notifica dentro de un año desde la fecha de la pérdida ([sección 627.70132](' + S.s70132 + ')), y la ley de sumideros prohíbe el reclamo que no se notifique dentro de los dos años desde que usted supo, o debió saber, del daño. Repórtelo cuanto antes.',
      '**Reporte el incidente** al Servicio Geológico de Florida, que mantiene una base de datos de hundimientos y atiende una línea de ayuda sobre sumideros en el 850-245-2118 ([página de sumideros](' + S.fgs + ')).',
    ] },

    { type: 'h2', text: 'Cómo funciona un reclamo por sumidero en Florida' },
    { type: 'p', text: 'Según la [sección 627.707](' + S.s707 + '), la aseguradora debe inspeccionar la casa. Si su póliza cubre sumideros y el daño parece compatible con uno, o la causa no se identifica, la compañía debe contratar a su costo a un ingeniero o geólogo que haga pruebas y emita un informe escrito ([sección 627.7073](' + S.s7073 + ')). Si le niegan el reclamo sin hacer pruebas, puede exigirlas por escrito dentro de 60 días; usted paga la mitad del costo o $2,500, lo que sea menor, y se le reembolsa si se confirma la pérdida por sumidero.' },
    { type: 'p', text: 'Si se verifica la pérdida, la aseguradora paga la estabilización del terreno y la reparación de la cimentación según su ingeniero, sujeto a la póliza. Puede limitar el pago al valor real en efectivo hasta que usted firme un contrato de reparación, cosa que debe hacer dentro de los 90 días después de que la compañía confirme la cobertura, y en general las reparaciones deben terminar en 12 meses. La ley anula la cobertura si usted acepta un reembolso o regalo del contratista. Si no está de acuerdo con el informe, cualquiera de las partes puede pedir la [evaluación neutral](' + S.dfsGuide + ') del Departamento de Servicios Financieros: no es vinculante, pero es obligatoria una vez solicitada, y la aseguradora paga sus costos razonables ([sección 627.7074](' + S.s7074 + ')).' },

    { type: 'h2', text: '¿Va a comprar casa? Pregunte por el historial de sumideros' },
    { type: 'p', text: 'El vendedor que cobró un reclamo por sumidero debe informarlo antes del cierre y decir si usó el dinero para reparar. Los informes de reclamos pagados y la certificación de reparaciones del ingeniero se registran ante el clerk of court del condado: pídalos al vendedor y a su compañía de título. Si la casa es nueva, lea también nuestra guía sobre [garantía del constructor y seguro de vivienda](/es/blog/builder-warranty-vs-homeowners-insurance-florida).' },

    { type: 'h2', text: 'Preguntas para su próxima renovación' },
    { type: 'ul', items: [
      '¿Mi póliza incluye pérdida por sumidero o solo el colapso catastrófico del terreno?',
      'Si incluye sumideros, ¿cuál es el deducible de sumidero?',
      '¿La cobertura aplica solo a la casa principal o también a otras estructuras?',
      '¿Agregar la cobertura de sumideros requiere una inspección?',
    ] },
    { type: 'p', text: 'Vea también nuestra [lista para la renovación de fin de año](/es/blog/year-end-homeowners-renewal-checklist-florida) y la guía de [plazos de un reclamo por huracán](/es/blog/hurricane-claim-timeline-florida).' },
    { type: 'p', text: 'Esta es información general, no asesoría legal ni de ingeniería. La cobertura depende de su póliza; hable con un agente con licencia sobre su caso. M&K Agency está en 33550 S Dixie Hwy, Suite 102, Florida City, de lunes a viernes de 9 a 6 y sábados con cita. Vea nuestra [página de seguro de vivienda](/es/homeowners-insurance-florida-city), [pida una cotización](/es/quote) o llámenos al [(305) 859-3953](' + TEL + ').' },
  ],
  faq: [
    { q: '¿El seguro de casa en Florida cubre sumideros?', a: 'Toda póliza debe cubrir el colapso catastrófico del terreno, que exige un colapso repentino, un hundimiento visible, daño estructural y una orden oficial de desalojo. La cobertura más amplia de pérdida por sumidero es opcional y se agrega por una prima adicional.' },
    { q: '¿Las grietas en la cimentación cuentan como colapso del terreno?', a: 'No. La ley de Florida dice que el asentamiento o agrietamiento de la cimentación o la estructura, por sí solo, no es un colapso catastrófico. Las grietas causadas por un sumidero solo podrían cubrirse si usted tiene cobertura de sumideros y el daño cumple la definición legal de daño estructural.' },
    { q: '¿Cuánto tiempo tengo para reportar un sumidero?', a: 'La ley de sumideros prohíbe el reclamo que no se notifique dentro de dos años desde que usted supo o debió saber del daño, y la ley general de propiedad exige avisar dentro de un año desde la fecha de la pérdida. Repórtelo apenas note el daño.' },
  ],
  sources: [
    { label: 'Estatutos de Florida, sección 627.706 (2026): seguro de sumideros y colapso catastrófico del terreno (en inglés)', url: S.s706 },
    { label: 'Estatutos de Florida, sección 627.707 (2026): investigación de reclamos por sumidero y pago (en inglés)', url: S.s707 },
    { label: 'Estatutos de Florida, sección 627.7073 (2026): informes de sumidero y aviso del vendedor (en inglés)', url: S.s7073 },
    { label: 'Estatutos de Florida, sección 627.7074 (2026): evaluación neutral de reclamos en disputa (en inglés)', url: S.s7074 },
    { label: 'Estatutos de Florida, sección 627.70132 (2026): aviso de reclamo de seguro de propiedad (en inglés)', url: S.s70132 },
    { label: 'DEP de Florida, Servicio Geológico de Florida: sumideros (en inglés)', url: S.fgs },
    { label: 'DEP de Florida, Servicio Geológico de Florida: preguntas frecuentes sobre sumideros (en inglés)', url: S.fgsFaq },
    { label: 'DFS de Florida: Settling Your Sinkhole Claim, guía para consumidores (PDF, en inglés)', url: S.dfsGuide },
    { label: 'DFS de Florida: programas de mediación y evaluación neutral (en inglés)', url: S.dfsMediation },
  ],
};

const ru: PostTranslation = {
  title: 'Карстовая воронка или внезапный обвал грунта: что покрывает страховка дома во Флориде',
  metaTitle: 'Карстовые воронки и страховка дома во Флориде | M&K Agency',
  description: 'Во Флориде любой полис на дом покрывает внезапный обвал грунта, а покрытие от карстовых воронок — опция. Чем они отличаются, как идёт претензия и что спросить.',
  excerpt: 'Закон Флориды делит движение грунта на два вида покрытия: катастрофический обвал грунта, который есть в каждом полисе на дом, и ущерб от карстовой воронки, который нужно добавлять отдельно. Объясняем разницу и что делать, если земля начала проседать.',
  ogAlt: 'Плоская иллюстрация: одноэтажный дом во Флориде на слоях известняка, небольшая впадина во дворе, пальма и синий щит с галочкой',
  category: 'Страхование жилья',
  body: [
    { type: 'p', text: 'Когда на стене появляется новая трещина или во дворе проседает земля, владельцы домов во Флориде часто спрашивают нас: «А карстовая воронка (sinkhole) покрывается моей страховкой?» Честный ответ: зависит от того, какое покрытие у вас в полисе. Закон Флориды рассматривает движение грунта в двух совершенно разных категориях.' },
    { type: 'callout', title: 'Коротко', text: 'Каждая страховая компания, продающая страхование имущества во Флориде, обязана покрывать катастрофический обвал грунта (catastrophic ground cover collapse) — узкий случай, после которого дом признают непригодным для жизни. Более широкое покрытие ущерба от карстовой воронки (sinkhole loss) — опция, которую нужно добавить в полис. Проверьте страницу деклараций или спросите агента, что у вас есть, пока это не понадобилось.' },

    { type: 'h2', text: 'Два покрытия — два разных повода для выплаты' },
    { type: 'p', text: 'По [статье 627.706](' + S.s706 + ') каждая страховая компания, работающая во Флориде, **обязана** покрывать катастрофический обвал грунта. С карстовыми воронками иначе: страховщик лишь обязан **предложить** такое покрытие за дополнительную премию, может перед этим осмотреть дом и вправе ограничить оба покрытия основным зданием — отдельно стоящий гараж, бассейн или забор могут остаться без защиты. В жилищном полисе может быть отдельная франшиза на карстовые воронки: 1, 2, 5 или 10 процентов от лимита по дому.' },
    { type: 'p', text: 'Если полис исключает ущерб от карстовых воронок, закон требует напечатать жирным шрифтом уведомление: полис покрывает катастрофический обвал грунта, после которого имущество признано аварийным и непригодным для жизни, иной ущерб от воронок не покрывается, а дополнительное покрытие можно купить за отдельную премию. Если вы видели этот текст в документах на продление, скорее всего, у вас только узкое покрытие.' },

    { type: 'h2', text: 'Что считается катастрофическим обвалом грунта' },
    { type: 'p', text: 'Закон требует, чтобы выполнялись **все четыре** условия:' },
    { type: 'ol', items: [
      'Грунт обрушился внезапно.',
      'Образовалась впадина, хорошо заметная невооружённым глазом.',
      'Застрахованное здание получило конструктивные повреждения, включая фундамент.',
      'Уполномоченный государственный орган признал здание аварийным и распорядился освободить его.',
    ] },
    { type: 'p', text: 'При таком обвале покрывается и имущество в доме. Но закон прямо говорит: сама по себе осадка или трещины в фундаменте или стенах — это не катастрофический обвал. Поэтому дом с треснувшей плиткой и заедающими дверями обычно под это покрытие не подпадает, даже если виновата воронка.' },

    { type: 'h2', text: 'Что даёт покрытие от карстовых воронок' },
    { type: 'p', text: 'Ущерб от карстовой воронки — это конструктивные повреждения застрахованного здания, включая фундамент, вызванные карстовыми процессами: осадкой или ослаблением грунта, когда почва или порода уходит в подземные пустоты, которые вода вымыла в известняке. Признавать дом аварийным для этого не нужно. «Конструктивные повреждения» закон описывает инженерным языком: смещение пола или фундамента сверх допусков Строительного кодекса Флориды, крен или выпучивание несущих стен, реальная угроза скорого обрушения. Имущество и дополнительные расходы на проживание покрываются только при таких повреждениях.' },

    { type: 'h2', text: 'Бывают ли воронки на юге Флориды?' },
    { type: 'p', text: 'В [ответах на частые вопросы](' + S.fgsFaq + ') Геологической службы Флориды сказано, что формально безопасных мест в штате нет: вся Флорида стоит на карбонатных породах, хотя в некоторых районах риск значительно выше. Там же перечислены причины, которые легко принять за воронку: лопнувшие канализационные и дренажные трубы, повреждённые септики, плохо утрамбованный грунт после стройки, закопанный мусор, сжимающиеся слои органической почвы. Страховка относится к этим причинам по-разному, поэтому важно не только то, что появилась яма, но и почему.' },

    { type: 'h2', text: 'Если земля провалилась или пошли новые трещины' },
    { type: 'ul', items: [
      '**Безопасность прежде всего.** Если стены проседают, прогибаются или трескаются, не заходите в дом. Если провал на дороге, звоните в местную полицию. По данным Геологической службы Флориды, ни одно ведомство штата не отвечает за обследование воронок.',
      '**Обозначьте провал и не подпускайте к нему людей,** особенно детей и животных. Не лейте в яму воду — она может стать больше.',
      '**Сразу сообщите страховщику** и сделайте фотографии с датой: яма, трещины, двери и окна, которые перестали закрываться.',
      '**Следите за сроками.** Новая претензия по страхованию имущества не принимается, если о ней не сообщили в течение года с даты ущерба ([статья 627.70132](' + S.s70132 + ')), а закон о воронках отсекает претензию, о которой не заявили в течение двух лет с момента, когда вы узнали или должны были узнать об ущербе. Не дожидайтесь ни того, ни другого срока.',
      '**Сообщите о случае** в Геологическую службу Флориды: она ведёт базу случаев проседания грунта и держит горячую линию по воронкам 850-245-2118 ([страница о воронках](' + S.fgs + ')).',
    ] },

    { type: 'h2', text: 'Как проходит претензия по карстовой воронке' },
    { type: 'p', text: 'По [статье 627.707](' + S.s707 + ') страховщик обязан осмотреть дом. Если в полисе есть покрытие от воронок, а повреждения похожи на карстовые или причину установить не удаётся, компания за свой счёт нанимает профессионального инженера или геолога, который проводит исследования и выдаёт письменное заключение вам и страховщику ([статья 627.7073](' + S.s7073 + ')). Если в претензии отказали без исследований, вы можете письменно потребовать их в течение 60 дней; вы оплачиваете половину стоимости или $2,500 — что меньше, и эти деньги возвращаются, если ущерб от воронки подтвердится.' },
    { type: 'p', text: 'Если ущерб подтверждён, страховщик оплачивает укрепление грунта и ремонт фундамента по рекомендациям своего инженера, в рамках условий полиса. До подписания договора на ремонт компания может платить только фактическую стоимость (actual cash value); договор нужно заключить в течение 90 дней после того, как страховщик подтвердит покрытие, а сам ремонт, как правило, завершить за 12 месяцев. Если вы примете «откат» от подрядчика, покрытие аннулируется. Если вы не согласны с заключением, любая сторона может запросить [нейтральную экспертизу](' + S.dfsGuide + ') через Департамент финансовых услуг Флориды: её вывод не обязателен к исполнению, но сама процедура обязательна, если её запросили, а разумные расходы на неё несёт страховщик ([статья 627.7074](' + S.s7074 + ')).' },

    { type: 'h2', text: 'Покупаете дом? Спросите про историю воронок' },
    { type: 'p', text: 'Продавец, получивший выплату по претензии о карстовой воронке, обязан до закрытия сделки сообщить об этом покупателю и сказать, пошли ли деньги на ремонт. Заключения по оплаченным претензиям и сертификат инженера о завершённом ремонте регистрируются у секретаря суда округа (clerk of court) — попросите их у продавца и у титульной компании. Если дом новый, прочитайте и наш материал о [гарантии застройщика и страховке дома](/ru/blog/builder-warranty-vs-homeowners-insurance-florida).' },

    { type: 'h2', text: 'Что спросить при следующем продлении' },
    { type: 'ul', items: [
      'Есть ли в моём полисе покрытие от карстовых воронок или только от катастрофического обвала грунта?',
      'Если покрытие есть, какая по нему франшиза?',
      'Распространяется ли оно только на основной дом или и на другие постройки?',
      'Нужен ли осмотр, чтобы добавить покрытие от воронок?',
    ] },
    { type: 'p', text: 'Остальные пункты страницы деклараций разобраны в нашем [чек-листе продления в конце года](/ru/blog/year-end-homeowners-renewal-checklist-florida), а общие сроки претензий во Флориде — в статье о [сроках урагановой претензии](/ru/blog/hurricane-claim-timeline-florida).' },
    { type: 'p', text: 'Это общая информация, а не юридическая или инженерная консультация. Покрытие зависит от полиса, поэтому обсудите свой дом с лицензированным агентом. M&K Agency находится по адресу 33550 S Dixie Hwy, Suite 102, Florida City; мы работаем с понедельника по пятницу с 9 до 6, в субботу по записи, и говорим по-русски ([русскоязычный страховой агент](/ru/russian-speaking-insurance-agent-miami)). Загляните на страницу [страхования дома](/ru/homeowners-insurance-florida-city), [запросите расчёт](/ru/quote) или позвоните: [(305) 859-3953](' + TEL + ').' },
  ],
  faq: [
    { q: 'Покрывает ли страховка дома во Флориде карстовые воронки?', a: 'Любой полис обязан покрывать катастрофический обвал грунта: внезапное обрушение, заметную впадину, конструктивные повреждения и официальное распоряжение освободить дом. Более широкое покрытие от карстовых воронок — опция за дополнительную премию.' },
    { q: 'Трещины в фундаменте — это обвал грунта?', a: 'Нет. По закону Флориды осадка или трещины в фундаменте или стенах сами по себе не считаются катастрофическим обвалом. Трещины от карстовой воронки могут быть покрыты, только если у вас есть покрытие от воронок и повреждения подпадают под законное определение конструктивных.' },
    { q: 'Сколько времени есть, чтобы заявить о воронке?', a: 'Закон о воронках отсекает претензию, поданную позже двух лет с момента, когда вы узнали или должны были узнать об ущербе, а общий закон о страховании имущества требует уведомления в течение года с даты ущерба. Сообщайте сразу, как заметили повреждения.' },
  ],
  sources: [
    { label: 'Законы Флориды, статья 627.706 (2026): страхование от карстовых воронок и катастрофического обвала грунта (на англ.)', url: S.s706 },
    { label: 'Законы Флориды, статья 627.707 (2026): расследование претензий и выплаты (на англ.)', url: S.s707 },
    { label: 'Законы Флориды, статья 627.7073 (2026): заключения о воронках и раскрытие продавцом (на англ.)', url: S.s7073 },
    { label: 'Законы Флориды, статья 627.7074 (2026): нейтральная экспертиза спорных претензий (на англ.)', url: S.s7074 },
    { label: 'Законы Флориды, статья 627.70132 (2026): уведомление о претензии по страхованию имущества (на англ.)', url: S.s70132 },
    { label: 'DEP Флориды, Геологическая служба: карстовые воронки (на англ.)', url: S.fgs },
    { label: 'DEP Флориды, Геологическая служба: частые вопросы о воронках (на англ.)', url: S.fgsFaq },
    { label: 'DFS Флориды: Settling Your Sinkhole Claim, памятка для потребителей (PDF, на англ.)', url: S.dfsGuide },
    { label: 'DFS Флориды: программы медиации и нейтральной экспертизы (на англ.)', url: S.dfsMediation },
  ],
};

export const post: BlogPost = {
  slug: 'sinkhole-insurance-florida',
  datePublished: '2026-12-13',
  translations: { en, es, ru },
};
