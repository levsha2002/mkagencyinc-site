import type { BlogPost, PostTranslation } from '../types';

// New article 2026-12-22 (ET). Facts checked 2026-12-22 against official sources only:
// FLHSMV "Protect Yourself Against Staged Crashes"; Florida DFS Bureau of Insurance Fraud consumer
// brochure ("Insurance Consumer Tips", auto fraud section) and PIP fraud brochure; DFS Criminal
// Investigations Division and FraudFreeFlorida pages; F.S. 817.234, 316.062, 316.066, 627.736
// (2026, leg.state.fl.us). No private insurer is named. No premium, cost or savings figures.
const LEG = 'https://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=';
const S = {
  hsmv: 'https://www.flhsmv.gov/safety-center/consumer-education/protect-yourself-against-staged-crashes/',
  hsmvEs: 'https://www.flhsmv.gov/safety-center/consumer-education/protect-yourself-against-staged-crashes-es/',
  bro: 'https://myfloridacfo.com/docs-sf/investigative-and-forensic-services-libraries/difs-documents/insurance-fraud-brochure.pdf',
  pip: 'https://myfloridacfo.com/docs-sf/investigative-and-forensic-services-libraries/difs-documents/pip-brochure.pdf',
  cid: 'https://myfloridacfo.com/division/cid',
  fff: 'https://myfloridacfo.com/fraudfreeflorida',
  s817234: LEG + '0800-0899/0817/Sections/0817.234.html',
  s316062: LEG + '0300-0399/0316/Sections/0316.062.html',
  s316066: LEG + '0300-0399/0316/Sections/0316.066.html',
  s627736: LEG + '0600-0699/0627/Sections/0627.736.html',
};
const TEL = 'tel:+13058593953';

const en: PostTranslation = {
  title: 'Staged Car Accidents and Auto Insurance Fraud in Florida: Warning Signs and What to Do',
  metaTitle: 'Staged Car Accidents and Auto Fraud in Florida | M&K Agency',
  description:
    'Worried a crash was staged? What Florida law says about staged accidents, what to document at the scene, and how to report suspected fraud.',
  excerpt:
    'Florida makes it a felony to organize, plan or knowingly take part in an intentional crash. Here is what to document at the scene, which follow-up contacts deserve a second look, and where to report suspected fraud.',
  ogAlt:
    'Flat illustration of two cars stopped nose to nose after a minor collision on a Florida street with palm trees, a phone photographing the damage, a clipboard and a blue shield with a check mark',
  category: 'Car insurance',
  body: [
    {
      type: 'p',
      text: 'Most crashes are what they look like: a moment of inattention, a sudden stop, bad weather. But some are planned. The Florida Department of Highway Safety and Motor Vehicles (FLHSMV) tells drivers that “by knowing more about staged crash fraud schemes, motorists can avoid fraud schemes,” and notes that state fraud investigators, the National Insurance Crime Bureau and the Florida Highway Patrol work together on it ([FLHSMV](' +
        S.hsmv +
        ')). This guide explains what Florida law says, what to document if a crash feels suspicious, and where to report it.',
    },
    {
      type: 'callout',
      title: 'In short',
      text: 'If you are in a crash, stay safe, exchange information, and document the scene: photograph the damage, note everyone in the other car, and make sure police are called and a written report is made. Be cautious about anyone who pressures you toward an unknown clinic, doctor or lawyer, or about unexpected calls after an accident. Suspected fraud can be reported to the Florida Department of Financial Services (DFS) fraud hotline at **1-800-378-0445**.',
    },

    { type: 'h2', text: 'What Florida law says about staged crashes' },
    {
      type: 'p',
      text: 'Florida Statute 817.234 covers false and fraudulent insurance claims. Subsection (9) says a person may not “organize, plan, or knowingly participate in an intentional motor vehicle crash or a scheme to create documentation of a motor vehicle crash that did not occur” for the purpose of making motor vehicle injury claims or claims for personal injury protection (PIP) benefits. A violation is a second-degree felony, and a person convicted “shall be sentenced to a minimum term of imprisonment of 2 years” ([s. 817.234](' +
        S.s817234 +
        ')).',
    },
    {
      type: 'p',
      text: 'The same section also covers false statements: presenting a claim statement knowing it contains false, incomplete or misleading information about a material fact is insurance fraud, and claim forms must warn that knowingly filing false information is a third-degree felony ([s. 817.234(1)](' +
        S.s817234 +
        ')). The DFS auto fraud brochure lists examples: a fake insurance card, a false application for auto insurance, a fake car accident or fake crash report, a claim for fake injuries, and adding your name to a crash report ([DFS PIP fraud brochure](' +
        S.pip +
        ')).',
    },

    { type: 'h2', text: 'What auto fraud can look like' },
    {
      type: 'p',
      text: 'The DFS consumer brochure on the Bureau of Insurance Fraud describes common PIP fraud schemes as “intentionally causing a minor accident, then filing false claims through a disreputable clinic,” or working with a doctor who files fraudulent injury claims for procedures that were never performed ([DFS fraud brochure](' +
        S.bro +
        ')). The PIP brochure also lists being offered money to participate in a fake accident, to pretend to have injuries, to go to a clinic for treatment, to sign for treatment you did not receive, or to add your name to a crash report, and calls these felony crimes in Florida ([DFS PIP fraud brochure](' +
        S.pip +
        ')).',
    },

    { type: 'h2', text: 'At the scene: what to document' },
    {
      type: 'p',
      text: 'Florida law already sets duties after a crash. A driver involved in a crash with injury, death, or damage to a vehicle or property attended by someone must give their name, address and registration number, show their license on request, and render reasonable help to anyone injured ([s. 316.062](' +
        S.s316062 +
        ')). Each party must give the investigating officer proof of insurance, which is documented in the crash report ([s. 316.066](' +
        S.s316066 +
        ')). You can show it on your phone; see [electronic proof of insurance in Florida](/en/blog/electronic-proof-of-insurance-florida). For the steps after any crash, see [auto insurance after an accident](/en/auto-insurance-after-accident-miami-dade); if the other driver leaves, see [hit-and-run accidents in Florida](/en/blog/hit-and-run-car-accident-insurance-florida).',
    },
    {
      type: 'p',
      text: 'On top of those duties, the DFS brochure gives drivers these steps after an accident ([DFS fraud brochure](' + S.bro + ')):',
    },
    {
      type: 'ul',
      items: [
        '**Photograph the damage** with a cell phone or other camera.',
        '**Note how many passengers were in the other car**, along with names, addresses, phone numbers, driver license numbers and the license plate.',
        '**Make sure police are called and get a written report.**',
        '**Be alert to pressure.** If anyone pressures you to go to an unknown clinic, doctor, chiropractor or lawyer, or if you think a crime has been committed, call the DFS Fraud Hotline at 1-800-378-0445.',
      ],
    },

    { type: 'h2', text: 'After the crash: calls, clinics and paperwork' },
    {
      type: 'p',
      text: 'The DFS consumer tips advise caution “when receiving calls after an accident,” noting that it could be an attempted fraud scheme, and caution when signing blank insurance claim forms ([DFS fraud brochure](' +
        S.bro +
        ')). Florida law also limits solicitation of crash victims. With intent to defraud, soliciting business from a person involved in a motor vehicle accident for the purpose of making injury or PIP claims is a second-degree felony with a minimum term of 2 years. Separately, soliciting that business by any means other than advertising directed to the public is prohibited within 60 days after the accident ([s. 817.234(8)](' +
        S.s817234 +
        ')).',
    },
    {
      type: 'ul',
      items: [
        'Do not sign blank forms or documents you have not read.',
        'Do not agree to be listed as a passenger or witness in a crash you were not part of.',
        'Choose your own doctor. If someone you do not know steers you to a specific clinic or lawyer, slow down and ask questions.',
        'Keep copies of everything you sign and a log of calls, names and dates.',
        'Tell your insurer if something about the crash or the follow-up contacts seems off.',
      ],
    },

    { type: 'h2', text: 'Medical care and the 14-day PIP rule' },
    {
      type: 'p',
      text: 'Florida PIP medical benefits reimburse 80 percent of reasonable expenses for medically necessary care, if the injured person receives initial services and care within 14 days after the accident ([s. 627.736](' +
        S.s627736 +
        ')). Getting checked promptly matters for your health and your claim. If you are hurt, seek appropriate care and keep records of each visit. For what PIP and property damage liability do and do not cover, read [Florida minimum car insurance requirements](/en/blog/florida-minimum-car-insurance-requirements).',
    },

    { type: 'h2', text: 'How to report suspected fraud' },
    {
      type: 'ul',
      items: [
        '**DFS Fraud Hotline: 1-800-378-0445.** FLHSMV and the DFS Criminal Investigations Division list this number for reporting suspected fraud ([FLHSMV](' + S.hsmv + '); [DFS CID](' + S.cid + ')).',
        '**Online:** DFS runs FraudFreeFlorida.com, which it describes as a one-stop shop for reporting fraud ([FraudFreeFlorida](' + S.fff + ')).',
        '**Law enforcement:** FLHSMV says to call your local, county or state law enforcement office, and lists ways to send tips to the National Insurance Crime Bureau ([FLHSMV](' + S.hsmv + ')).',
        '**Your insurer and your agent** should also hear about anything suspicious, so it is part of the claim file.',
      ],
    },
    {
      type: 'p',
      text: 'If someone offers you money to join a fake crash, fake an injury or file a fake claim, report it ([DFS PIP fraud brochure](' + S.pip + ')).',
    },

    { type: 'h2', text: 'Talk to a local agent' },
    {
      type: 'p',
      text: 'General information, not legal advice. Coverage depends on your policy, so review it with a licensed agent. M&K Agency is at 33550 S Dixie Hwy, Suite 102, Florida City, open Monday to Friday 9 to 6 and Saturday by appointment. See our [car insurance page](/en/car-insurance-florida-city), [request a quote](/en/quote) or call [(305) 859-3953](' +
        TEL +
        ').',
    },
  ],
  faq: [
    {
      q: 'Is staging a car accident a crime in Florida?',
      a: 'Yes. Florida Statute 817.234(9) prohibits organizing, planning or knowingly participating in an intentional motor vehicle crash, or in a scheme to create documentation of a crash that did not occur, to make injury or PIP claims. It is a second-degree felony with a minimum term of imprisonment of 2 years.',
    },
    {
      q: 'What should I do at the scene if I think a crash was staged?',
      a: 'Stay safe, exchange information and show proof of insurance. The Florida DFS advises photographing the damage, noting how many passengers were in the other car along with their details and the plate, and making sure police are called and a written report is made.',
    },
    {
      q: 'Someone I don’t know called me after my accident. Should I be concerned?',
      a: 'Be cautious. The DFS consumer tips say to use caution when receiving calls after an accident because it could be an attempted fraud scheme. Florida law also restricts soliciting crash victims for injury or PIP claims within 60 days after the accident, except through advertising directed to the public.',
    },
    {
      q: 'How do I report suspected insurance fraud in Florida?',
      a: 'Call the DFS Fraud Hotline at 1-800-378-0445, report online through FraudFreeFlorida.com, or contact local law enforcement. Let your insurer know as well.',
    },
  ],
  sources: [
    { label: 'FLHSMV: Protect Yourself Against Staged Crashes', url: S.hsmv },
    { label: 'Florida DFS: Bureau of Insurance Fraud consumer brochure (PDF)', url: S.bro },
    { label: 'Florida DFS: Personal Injury Protection (PIP) Fraud brochure (PDF)', url: S.pip },
    { label: 'Florida DFS: Criminal Investigations Division', url: S.cid },
    { label: 'Florida DFS: FraudFreeFlorida', url: S.fff },
    { label: 'Florida Statutes s. 817.234 (2026): false and fraudulent insurance claims', url: S.s817234 },
    { label: 'Florida Statutes s. 316.062 (2026): duty to give information and render aid', url: S.s316062 },
    { label: 'Florida Statutes s. 316.066 (2026): written reports of crashes', url: S.s316066 },
    { label: 'Florida Statutes s. 627.736 (2026): personal injury protection benefits', url: S.s627736 },
  ],
};

const es: PostTranslation = {
  title: 'Accidentes de auto provocados y fraude de seguros en Florida: señales de alerta y qué hacer',
  metaTitle: 'Accidentes provocados y fraude de auto en Florida | M&K Agency',
  description:
    '¿Sospecha que un choque fue provocado? Qué dice la ley de Florida, qué documentar en el lugar, señales de alerta posteriores y cómo denunciar un posible fraude.',
  excerpt:
    'En Florida es un delito grave organizar, planear o participar a sabiendas en un choque intencional. Qué documentar en el lugar, qué contactos posteriores merecen cautela y dónde denunciar un posible fraude.',
  ogAlt:
    'Ilustración de dos carros detenidos frente a frente tras un choque leve en una calle de Florida con palmeras, un teléfono fotografiando los daños, un portapapeles y un escudo azul con una marca de verificación',
  category: 'Seguro de auto',
  body: [
    {
      type: 'p',
      text: 'La mayoría de los choques son lo que parecen: un descuido, una frenada, mal tiempo. Pero algunos se planean. El Departamento de Seguridad Vial y Vehículos Motorizados de Florida (FLHSMV) señala que conocer mejor los esquemas de choques provocados ayuda a los conductores a evitarlos, y que los investigadores estatales de fraude, la National Insurance Crime Bureau y la Patrulla de Carreteras de Florida colaboran en ello ([FLHSMV](' +
        S.hsmvEs +
        ')). Aquí verá qué dice la ley, qué documentar si un choque parece sospechoso y dónde denunciarlo.',
    },
    {
      type: 'callout',
      title: 'En resumen',
      text: 'Si tiene un choque, póngase a salvo, intercambie información y documente el lugar: fotografíe los daños, anote quiénes iban en el otro carro y asegúrese de que se llame a la policía y se haga un informe escrito. Desconfíe de quien lo presione para ir a una clínica, un médico o un abogado desconocidos, y de las llamadas inesperadas después de un accidente. Puede denunciar un posible fraude a la línea del Departamento de Servicios Financieros de Florida (DFS) al **1-800-378-0445**.',
    },

    { type: 'h2', text: 'Qué dice la ley de Florida sobre los choques provocados' },
    {
      type: 'p',
      text: 'La sección 817.234 de los Estatutos de Florida, apartado (9), prohíbe “organizar, planear o participar a sabiendas en un choque intencional de vehículos motorizados o en un esquema para crear documentación de un choque que no ocurrió” para presentar reclamos por lesiones o de protección contra lesiones personales (PIP). La infracción es un delito grave de segundo grado, y quien sea condenado “será sentenciado a una pena mínima de prisión de 2 años” ([s. 817.234](' +
        S.s817234 +
        ')).',
    },
    {
      type: 'p',
      text: 'También es fraude presentar un reclamo sabiendo que contiene información falsa, incompleta o engañosa sobre un hecho importante; los formularios deben advertir que hacerlo a sabiendas es un delito grave de tercer grado ([s. 817.234(1)](' +
        S.s817234 +
        ')). Ejemplos del DFS: una tarjeta de seguro falsa, una solicitud falsa, un accidente o informe falso, un reclamo por lesiones fingidas y agregar su nombre a un informe de choque ([folleto del DFS sobre fraude de PIP](' +
        S.pip +
        ')).',
    },

    { type: 'h2', text: 'Cómo puede verse el fraude de auto' },
    {
      type: 'p',
      text: 'El DFS describe los esquemas comunes de fraude de PIP como “causar intencionalmente un accidente menor y luego presentar reclamos falsos a través de una clínica poco confiable”, o trabajar con un médico que presenta reclamos fraudulentos por procedimientos que nunca se realizaron ([folleto del DFS sobre fraude](' +
        S.bro +
        ')). También menciona ofertas de dinero por participar en un accidente falso, fingir lesiones, ir a una clínica, firmar por un tratamiento no recibido o agregar su nombre a un informe, y las califica como delitos graves ([folleto del DFS sobre fraude de PIP](' +
        S.pip +
        ')).',
    },

    { type: 'h2', text: 'En el lugar del choque: qué documentar' },
    {
      type: 'p',
      text: 'Tras un choque con lesiones, muerte o daños a un vehículo atendido por alguien, el conductor debe dar su nombre, dirección y número de registro, mostrar su licencia si se la piden y ayudar razonablemente a los lesionados ([s. 316.062](' +
        S.s316062 +
        ')). Cada parte debe dar al oficial una prueba de seguro, que se anota en el informe ([s. 316.066](' +
        S.s316066 +
        ')). Puede mostrarla en el teléfono; vea [prueba electrónica de seguro de auto en Florida](/es/blog/electronic-proof-of-insurance-florida). Para los pasos después de cualquier choque, vea [seguro de auto después de un accidente](/es/auto-insurance-after-accident-miami-dade); si el otro conductor se da a la fuga, vea [choques con fuga en Florida](/es/blog/hit-and-run-car-accident-insurance-florida).',
    },
    {
      type: 'p',
      text: 'Además, el DFS recomienda estos pasos después de un accidente ([folleto del DFS sobre fraude](' + S.bro + ')):',
    },
    {
      type: 'ul',
      items: [
        '**Fotografíe los daños** con el celular u otra cámara.',
        '**Anote cuántos pasajeros iban en el otro carro**, junto con sus nombres, direcciones, teléfonos, licencias y la placa.',
        '**Asegúrese de que se llame a la policía y obtenga un informe escrito.**',
        '**Esté atento a la presión.** Si alguien lo presiona para ir a una clínica, un médico, un quiropráctico o un abogado desconocidos, o si cree que se cometió un delito, llame a la línea de fraude del DFS al 1-800-378-0445.',
      ],
    },

    { type: 'h2', text: 'Después del choque: llamadas, clínicas y papeleo' },
    {
      type: 'p',
      text: 'El DFS recomienda tener cuidado “al recibir llamadas después de un accidente”, porque podría ser un intento de fraude, y al firmar formularios de reclamo en blanco ([folleto del DFS sobre fraude](' +
        S.bro +
        ')). La ley también limita la captación de víctimas: con intención de defraudar, solicitar a un involucrado en un accidente para reclamos por lesiones o de PIP es un delito grave de segundo grado con pena mínima de 2 años, y durante los 60 días posteriores al accidente se prohíbe esa solicitud por cualquier medio distinto de la publicidad dirigida al público ([s. 817.234(8)](' +
        S.s817234 +
        ')).',
    },
    {
      type: 'ul',
      items: [
        'No firme formularios en blanco ni documentos que no haya leído.',
        'No acepte figurar como pasajero o testigo de un choque en el que no estuvo.',
        'Elija usted a su médico. Si alguien que no conoce lo dirige a una clínica o un abogado en particular, tómese su tiempo y haga preguntas.',
        'Guarde copias de lo que firme y anote llamadas, nombres y fechas.',
        'Avise a su aseguradora si algo del choque o de los contactos posteriores le parece raro.',
      ],
    },

    { type: 'h2', text: 'Atención médica y la regla de los 14 días del PIP' },
    {
      type: 'p',
      text: 'El PIP en Florida reembolsa el 80 por ciento de los gastos razonables de atención médicamente necesaria si la persona lesionada recibe la atención inicial dentro de los 14 días posteriores al accidente ([s. 627.736](' +
        S.s627736 +
        ')). Revisarse pronto importa para su salud y su reclamo, sin dejar de ser cuidadoso sobre quién lo atiende. Guarde constancia de cada visita. Para saber qué cubren y qué no el PIP y la responsabilidad por daños a la propiedad, lea [requisitos mínimos del seguro de auto en Florida](/es/blog/florida-minimum-car-insurance-requirements).',
    },

    { type: 'h2', text: 'Cómo denunciar un posible fraude' },
    {
      type: 'ul',
      items: [
        '**Línea de fraude del DFS: 1-800-378-0445.** El FLHSMV y la División de Investigaciones Criminales del DFS indican este número para denunciar un posible fraude ([FLHSMV](' + S.hsmvEs + '); [DFS CID](' + S.cid + ')).',
        '**En línea:** FraudFreeFlorida.com, del DFS, sirve para denunciar fraudes ([FraudFreeFlorida](' + S.fff + ')).',
        '**Policía:** llame a la policía local, del condado o estatal, según el FLHSMV ([FLHSMV](' + S.hsmvEs + ')).',
        '**Su aseguradora y su agente** también deben conocer cualquier sospecha.',
      ],
    },
    {
      type: 'p',
      text: 'Si le ofrecen dinero por participar en un choque falso, fingir una lesión o presentar un reclamo falso, denúncielo ([folleto del DFS sobre fraude de PIP](' + S.pip + ')).',
    },

    { type: 'h2', text: 'Hable con un agente local' },
    {
      type: 'p',
      text: 'Información general, no asesoría legal. La cobertura depende de su póliza; consulte a un agente con licencia. M&K Agency está en 33550 S Dixie Hwy, Suite 102, Florida City, con horario de lunes a viernes de 9 a 6 y los sábados con cita. Vea nuestra [página de seguro de auto](/es/car-insurance-florida-city), [solicite una cotización](/es/quote) o llame al [(305) 859-3953](' +
        TEL +
        ').',
    },
  ],
  faq: [
    {
      q: '¿Provocar un accidente de auto es delito en Florida?',
      a: 'Sí. La sección 817.234(9) prohíbe organizar, planear o participar a sabiendas en un choque intencional, o crear documentación de un choque inexistente, para reclamos por lesiones o de PIP. Es un delito grave de segundo grado con una pena mínima de prisión de 2 años.',
    },
    {
      q: '¿Qué debo hacer en el lugar si creo que el choque fue provocado?',
      a: 'Póngase a salvo, intercambie información y muestre su seguro. El DFS recomienda fotografiar los daños, anotar cuántos pasajeros iban en el otro carro junto con sus datos y la placa, y asegurarse de que se llame a la policía y se haga un informe escrito.',
    },
    {
      q: 'Alguien que no conozco me llamó después de mi accidente. ¿Debo preocuparme?',
      a: 'Tenga cautela: el DFS recomienda cuidado con las llamadas después de un accidente, porque podrían ser un intento de fraude. Además, la ley restringe esa captación para reclamos por lesiones o de PIP durante los 60 días posteriores, salvo publicidad dirigida al público.',
    },
    {
      q: '¿Cómo denuncio un posible fraude de seguros en Florida?',
      a: 'Llame a la línea de fraude del DFS al 1-800-378-0445, denuncie en línea en FraudFreeFlorida.com o comuníquese con la policía local. Avise también a su aseguradora.',
    },
  ],
  sources: [
    { label: 'FLHSMV: Protéjase contra los choques provocados (en español)', url: S.hsmvEs },
    { label: 'DFS de Florida: folleto para consumidores de la Oficina de Fraude de Seguros (PDF, en inglés)', url: S.bro },
    { label: 'DFS de Florida: folleto sobre fraude de protección contra lesiones personales (PIP) (PDF, en inglés)', url: S.pip },
    { label: 'DFS de Florida: División de Investigaciones Criminales (en inglés)', url: S.cid },
    { label: 'DFS de Florida: FraudFreeFlorida (en inglés)', url: S.fff },
    { label: 'Estatutos de Florida, sección 817.234 (2026): reclamos de seguro falsos y fraudulentos (en inglés)', url: S.s817234 },
    { label: 'Estatutos de Florida, sección 316.062 (2026): deber de dar información y prestar ayuda (en inglés)', url: S.s316062 },
    { label: 'Estatutos de Florida, sección 316.066 (2026): informes escritos de choques (en inglés)', url: S.s316066 },
    { label: 'Estatutos de Florida, sección 627.736 (2026): beneficios de protección contra lesiones personales (en inglés)', url: S.s627736 },
  ],
};

const ru: PostTranslation = {
  title: 'Подстроенные ДТП и страховое мошенничество с автостраховкой во Флориде: тревожные признаки и что делать',
  metaTitle: 'Подстроенные ДТП и автомошенничество во Флориде | M&K Agency',
  description:
    'Подозреваете, что ДТП было подстроено? Что говорит закон Флориды, что зафиксировать на месте и как сообщить о возможном мошенничестве.',
  excerpt:
    'Во Флориде организация, планирование или сознательное участие в умышленном ДТП считается тяжким преступлением. Что зафиксировать на месте, какие последующие контакты требуют осторожности и куда сообщить о подозрении.',
  ogAlt:
    'Иллюстрация: два автомобиля после лёгкого лобового столкновения на улице во Флориде с пальмами, телефон фотографирует повреждения, планшет с бумагами и синий щит с галочкой',
  category: 'Автострахование',
  body: [
    {
      type: 'p',
      text: 'Большинство ДТП именно такие, какими выглядят: секунда невнимательности, резкое торможение, плохая погода. Но некоторые планируют заранее. Департамент безопасности дорожного движения и автотранспорта Флориды (FLHSMV) пишет, что, зная больше о схемах мошенничества с подстроенными ДТП, водители могут их избежать, и отмечает, что над этой проблемой вместе работают следователи штата по страховому мошенничеству, Национальное бюро по борьбе со страховыми преступлениями (NICB) и дорожный патруль Флориды ([FLHSMV](' +
        S.hsmv +
        ')). В этой статье — что говорит закон Флориды, что зафиксировать, если ДТП кажется подозрительным, и куда об этом сообщить.',
    },
    {
      type: 'callout',
      title: 'Коротко',
      text: 'Если вы попали в ДТП, прежде всего позаботьтесь о безопасности, обменяйтесь данными и зафиксируйте место происшествия: сфотографируйте повреждения, запишите, кто был в другой машине, и убедитесь, что вызвана полиция и составлен письменный отчёт. С осторожностью отнеситесь к тем, кто настойчиво направляет вас в незнакомую клинику, к незнакомому врачу или юристу, а также к неожиданным звонкам после аварии. О возможном мошенничестве можно сообщить на горячую линию Департамента финансовых услуг Флориды (DFS) по номеру **1-800-378-0445**.',
    },

    { type: 'h2', text: 'Что говорит закон Флориды о подстроенных ДТП' },
    {
      type: 'p',
      text: 'Раздел 817.234 Статутов Флориды посвящён ложным и мошенническим страховым требованиям. Пункт (9) запрещает «организовывать, планировать или сознательно участвовать в умышленном столкновении транспортных средств или в схеме по созданию документов о ДТП, которого не было» ради требований о возмещении вреда или выплат по покрытию защиты от травм (PIP). Нарушение считается фелонией второй степени, и осуждённому «назначается минимальный срок лишения свободы 2 года» ([s. 817.234](' +
        S.s817234 +
        ')).',
    },
    {
      type: 'p',
      text: 'Тот же раздел касается и ложных сведений: подача требования, если лицо знает, что оно содержит ложную, неполную или вводящую в заблуждение информацию о существенном факте, является страховым мошенничеством, а формы требований должны предупреждать, что сознательная подача ложных сведений — фелония третьей степени ([s. 817.234(1)](' +
        S.s817234 +
        ')). В брошюре DFS об автомошенничестве перечислены примеры: поддельная страховая карточка, ложное заявление на автостраховку, фиктивное ДТП или фиктивный отчёт о ДТП, требование по вымышленным травмам и внесение своего имени в отчёт о ДТП ([брошюра DFS о мошенничестве с PIP](' +
        S.pip +
        ')).',
    },

    { type: 'h2', text: 'Как может выглядеть автомошенничество' },
    {
      type: 'p',
      text: 'Брошюра DFS для потребителей о Бюро по борьбе со страховым мошенничеством описывает типичные схемы мошенничества с PIP так: «умышленно вызвать незначительное ДТП, а затем подать ложные требования через недобросовестную клинику», либо действовать вместе с врачом, который подаёт мошеннические требования за процедуры, которые никогда не проводились ([брошюра DFS о мошенничестве](' +
        S.bro +
        ')). В брошюре о PIP также упоминаются предложения денег за участие в фиктивной аварии, за имитацию травм, за визит в клинику, за подпись о лечении, которое вы не получали, или за внесение вашего имени в отчёт о ДТП; такие действия названы фелониями во Флориде ([брошюра DFS о мошенничестве с PIP](' +
        S.pip +
        ')).',
    },

    { type: 'h2', text: 'На месте ДТП: что зафиксировать' },
    {
      type: 'p',
      text: 'Закон Флориды уже устанавливает обязанности после ДТП. Водитель, попавший в ДТП с травмами, гибелью людей или повреждением автомобиля либо имущества, при котором кто-то находится, должен сообщить своё имя, адрес и регистрационный номер автомобиля, по требованию показать водительские права и оказать разумную помощь пострадавшим ([s. 316.062](' +
        S.s316062 +
        ')). Каждый участник должен предъявить сотруднику, расследующему ДТП, подтверждение страховки, и это фиксируется в отчёте ([s. 316.066](' +
        S.s316066 +
        ')). Его можно показать в телефоне; см. [электронное подтверждение автостраховки во Флориде](/ru/blog/electronic-proof-of-insurance-florida). Порядок действий после любого ДТП описан в статье [автострахование после ДТП](/ru/auto-insurance-after-accident-miami-dade); если другой водитель скрылся, см. [ДТП со скрывшимся водителем](/ru/blog/hit-and-run-car-accident-insurance-florida).',
    },
    {
      type: 'p',
      text: 'Помимо этих обязанностей, брошюра DFS советует водителям после аварии следующее ([брошюра DFS о мошенничестве](' + S.bro + ')):',
    },
    {
      type: 'ul',
      items: [
        '**Сфотографируйте повреждения** на телефон или другой фотоаппарат.',
        '**Запишите, сколько пассажиров было в другой машине**, а также имена, адреса, телефоны, номера водительских прав и номерной знак.',
        '**Убедитесь, что вызвана полиция, и получите письменный отчёт.**',
        '**Обращайте внимание на давление.** Если кто-то настойчиво направляет вас в незнакомую клинику, к незнакомому врачу, хиропрактику или юристу, или если вы считаете, что совершено преступление, позвоните на горячую линию DFS по борьбе с мошенничеством: 1-800-378-0445.',
      ],
    },

    { type: 'h2', text: 'После ДТП: звонки, клиники и документы' },
    {
      type: 'p',
      text: 'Советы DFS для потребителей рекомендуют быть осторожными «при получении звонков после аварии», поскольку это может быть попыткой мошенничества, а также при подписании пустых бланков страховых требований ([брошюра DFS о мошенничестве](' +
        S.bro +
        ')). Закон Флориды также ограничивает поиск клиентов среди участников ДТП. Если есть намерение обмануть, предложение услуг лицу, попавшему в ДТП, с целью ведения требований о возмещении вреда или выплат PIP является фелонией второй степени с минимальным сроком 2 года. Отдельно в течение 60 дней после аварии запрещено предлагать такие услуги любым способом, кроме рекламы, обращённой к широкой публике ([s. 817.234(8)](' +
        S.s817234 +
        ')).',
    },
    {
      type: 'ul',
      items: [
        'Не подписывайте пустые бланки и документы, которые вы не прочитали.',
        'Не соглашайтесь быть указанным как пассажир или свидетель ДТП, в котором вы не участвовали.',
        'Выбирайте врача сами. Если незнакомый человек направляет вас в конкретную клинику или к конкретному юристу, не спешите и задайте вопросы.',
        'Храните копии всего, что подписываете, и ведите журнал звонков, имён и дат.',
        'Сообщите своей страховой компании, если что-то в ДТП или в последующих контактах кажется странным.',
      ],
    },

    { type: 'h2', text: 'Медицинская помощь и правило 14 дней для PIP' },
    {
      type: 'p',
      text: 'Медицинские выплаты PIP во Флориде возмещают 80 процентов разумных расходов на необходимую по медицинским показаниям помощь, если пострадавший получил первичные услуги и помощь в течение 14 дней после аварии ([s. 627.736](' +
        S.s627736 +
        ')). Своевременный осмотр важен для здоровья и для вашего требования, и это не мешает внимательно относиться к тому, кто эту помощь оказывает. Если вы пострадали, обратитесь за подходящей медицинской помощью и сохраняйте записи о каждом визите. О том, что покрывают и чего не покрывают PIP и ответственность за ущерб имуществу, читайте в статье [минимальные требования к автостраховке во Флориде](/ru/blog/florida-minimum-car-insurance-requirements).',
    },

    { type: 'h2', text: 'Как сообщить о возможном мошенничестве' },
    {
      type: 'ul',
      items: [
        '**Горячая линия DFS по борьбе с мошенничеством: 1-800-378-0445.** FLHSMV указывает этот номер на случай подозрения в мошенничестве, а Отдел уголовных расследований DFS — для сообщения о возможном мошенничестве или проверки уже поданного сообщения ([FLHSMV](' + S.hsmv + '); [DFS CID](' + S.cid + ')).',
        '**Онлайн:** DFS ведёт сайт FraudFreeFlorida.com, который называет единым местом для сообщений о мошенничестве ([FraudFreeFlorida](' + S.fff + ')).',
        '**Полиция:** FLHSMV советует обращаться в местную полицию, полицию округа или полицию штата и перечисляет способы передать информацию в NICB ([FLHSMV](' + S.hsmv + ')).',
        '**Ваша страховая компания и ваш агент** тоже должны знать о любых подозрениях, чтобы это попало в материалы по требованию.',
      ],
    },
    {
      type: 'p',
      text: 'Если вам предлагают деньги за участие в фиктивном ДТП, имитацию травмы или подачу ложного требования, совет брошюры DFS прямой: сообщите об этом ([брошюра DFS о мошенничестве с PIP](' + S.pip + ')).',
    },

    { type: 'h2', text: 'Обсудите ситуацию с местным агентом' },
    {
      type: 'p',
      text: 'Это общая информация, а не юридическая консультация. Покрытие зависит от вашего полиса, поэтому обсудите свою ситуацию с лицензированным агентом. M&K Agency находится по адресу 33550 S Dixie Hwy, Suite 102, Florida City; мы работаем с понедельника по пятницу с 9 до 6, в субботу — по договорённости. Посмотрите нашу [страницу автострахования](/ru/car-insurance-florida-city), [запросите расчёт](/ru/quote) или позвоните по телефону [(305) 859-3953](' +
        TEL +
        '). Мы говорим по-русски: [русскоязычный страховой агент](/ru/russian-speaking-insurance-agent-miami).',
    },
  ],
  faq: [
    {
      q: 'Является ли подстроенное ДТП преступлением во Флориде?',
      a: 'Да. Пункт 817.234(9) Статутов Флориды запрещает организовывать, планировать или сознательно участвовать в умышленном ДТП либо в схеме по созданию документов о ДТП, которого не было, ради требований о возмещении вреда или выплат PIP. Это фелония второй степени с минимальным сроком лишения свободы 2 года.',
    },
    {
      q: 'Что делать на месте, если я думаю, что ДТП было подстроено?',
      a: 'Позаботьтесь о безопасности, обменяйтесь данными и покажите подтверждение страховки. DFS Флориды советует сфотографировать повреждения, записать, сколько пассажиров было в другой машине, их данные и номерной знак, а также убедиться, что вызвана полиция и составлен письменный отчёт.',
    },
    {
      q: 'Мне позвонил незнакомый человек после аварии. Стоит ли беспокоиться?',
      a: 'Будьте осторожны. Советы DFS для потребителей рекомендуют осторожность при звонках после аварии, потому что это может быть попыткой мошенничества. Закон Флориды также ограничивает предложение услуг участникам ДТП для требований о возмещении вреда или выплат PIP в течение 60 дней после аварии, кроме рекламы, обращённой к широкой публике.',
    },
    {
      q: 'Как сообщить о возможном страховом мошенничестве во Флориде?',
      a: 'Позвоните на горячую линию DFS по борьбе с мошенничеством 1-800-378-0445, сообщите онлайн на FraudFreeFlorida.com или обратитесь в местную полицию. Сообщите также своей страховой компании.',
    },
  ],
  sources: [
    { label: 'FLHSMV: как защититься от подстроенных ДТП (на английском)', url: S.hsmv },
    { label: 'DFS Флориды: брошюра для потребителей Бюро по борьбе со страховым мошенничеством (PDF, на английском)', url: S.bro },
    { label: 'DFS Флориды: брошюра о мошенничестве с покрытием PIP (PDF, на английском)', url: S.pip },
    { label: 'DFS Флориды: Отдел уголовных расследований (на английском)', url: S.cid },
    { label: 'DFS Флориды: FraudFreeFlorida (на английском)', url: S.fff },
    { label: 'Статуты Флориды, раздел 817.234 (2026): ложные и мошеннические страховые требования (на английском)', url: S.s817234 },
    { label: 'Статуты Флориды, раздел 316.062 (2026): обязанность сообщить данные и оказать помощь (на английском)', url: S.s316062 },
    { label: 'Статуты Флориды, раздел 316.066 (2026): письменные отчёты о ДТП (на английском)', url: S.s316066 },
    { label: 'Статуты Флориды, раздел 627.736 (2026): выплаты по покрытию защиты от травм (на английском)', url: S.s627736 },
  ],
};

export const post: BlogPost = {
  slug: 'staged-car-accidents-insurance-fraud-florida',
  datePublished: '2026-12-22',
  translations: { en, es, ru },
};
