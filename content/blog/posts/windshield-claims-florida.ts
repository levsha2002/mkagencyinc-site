import type { BlogPost, PostTranslation } from '../types';

// New article 2026-12-14 (ET) (no unused content-plan rows left; new uncovered topic; content_calendar.csv row 87).
// Windshield claims were only one sentence in comprehensive-vs-collision-florida. Facts checked the morning of
// 2026-12-14 against official sources (raw copies in /workspace/windshield/raw/; notes in
// /workspace/articles/windshield-claims-florida_sources.md):
// - s. 627.7288 F.S. (2026): deductible of an auto policy with comprehensive or combined additional coverage issued
//   by an authorized insurer does not apply to damage to the windshield (history ends ch. 97-178; not changed in 2023).
// - Ch. 2023-136, Laws of Florida (CS/SB 1002, approved May 25, 2023): created s. 627.7289 and s. 627.7291, amended
//   s. 559.903 and s. 559.920.
// - s. 627.7289: no assignment of post-loss glass benefits (incl. ADAS calibration) under auto policies issued or
//   renewed on or after July 1, 2023; void and unenforceable; applies regardless of how the instrument is named.
// - s. 627.7291: no one (insurer, agent, adjuster) may require a claimant to use a particular company or location
//   for windshield replacement/repair/calibration under a personal auto policy; may explain comprehensive benefits
//   and limits; insurer may offer a policy with a repair arrangement the insured accepts; applies to comprehensive or
//   combined additional coverage claims.
// - s. 559.903(1): ADAS = electronic safety system associated with motor vehicle glass. s. 559.920(17): repair shop
//   (and paid non-employee solicitors) may not offer rebate, gift, gift card, cash, coupon or other thing of value
//   for making a glass claim; (18): electronic or 12-point written notice whether ADAS calibration is required, and
//   calibration must meet or exceed manufacturer specifications.
// - FDACS Motor Vehicle Repair page: shops paid to repair others' vehicles must register (glass shops included);
//   Business License Lookup / 1-800-HELP-FLA (435-7352); over $150 the customer chooses written estimate /
//   notification above an amount / no estimate; approval needed before exceeding by more than $10 or 10%,
//   whichever is greater; invoice shows the FDACS registration number; complaint form.
// - DFS Personal Automobile Insurance Overview: comprehensive (other than collision) definition; glass AOB for
//   policies issued/renewed on or after 07/01/2023 prohibited, void and unenforceable.
// - FLHSMV insurance requirements: PIP + PDL to register; PDL pays damage to another person's property.
// - s. 316.2952: windshield with federal safety glazing; only listed items may be attached (required certificates,
//   top tint strip above AS-1, government toll device, GPS device); wipers in good working order; noncriminal
//   nonmoving infraction. s. 316.610(1): officer may stop and inspect a vehicle believed unsafe, require repair.
// - s. 627.744: preinsurance inspection (records existing damage) before a new private passenger policy with
//   collision or comprehensive; exemptions incl. renewals, 2+ years continuous physical damage coverage, new dealer
//   vehicles, model year 10+ years old, counties under 500,000 (1988 estimate); insurer may opt out.
// - NHTSA Driver Assistance Technologies: lane departure warning uses a camera; lane centering is camera-based; AEB.
// No private insurer or shop named; no premium figures.
const LEG = 'https://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=';
const S = {
  s7288: LEG + '0600-0699/0627/Sections/0627.7288.html',
  s7289: LEG + '0600-0699/0627/Sections/0627.7289.html',
  s7291: LEG + '0600-0699/0627/Sections/0627.7291.html',
  s744: LEG + '0600-0699/0627/Sections/0627.744.html',
  s903: LEG + '0500-0599/0559/Sections/0559.903.html',
  s920: LEG + '0500-0599/0559/Sections/0559.920.html',
  s2952: LEG + '0300-0399/0316/Sections/0316.2952.html',
  s610: LEG + '0300-0399/0316/Sections/0316.610.html',
  law2023: 'https://laws.flrules.org/2023/136',
  dfs: 'https://www.myfloridacfo.com/division/consumers/understanding-insurance/personal-automobile-insurance-overview',
  flhsmv: 'https://www.flhsmv.gov/insurance/',
  fdacs: 'https://www.fdacs.gov/Consumer-Resources/Consumer-Rights-and-Responsibilities/Motor-Vehicle-Repair',
  nhtsa: 'https://www.nhtsa.gov/vehicle-safety/driver-assistance-technologies',
};
const TEL = 'tel:+13058593953';

const en: PostTranslation = {
  title: 'Cracked Windshield in Florida: Deductibles, Calibration and Your Rights on a Glass Claim',
  metaTitle: 'Windshield Claims in Florida: What the Law Says | M&K Agency',
  description: 'Rock chip or storm debris? How Florida comprehensive handles windshield claims: the deductible rule, your choice of shop, calibration and no sign-overs.',
  excerpt: 'Florida has its own rules for windshield claims: when the deductible does not apply, who picks the shop, why you should never sign your claim over, and what calibration means for newer cars.',
  ogAlt: 'Flat illustration of a car with a cracked windshield on a Florida road, a palm tree, a small stone and a blue shield with a check mark',
  category: 'Car insurance',
  body: [
    { type: 'p', text: "Gravel trucks on the Turnpike, construction zones on US-1, palm fronds flying in a storm: in South Miami-Dade a chipped or cracked windshield is an everyday problem. Florida has a short list of laws written specifically for windshield claims, and several of them date from a 2023 overhaul ([ch. 2023-136, Laws of Florida](" + S.law2023 + ")). Here is what the 2026 Florida Statutes say and what to check on your policy." },

    { type: 'h2', text: 'Which coverage pays for a windshield' },
    { type: 'p', text: "Florida DFS describes **comprehensive**, often printed as “other than collision,” as the coverage for damage from incidents other than a collision, including fire, theft, windstorm, vandalism, flood and falling objects ([DFS](" + S.dfs + ")). Storm debris, a falling branch or a vandal’s brick are comprehensive questions. For a stone thrown up on the highway, your policy wording decides." },
    { type: 'p', text: "The coverages Florida requires to register a car, PIP and property damage liability, do not fix your own vehicle: PDL pays for damage **you** cause to another person’s property ([FLHSMV](" + S.flhsmv + ")). If you carry only the minimum, a broken windshield is out of pocket. See [comprehensive vs. collision](/en/blog/comprehensive-vs-collision-florida) and [Florida’s minimum requirements](/en/blog/florida-minimum-car-insurance-requirements). If the glass broke in a crash, handle it with the rest of the accident claim; our [after-accident guide](/en/auto-insurance-after-accident-miami-dade) walks through the steps." },

    { type: 'h2', text: 'The Florida rule: no deductible on the windshield' },
    { type: 'p', text: "Under [s. 627.7288, F.S.](" + S.s7288 + "), the deductible of any auto policy issued in Florida by an authorized insurer that includes comprehensive (or combined additional coverage) **does not apply to damage to the windshield**. Three details matter:" },
    { type: 'ul', items: [
      '**You need comprehensive on that car.** Without it, the rule has nothing to attach to.',
      '**The law names only the windshield.** Side windows, rear glass and a sunroof follow the deductible terms in your policy.',
      '**It is still the law.** The 2023 changes added new rules around glass claims; s. 627.7288 itself was not changed and appears in the 2026 statutes.',
    ] },
    { type: 'p', text: "Separately, [s. 627.7291](" + S.s7291 + ") lets an insurer offer a policy with a **repair arrangement** for windshield work, which the insured can choose to accept. If you accepted one, your policy explains how windshield claims are handled." },

    { type: 'h2', text: 'You choose the glass shop' },
    { type: 'p', text: "The same section says no one, including an insurer, an agent or an adjuster, may **require** you to use a particular company or location for windshield replacement, repair or calibration under a personal auto policy. They may explain your comprehensive benefits and any limit of liability ([s. 627.7291](" + S.s7291 + ")). You can ask which shops your insurer works with; the decision is yours." },

    { type: 'h2', text: 'Do not sign your claim over to the shop' },
    { type: 'p', text: "An assignment of benefits transfers your claim payments to someone else. For auto policies issued or renewed on or after **July 1, 2023**, a policyholder may not assign post-loss benefits for glass repair or replacement, including calibration, to a glass company; such an agreement is **void and unenforceable** ([s. 627.7289](" + S.s7289 + "); [DFS](" + S.dfs + ")). The ban applies “regardless of how such agreement is named or styled,” so read any form before you sign." },

    { type: 'h2', text: 'Gift cards or cash for a claim are illegal' },
    { type: 'p', text: "A motor vehicle repair shop may not offer you a rebate, gift, gift card, cash, coupon or anything else of value **in exchange for making an insurance claim** for glass repair or replacement, including calibration. The ban also covers non-employees paid to solicit claims ([s. 559.920(17)](" + S.s920 + ")). Report offers like that to the Florida Department of Agriculture and Consumer Services (FDACS) at 1-800-HELP-FLA (435-7352) or through its online complaint form ([FDACS](" + S.fdacs + "))." },

    { type: 'h2', text: 'Calibration: the cameras behind the glass' },
    { type: 'p', text: "Many newer cars have driver assistance features. NHTSA explains that lane departure warning uses a camera to detect when the car drifts out of its lane, and that lane centering assistance is camera-based ([NHTSA](" + S.nhtsa + ")). Florida law defines an advanced driver assistance system as an electronic safety system “associated with motor vehicle glass” ([s. 559.903](" + S.s903 + "))." },
    { type: 'p', text: "When a shop replaces or repairs glass, it must tell you, electronically or in writing in at least 12-point type, **whether calibration is required** to make that system work, and perform it to meet or exceed the manufacturer’s specifications ([s. 559.920(18)](" + S.s920 + ")). Keep that notice with your claim papers." },

    { type: 'h2', text: 'Check the shop before the work starts' },
    { type: 'ul', items: [
      "**Registration.** Anyone paid to repair other people’s vehicles, glass shops included, must register with FDACS. Check the Business License Lookup or call 1-800-HELP-FLA ([FDACS](" + S.fdacs + ")).",
      '**Estimate.** For work over $150, you choose in writing: a written estimate, a call if the bill will pass an amount you set, or no estimate. The shop needs your approval before going more than $10 or 10% over, whichever is greater.',
      '**Invoice.** It must list the work, parts and the shop’s FDACS registration number.',
    ] },

    { type: 'h2', text: 'Driving with a cracked windshield' },
    { type: 'p', text: "Florida requires a fixed, upright windshield with federal safety glazing and wipers in good working order. Only a few things may be attached to it, such as legally required certificates, a tint strip at the top, a government toll device and a GPS unit ([s. 316.2952](" + S.s2952 + ")). An officer who has reason to believe a vehicle is unsafe may stop it and require repairs ([s. 316.610](" + S.s610 + ")). A crack in your line of sight is a safety problem either way, so do not wait." },

    { type: 'h2', text: 'Adding comprehensive to a car that already has a crack' },
    { type: 'p', text: "Before a new private passenger policy with comprehensive or collision is issued, Florida law generally requires an inspection that records the car’s **existing damage**. There are many exceptions, including renewals, cars 10 or more model years old, new cars bought from a dealer and drivers with at least two years of continuous physical damage coverage, and an insurer may opt out and set its own rules ([s. 627.744](" + S.s744 + ")). Either way, a crack that is there when coverage starts is not a new loss. Buying a car? See [insurance and registration after a purchase](/en/blog/buying-car-florida-insurance-registration)." },

    { type: 'h2', text: 'Step by step after glass damage' },
    { type: 'ol', items: [
      'Photograph the damage and write down the date, place and cause.',
      'Check your declarations page for comprehensive on that vehicle.',
      'Report the claim to your insurer or through your agent and get a claim number.',
      'Pick a registered shop and ask about calibration.',
      'Sign no assignment, and turn down anything of value offered for filing.',
      'Keep the estimate, the calibration notice and the invoice.',
    ] },
    { type: 'p', text: "This is general information, not legal advice. Coverage depends on your policy, so talk with a licensed agent about your car. M&K Agency is at 33550 S Dixie Hwy, Suite 102, Florida City, open Monday to Friday 9 to 6 and Saturdays by appointment. See our [car insurance page](/en/car-insurance-florida-city), [request a quote](/en/quote), or call [(305) 859-3953](" + TEL + ")." },
  ],
  faq: [
    { q: 'Do I pay a deductible to replace a windshield in Florida?', a: 'If your auto policy from an authorized insurer includes comprehensive, Florida law says the deductible does not apply to damage to the windshield. Without comprehensive there is no coverage for your own glass.' },
    { q: 'Can my insurance company make me use its glass shop?', a: 'No. Under s. 627.7291, an insurer, agent or adjuster may not require you to use a particular company or location for windshield work under a personal auto policy. They may explain your benefits. If you accepted a policy with a repair arrangement, read how it handles windshield work.' },
    { q: 'Can a glass shop give me a gift card for filing a windshield claim?', a: 'No. Florida law bars repair shops, and paid solicitors working for them, from offering a rebate, gift card, cash, coupon or anything else of value for making a glass claim. You can report it to FDACS at 1-800-HELP-FLA.' },
    { q: 'Does my car need calibration after a new windshield?', a: 'It depends on the vehicle. Florida requires the shop to tell you, electronically or in writing, whether calibration of the driver assistance system is required and to do it to the manufacturer’s specifications.' },
  ],
  sources: [
    { label: 'Florida Statutes s. 627.7288 (2026): deductible does not apply to windshield damage', url: S.s7288 },
    { label: 'Florida Statutes s. 627.7289 (2026): assignment of glass benefits prohibited', url: S.s7289 },
    { label: 'Florida Statutes s. 627.7291 (2026): windshield claims, steering prohibited', url: S.s7291 },
    { label: 'Florida Statutes s. 559.903 (2026): definitions, Motor Vehicle Repair Act', url: S.s903 },
    { label: 'Florida Statutes s. 559.920 (2026): unlawful acts by repair shops', url: S.s920 },
    { label: 'Florida Statutes s. 316.2952 (2026): windshield requirements', url: S.s2952 },
    { label: 'Florida Statutes s. 316.610 (2026): safety of vehicle; inspection', url: S.s610 },
    { label: 'Florida Statutes s. 627.744 (2026): preinsurance inspection', url: S.s744 },
    { label: 'Laws of Florida ch. 2023-136 (motor vehicle glass, PDF)', url: S.law2023 },
    { label: 'Florida DFS: Personal Automobile Insurance Overview', url: S.dfs },
    { label: 'FLHSMV: Florida insurance requirements', url: S.flhsmv },
    { label: 'FDACS: Motor Vehicle Repair', url: S.fdacs },
    { label: 'NHTSA: Driver Assistance Technologies', url: S.nhtsa },
  ],
};

const es: PostTranslation = {
  title: 'Parabrisas rajado en Florida: deducible, calibración y sus derechos en un reclamo de cristales',
  metaTitle: 'Reclamo de parabrisas en Florida: qué dice la ley | M&K Agency',
  description: '¿Una piedra en la autopista o escombros de una tormenta? Así funciona el reclamo de parabrisas en Florida: deducible, taller, calibración y cesiones.',
  excerpt: 'Florida tiene reglas propias para los reclamos de parabrisas: cuándo no se aplica el deducible, quién elige el taller, por qué nunca debe ceder su reclamo y qué significa la calibración en los carros nuevos.',
  ogAlt: 'Ilustración plana de un carro con el parabrisas rajado en una carretera de Florida, una palmera, una piedrita y un escudo azul con una marca de verificación',
  category: 'Seguro de auto',
  body: [
    { type: 'p', text: "Camiones de grava en el Turnpike, obras en la US-1, pencas de palma volando en una tormenta: en el sur de Miami-Dade un parabrisas picado o rajado es algo diario. Florida tiene unas pocas leyes escritas solo para los reclamos de parabrisas, y varias vienen de una reforma de 2023 ([cap. 2023-136, Leyes de Florida](" + S.law2023 + ")). Le explicamos qué dicen los Estatutos de Florida de 2026 y qué revisar en su póliza." },

    { type: 'h2', text: 'Qué cobertura paga el parabrisas' },
    { type: 'p', text: "El Departamento de Servicios Financieros (DFS) describe la cobertura **comprensiva**, que a veces aparece como “other than collision”, como la que paga daños por hechos distintos de un choque, entre ellos incendio, robo, vendaval, vandalismo, inundación y objetos que caen ([DFS](" + S.dfs + ")). Los escombros de una tormenta son un caso de comprensiva; si es una piedra que salta en la autopista, manda el texto de su póliza." },
    { type: 'p', text: "Las coberturas que Florida exige para registrar un carro, PIP y daños a la propiedad (PDL), no reparan su propio vehículo: el PDL paga los daños que **usted** cause a la propiedad de otra persona ([FLHSMV](" + S.flhsmv + ")). Si solo tiene el mínimo, el parabrisas sale de su bolsillo. Vea [comprensiva o colisión](/es/blog/comprehensive-vs-collision-florida) y [los requisitos mínimos de Florida](/es/blog/florida-minimum-car-insurance-requirements). Si el cristal se rompió en un choque, vea nuestra [guía después de un accidente](/es/auto-insurance-after-accident-miami-dade)." },

    { type: 'h2', text: 'La regla de Florida: sin deducible en el parabrisas' },
    { type: 'p', text: "Según el [art. 627.7288 de los Estatutos de Florida](" + S.s7288 + "), el deducible de cualquier póliza de auto emitida en Florida por una aseguradora autorizada que incluya comprensiva (o cobertura adicional combinada) **no se aplica a los daños al parabrisas**. Tres detalles:" },
    { type: 'ul', items: [
      '**Necesita comprensiva en ese carro.** Sin ella, la regla no aplica.',
      '**La ley solo menciona el parabrisas.** Las ventanillas laterales, el cristal trasero y el techo corredizo siguen el deducible de su póliza.',
      '**Sigue vigente.** La reforma de 2023 no cambió el art. 627.7288, que aparece en los estatutos de 2026.',
    ] },
    { type: 'p', text: "Aparte, el [art. 627.7291](" + S.s7291 + ") permite a la aseguradora ofrecer una póliza con un **acuerdo de reparación** para trabajos de parabrisas, que el asegurado puede aceptar o no. Si usted lo aceptó, su póliza explica cómo se manejan estos reclamos." },

    { type: 'h2', text: 'El taller lo elige usted' },
    { type: 'p', text: "Ese mismo artículo dice que nadie, ni la aseguradora, ni el agente, ni el ajustador, puede **obligarlo** a usar una compañía o un local en particular para cambiar, reparar o calibrar el parabrisas bajo una póliza personal de auto. Sí pueden explicarle sus beneficios de comprensiva y el límite que corresponda ([art. 627.7291](" + S.s7291 + ")). La decisión es suya." },

    { type: 'h2', text: 'No le ceda su reclamo al taller' },
    { type: 'p', text: "La cesión de beneficios (assignment of benefits) traspasa a otra persona los pagos de su reclamo. En las pólizas de auto emitidas o renovadas a partir del **1 de julio de 2023**, el asegurado no puede ceder a un taller de cristales los beneficios por reparación o reemplazo de cristales, incluida la calibración; ese acuerdo es **nulo y no tiene validez** ([art. 627.7289](" + S.s7289 + "); [DFS](" + S.dfs + ")). La prohibición se aplica sin importar el nombre del documento, así que lea todo antes de firmar." },

    { type: 'h2', text: 'Tarjetas de regalo o efectivo por reclamar: es ilegal' },
    { type: 'p', text: "Un taller no puede ofrecerle reembolsos, regalos, tarjetas de regalo, efectivo, cupones ni nada de valor **a cambio de presentar un reclamo** de seguro por reparación o reemplazo de cristales, incluida la calibración. La prohibición alcanza también a quienes no son empleados pero cobran por conseguir reclamos ([art. 559.920(17)](" + S.s920 + ")). Puede reportarlo al Departamento de Agricultura y Servicios al Consumidor (FDACS) al 1-800-HELP-FLA (435-7352) o en línea ([FDACS](" + S.fdacs + "))." },

    { type: 'h2', text: 'Calibración: las cámaras detrás del cristal' },
    { type: 'p', text: "Muchos carros nuevos traen asistencias al conductor. Según la NHTSA, la advertencia de salida de carril y el centrado de carril funcionan con cámaras ([NHTSA](" + S.nhtsa + ")). La ley de Florida define el sistema avanzado de asistencia al conductor (ADAS) como un sistema electrónico de seguridad “asociado con los cristales del vehículo” ([art. 559.903](" + S.s903 + "))." },
    { type: 'p', text: "Cuando un taller cambia o repara un cristal, debe avisarle, por vía electrónica o por escrito en letra de al menos 12 puntos, **si hace falta calibrar** ese sistema para que funcione, y calibrarlo según las especificaciones del fabricante o mejor ([art. 559.920(18)](" + S.s920 + "))." },

    { type: 'h2', text: 'Revise el taller antes de empezar' },
    { type: 'ul', items: [
      "**Registro.** Todo el que cobra por reparar vehículos ajenos, incluidos los talleres de cristales, debe estar registrado en el FDACS. Verifíquelo en su Business License Lookup o llamando al 1-800-HELP-FLA ([FDACS](" + S.fdacs + ")).",
      '**Estimado.** Si el trabajo pasa de $150, usted elige por escrito: un estimado escrito, un aviso si la cuenta supera una cifra que usted fija, o ningún estimado. El taller necesita su aprobación para pasarse en más de $10 o del 10%, lo que sea mayor.',
      '**Factura.** Debe detallar el trabajo, las piezas y el número de registro del taller en el FDACS.',
    ] },

    { type: 'h2', text: 'Manejar con el parabrisas rajado' },
    { type: 'p', text: "Florida exige un parabrisas fijo y vertical, con vidrio de seguridad según las normas federales, y limpiaparabrisas en buen estado. Solo admite unas pocas cosas, como los certificados que exige la ley, una franja de tinte en la parte de arriba, un dispositivo de peaje del gobierno y un GPS ([art. 316.2952](" + S.s2952 + ")). Un agente que crea que un vehículo no es seguro puede detenerlo y exigir la reparación ([art. 316.610](" + S.s610 + ")). Una rajadura en su línea de visión es un riesgo; no lo deje para después." },

    { type: 'h2', text: 'Si agrega comprensiva a un carro que ya tiene el cristal rajado' },
    { type: 'p', text: "Antes de emitir una póliza nueva de auto particular con comprensiva o colisión, la ley de Florida en general exige una inspección que deja constancia de los **daños que ya tiene** el carro. Hay muchas excepciones, como las renovaciones, los carros de 10 años de modelo o más y los carros nuevos de concesionario, y la aseguradora puede salirse del programa y fijar sus propias reglas ([art. 627.744](" + S.s744 + ")). Una rajadura que ya existe al empezar la cobertura no es un daño nuevo. ¿Va a comprar carro? Vea [seguro y registro después de la compra](/es/blog/buying-car-florida-insurance-registration)." },

    { type: 'h2', text: 'Paso a paso si se daña un cristal' },
    { type: 'ol', items: [
      'Tome fotos del daño y anote la fecha, el lugar y la causa.',
      'Revise en la página de declaraciones si ese vehículo tiene comprensiva.',
      'Reporte el reclamo a su aseguradora o a su agente y anote el número.',
      'Elija un taller registrado y pregunte por la calibración.',
      'No firme cesiones ni acepte regalos por reclamar.',
      'Guarde el estimado, el aviso de calibración y la factura.',
    ] },
    { type: 'p', text: "Esta es información general, no asesoría legal. La cobertura depende de su póliza, así que consulte a un agente con licencia. M&K Agency está en 33550 S Dixie Hwy, Suite 102, Florida City, de lunes a viernes de 9 a 6 y los sábados con cita. Vea nuestra [página de seguro de auto](/es/car-insurance-florida-city), [pida una cotización](/es/quote) o llame al [(305) 859-3953](" + TEL + ")." },
  ],
  faq: [
    { q: '¿Tengo que pagar deducible para cambiar el parabrisas en Florida?', a: 'Si su póliza de auto de una aseguradora autorizada incluye comprensiva, la ley de Florida dice que el deducible no se aplica a los daños al parabrisas. Sin comprensiva no hay cobertura para sus propios cristales.' },
    { q: '¿Mi aseguradora puede obligarme a usar su taller de cristales?', a: 'No. Ni la aseguradora, ni el agente, ni el ajustador pueden obligarlo a usar un taller en particular para el parabrisas bajo una póliza personal de auto (art. 627.7291). Si aceptó una póliza con acuerdo de reparación, revise cómo maneja los trabajos de parabrisas.' },
    { q: '¿Un taller puede darme una tarjeta de regalo por presentar el reclamo?', a: 'No. La ley de Florida prohíbe a los talleres y a sus captadores pagados ofrecer tarjetas de regalo, efectivo o cualquier cosa de valor por presentar un reclamo de cristales. Puede reportarlo al FDACS al 1-800-HELP-FLA.' },
    { q: '¿Mi carro necesita calibración después de cambiar el parabrisas?', a: 'Depende del vehículo. El taller debe decirle por escrito o por vía electrónica si hace falta calibrar el sistema de asistencia al conductor y hacerlo según las especificaciones del fabricante.' },
  ],
  sources: [
    { label: 'Estatutos de Florida art. 627.7288 (2026): el deducible no se aplica al parabrisas (en inglés)', url: S.s7288 },
    { label: 'Estatutos de Florida art. 627.7289 (2026): prohibición de ceder beneficios por cristales (en inglés)', url: S.s7289 },
    { label: 'Estatutos de Florida art. 627.7291 (2026): reclamos de parabrisas, prohibido obligar a usar un taller (en inglés)', url: S.s7291 },
    { label: 'Estatutos de Florida art. 559.903 (2026): definiciones, Ley de Reparación de Vehículos (en inglés)', url: S.s903 },
    { label: 'Estatutos de Florida art. 559.920 (2026): prácticas ilegales de los talleres (en inglés)', url: S.s920 },
    { label: 'Estatutos de Florida art. 316.2952 (2026): requisitos del parabrisas (en inglés)', url: S.s2952 },
    { label: 'Estatutos de Florida art. 316.610 (2026): seguridad del vehículo e inspección (en inglés)', url: S.s610 },
    { label: 'Estatutos de Florida art. 627.744 (2026): inspección previa al seguro (en inglés)', url: S.s744 },
    { label: 'Leyes de Florida cap. 2023-136: cristales de vehículos (PDF, en inglés)', url: S.law2023 },
    { label: 'DFS de Florida: Personal Automobile Insurance Overview (en inglés)', url: S.dfs },
    { label: 'FLHSMV: requisitos de seguro en Florida', url: S.flhsmv },
    { label: 'FDACS: Motor Vehicle Repair (en inglés)', url: S.fdacs },
    { label: 'NHTSA: Driver Assistance Technologies (en inglés)', url: S.nhtsa },
  ],
};

const ru: PostTranslation = {
  title: 'Трещина на лобовом стекле во Флориде: франшиза, калибровка и ваши права при страховом случае',
  metaTitle: 'Лобовое стекло по страховке во Флориде | M&K Agency',
  description: 'Камень с трассы или обломки после шторма? Как во Флориде урегулируют убыток по лобовому стеклу: франшиза, выбор мастерской, калибровка и запрет переуступки.',
  excerpt: 'Для лобового стекла во Флориде действуют отдельные правила: когда не применяется франшиза, кто выбирает мастерскую, почему нельзя переуступать свою выплату и что такое калибровка на новых машинах.',
  ogAlt: 'Плоская иллюстрация: машина с трещиной на лобовом стекле на дороге во Флориде, пальма, небольшой камень и синий щит с галочкой',
  category: 'Автострахование',
  body: [
    { type: 'p', text: "Самосвалы с гравием на Turnpike, ремонт дороги на US-1, пальмовые ветки в шторм — на юге Майами-Дейд скол или трещина на лобовом стекле дело обычное. Во Флориде есть несколько законов, написанных именно про стекло, и часть из них появилась после реформы 2023 года ([гл. 2023-136 Законов Флориды](" + S.law2023 + ")). Разбираем, что говорят Статуты Флориды 2026 года, что проверить в полисе и как реагировать на «заманчивые предложения» на парковках." },

    { type: 'h2', text: 'Какое покрытие платит за стекло' },
    { type: 'p', text: "Департамент финансовых услуг Флориды (DFS) описывает **comprehensive** (в полисе иногда «other than collision») как покрытие ущерба не от столкновения: пожар, угон, ураганный ветер, вандализм, наводнение, падение предметов ([DFS](" + S.dfs + ")). Обломки после шторма, упавшая ветка или кирпич вандала — это вопросы comprehensive. Если это камень, вылетевший из-под колёс на трассе, решает формулировка вашего полиса." },
    { type: 'p', text: "Обязательные для регистрации машины покрытия, PIP и ответственность за имущество (PDL), вашу машину не ремонтируют: PDL платит за ущерб, который **вы** причинили чужому имуществу ([FLHSMV](" + S.flhsmv + ")). Если у вас только минимум, стекло придётся менять за свой счёт. См. [comprehensive или collision](/ru/blog/comprehensive-vs-collision-florida) и [минимальные требования Флориды](/ru/blog/florida-minimum-car-insurance-requirements). Если стекло разбилось в ДТП, заявляйте его вместе с остальным ущербом от аварии; порядок действий — в нашем [руководстве после ДТП](/ru/auto-insurance-after-accident-miami-dade)." },

    { type: 'h2', text: 'Правило Флориды: без франшизы на лобовое стекло' },
    { type: 'p', text: "По [ст. 627.7288 Статутов Флориды](" + S.s7288 + ") франшиза любого автополиса, выданного во Флориде авторизованной страховой компанией и включающего comprehensive (или combined additional coverage), **не применяется к повреждению лобового стекла**. Три важных момента:" },
    { type: 'ul', items: [
      '**Нужен comprehensive на эту машину.** Без него правило просто не к чему применить.',
      '**Закон говорит только о лобовом стекле.** Боковые, заднее стекло и люк подчиняются франшизе по вашему полису.',
      '**Правило действует.** Реформа 2023 года добавила новые нормы о стекле, а сама ст. 627.7288 не менялась и есть в статутах 2026 года.',
    ] },
    { type: 'p', text: "Отдельно [ст. 627.7291](" + S.s7291 + ") разрешает страховщику предлагать полис с **договорённостью о ремонте** (repair arrangement) для работ по лобовому стеклу, которую страхователь может принять или нет. Если вы её приняли, порядок описан в полисе. Не уверены — спросите агента заранее, а не после того, как стекло треснуло." },

    { type: 'h2', text: 'Мастерскую выбираете вы' },
    { type: 'p', text: "Та же статья запрещает кому бы то ни было, включая страховую компанию, агента и аджастера, **требовать**, чтобы вы обратились в определённую компанию или точку для замены, ремонта или калибровки лобового стекла по личному автополису. Объяснить ваши выплаты по comprehensive и лимит они могут ([ст. 627.7291](" + S.s7291 + ")). Спросить, с какими мастерскими работает страховщик, можно; решение за вами." },

    { type: 'h2', text: 'Не переуступайте выплату мастерской' },
    { type: 'p', text: "Переуступка прав (assignment of benefits) передаёт выплаты по вашему страховому случаю другому лицу. По автополисам, выданным или продлённым **с 1 июля 2023 года**, страхователь не может переуступить стекольной мастерской выплаты за ремонт или замену стекла, включая калибровку; такое соглашение **ничтожно и не имеет юридической силы** ([ст. 627.7289](" + S.s7289 + "); [DFS](" + S.dfs + ")). Запрет действует независимо от того, как называется документ, поэтому внимательно читайте любую бумагу на стойке, где говорится о выплатах от страховщика." },

    { type: 'h2', text: 'Подарочные карты и деньги за заявление запрещены' },
    { type: 'p', text: "Автомастерская не вправе предлагать вам возврат денег, подарок, подарочную карту, наличные, купон или что-либо ценное **за то, что вы подадите страховое заявление** на ремонт или замену стекла, включая калибровку. Запрет распространяется и на тех, кто не работает в мастерской, но получает деньги за привлечение заявлений ([ст. 559.920(17)](" + S.s920 + ")), например на заправке. О таких предложениях можно сообщить в Департамент сельского хозяйства и защиты потребителей Флориды (FDACS) по номеру 1-800-HELP-FLA (435-7352) или через онлайн-форму жалобы ([FDACS](" + S.fdacs + "))." },

    { type: 'h2', text: 'Калибровка: камеры за стеклом' },
    { type: 'p', text: "У многих новых машин есть системы помощи водителю. NHTSA поясняет, что предупреждение о выходе из полосы использует камеру, а удержание в центре полосы работает на основе камеры ([NHTSA](" + S.nhtsa + ")). Закон Флориды определяет ADAS как электронную систему безопасности, «связанную со стеклом автомобиля» ([ст. 559.903](" + S.s903 + "))." },
    { type: 'p', text: "Заменив или отремонтировав стекло, мастерская обязана сообщить вам электронно или письменно (шрифтом не меньше 12 пунктов), **нужна ли калибровка**, чтобы система работала, и выполнить её не хуже требований производителя ([ст. 559.920(18)](" + S.s920 + ")). Сохраните это уведомление вместе с документами по случаю." },

    { type: 'h2', text: 'Проверьте мастерскую до начала работ' },
    { type: 'ul', items: [
      "**Регистрация.** Все, кто за деньги ремонтирует чужие машины, включая стекольные мастерские, обязаны быть зарегистрированы в FDACS. Проверить можно через Business License Lookup или по телефону 1-800-HELP-FLA ([FDACS](" + S.fdacs + ")).",
      '**Смета.** Если работа дороже $150, вы письменно выбираете: письменная смета, звонок, если счёт превысит названную вами сумму, или без сметы. Превысить смету больше чем на $10 или 10% (что больше) мастерская может только с вашего согласия.',
      '**Счёт.** В нём должны быть работы, детали и регистрационный номер мастерской в FDACS.',
    ] },

    { type: 'h2', text: 'Можно ли ездить с трещиной' },
    { type: 'p', text: "Флорида требует закреплённое вертикальное лобовое стекло из безопасного стекла по федеральным стандартам и исправные дворники. Крепить на него можно немногое: обязательные по закону документы, полосу тонировки сверху, государственный транспондер для оплаты проезда и GPS-устройство ([ст. 316.2952](" + S.s2952 + ")). Полицейский, у которого есть основания считать машину небезопасной, может остановить её и потребовать ремонта ([ст. 316.610](" + S.s610 + ")). Трещина в зоне обзора опасна в любом случае, так что не откладывайте." },

    { type: 'h2', text: 'Если стекло уже треснуло, а вы только добавляете comprehensive' },
    { type: 'p', text: "Перед выдачей нового полиса на легковую машину с comprehensive или collision закон Флориды, как правило, требует осмотра, при котором фиксируются **уже имеющиеся повреждения**. Исключений много: продление полиса, машины 10 модельных лет и старше, новые машины от дилера, водители с непрерывным покрытием ущерба машине не меньше двух лет; кроме того, страховщик может отказаться от этой программы и установить свои правила ([ст. 627.744](" + S.s744 + ")). В любом случае трещина, которая уже была на момент начала покрытия, — это не новый убыток. Покупаете машину? См. [страховка и регистрация после покупки](/ru/blog/buying-car-florida-insurance-registration)." },

    { type: 'h2', text: 'Пошагово, если повреждено стекло' },
    { type: 'ol', items: [
      'Сфотографируйте повреждение, запишите дату, место и причину.',
      'Проверьте на странице деклараций, есть ли comprehensive на эту машину.',
      'Заявите случай страховщику напрямую или через агента и получите номер.',
      'Выберите зарегистрированную мастерскую и спросите про калибровку.',
      'Не подписывайте переуступку и отказывайтесь от любых «бонусов» за заявление.',
      'Сохраните смету, уведомление о калибровке и счёт.',
    ] },
    { type: 'p', text: "Это общая информация, а не юридическая консультация. Покрытие зависит от вашего полиса, поэтому обсудите свою машину с лицензированным агентом. M&K Agency: 33550 S Dixie Hwy, Suite 102, Florida City, с понедельника по пятницу с 9 до 6, по субботам по записи; мы говорим по-русски ([русскоязычный страховой агент](/ru/russian-speaking-insurance-agent-miami)). Смотрите нашу [страницу автострахования](/ru/car-insurance-florida-city), [запросите расчёт](/ru/quote) или позвоните: [(305) 859-3953](" + TEL + ")." },
  ],
  faq: [
    { q: 'Нужно ли платить франшизу за замену лобового стекла во Флориде?', a: 'Если ваш автополис от авторизованной страховой компании включает comprehensive, по закону Флориды франшиза к повреждению лобового стекла не применяется. Без comprehensive ваше стекло не покрыто, а для боковых и заднего стёкол действует франшиза по полису.' },
    { q: 'Может ли страховая компания обязать меня поехать в её мастерскую?', a: 'Нет. По ст. 627.7291 страховщик, агент или аджастер не могут требовать, чтобы вы обратились в определённую компанию или точку для работ с лобовым стеклом по личному автополису. Объяснить ваши выплаты они могут. Если вы приняли полис с договорённостью о ремонте, посмотрите, как в нём описаны работы по стеклу.' },
    { q: 'Может ли мастерская дать мне подарочную карту за страховое заявление?', a: 'Нет. Закон Флориды запрещает мастерским и тем, кому они платят за привлечение клиентов, предлагать возврат денег, подарочные карты, наличные, купоны или что-либо ценное за подачу заявления по стеклу. Сообщить об этом можно в FDACS: 1-800-HELP-FLA.' },
    { q: 'Нужна ли калибровка после замены лобового стекла?', a: 'Зависит от машины. Закон Флориды обязывает мастерскую сообщить вам электронно или письменно, нужна ли калибровка системы помощи водителю, и выполнить её по требованиям производителя.' },
  ],
  sources: [
    { label: 'Статуты Флориды, ст. 627.7288 (2026): франшиза не применяется к лобовому стеклу (на англ.)', url: S.s7288 },
    { label: 'Статуты Флориды, ст. 627.7289 (2026): запрет переуступки выплат за стекло (на англ.)', url: S.s7289 },
    { label: 'Статуты Флориды, ст. 627.7291 (2026): убытки по лобовому стеклу, запрет навязывать мастерскую (на англ.)', url: S.s7291 },
    { label: 'Статуты Флориды, ст. 559.903 (2026): определения, закон о ремонте автомобилей (на англ.)', url: S.s903 },
    { label: 'Статуты Флориды, ст. 559.920 (2026): запрещённые действия мастерских (на англ.)', url: S.s920 },
    { label: 'Статуты Флориды, ст. 316.2952 (2026): требования к лобовому стеклу (на англ.)', url: S.s2952 },
    { label: 'Статуты Флориды, ст. 316.610 (2026): безопасность транспортного средства, осмотр (на англ.)', url: S.s610 },
    { label: 'Статуты Флориды, ст. 627.744 (2026): осмотр машины перед страхованием (на англ.)', url: S.s744 },
    { label: 'Законы Флориды, гл. 2023-136: автомобильное стекло (PDF, на англ.)', url: S.law2023 },
    { label: 'DFS Флориды: Personal Automobile Insurance Overview (на англ.)', url: S.dfs },
    { label: 'FLHSMV: требования к страхованию во Флориде (на англ.)', url: S.flhsmv },
    { label: 'FDACS: Motor Vehicle Repair (на англ.)', url: S.fdacs },
    { label: 'NHTSA: Driver Assistance Technologies (на англ.)', url: S.nhtsa },
  ],
};

export const post: BlogPost = {
  slug: 'windshield-claims-florida',
  datePublished: '2026-12-14',
  translations: { en, es, ru },
};
