import type { BlogPost, PostTranslation } from '../types';

// New article 2026-12-15 (ET) (no unused content-plan rows left; new uncovered topic; content_calendar.csv row 88).
// Dog-bite liability was only one paragraph in umbrella-insurance-explained-florida. Facts checked the morning of
// 2026-12-15 against official sources (raw copies in /workspace/dogbite/raw/; notes in
// /workspace/articles/dog-bite-liability-florida_sources.md):
// - s. 767.04 F.S. (2026): owner liable for damages to a person bitten in a public place or lawfully on private
//   property, including the owner's property, regardless of former viciousness or the owner's knowledge; the bitten
//   person's negligence reduces liability by its percentage; lawfully on property = duty under state law or federal
//   law/postal regulations, or express/implied invitation; prominent, easily readable "Bad Dog" sign = no liability,
//   except to a person under 6 or when damages are caused by the owner's negligent act or omission; remedy cumulative.
// - s. 767.01 (2026; s. 2, ch. 2025-61): owner liable for damage done by the dog to a person or a domestic animal or
//   livestock; an owner who knows of the dog's dangerous propensities must securely confine it in a proper enclosure.
// - s. 767.11 (2026): definitions of dangerous dog (3), owner incl. parent/guardian of an owner under 18 (4), proper
//   enclosure (5), severe injury (6).
// - s. 767.12 (2026): investigation, sworn affidavit; no classification if victim was unlawfully on the property or
//   tormenting/abusing/assaulting the dog or owner, or the dog was defending a person; written notice, hearing request
//   within 7 calendar days; final order, circuit court appeal; owner must get an annual certificate of registration
//   (age 18+, rabies certificate, proper enclosure + warning signs at entry points, microchip, spay/neuter, liability
//   insurance), liability insurance of at least $100,000 for bodily injury from an attack by the dog with proof to
//   animal control, notify animal control (loose, bite, sold/given away/dies, moved), muzzle + leash off the enclosure;
//   violation = noncriminal infraction, fine up to $1,000.
// - s. 767.13: previously declared dangerous dog attacks/bites without provocation = 1st-degree misdemeanor;
//   severe injury or death = 2nd-degree felony. s. 767.136: unclassified dog, severe injury or death, owner knew of
//   dangerous propensities and showed reckless disregard = 1st-degree misdemeanor.
// - Ch. 2025-61, Laws of Florida (CS/HB 593, "Pam Rock Act"), approved May 21, 2025, effective July 1, 2025.
// - s. 767.14 + ch. 2023-253 (SB 942, effective Oct 1, 2023): local governments and public housing authorities may
//   add rules but none specific to breed, weight or size; the exemption for local ordinances adopted before
//   Oct 1, 1990 was removed.
// - s. 828.30(1): dogs 4 months or older must be vaccinated against rabies; revaccinated 12 months after the first
//   vaccination, then per the vaccine manufacturer.
// - Florida DFS Homeowners' Insurance Toolkit: personal liability (claim or lawsuit for bodily injury or property
//   damage to others you are legally liable for, pays legal fees, maximum limit, covers you and resident family
//   members, not intentional harm, check exclusions); medical payments (medical expenses of people accidentally
//   injured at your home regardless of fault, up to the limit; not you, residents or at-home business activities);
//   some cities/counties may require liability coverage if you own certain pets; certain dog breeds can rule out
//   coverage from many authorized insurers.
// - Miami-Dade Animal Services: Animal Bites page (report via Animal Bite Report; refer to DOH Miami-Dade at
//   305-324-2400; a healthy dog can be confined by its owner for 10 days and observed); Animal Licenses & Tags (tag
//   required for all dogs over four months, registered with the county, worn at all times).
// No private insurer named; no premium figures.
const LEG = 'https://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=';
const S = {
  s01: LEG + '0700-0799/0767/Sections/0767.01.html',
  s04: LEG + '0700-0799/0767/Sections/0767.04.html',
  s11: LEG + '0700-0799/0767/Sections/0767.11.html',
  s12: LEG + '0700-0799/0767/Sections/0767.12.html',
  s13: LEG + '0700-0799/0767/Sections/0767.13.html',
  s136: LEG + '0700-0799/0767/Sections/0767.136.html',
  s14: LEG + '0700-0799/0767/Sections/0767.14.html',
  s82830: LEG + '0800-0899/0828/Sections/0828.30.html',
  law2025: 'https://laws.flrules.org/2025/61',
  law2023: 'https://laws.flrules.org/2023/253',
  dfsHo: 'https://www.myfloridacfo.com/docs-sf/consumer-services-libraries/consumerservices-documents/understanding-coverage/consumer-guides/english---homeowners-insurance-toolkit.pdf',
  mdBites: 'https://www.miamidade.gov/global/service.page?Mduid_service=ser1599416399961207',
  mdTags: 'https://www.miamidade.gov/global/service.page?Mduid_service=ser1599260560190697',
};
const TEL = 'tel:+13058593953';

const en: PostTranslation = {
  title: 'Dog Bites in Florida: Owner Liability, Dangerous-Dog Rules and Your Home Insurance',
  metaTitle: 'Dog Bite Liability in Florida: Law and Insurance | M&K Agency',
  description: 'Florida makes dog owners liable for bites even with no prior aggression. The “Bad Dog” sign rule, dangerous-dog insurance and where home liability fits.',
  excerpt: 'A Florida dog owner can owe damages for a first bite. How s. 767.04 works, what the 2025 dangerous-dog law requires, Miami-Dade basics and how homeowners liability and medical payments fit in.',
  ogAlt: 'Flat illustration of a dog on a leash in front of a one-story Florida home with a fence, a palm tree and a blue shield with a check mark',
  category: 'Homeowners insurance',
  body: [
    { type: 'p', text: 'Holiday guests, delivery drivers, the neighbor’s kids: December brings many visitors to homes with dogs in South Miami-Dade. Florida handles dog bites in chapter 767 of its statutes, and the rules are stricter for owners than many expect. Here is what the 2026 Florida Statutes say and how a homeowners policy fits in.' },
    { type: 'callout', title: 'In short', text: 'In Florida the owner is liable when the dog bites someone in a public place or someone lawfully on private property, even if the dog never bit anyone before. A “Bad Dog” sign helps only in narrow cases. A dog officially declared dangerous needs at least $100,000 of liability insurance.' },

    { type: 'h2', text: 'The Florida rule: no “first bite” pass' },
    { type: 'p', text: 'Under [s. 767.04, F.S.](' + S.s04 + '), the owner of a dog that bites a person in a public place, or a person lawfully on private property (including the owner’s own home), is liable for the damages, **regardless of the dog’s former viciousness or the owner’s knowledge of it**.' },
    { type: 'ul', items: [
      '**Who is “lawfully” there.** Someone performing a duty under Florida or federal law, including postal regulations (think mail carrier), or someone invited, expressly or by implication, by the owner.',
      '**The victim’s own negligence counts.** If it helped cause the bite, the owner’s liability is reduced by that percentage.',
      '**The “Bad Dog” sign.** An owner who displayed a prominent, easily readable sign with the words “Bad Dog” is not liable, except to a child **under 6** or when the bite was caused by the owner’s own negligence.',
    ] },
    { type: 'p', text: 'The owner is also liable for damage the dog does to another person’s **pet or livestock**, and an owner who knows the dog has dangerous propensities must keep it securely confined in a proper enclosure ([s. 767.01](' + S.s01 + ')). If the dog belongs to someone under 18, the law treats the parent or guardian as the owner ([s. 767.11(4)](' + S.s11 + ')).' },

    { type: 'h2', text: 'When a dog is declared “dangerous”: the 2025 law' },
    { type: 'p', text: 'The [Pam Rock Act, ch. 2025-61](' + S.law2025 + '), in effect since July 1, 2025, tightened the dangerous-dog rules. A dog can be classified as dangerous if, according to the authority’s records, it aggressively bit, attacked or endangered a person, or inflicted severe injury; more than once severely injured or killed a domestic animal off the owner’s property; or chased or approached a person in a menacing way when unprovoked ([s. 767.11(3)](' + S.s11 + ')). It may not be declared dangerous if the person was unlawfully on the property, was tormenting or assaulting the dog or its owner, or if the dog was defending someone from an attack. The owner gets written notice and has **7 calendar days** to ask for a hearing ([s. 767.12](' + S.s12 + ')).' },
    { type: 'p', text: 'Once the classification is final, the owner must, among other things:' },
    { type: 'ol', items: [
      'Get a certificate of registration from animal control and renew it every year.',
      'Keep the dog in a proper enclosure, post a clearly visible warning sign at every entry point, microchip the dog and have it spayed or neutered.',
      'Carry **liability insurance of at least $100,000** for bodily injury from an attack by the dog and give proof to animal control.',
      'Notify animal control if the dog gets loose, bites, is moved, is given away or dies, and keep it muzzled and leashed outside the enclosure.',
    ] },
    { type: 'p', text: 'A violation is a noncriminal infraction with a fine of up to $1,000 per violation ([s. 767.12](' + S.s12 + ')). If a dog already declared dangerous attacks again, the owner faces a misdemeanor, and a **second-degree felony** if the attack causes severe injury or death ([s. 767.13](' + S.s13 + ')). Even without a prior classification, an owner who knew of the dog’s dangerous propensities and showed reckless disregard can be charged after a severe injury ([s. 767.136](' + S.s136 + ')).' },

    { type: 'h2', text: 'Breed: the law and insurance are two different questions' },
    { type: 'p', text: 'Florida counties, cities and public housing authorities can add their own rules for dogs that have bitten or attacked, but **none of those rules may be specific to breed, weight or size** ([s. 767.14](' + S.s14 + ')). Since October 1, 2023, that also applies to local ordinances adopted before 1990, which used to be exempt ([ch. 2023-253](' + S.law2023 + ')).' },
    { type: 'p', text: 'Insurance works differently. Florida’s Department of Financial Services notes that owning certain dog breeds can rule out coverage with many authorized insurers, and that some cities and counties may require liability coverage if you own certain pets ([DFS homeowners toolkit](' + S.dfsHo + ')). So tell your agent about every dog in the household when you apply or renew, rather than finding out after a claim.' },

    { type: 'h2', text: 'Where your homeowners policy fits' },
    { type: 'p', text: 'Two parts of a standard homeowners policy matter here, as DFS describes them ([DFS homeowners toolkit](' + S.dfsHo + ')):' },
    { type: 'ul', items: [
      '**Personal liability** responds to a claim or lawsuit for bodily injury or property damage to others for which you are legally liable, and pays legal fees. It covers you and family members who live with you, has a maximum limit and does not cover intentional harm. Check your policy for exclusions, including any about animals.',
      '**Medical payments to others** pays medical expenses of people accidentally injured at your home, regardless of fault, up to its limit. It does not apply to you, people who live with you or at-home business activities.',
    ] },
    { type: 'p', text: 'Check your liability limit on the declarations page. A serious bite can mean surgery and lost wages; our [umbrella insurance guide](/en/blog/umbrella-insurance-explained-florida) explains the extra layer above home and auto. A dog that comes to your shop or job site is a business liability question; see our [commercial insurance page](/en/commercial-insurance-florida-city).' },

    { type: 'h2', text: 'Miami-Dade basics and what to do after a bite' },
    { type: 'p', text: 'Florida requires a rabies vaccination for every dog 4 months or older, a booster 12 months later, and then on the vaccine maker’s schedule ([s. 828.30](' + S.s82830 + ')). In Miami-Dade, every dog over four months must be registered with the county and wear its license tag at all times ([Miami-Dade Animal Services](' + S.mdTags + ')).' },
    { type: 'p', text: 'If a bite happens, whether you are the victim or the owner:' },
    { type: 'ol', items: [
      'Get medical care first; call 911 for a serious injury.',
      'Exchange names, addresses and phone numbers, and note the dog’s rabies tag and county license tag.',
      'Report the bite through Miami-Dade’s Animal Bite Report or 311. The county refers bite cases to the Florida Department of Health in Miami-Dade at 305-324-2400. A dog that looked healthy can be confined by its owner for 10 days and observed ([Miami-Dade Animal Services](' + S.mdBites + ')).',
      'Take photos, note what happened and who saw it, and keep medical bills.',
      'If your dog was involved, report it to your insurer promptly and keep copies of everything you send.',
    ] },
    { type: 'p', text: 'This is general information, not legal advice. Coverage depends on your policy, so talk with a licensed agent about your household. M&K Agency is at 33550 S Dixie Hwy, Suite 102, Florida City, open Monday to Friday 9 to 6 and Saturdays by appointment. Visit our [homeowners insurance page](/en/homeowners-insurance-florida-city), [request a quote](/en/quote), or call [(305) 859-3953](' + TEL + ').' },
  ],
  faq: [
    { q: 'Is a dog owner liable for a first bite in Florida?', a: 'Yes. Under s. 767.04 the owner is liable to a person bitten in a public place or lawfully on private property regardless of the dog’s former viciousness or the owner’s knowledge. The victim’s own negligence reduces the amount.' },
    { q: 'Does a “Bad Dog” sign protect me?', a: 'Only partly. A prominent, easily readable “Bad Dog” sign removes liability, but not for a child under 6 and not when the bite was caused by the owner’s own negligence.' },
    { q: 'Does homeowners insurance cover dog bites in Florida?', a: 'Personal liability in a homeowners policy responds to injuries to others you are legally liable for, subject to its limit and exclusions. Some insurers limit coverage for certain breeds, so tell your agent about your dog and read the animal-related terms in your policy.' },
    { q: 'What insurance does the owner of a dangerous dog need?', a: 'Once a dangerous-dog classification is final, Florida law requires liability insurance of at least $100,000 for bodily injury from an attack by the dog, with proof given to animal control, plus annual registration.' },
  ],
  sources: [
    { label: 'Florida Statutes s. 767.04 (2026): dog owner’s liability for persons bitten', url: S.s04 },
    { label: 'Florida Statutes s. 767.01 (2026): dog owner’s liability for damages', url: S.s01 },
    { label: 'Florida Statutes s. 767.11 (2026): definitions', url: S.s11 },
    { label: 'Florida Statutes s. 767.12 (2026): classification of dangerous dogs, owner requirements', url: S.s12 },
    { label: 'Florida Statutes s. 767.13 (2026): attack or bite by a dangerous dog', url: S.s13 },
    { label: 'Florida Statutes s. 767.136 (2026): attack by an unclassified dog', url: S.s136 },
    { label: 'Florida Statutes s. 767.14 (2026): local restrictions, no breed-specific rules', url: S.s14 },
    { label: 'Florida Statutes s. 828.30 (2026): rabies vaccination of dogs', url: S.s82830 },
    { label: 'Laws of Florida ch. 2025-61 (Pam Rock Act, PDF)', url: S.law2025 },
    { label: 'Laws of Florida ch. 2023-253 (PDF)', url: S.law2023 },
    { label: 'Florida DFS: Homeowners’ Insurance Toolkit (PDF)', url: S.dfsHo },
    { label: 'Miami-Dade Animal Services: Animal Bites', url: S.mdBites },
    { label: 'Miami-Dade Animal Services: Animal Licenses & Tags', url: S.mdTags },
  ],
};

const es: PostTranslation = {
  title: 'Mordidas de perro en Florida: responsabilidad del dueño, perros peligrosos y su seguro de casa',
  metaTitle: 'Mordida de perro en Florida: ley y seguro | M&K Agency',
  description: 'En Florida el dueño responde por la mordida aunque el perro nunca haya atacado. El letrero “Bad Dog”, el seguro para perros peligrosos y el seguro de casa.',
  excerpt: 'En Florida el dueño puede deber daños desde la primera mordida. Cómo funciona la sección 767.04, qué exige la ley de perros peligrosos de 2025, lo básico en Miami-Dade y qué papel juegan la responsabilidad civil y los gastos médicos de su póliza de casa.',
  ogAlt: 'Ilustración plana de un perro con correa frente a una casa de una planta en Florida con cerca, una palmera y un escudo azul con una marca de verificación',
  category: 'Seguro de vivienda',
  body: [
    { type: 'p', text: 'Visitas de fin de año, repartidores, los niños del vecino: en diciembre pasa mucha gente por las casas con perro en el sur de Miami-Dade. Florida regula las mordidas en el capítulo 767 de sus estatutos, más exigente con el dueño de lo que muchos creen. Veamos qué dice la ley de 2026 y qué papel juega su póliza de casa.' },
    { type: 'callout', title: 'En resumen', text: 'En Florida el dueño responde si su perro muerde a alguien en un lugar público o a alguien que está legalmente en una propiedad privada, aunque el perro nunca haya mordido antes. El letrero “Bad Dog” ayuda solo en casos limitados. Un perro declarado oficialmente peligroso necesita un seguro de responsabilidad de al menos $100,000.' },

    { type: 'h2', text: 'La regla de Florida: no hay “primera mordida gratis”' },
    { type: 'p', text: 'Según la [sección 767.04 de los Estatutos de Florida](' + S.s04 + '), el dueño de un perro que muerde a una persona en un lugar público, o a alguien que está legalmente en una propiedad privada (incluida la casa del propio dueño), responde por los daños **sin importar si el perro era agresivo antes ni si el dueño lo sabía**.' },
    { type: 'ul', items: [
      '**Quién está “legalmente” en la propiedad.** Quien cumple un deber legal, estatal o federal (el cartero, por ejemplo), o quien fue invitado por el dueño, expresa o implícitamente.',
      '**La negligencia de la víctima cuenta.** Si contribuyó a la mordida, la responsabilidad del dueño baja en ese porcentaje.',
      '**El letrero “Bad Dog”.** Con un letrero visible y fácil de leer que diga “Bad Dog”, el dueño no responde, salvo frente a un niño **menor de 6 años** o si la mordida se debió a su propia negligencia.',
    ] },
    { type: 'p', text: 'El dueño también responde por los daños a la **mascota o al ganado** de otra persona, y si sabe que su perro es peligroso debe mantenerlo encerrado en un recinto adecuado ([sección 767.01](' + S.s01 + ')). Si el perro es de un menor de 18 años, la ley considera dueño al padre, la madre o el tutor ([sección 767.11(4)](' + S.s11 + ')).' },

    { type: 'h2', text: 'Cuando un perro es declarado “peligroso”: la ley de 2025' },
    { type: 'p', text: 'La [Ley Pam Rock, capítulo 2025-61](' + S.law2025 + '), vigente desde el 1 de julio de 2025, endureció las reglas. Un perro puede ser clasificado como peligroso si mordió, atacó o puso en peligro de forma agresiva a una persona o le causó lesiones graves; si más de una vez hirió gravemente o mató a otro animal doméstico fuera de la casa; o si persiguió a alguien de manera amenazante sin provocación ([sección 767.11(3)](' + S.s11 + ')). No se declara peligroso si la víctima estaba ilegalmente en la propiedad o maltrataba al perro o a su dueño, ni si el perro defendía a alguien. El dueño recibe un aviso por escrito y tiene **7 días calendario** para pedir una audiencia ([sección 767.12](' + S.s12 + ')).' },
    { type: 'p', text: 'Cuando la clasificación queda firme, el dueño debe, entre otras cosas:' },
    { type: 'ol', items: [
      'Registrar al perro con control de animales y renovar el registro cada año.',
      'Tenerlo en un recinto adecuado, con letreros de advertencia en cada entrada, microchip y esterilización.',
      'Tener un **seguro de responsabilidad de al menos $100,000** por lesiones corporales causadas por un ataque del perro y entregar la prueba a control de animales.',
      'Avisar si el perro se escapa, muerde, se muda, cambia de dueño o muere, y sacarlo solo con bozal y correa.',
    ] },
    { type: 'p', text: 'Incumplir es una falta no penal con multa de hasta $1,000 ([sección 767.12](' + S.s12 + ')). Si un perro ya declarado peligroso vuelve a atacar, el dueño comete un delito menor, o un **delito grave de segundo grado** si causa lesiones graves o la muerte ([sección 767.13](' + S.s13 + ')). Aun sin clasificación previa, el dueño que conocía el peligro y lo ignoró de forma temeraria puede ser acusado tras una lesión grave ([sección 767.136](' + S.s136 + ')).' },

    { type: 'h2', text: 'La raza: la ley y el seguro son dos cosas distintas' },
    { type: 'p', text: 'Condados, ciudades y autoridades de vivienda pública pueden poner reglas extra para perros que han mordido o atacado, pero **ninguna puede basarse en la raza, el peso o el tamaño** ([sección 767.14](' + S.s14 + ')). Desde el 1 de octubre de 2023 esto vale también para las ordenanzas locales anteriores a 1990, que antes estaban exentas ([capítulo 2023-253](' + S.law2023 + ')).' },
    { type: 'p', text: 'El seguro funciona de otra manera. El Departamento de Servicios Financieros de Florida (DFS) señala que ciertas razas pueden impedir la cobertura con muchas aseguradoras autorizadas y que algunas ciudades y condados exigen cobertura de responsabilidad a dueños de ciertas mascotas ([guía de seguros de vivienda del DFS](' + S.dfsHo + ')). Informe a su agente de todos los perros de la casa al contratar o renovar, no después de un reclamo.' },

    { type: 'h2', text: 'Qué parte de su póliza de casa entra en juego' },
    { type: 'p', text: 'Dos coberturas de la póliza de propietario importan aquí, según el DFS ([guía del DFS](' + S.dfsHo + ')):' },
    { type: 'ul', items: [
      '**Responsabilidad civil personal (personal liability).** Responde ante reclamos o demandas por lesiones o daños a terceros de los que usted sea legalmente responsable, y paga los gastos legales. Cubre a usted y a su familia en casa, tiene un límite y no cubre el daño intencional. Revise las exclusiones, incluidas las de animales.',
      '**Gastos médicos a terceros (medical payments).** Paga los gastos médicos de quien se lesione accidentalmente en su casa, sin importar la culpa, hasta su límite. No aplica a usted, a quienes viven con usted ni a un negocio en casa.',
    ] },
    { type: 'p', text: 'Revise su límite en la página de declaraciones. Una mordida seria puede costar cirugías y días de trabajo; nuestra [guía de la póliza paraguas](/es/blog/umbrella-insurance-explained-florida) explica esa capa extra. Si lleva el perro a su negocio o a la obra, vea nuestra [página de seguros comerciales](/es/commercial-insurance-florida-city).' },

    { type: 'h2', text: 'Lo básico en Miami-Dade y qué hacer después de una mordida' },
    { type: 'p', text: 'Florida exige vacunar contra la rabia a todo perro desde los 4 meses, con refuerzo a los 12 meses y luego según el fabricante ([sección 828.30](' + S.s82830 + ')). En Miami-Dade, todo perro mayor de cuatro meses debe estar registrado y llevar siempre su placa de licencia ([Servicios de Animales de Miami-Dade](' + S.mdTags + ')).' },
    { type: 'p', text: 'Si ocurre una mordida, sea usted la víctima o el dueño:' },
    { type: 'ol', items: [
      'Primero, atención médica; llame al 911 si la lesión es seria.',
      'Intercambien nombres y teléfonos, y anote las placas de rabia y de licencia del perro.',
      'Repórtela con el formulario Animal Bite Report de Miami-Dade o al 311; el condado remite los casos al Departamento de Salud en Miami-Dade, 305-324-2400. Un perro que se veía sano puede quedar en casa de su dueño 10 días en observación ([Servicios de Animales de Miami-Dade](' + S.mdBites + ')).',
      'Tome fotos, anote lo que pasó y quién lo vio, y guarde las facturas médicas.',
      'Si fue su perro, avise pronto a su aseguradora y guarde copias.',
    ] },
    { type: 'p', text: 'Esto es información general, no asesoría legal. La cobertura depende de su póliza; consulte a un agente con licencia. M&K Agency está en 33550 S Dixie Hwy, Suite 102, Florida City, de lunes a viernes de 9 a 6 y sábados con cita. Vea nuestra [página de seguro de casa](/es/homeowners-insurance-florida-city), [pida una cotización](/es/quote) o llame al [(305) 859-3953](' + TEL + ').' },
  ],
  faq: [
    { q: '¿El dueño responde por la primera mordida en Florida?', a: 'Sí. Según la sección 767.04, el dueño responde aunque el perro nunca haya sido agresivo. La negligencia de la víctima reduce el monto.' },
    { q: '¿Me protege un letrero de “Bad Dog”?', a: 'Solo en parte. Un letrero visible y fácil de leer con las palabras “Bad Dog” elimina la responsabilidad, pero no frente a un niño menor de 6 años ni cuando la mordida se debió a la negligencia del dueño.' },
    { q: '¿El seguro de casa cubre mordidas de perro en Florida?', a: 'La responsabilidad civil de la póliza responde por lesiones a terceros de las que usted sea legalmente responsable, dentro de su límite y exclusiones. Algunas aseguradoras limitan ciertas razas; informe a su agente sobre su perro.' },
    { q: '¿Qué seguro necesita el dueño de un perro peligroso?', a: 'Cuando la clasificación queda firme, la ley exige un seguro de responsabilidad de al menos $100,000 por lesiones corporales causadas por un ataque del perro, con prueba a control de animales, y el registro anual.' },
  ],
  sources: [
    { label: 'Estatutos de Florida, sección 767.04 (2026): responsabilidad del dueño por mordidas (en inglés)', url: S.s04 },
    { label: 'Estatutos de Florida, sección 767.01 (2026): responsabilidad del dueño por daños (en inglés)', url: S.s01 },
    { label: 'Estatutos de Florida, sección 767.11 (2026): definiciones (en inglés)', url: S.s11 },
    { label: 'Estatutos de Florida, sección 767.12 (2026): clasificación de perros peligrosos (en inglés)', url: S.s12 },
    { label: 'Estatutos de Florida, sección 767.13 (2026): ataque de un perro peligroso (en inglés)', url: S.s13 },
    { label: 'Estatutos de Florida, sección 767.136 (2026): ataque de un perro no clasificado (en inglés)', url: S.s136 },
    { label: 'Estatutos de Florida, sección 767.14 (2026): reglas locales sin criterio de raza (en inglés)', url: S.s14 },
    { label: 'Estatutos de Florida, sección 828.30 (2026): vacuna contra la rabia (en inglés)', url: S.s82830 },
    { label: 'Leyes de Florida, capítulo 2025-61 (Ley Pam Rock, PDF, en inglés)', url: S.law2025 },
    { label: 'Leyes de Florida, capítulo 2023-253 (PDF, en inglés)', url: S.law2023 },
    { label: 'DFS de Florida: Homeowners’ Insurance Toolkit (PDF, en inglés)', url: S.dfsHo },
    { label: 'Servicios de Animales de Miami-Dade: mordidas de animales (en inglés)', url: S.mdBites },
    { label: 'Servicios de Animales de Miami-Dade: licencias y placas (en inglés)', url: S.mdTags },
  ],
};

const ru: PostTranslation = {
  title: 'Укус собаки во Флориде: ответственность владельца, «опасные собаки» и страховка дома',
  metaTitle: 'Укус собаки во Флориде: закон и страховка | M&K Agency',
  description: 'Во Флориде владелец отвечает за укус, даже если собака раньше не нападала. Табличка «Bad Dog», страховка для опасной собаки и роль полиса на дом.',
  excerpt: 'Во Флориде владелец может быть обязан возместить ущерб уже за первый укус. Как работает статья 767.04, что требует закон 2025 года об опасных собаках, правила Майами-Дейд и какую роль играют ответственность и медицинские расходы в полисе на дом.',
  ogAlt: 'Плоская иллюстрация: собака на поводке перед одноэтажным домом во Флориде с забором, пальма и синий щит с галочкой',
  category: 'Страхование жилья',
  body: [
    { type: 'p', text: 'Гости на праздники, курьеры, соседские дети во дворе: в декабре через дома с собаками на юге Майами-Дейд проходит много людей. Укусы собак во Флориде регулирует отдельная глава законов, 767, и к владельцам она строже, чем многие думают. Разберём, что говорят Статуты Флориды 2026 года и как здесь работает страховка дома.' },
    { type: 'callout', title: 'Коротко', text: 'Во Флориде владелец отвечает, если собака укусила человека в общественном месте или человека, законно находившегося на частной территории, даже если раньше она никого не кусала. Табличка «Bad Dog» помогает лишь в узких случаях. Для собаки, официально признанной опасной, нужна страховка ответственности не менее $100 000.' },

    { type: 'h2', text: 'Правило Флориды: «первый укус» не прощается' },
    { type: 'p', text: 'По [статье 767.04 Статутов Флориды](' + S.s04 + ') владелец собаки, укусившей человека в общественном месте или человека, законно находившегося на частной территории (в том числе в доме самого владельца), отвечает за ущерб **независимо от того, была ли собака агрессивной раньше и знал ли об этом хозяин**. Спокойная собака с чистой историей — не исключение.' },
    { type: 'ul', items: [
      '**Кто находится на территории «законно».** Тот, кто выполняет обязанность по законам Флориды или федеральным законам, включая почтовые правила (например, почтальон), а также тот, кого владелец пригласил явно или подразумеваемо.',
      '**Неосторожность пострадавшего учитывается.** Если она способствовала укусу, ответственность владельца уменьшается на этот процент.',
      '**Табличка «Bad Dog».** Владелец, у которого на видном месте висела легко читаемая табличка со словами «Bad Dog», не отвечает — кроме случаев, когда пострадал **ребёнок младше 6 лет** или укус произошёл по небрежности самого владельца.',
    ] },
    { type: 'p', text: 'Владелец отвечает и за вред, причинённый собакой чужому **домашнему животному или скоту**, а если он знает об опасных наклонностях собаки, то обязан надёжно содержать её в надлежащем вольере ([ст. 767.01](' + S.s01 + ')). Если собака принадлежит лицу младше 18 лет, владельцем по закону считается родитель или опекун ([ст. 767.11(4)](' + S.s11 + ')).' },

    { type: 'h2', text: 'Когда собаку признают «опасной»: закон 2025 года' },
    { type: 'p', text: '[Закон Пэм Рок, глава 2025-61](' + S.law2025 + '), действующий с 1 июля 2025 года, ужесточил правила. Собаку могут признать опасной, если по данным властей она агрессивно укусила, напала или создала угрозу для человека либо причинила тяжёлую травму; более одного раза тяжело ранила или убила домашнее животное за пределами участка владельца; или без провокации угрожающе преследовала человека на улице ([ст. 767.11(3)](' + S.s11 + ')). Признать собаку опасной нельзя, если человек находился на участке незаконно, мучил или бил собаку или её хозяина, либо собака защищала человека от нападения. Владелец получает письменное уведомление, и у него есть **7 календарных дней**, чтобы запросить слушание ([ст. 767.12](' + S.s12 + ')).' },
    { type: 'p', text: 'Когда решение вступает в силу, владелец, помимо прочего, обязан:' },
    { type: 'ol', items: [
      'Получить в службе контроля за животными свидетельство о регистрации и продлевать его каждый год.',
      'Держать собаку в надлежащем вольере, повесить хорошо заметные предупреждающие таблички у каждого входа, чипировать и стерилизовать собаку.',
      'Иметь **страховку ответственности не менее $100 000** на случай телесных повреждений от нападения собаки и предъявить подтверждение в службу контроля за животными.',
      'Сообщать в эту службу, если собака сбежала, укусила, переехала, передана другому владельцу или умерла, а вне вольера выводить её только в наморднике и на поводке.',
    ] },
    { type: 'p', text: 'Каждое нарушение — некриминальный проступок со штрафом до $1000 ([ст. 767.12](' + S.s12 + ')). Если собака, уже признанная опасной, снова нападает, владельцу грозит обвинение в мисдиминоре, а если нападение привело к тяжёлой травме или смерти — в **фелонии второй степени** ([ст. 767.13](' + S.s13 + ')). Даже без прежнего статуса владелец, знавший об опасных наклонностях собаки и проявивший к ним безрассудное пренебрежение, может быть обвинён после тяжёлой травмы ([ст. 767.136](' + S.s136 + ')).' },

    { type: 'h2', text: 'Порода: закон и страховка — разные вопросы' },
    { type: 'p', text: 'Округа, города и органы социального жилья Флориды могут вводить свои правила для собак, которые кусали или нападали, но **ни одно такое правило не может зависеть от породы, веса или размера** ([ст. 767.14](' + S.s14 + ')). С 1 октября 2023 года это касается и местных постановлений, принятых до 1990 года, которые раньше были исключением ([глава 2023-253](' + S.law2023 + ')).' },
    { type: 'p', text: 'Со страховкой всё иначе. Департамент финансовых услуг Флориды (DFS) отмечает, что некоторые породы собак могут закрыть доступ к покрытию у многих авторизованных страховых компаний, а некоторые города и округа могут требовать страховку ответственности от владельцев определённых животных ([руководство DFS по страхованию жилья](' + S.dfsHo + ')). Поэтому сообщайте агенту обо всех собаках в доме при оформлении или продлении полиса, а не после страхового случая.' },

    { type: 'h2', text: 'Какая часть полиса на дом здесь работает' },
    { type: 'p', text: 'В стандартном полисе домовладельца важны два покрытия, как их описывает DFS ([руководство DFS](' + S.dfsHo + ')):' },
    { type: 'ul', items: [
      '**Личная ответственность (personal liability).** Срабатывает при претензии или иске за телесные повреждения или ущерб имуществу других людей, за которые вы несёте юридическую ответственность, и оплачивает юридические расходы. Распространяется на вас и членов семьи, живущих с вами, имеет максимальный лимит и не покрывает умышленный вред. Проверьте исключения в полисе, в том числе касающиеся животных.',
      '**Медицинские расходы третьих лиц (medical payments).** Оплачивает лечение людей, случайно пострадавших у вас дома, независимо от вины, в пределах лимита. Не распространяется на вас, на тех, кто живёт с вами, и на деятельность домашнего бизнеса.',
    ] },
    { type: 'p', text: 'Найдите лимит ответственности на странице деклараций и подумайте, достаточен ли он для вашей семьи. Серьёзный укус может означать операции и пропущенную работу; в нашем [гиде по зонтичному полису](/ru/blog/umbrella-insurance-explained-florida) рассказано о дополнительном уровне защиты сверх полисов на дом и машину. Собака, которую вы берёте в мастерскую или на объект, — вопрос коммерческой страховки; см. [страницу о коммерческом страховании](/ru/commercial-insurance-florida-city).' },

    { type: 'h2', text: 'Правила Майами-Дейд и что делать после укуса' },
    { type: 'p', text: 'Флорида требует прививать от бешенства каждую собаку с 4 месяцев, повторно через 12 месяцев, а дальше — по графику производителя вакцины ([ст. 828.30](' + S.s82830 + ')). В Майами-Дейд каждая собака старше четырёх месяцев должна быть зарегистрирована в округе и всегда носить жетон лицензии ([служба животных Майами-Дейд](' + S.mdTags + ')).' },
    { type: 'p', text: 'Если произошёл укус — неважно, пострадали вы или это ваша собака:' },
    { type: 'ol', items: [
      'Сначала медицинская помощь; при серьёзной травме звоните 911.',
      'Обменяйтесь именами, адресами и телефонами, запишите номер жетона о прививке и окружной лицензии собаки.',
      'Сообщите об укусе через форму Animal Bite Report округа Майами-Дейд или по номеру 311. Округ передаёт такие случаи в Департамент здравоохранения Флориды в Майами-Дейд: 305-324-2400. Собаку, которая выглядела здоровой, хозяин может держать дома под наблюдением 10 дней ([служба животных Майами-Дейд](' + S.mdBites + ')).',
      'Сфотографируйте травмы и место, запишите, что произошло и кто видел, сохраните медицинские счета и сертификат о прививке.',
      'Если участвовала ваша собака, без промедления сообщите страховой компании и сохраняйте копии всего, что отправляете.',
    ] },
    { type: 'p', text: 'Это общая информация, а не юридическая консультация. Покрытие зависит от полиса, поэтому обсудите свою ситуацию с лицензированным агентом. M&K Agency находится по адресу 33550 S Dixie Hwy, Suite 102, Florida City; мы работаем с понедельника по пятницу с 9 до 6, в субботу по записи, и говорим по-русски ([русскоязычный страховой агент](/ru/russian-speaking-insurance-agent-miami)). Загляните на страницу [страхования дома](/ru/homeowners-insurance-florida-city), [запросите расчёт](/ru/quote) или позвоните: [(305) 859-3953](' + TEL + ').' },
  ],
  faq: [
    { q: 'Отвечает ли владелец за первый укус во Флориде?', a: 'Да. По статье 767.04 владелец отвечает перед человеком, укушенным в общественном месте или законно находившимся на частной территории, независимо от прежней агрессивности собаки и от того, знал ли о ней хозяин. Неосторожность пострадавшего уменьшает сумму.' },
    { q: 'Защищает ли табличка «Bad Dog»?', a: 'Лишь частично. Заметная и легко читаемая табличка «Bad Dog» снимает ответственность, но не перед ребёнком младше 6 лет и не тогда, когда укус произошёл по небрежности владельца.' },
    { q: 'Покрывает ли страховка дома укусы собак во Флориде?', a: 'Личная ответственность в полисе на дом срабатывает при травмах других людей, за которые вы юридически отвечаете, в пределах лимита и с учётом исключений. Некоторые страховщики ограничивают покрытие для отдельных пород, поэтому расскажите агенту о собаке и прочитайте условия полиса о животных.' },
    { q: 'Какая страховка нужна владельцу опасной собаки?', a: 'Когда решение о признании собаки опасной вступило в силу, закон Флориды требует страховку ответственности не менее $100 000 на случай телесных повреждений от нападения собаки с подтверждением в службу контроля за животными, а также ежегодную регистрацию.' },
  ],
  sources: [
    { label: 'Статуты Флориды, ст. 767.04 (2026): ответственность владельца за укус (на англ.)', url: S.s04 },
    { label: 'Статуты Флориды, ст. 767.01 (2026): ответственность владельца собаки за ущерб (на англ.)', url: S.s01 },
    { label: 'Статуты Флориды, ст. 767.11 (2026): определения (на англ.)', url: S.s11 },
    { label: 'Статуты Флориды, ст. 767.12 (2026): признание собаки опасной, обязанности владельца (на англ.)', url: S.s12 },
    { label: 'Статуты Флориды, ст. 767.13 (2026): нападение опасной собаки (на англ.)', url: S.s13 },
    { label: 'Статуты Флориды, ст. 767.136 (2026): нападение собаки без статуса опасной (на англ.)', url: S.s136 },
    { label: 'Статуты Флориды, ст. 767.14 (2026): местные правила без привязки к породе (на англ.)', url: S.s14 },
    { label: 'Статуты Флориды, ст. 828.30 (2026): прививка от бешенства (на англ.)', url: S.s82830 },
    { label: 'Законы Флориды, гл. 2025-61 (закон Пэм Рок, PDF, на англ.)', url: S.law2025 },
    { label: 'Законы Флориды, гл. 2023-253 (PDF, на англ.)', url: S.law2023 },
    { label: 'DFS Флориды: Homeowners’ Insurance Toolkit (PDF, на англ.)', url: S.dfsHo },
    { label: 'Служба животных Майами-Дейд: укусы животных (на англ.)', url: S.mdBites },
    { label: 'Служба животных Майами-Дейд: лицензии и жетоны (на англ.)', url: S.mdTags },
  ],
};

export const post: BlogPost = {
  slug: 'dog-bite-liability-florida',
  datePublished: '2026-12-15',
  translations: { en, es, ru },
};
