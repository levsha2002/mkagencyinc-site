import type { BlogPost, PostTranslation } from '../types';

// Refreshed 2026-12-02 (ET); EN version added. Every fact re-checked that morning against:
// - Online Sunshine, 2026 Florida Statutes:
//   s. 322.04(1)(c)-(d), (2): nonresident 16+/18+ may drive with a valid noncommercial license from home state or country in
//     immediate possession, unless invalid under s. 322.033; not for persons covered by s. 322.031
//   s. 322.031(1)-(3): nonresident who takes a job/trade or enrolls children in public school: FL license within 30 days,
//     spouse and dependent child too; exceptions (migrant/seasonal farm workers, active-duty military, out-of-state commuters)
//   s. 322.033(2), (4): other-state license classes issued only to people who can't prove lawful presence are invalid; FLHSMV list
//   s. 322.12(1): test waiver for a surrendered license from another state, a Canadian province or the US Armed Forces
//   s. 322.095(1): TLSAE for applicants 18+ unless licensed in another jurisdiction
//   s. 320.02(2)(b), (3), (5)(a): registration ID (REAL ID, US passport, or valid foreign passport + unexpired I-94) and proof
//     of address; VIN verification for out-of-state vehicles; proof of PIP/PDL
//   s. 320.38: nonresident job/school: register vehicles within 10 days
//   s. 627.733(1)(a), (2), (4): continuous security; nonresident vehicle present >90 of preceding 365 days; uninsured owner
//     has no tort immunity and is personally liable for PIP benefits
//   s. 627.736(1): PIP $10,000 medical/disability, 80% of reasonable medically necessary expenses; initial care within 14 days
//   s. 324.022(1), (3): PDL $10,000; nonresident 90-day rule
//   s. 324.0221(1)(a), (2): insurer reports cancellation/nonrenewal within 10 days; suspension of license and registration
// - FLHSMV: New Resident (residency triggers; license 30 days; insurance from a Florida-licensed agent to title and register
//   within 10 days; document lists by status; title/VIN steps); Visiting Florida FAQs; Florida Insurance Requirements (PIP/PDL,
//   continuous coverage, plate before cancel, up to 3 years, reinstatement fee up to $500); Class E Knowledge Exam page
//   (50 questions, 40 to pass, English only; TLSAE only if never licensed); Driver License Handbook rev. 08/2023 p. 4 (reciprocity)
// - Florida Senate SB 1766 (2013) analysis: IDP described as a translation of the home license
// Does not say how any insurer rates a foreign driving record. No private insurers named; no rate claims.

const OS = (range: string, ch: string, sec: string) =>
  `https://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=${range}/${ch}/Sections/${sec}.html`;

const URL = {
  newRes: 'https://www.flhsmv.gov/new-resident/',
  visit: 'https://www.flhsmv.gov/driver-licenses-id-cards/visiting-florida-faqs/',
  ins: 'https://www.flhsmv.gov/insurance/',
  exam: 'https://www.flhsmv.gov/driver-licenses-id-cards/licensing-requirements-teens-graduated-driver-license-laws-driving-curfews/class-e-knowledge-exam-driving-skills-test/',
  handbook: 'https://www.flhsmv.gov/pdf/handbooks/englishdriverhandbook.pdf',
  s32204: OS('0300-0399', '0322', '0322.04'),
  s322031: OS('0300-0399', '0322', '0322.031'),
  s322033: OS('0300-0399', '0322', '0322.033'),
  s32212: OS('0300-0399', '0322', '0322.12'),
  s322095: OS('0300-0399', '0322', '0322.095'),
  s32002: OS('0300-0399', '0320', '0320.02'),
  s32038: OS('0300-0399', '0320', '0320.38'),
  s627733: OS('0600-0699', '0627', '0627.733'),
  s627736: OS('0600-0699', '0627', '0627.736'),
  s324022: OS('0300-0399', '0324', '0324.022'),
  s3240221: OS('0300-0399', '0324', '0324.0221'),
  sb1766: 'https://flsenate.gov/Session/Bill/2013/1766/Analyses/2013s1766.pre.ca.PDF',
};

const en: PostTranslation = {
  title: 'Car Insurance in Florida with a Foreign License or as a New Arrival',
  metaTitle: 'Foreign License Car Insurance in Florida | M&K Agency',
  description:
    'New to Florida with a license from another country? When you need a Florida license, how to register your car within 10 days, and the PIP and PDL you need.',
  ogAlt: 'Illustration of a car, a blank driver license card, a passport and a calendar under a sunny Florida sky',
  excerpt:
    'Visitors can drive on a valid license from home, but settling in starts a 30-day clock for the license and a 10-day clock for the car. License, registration and required insurance, per FLHSMV and the 2026 statutes.',
  category: 'Car insurance',
  body: [
    { type: 'p', text: 'You just arrived in South Florida from another country, and you need a car in the first week. Can you drive on the license you brought? When do you have to switch to a Florida license? What insurance do you need before you can get a plate? Here is what **FLHSMV** (the Florida Department of Highway Safety and Motor Vehicles) and the 2026 Florida Statutes say, step by step.' },
    { type: 'callout', title: 'The short version', text: 'As a visitor, you can drive with a valid license from your country. Once you become a Florida resident, you have **30 days** to get a Florida license and **10 days** to title and register your car, and registration requires Florida insurance with at least **$10,000 PIP and $10,000 PDL**.' },

    { type: 'h2', text: 'Can I drive in Florida on my foreign license?' },
    { type: 'p', text: 'Yes, while you are a **nonresident**. Under s. 322.04, a nonresident who carries a valid noncommercial license issued by their home state or country does not need a Florida license. FLHSMV puts it the same way for visitors from abroad: keep a valid license from your country of residence with you while you drive.' },
    { type: 'p', text: 'What about an International Driving Permit (IDP)? The current statute asks for a valid license from your home country, not an IDP. A Florida Senate analysis describes the IDP as a translation of your regular license, so it does not replace it.' },
    { type: 'p', text: 'One caution: license classes that some states issue only to people who cannot prove lawful presence in the U.S. are not valid in Florida (s. 322.033), and FLHSMV keeps a list of them.' },

    { type: 'h2', text: 'When you become a resident: the 30-day rule' },
    { type: 'p', text: 'FLHSMV says you may be considered a Florida resident when you start working here, enroll your children in public school, register to vote, file for a homestead exemption, or live here more than six consecutive months.' },
    { type: 'p', text: 'From then on, you have **30 days** to get a Florida license if you keep driving. Section 322.031 applies this to a nonresident who takes a job or enrolls children in public school, and to a spouse or dependent child who drives. The law lists exceptions, such as migrant or seasonal farm workers, active-duty military members and their families, and commuters who live in another state. If you are a seasonal visitor from another U.S. state, see our [winter residents guide](/en/blog/winter-residents-florida-license-registration-insurance).' },

    { type: 'h2', text: 'Getting a Florida license when your license is from another country' },
    { type: 'p', text: 'You apply in person, and the path depends on who issued your license:' },
    { type: 'ul', items: [
      '**Another U.S. state or the U.S. Armed Forces:** FLHSMV may waive the knowledge and driving tests when you surrender that license (s. 322.12).',
      '**Canada, France, Taiwan or South Korea:** the official FLHSMV handbook lists these for waived Class E tests (Canada only if you surrender the license). **Germany:** the driving test only.',
      '**Any other country:** plan on taking both the knowledge exam and the driving skills test.',
    ] },
    { type: 'p', text: 'The Class E knowledge exam has 50 questions, and you need 40 right (80%) to pass. FLHSMV says it is offered **in English only**, so study the handbook early. Everyone takes a vision test.' },
    { type: 'p', text: 'If you have held a license anywhere before, you do not need the **TLSAE** drug and alcohol course (s. 322.095). Bring proof of legal name, lawful presence, Social Security number and two proofs of residential address. The FLHSMV New Resident page links separate document lists for U.S. citizens, immigrants, non-immigrants and Canadians.' },

    { type: 'h2', text: 'Registering your car: 10 days and a Florida policy' },
    { type: 'p', text: 'FLHSMV tells new residents to get insurance from an agent licensed to sell in Florida and to title and register their vehicles **within 10 days**. Section 320.38 sets the same 10 days for a nonresident who starts a job or enrolls children in school. For a car titled in another state, bring:' },
    { type: 'ul', items: [
      '**ID for every owner:** s. 320.02 accepts a REAL ID license, a U.S. passport, or **a valid foreign passport with an unexpired I-94**, plus proof of address;',
      '**proof of Florida insurance** and the **original out-of-state title** (if a lender holds it, FLHSMV explains how to request the transfer);',
      '**form HSMV 82040** signed by all owners and a **physical VIN check** (on HSMV 82040 or 82042) by a law enforcement officer, a licensed Florida dealer or a tax collector employee, among others.',
    ] },
    { type: 'p', text: 'No proof of PIP and PDL, no registration: s. 320.02(5) requires it. If you are buying a car here instead, see [buying a car in Florida](/en/blog/buying-car-florida-insurance-registration).' },

    { type: 'h2', text: 'Florida\u2019s required minimum: PIP and PDL' },
    { type: 'ul', items: [
      '**$10,000 Personal Injury Protection (PIP).** Under s. 627.736 it pays 80% of reasonable, medically necessary expenses up to the limit, no matter who caused the crash, if you get initial care within 14 days.',
      '**$10,000 Property Damage Liability (PDL)** for damage you cause to other people\u2019s property (s. 324.022).',
    ] },
    { type: 'p', text: 'Three key rules:' },
    { type: 'ol', items: [
      '**The policy must be a Florida policy** from a company licensed here. FLHSMV says new residents can ask their agent to move coverage to a Florida policy.',
      '**Coverage must be continuous**, even when the car sits unused. Turn in the plate **before** you cancel.',
      '**Cancellations are reported to the state** within 10 days (s. 324.0221). A lapse can lead to suspension of your license and registration for up to three years and a reinstatement fee of up to $500.',
    ] },
    { type: 'p', text: 'Not a resident yet? If a nonresident\u2019s car has been in Florida more than 90 of the last 365 days, it needs PIP and PDL while it stays (s. 627.733 and s. 324.022). An owner who crashes without required coverage is personally liable for PIP benefits (s. 627.733(4)).' },
    { type: 'p', text: 'The minimum does not pay for injuries you cause to others. Read about [Florida\u2019s minimum requirements](/en/blog/florida-minimum-car-insurance-requirements), [bodily injury liability](/en/blog/bodily-injury-liability-fr44-florida) and [uninsured motorist coverage](/en/blog/uninsured-motorist-coverage-florida), and review them with your agent.' },

    { type: 'h2', text: 'Can I get a quote with a foreign license?' },
    { type: 'p', text: 'You can ask for one. Each insurance company applies its own underwriting rules to a foreign license and to a short U.S. driving history, so no agent can tell you in advance how your record from abroad will be treated. Have ready your passport, license, immigration document (I-94, visa or green card), Florida address, the car\u2019s VIN and title, and details for everyone who will drive it.' },
    { type: 'p', text: 'When you get your Florida license, tell your agent so the policy can be updated. If a relative will borrow your car, read [lending your car in Florida](/en/blog/lending-your-car-florida-owner-liability).' },

    { type: 'h2', text: 'Help in English, Spanish and Russian in Florida City' },
    { type: 'p', text: 'M&K Agency works with new arrivals across South Miami-Dade. A licensed agent will walk you through the coverages, quote with the license you hold today and, if a policy is issued, give you the proof of insurance you need for registration. See our [car insurance in Florida City](/en/car-insurance-florida-city) page, [request a quote](/en/quote) or call **(305) 859-3953**. Office: 33550 S Dixie Hwy, Suite 102, Florida City, FL 33034; Monday to Friday 9 to 6, Saturday by appointment.' },
    { type: 'p', text: 'Coverage depends on each policy\u2019s terms, limits and exclusions; talk with a licensed agent before you buy or change insurance. This guide is general information, not legal advice.' },
  ],
  faq: [
    { q: 'Can I drive in Florida with only my foreign license?', a: 'Yes, as a nonresident, if the license is valid and you carry it (s. 322.04). Once you start a job, enroll children in public school or otherwise become a resident, you have 30 days to get a Florida license.' },
    { q: 'Do I need an International Driving Permit?', a: 'Current Florida law asks for a valid license from your country, not an IDP. An IDP is a translation of that license and does not replace it.' },
    { q: 'Can I register my car before I have a Florida license?', a: 'Yes. Section 320.02 accepts a valid foreign passport with an unexpired I-94, plus proof of address. You also need proof of Florida PIP and PDL insurance.' },
  ],
  sources: [
    { label: 'FLHSMV: New Resident \u2013 Welcome to Florida! (residency, 30 and 10 days, title and registration)', url: URL.newRes },
    { label: 'FLHSMV: Visiting Florida FAQs (visitors from another country; when a Florida license is required)', url: URL.visit },
    { label: 'FLHSMV: Florida Insurance Requirements (PIP and PDL, continuous coverage, suspensions)', url: URL.ins },
    { label: 'FLHSMV: Class E Knowledge Exam & Driving Skills Test (50 questions, English only, TLSAE)', url: URL.exam },
    { label: 'FLHSMV: Official Florida Driver License Handbook, rev. 08/2023 (reciprocity)', url: URL.handbook },
    { label: 'Florida Statutes s. 322.04 (2026): persons exempt from obtaining a driver license', url: URL.s32204 },
    { label: 'Florida Statutes s. 322.031 (2026): nonresidents; when a license is required', url: URL.s322031 },
    { label: 'Florida Statutes s. 322.033 (2026): out-of-state licenses not valid in Florida', url: URL.s322033 },
    { label: 'Florida Statutes s. 322.12 (2026): examinations and waivers', url: URL.s32212 },
    { label: 'Florida Statutes s. 322.095 (2026): TLSAE course', url: URL.s322095 },
    { label: 'Florida Statutes s. 320.02 (2026): registration, ID, VIN check and proof of insurance', url: URL.s32002 },
    { label: 'Florida Statutes s. 320.38 (2026): registration within 10 days', url: URL.s32038 },
    { label: 'Florida Statutes s. 627.733 (2026): required security; 90-day nonresident rule', url: URL.s627733 },
    { label: 'Florida Statutes s. 627.736 (2026): PIP benefits', url: URL.s627736 },
    { label: 'Florida Statutes s. 324.022 (2026): property damage liability (PDL)', url: URL.s324022 },
    { label: 'Florida Statutes s. 324.0221 (2026): cancellation reports and suspensions', url: URL.s3240221 },
    { label: 'Florida Senate: SB 1766 (2013) bill analysis on International Driving Permits', url: URL.sb1766 },
  ],
};

const es: PostTranslation = {
  title: 'Seguro de auto con licencia extranjera o recién llegado a Florida: licencia, registro y PIP',
  metaTitle: 'Seguro de auto con licencia extranjera en Florida | M&K Agency',
  description:
    '¿Recién llegado a Florida con licencia de otro país? Cuándo sacar la licencia de Florida, cómo registrar el carro en 10 días y qué seguro PIP y PDL se exige.',
  ogAlt: 'Ilustración de un carro, una licencia de conducir en blanco, un pasaporte y un calendario bajo el sol de Florida',
  excerpt:
    'Como visitante puede manejar con la licencia de su país, pero al establecerse en Florida corren plazos de 30 y 10 días. Licencia, registro y seguro mínimo, según el FLHSMV y los Estatutos de 2026.',
  category: 'Seguro de auto',
  body: [
    { type: 'p', text: 'Si acaba de llegar a Florida desde Cuba, Venezuela, Colombia u otro país, necesitará carro desde la primera semana. ¿Sirve la licencia que trajo? ¿Cuándo hay que sacar la de Florida? ¿Qué seguro piden para las placas? Esto dicen el **FLHSMV** (el departamento de vehículos de Florida) y los Estatutos de 2026.' },
    { type: 'callout', title: 'En resumen', text: 'Como visitante, puede manejar con una licencia válida de su país. Al hacerse residente de Florida tiene **30 días** para sacar la licencia de Florida y **10 días** para titular y registrar su carro, y para el registro necesita un seguro de Florida con **PIP y PDL de al menos $10,000 cada uno**.' },

    { type: 'h2', text: '¿Puedo manejar en Florida con mi licencia extranjera?' },
    { type: 'p', text: 'Sí, mientras sea **no residente**. El s. 322.04 exime de la licencia de Florida a la persona no residente que lleve consigo una licencia válida no comercial de su estado o país de origen. El FLHSMV lo confirma para quien viene del extranjero.' },
    { type: 'p', text: '¿Y el permiso internacional (IDP)? La ley vigente pide una licencia válida de su país, no un IDP. Un análisis del Senado de Florida describe el IDP como una traducción de su licencia, así que no la sustituye.' },
    { type: 'p', text: 'Ojo: las licencias que algunos estados emiten solo a quienes no pueden probar presencia legal en EE. UU. no valen en Florida (s. 322.033). El FLHSMV publica la lista.' },

    { type: 'h2', text: 'Cuándo pasa a ser residente: el plazo de 30 días' },
    { type: 'p', text: 'Según el FLHSMV, usted puede considerarse residente cuando empieza a trabajar en Florida, inscribe a sus hijos en una escuela pública, se registra para votar, solicita la exención de homestead o vive aquí más de seis meses seguidos.' },
    { type: 'p', text: 'Desde ese momento tiene **30 días** para sacar la licencia de Florida si va a seguir manejando. El s. 322.031 se lo exige al no residente que acepta un empleo o inscribe a sus hijos en la escuela pública, y también al cónyuge o hijo dependiente que maneje. Hay excepciones, como trabajadores agrícolas de temporada y militares en servicio activo y sus familias. Si pasa el invierno aquí y viene de otro estado, lea nuestra guía para [residentes de temporada](/es/blog/winter-residents-florida-license-registration-insurance).' },

    { type: 'h2', text: 'Cómo sacar la licencia de Florida si la suya es de otro país' },
    { type: 'p', text: 'El trámite es en persona y depende de quién emitió su licencia:' },
    { type: 'ul', items: [
      '**Otro estado de EE. UU. o las Fuerzas Armadas de EE. UU.:** el FLHSMV puede exonerarle de los exámenes teórico y práctico si entrega esa licencia (s. 322.12).',
      '**Canadá, Francia, Taiwán o Corea del Sur:** el manual oficial del FLHSMV también exonera ambos exámenes (Canadá, solo si entrega la licencia). **Alemania:** solo el práctico.',
      '**Cualquier otro país**: cuente con el examen de conocimientos y con el examen práctico de manejo.',
    ] },
    { type: 'p', text: 'El examen de conocimientos Clase E tiene 50 preguntas y se aprueba con 40 correctas (80 %). El FLHSMV indica que **se ofrece solo en inglés**: estudie el manual con tiempo. El examen de la vista se hace siempre.' },
    { type: 'p', text: 'Si ya tuvo licencia en cualquier país, no necesita el curso **TLSAE** de drogas y alcohol (s. 322.095). Lleve prueba de nombre legal, de presencia legal, número de Seguro Social y dos comprobantes de domicilio. La lista exacta según su estatus está en la página *New Resident* del FLHSMV.' },

    { type: 'h2', text: 'Registrar el carro: 10 días y una póliza de Florida' },
    { type: 'p', text: 'El FLHSMV indica a los nuevos residentes que compren el seguro con un agente autorizado en Florida y que titulen y registren sus vehículos **en 10 días**. El s. 320.38 fija el mismo plazo si empieza a trabajar o inscribe a sus hijos. Para un carro con título de otro estado, lleve:' },
    { type: 'ul', items: [
      '**identificación de cada dueño:** el s. 320.02 acepta una licencia REAL ID, un pasaporte de EE. UU. o **un pasaporte extranjero vigente con el I-94 sin vencer**, más un comprobante de domicilio;',
      '**prueba de seguro de Florida** y el **título original** de otro estado (si lo tiene el prestamista, el FLHSMV explica cómo pedir el traspaso);',
      '**el formulario HSMV 82040** firmado por todos los dueños y la **verificación física del VIN** (en el HSMV 82040 o el 82042), hecha por un agente del orden, un concesionario de Florida o un empleado del recaudador de impuestos, entre otros.',
    ] },
    { type: 'p', text: 'Sin prueba de PIP y PDL no hay registro: lo exige el s. 320.02(5). Si va a comprar el carro aquí, lea [comprar un carro en Florida](/es/blog/buying-car-florida-insurance-registration).' },

    { type: 'h2', text: 'El seguro mínimo en Florida: PIP y PDL' },
    { type: 'ul', items: [
      '**$10,000 de PIP (protección contra lesiones personales).** Según el s. 627.736, paga el 80 % de los gastos médicos razonables y necesarios, hasta el límite, sin importar quién causó el choque, si recibe atención inicial dentro de 14 días.',
      '**$10,000 de PDL (daños a la propiedad)** por los daños que usted cause a bienes ajenos (s. 324.022).',
    ] },
    { type: 'p', text: 'Tres reglas clave:' },
    { type: 'ol', items: [
      '**La póliza tiene que ser de Florida**, de una compañía autorizada en el estado. El FLHSMV dice que el nuevo residente puede pedirle a su agente que pase su seguro a una póliza de Florida.',
      '**La cobertura debe ser continua**, aunque el carro no se use. Entregue la placa **antes** de cancelar el seguro.',
      '**Las cancelaciones se reportan al estado** en 10 días (s. 324.0221). Sin cobertura le pueden suspender la licencia y el registro hasta por tres años, con una tarifa de reinstalación de hasta $500.',
    ] },
    { type: 'p', text: '¿Todavía no es residente? Si el carro de un no residente lleva en Florida más de 90 de los últimos 365 días, debe tener PIP y PDL mientras siga aquí (s. 627.733 y s. 324.022). Y el dueño que choca sin el seguro exigido paga de su bolsillo los beneficios de PIP (s. 627.733(4)).' },
    { type: 'p', text: 'El mínimo no cubre las lesiones que usted cause a otros. Vea [el seguro mínimo en Florida](/es/blog/florida-minimum-car-insurance-requirements), la [responsabilidad por lesiones corporales](/es/blog/bodily-injury-liability-fr44-florida) y la [cobertura de motorista sin seguro](/es/blog/uninsured-motorist-coverage-florida), y revíselas con su agente.' },

    { type: 'h2', text: '¿Me pueden cotizar con licencia extranjera?' },
    { type: 'p', text: 'Puede pedir la cotización. Cada compañía aplica sus propias reglas de suscripción a una licencia extranjera y a un historial corto en EE. UU., así que ningún agente puede decirle de antemano cómo se va a tomar su historial de manejo de otro país. Tenga a mano pasaporte, licencia, documento migratorio (I-94, visa o residencia), dirección en Florida, VIN y título del carro, y los datos de quienes lo vayan a manejar.' },
    { type: 'p', text: 'Al sacar la licencia de Florida, avise a su agente. Si un familiar va a usar su carro, lea [prestar su carro en Florida](/es/blog/lending-your-car-florida-owner-liability).' },

    { type: 'h2', text: 'Le atendemos en español en Florida City' },
    { type: 'p', text: 'En M&K Agency atendemos a recién llegados de todo el sur de Miami-Dade. Un agente con licencia le explica las coberturas, cotiza con la licencia que tiene hoy y, si se emite la póliza, le entrega la prueba de seguro para el registro. Vea nuestro [seguro de auto en Florida City](/es/car-insurance-florida-city), [solicite una cotización](/es/quote) o llame al **(305) 859-3953**. Oficina: 33550 S Dixie Hwy, Suite 102, Florida City, FL 33034; lunes a viernes de 9 a 6, sábados con cita.' },
    { type: 'p', text: 'La cobertura depende de los términos, límites y exclusiones de cada póliza; consulte a un agente con licencia antes de contratar o cambiar su seguro. Esta guía es información general, no asesoría legal.' },
  ],
  faq: [
    { q: '¿Puedo manejar en Florida solo con la licencia de mi país?', a: 'Sí, como no residente, si la licencia es válida y la lleva consigo (s. 322.04). Al hacerse residente tiene 30 días para sacar la de Florida.' },
    { q: '¿Necesito el permiso internacional de manejo (IDP)?', a: 'La ley de Florida vigente pide una licencia válida de su país, no un IDP. El IDP es una traducción de esa licencia y no la reemplaza.' },
    { q: '¿Puedo registrar el carro antes de tener licencia de Florida?', a: 'Sí. El s. 320.02 acepta un pasaporte extranjero vigente con el I-94 sin vencer, más un comprobante de domicilio. Además necesita prueba de PIP y PDL de Florida.' },
  ],
  sources: [
    { label: 'FLHSMV: New Resident – Welcome to Florida! (residencia, 30 y 10 días, título y registro)', url: URL.newRes },
    { label: 'FLHSMV: Visiting Florida FAQs (visitantes de otro país; cuándo sacar la licencia de Florida)', url: URL.visit },
    { label: 'FLHSMV: Florida Insurance Requirements (PIP y PDL, cobertura continua, suspensiones)', url: URL.ins },
    { label: 'FLHSMV: Class E Knowledge Exam & Driving Skills Test (50 preguntas, solo en inglés, TLSAE)', url: URL.exam },
    { label: 'FLHSMV: Official Florida Driver License Handbook, rev. 08/2023 (reciprocidad)', url: URL.handbook },
    { label: 'Estatutos de Florida s. 322.04 (2026): personas exentas de sacar licencia', url: URL.s32204 },
    { label: 'Estatutos de Florida s. 322.031 (2026): no residentes; cuándo se exige licencia', url: URL.s322031 },
    { label: 'Estatutos de Florida s. 322.033 (2026): licencias de otros estados no válidas en Florida', url: URL.s322033 },
    { label: 'Estatutos de Florida s. 322.12 (2026): exámenes y exoneración', url: URL.s32212 },
    { label: 'Estatutos de Florida s. 322.095 (2026): curso TLSAE', url: URL.s322095 },
    { label: 'Estatutos de Florida s. 320.02 (2026): registro, identificación, VIN y prueba de seguro', url: URL.s32002 },
    { label: 'Estatutos de Florida s. 320.38 (2026): registro en 10 días', url: URL.s32038 },
    { label: 'Estatutos de Florida s. 627.733 (2026): seguro obligatorio; regla de 90 días para no residentes', url: URL.s627733 },
    { label: 'Estatutos de Florida s. 627.736 (2026): beneficios de PIP', url: URL.s627736 },
    { label: 'Estatutos de Florida s. 324.022 (2026): responsabilidad por daños a la propiedad (PDL)', url: URL.s324022 },
    { label: 'Estatutos de Florida s. 324.0221 (2026): reportes de cancelación y suspensiones', url: URL.s3240221 },
    { label: 'Senado de Florida: análisis del proyecto SB 1766 (2013) sobre el permiso internacional', url: URL.sb1766 },
  ],
};

const ru: PostTranslation = {
  title: 'Автостраховка во Флориде для новоприбывших: иностранные права, регистрация машины и PIP',
  metaTitle: 'Автостраховка во Флориде для новоприбывших | M&K Agency',
  description:
    'Переехали во Флориду? Можно ли ездить по иностранным правам, когда нужны флоридские, как зарегистрировать машину за 10 дней и какая страховка обязательна.',
  ogAlt: 'Иллюстрация: машина, пустая карточка водительских прав, паспорт и календарь под флоридским солнцем',
  excerpt:
    'Пока вы гость, можно ездить по правам своей страны. После переезда идут сроки: 30 дней на флоридские права и 10 дней на регистрацию машины. Права, регистрация и обязательная страховка по данным FLHSMV и законам 2026 года.',
  category: 'Автострахование',
  body: [
    { type: 'p', text: 'Вы переехали на юг Флориды из России, Украины, Беларуси, Казахстана или другой страны, и машина нужна уже в первую неделю. Сразу возникают вопросы: можно ли ездить по своим правам, когда менять их на флоридские, что нужно для регистрации и номеров. Ниже — по шагам то, что говорят **FLHSMV** (департамент безопасности дорожного движения и транспорта Флориды) и законы штата в редакции 2026 года.' },
    { type: 'callout', title: 'Коротко', text: 'Пока вы не резидент, можно ездить по действующим правам своей страны. Как только вы стали резидентом Флориды, у вас **30 дней**, чтобы получить флоридские права, и **10 дней**, чтобы оформить титул и зарегистрировать машину. Для регистрации нужна флоридская страховка с **PIP и PDL не менее $10,000 каждая**.' },

    { type: 'h2', text: 'Можно ли ездить во Флориде по иностранным правам' },
    { type: 'p', text: 'Да, пока вы **не резидент**. Статья 322.04 освобождает от флоридских прав нерезидента, у которого при себе действующие некоммерческие права, выданные в его штате или стране. FLHSMV пишет то же самое для гостей из-за рубежа: за рулём держите при себе действующие права страны, где вы живёте.' },
    { type: 'p', text: 'А международное водительское удостоверение (IDP)? Действующий закон требует права вашей страны, а не IDP. В анализе Сената Флориды IDP описано как перевод ваших прав, поэтому сами права оно не заменяет.' },
    { type: 'p', text: 'Важная оговорка: права, которые некоторые штаты выдают только людям, не подтвердившим законное пребывание в США, во Флориде недействительны (статья 322.033). Список таких прав публикует FLHSMV.' },

    { type: 'h2', text: 'Когда вы становитесь резидентом: 30 дней на права' },
    { type: 'p', text: 'По разъяснению FLHSMV, вас могут считать резидентом Флориды, если вы начали здесь работать, записали детей в государственную школу, зарегистрировались как избиратель, подали заявление на льготу homestead или живёте во Флориде больше шести месяцев подряд.' },
    { type: 'p', text: 'С этого момента у вас **30 дней**, чтобы получить флоридские права, если вы продолжаете водить. Статья 322.031 требует этого от нерезидента, который устроился на работу или записал детей в государственную школу, а также от его супруга и детей-иждивенцев, которые водят. Есть исключения: сезонные сельхозрабочие, военные на действительной службе и их семьи, жители другого штата, которые только ездят сюда на работу. Если вы приезжаете на зиму из другого штата, читайте [гид для сезонных жителей](/ru/blog/winter-residents-florida-license-registration-insurance).' },

    { type: 'h2', text: 'Как получить флоридские права, если ваши выданы в другой стране' },
    { type: 'p', text: 'Оформление — только лично, а экзамены зависят от того, кто выдал ваши права:' },
    { type: 'ul', items: [
      '**Другой штат США или Вооружённые силы США:** FLHSMV может освободить от теории и вождения, если вы сдаёте старые права (статья 322.12).',
      '**Канада, Франция, Тайвань, Южная Корея:** по официальному справочнику FLHSMV оба экзамена тоже не нужны (для Канады — если сдать канадские права). **Германия:** не нужен только экзамен по вождению.',
      '**Все остальные страны**, включая Россию, Украину, Беларусь и Казахстан: готовьтесь сдавать и теорию, и вождение.',
    ] },
    { type: 'p', text: 'Теоретический экзамен класса E — 50 вопросов, проходной балл — 40 правильных ответов (80 %). FLHSMV указывает, что **экзамен проводится только на английском**, так что справочник лучше начать читать заранее. Зрение проверяют у всех.' },
    { type: 'p', text: 'Если права у вас уже были в любой стране, курс **TLSAE** (правила движения, алкоголь и наркотики) не нужен (статья 322.095). Возьмите документы, подтверждающие имя, законное пребывание, номер социального страхования (SSN), и два документа с адресом во Флориде. На странице *New Resident* сайта FLHSMV есть отдельные перечни для граждан США, иммигрантов, неиммигрантов и канадцев.' },

    { type: 'h2', text: 'Регистрация машины: 10 дней и флоридский полис' },
    { type: 'p', text: 'FLHSMV советует новым резидентам оформить страховку у агента с лицензией Флориды и в течение **10 дней** получить титул и регистрацию. Статья 320.38 даёт те же 10 дней нерезиденту, который вышел на работу или записал детей в школу. Для машины с титулом другого штата понадобятся:' },
    { type: 'ul', items: [
      '**документ каждого владельца.** Статья 320.02 принимает права REAL ID, паспорт США или **действующий иностранный паспорт с непросроченной формой I-94**, а также подтверждение адреса;',
      '**подтверждение флоридской страховки** и **оригинал титула** другого штата (если титул у кредитора, FLHSMV объясняет, как запросить перевод);',
      '**форма HSMV 82040** с подписями всех владельцев и **физическая проверка VIN** (на форме HSMV 82040 или 82042) — её проводит, например, полицейский, лицензированный дилер Флориды или сотрудник налогового офиса округа (Tax Collector).',
    ] },
    { type: 'p', text: 'Без подтверждения PIP и PDL машину не зарегистрируют: этого требует статья 320.02(5). Если покупаете машину уже здесь, читайте [о покупке машины во Флориде](/ru/blog/buying-car-florida-insurance-registration).' },

    { type: 'h2', text: 'Обязательный минимум: PIP и PDL' },
    { type: 'ul', items: [
      '**$10,000 PIP (личная защита от травм).** По статье 627.736 PIP оплачивает 80 % разумных и необходимых медицинских расходов в пределах лимита, независимо от того, кто виноват в аварии, если первичная помощь получена в течение 14 дней.',
      '**$10,000 PDL (ответственность за ущерб чужому имуществу)** — за повреждённую чужую машину, забор и другое имущество (статья 324.022).',
    ] },
    { type: 'p', text: 'Три правила, о которых новоприбывшие часто не знают:' },
    { type: 'ol', items: [
      '**Полис должен быть флоридским**, от компании с разрешением работать в штате. FLHSMV пишет, что новый резидент может попросить агента перевести страховку на флоридский полис.',
      '**Страховка должна действовать без перерывов**, даже если машина стоит. Сначала сдайте номера и только **потом** отменяйте полис.',
      '**Об отмене полиса узнаёт штат**: страховая сообщает об этом в течение 10 дней (статья 324.0221). Без страховки могут приостановить права и регистрацию на срок до трёх лет, а за восстановление взять сбор до $500.',
    ] },
    { type: 'p', text: 'Ещё не резидент, но машина уже здесь? Если машина нерезидента провела во Флориде больше 90 из последних 365 дней, на ней должны быть PIP и PDL, пока она в штате (статьи 627.733 и 324.022). А владелец без обязательной страховки в момент аварии сам отвечает за выплаты по PIP (статья 627.733(4)).' },
    { type: 'p', text: 'Минимум не платит за травмы, которые вы причинили другим. Почитайте [об обязательном минимуме во Флориде](/ru/blog/florida-minimum-car-insurance-requirements), [ответственности за телесные повреждения](/ru/blog/bodily-injury-liability-fr44-florida) и [покрытии от незастрахованных водителей](/ru/blog/uninsured-motorist-coverage-florida) и обсудите их с агентом.' },

    { type: 'h2', text: 'Можно ли получить расчёт с иностранными правами' },
    { type: 'p', text: 'Запросить расчёт можно. Каждая страховая компания по своим правилам оценивает иностранные права и короткий стаж в США, поэтому ни один агент не скажет заранее, как будет учтён ваш водительский опыт за рубежом. Подготовьте паспорт, права и иммиграционный документ (I-94, виза или грин-карта), адрес во Флориде, VIN и титул машины, а также данные всех, кто будет за рулём.' },
    { type: 'p', text: 'Получили флоридские права — сообщите агенту, чтобы обновить полис. А если машиной будет пользоваться родственник, прочитайте, [чем рискует владелец, давая машину другому](/ru/blog/lending-your-car-florida-owner-liability).' },

    { type: 'h2', text: 'Поможем на русском во Florida City' },
    { type: 'p', text: 'В M&K Agency мы помогаем новоприбывшим со всего юга Miami-Dade, в том числе [на русском языке](/ru/russian-speaking-insurance-agent-miami). Лицензированный агент объяснит, из чего состоит полис, сделает расчёт по вашим нынешним правам и, если полис оформлен, выдаст подтверждение страховки для регистрации. Подробнее — на странице [автострахование во Florida City](/ru/car-insurance-florida-city). [Запросите расчёт](/ru/quote) или позвоните: **(305) 859-3953**. Офис: 33550 S Dixie Hwy, Suite 102, Florida City, FL 33034; пн–пт 9–6, суббота по записи.' },
    { type: 'p', text: 'Покрытие зависит от условий, лимитов и исключений конкретного полиса. Перед оформлением или изменением страховки поговорите с лицензированным агентом. Эта статья — общая информация, не юридическая консультация.' },
  ],
  faq: [
    { q: 'Можно ли ездить во Флориде только по правам своей страны?', a: 'Да, пока вы нерезидент и права действительны и при вас (статья 322.04). Когда вы выходите на работу, записываете детей в государственную школу или становитесь резидентом, у вас 30 дней, чтобы получить флоридские права.' },
    { q: 'Нужно ли международное водительское удостоверение?', a: 'Действующий закон Флориды требует действующие права вашей страны, а не IDP. IDP — это перевод прав, он их не заменяет.' },
    { q: 'Придётся ли сдавать экзамены, если у меня российские или украинские права?', a: 'Россия и Украина не входят в список стран, для которых FLHSMV отменяет экзамены, поэтому рассчитывайте на теорию и вождение. Теория сдаётся только на английском. Курс TLSAE не нужен, если права у вас уже были.' },
  ],
  sources: [
    { label: 'FLHSMV: New Resident – Welcome to Florida! (резидентство, сроки 30 и 10 дней, титул и регистрация)', url: URL.newRes },
    { label: 'FLHSMV: Visiting Florida FAQs (гости из других стран; когда нужны флоридские права)', url: URL.visit },
    { label: 'FLHSMV: Florida Insurance Requirements (PIP и PDL, непрерывная страховка, приостановки)', url: URL.ins },
    { label: 'FLHSMV: Class E Knowledge Exam & Driving Skills Test (50 вопросов, только на английском, TLSAE)', url: URL.exam },
    { label: 'FLHSMV: Official Florida Driver License Handbook, ред. 08/2023 (страны без экзаменов)', url: URL.handbook },
    { label: 'Florida Statutes s. 322.04 (2026): кому не нужны флоридские права', url: URL.s32204 },
    { label: 'Florida Statutes s. 322.031 (2026): нерезиденты; когда нужны права', url: URL.s322031 },
    { label: 'Florida Statutes s. 322.033 (2026): права других штатов, недействительные во Флориде', url: URL.s322033 },
    { label: 'Florida Statutes s. 322.12 (2026): экзамены и освобождение от них', url: URL.s32212 },
    { label: 'Florida Statutes s. 322.095 (2026): курс TLSAE', url: URL.s322095 },
    { label: 'Florida Statutes s. 320.02 (2026): регистрация, документы, проверка VIN, подтверждение страховки', url: URL.s32002 },
    { label: 'Florida Statutes s. 320.38 (2026): регистрация в течение 10 дней', url: URL.s32038 },
    { label: 'Florida Statutes s. 627.733 (2026): обязательная страховка; правило 90 дней для нерезидентов', url: URL.s627733 },
    { label: 'Florida Statutes s. 627.736 (2026): выплаты по PIP', url: URL.s627736 },
    { label: 'Florida Statutes s. 324.022 (2026): ответственность за ущерб имуществу (PDL)', url: URL.s324022 },
    { label: 'Florida Statutes s. 324.0221 (2026): сообщения об отмене полиса и приостановки', url: URL.s3240221 },
    { label: 'Сенат Флориды: анализ законопроекта SB 1766 (2013) о международном удостоверении', url: URL.sb1766 },
  ],
};

export const post: BlogPost = {
  slug: 'seguro-auto-licencia-extranjera-florida',
  datePublished: '2026-10-07',
  dateModified: '2026-12-02',
  translations: { en, es, ru },
};
