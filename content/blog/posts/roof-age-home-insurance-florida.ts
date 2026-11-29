import type { BlogPost, PostTranslation } from '../types';

// Refreshed 2026-11-29 (ET): documentation refresh (roof-age proof, wind mitigation form, FORTIFIED 15-year
// shingle limit). Facts re-checked that day against official sources (raw text in /workspace/roofage2/raw/):
// - 2026 Florida Statutes on Online Sunshine (leg.state.fl.us): s. 627.7011(5)(b)-(e), (6)(b)-(c) (roof-age
//   rule, authorized inspector at the homeowner's expense, 5 years of useful life, how roof age is counted,
//   policies issued/renewed on or after July 1, 2022, not mobile home policies, other lawful reasons).
// - IBHS FORTIFIED Technical Bulletin FH 2026-03 (first release Sept. 29, 2026) + IBHS FAQ on FH 2026-03 +
//   fortifiedhome.org/designations: 5-year term; 15-year eligibility for asphalt-shingle Roof/Silver/Gold homes
//   for applications submitted on/after Jan. 1, 2027 (new roof / documented existing roof / unknown date = one
//   term up to 5 years); earlier terms not shortened; not a service-life or replacement rule; replacing the
//   shingle areas can restart eligibility; no similar time limit for metal or tile; certificate is issued to
//   the property, shows FORTIFIED ID, level and expiration; only IBHS-issued certificates count.
// - OIR-B1-1802 (Rev. 04/26), adopted by Rule 69O-170.0155, F.A.C.: question 4 roof covering (permit
//   application date OR FBC/MDC product approval AND year of installation/replacement, or "no information");
//   4.2 answer A (permit application on/after 3/1/02); documentation must accompany; a FORTIFIED certificate may
//   validate questions 4-6 and 8-9.
// - OIR Wind Mitigation Resources page (revised form effective April 1, 2026; valid up to five years).
// - Citizens bulletin 3/19/2026 (Rev. 01/12 still accepted if completed within five years before
//   April 1, 2026 and no structural changes).
// - Citizens Answer ID 2513 (updated 3/17/2026) and 2871 (updated 3/19/2026).
// No private insurers named; no cost or marketing claims.

const URL = {
  s7011: 'https://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=0600-0699/0627/Sections/0627.7011.html',
  ibhsTb: 'https://fortifiedhome.org/wp-content/uploads/FH-2026-03-Redesignation-Eligibility-1.pdf',
  ibhsFaq: 'https://fortifiedhome.org/wp-content/uploads/FH-2026-03-FAQ.pdf',
  ibhsDes: 'https://fortifiedhome.org/designations/',
  oir1802: 'https://floir.gov/docs-sf/property-casualty-libraries/product-review/all-forms/form-oir-1802-adopted-version-(no-watermark).pdf',
  oirWind: 'https://www.floir.gov/consumers/wind-mitigation-resources',
  citForm: 'https://www.citizensfla.com/-/20260319-uniform-mitigation-verification-inspection-form-changes',
  cit2513: 'https://securesupport.citizensfla.com/app/answers/detail/a_id/2513',
  cit2871: 'https://securesupport.citizensfla.com/app/answers/detail/a_id/2871',
};

const en: PostTranslation = {
  title: 'Roof Age and FORTIFIED Documentation in Florida: What Proves Your Roof’s Age',
  metaTitle: 'Florida Roof Age and FORTIFIED Documents | M&K Agency',
  description:
    'Which papers prove your roof’s age in Florida: permits, the OIR-B1-1802 wind mitigation form and FORTIFIED certificates, plus the 2027 shingle limit.',
  ogAlt:
    'Illustration of a Florida house with a shingle roof, a folder of roof documents, a calendar and a blue shield with a check mark',
  excerpt:
    'Roof age comes up at every renewal. Which documents show when your roof was installed, what the wind mitigation form records, and what the FORTIFIED 15-year shingle limit from Jan. 1, 2027 means.',
  category: 'Homeowners insurance',
  body: [
    {
      type: 'p',
      text: 'If you own a home in Florida City or Homestead, roof age comes up at application and at every renewal. Florida’s roof-age rule has not changed this year, but the paperwork around it has: the state wind mitigation form was revised in April 2026, and on January 1, 2027 the FORTIFIED program starts a 15-year limit for homes with asphalt shingle roofs. Here is what proves your roof’s age for your [homeowners policy](/en/homeowners-insurance-florida-city).',
    },
    {
      type: 'callout',
      title: 'The short answer',
      text: 'Florida law counts roof age from the last **full** roof replacement. Keep the roofing permit, the paid contract and a current wind mitigation report (Form OIR-B1-1802). If your home is FORTIFIED with asphalt shingles, check your certificate: from **Jan. 1, 2027**, IBHS will not extend that designation past **15 years**. The limit covers the designation only; it is not a rule that the roof must be replaced.',
    },
    { type: 'h2', text: 'How Florida law counts roof age' },
    {
      type: 'p',
      text: 'Under [s. 627.7011(5)(d)](' + URL.s7011 + '), Florida Statutes, roof age runs from the last date on which 100 percent of the roof’s surface was built or replaced under the building code in effect at the time. If the roof was replaced in stages, the clock starts at the first partial replacement in the series that eventually covered the whole roof.',
    },
    {
      type: 'ul',
      items: [
        '**Roof under 15 years:** an insurer may not refuse to issue or renew a homeowners policy solely because of the roof’s age (s. 627.7011(5)(b)).',
        '**Roof 15 years or older:** before requiring replacement, the insurer must let you have the roof inspected by an authorized inspector, at your expense. If the report shows at least 5 years of useful life remaining, age alone can’t be the reason for a refusal (s. 627.7011(5)(c)).',
      ],
    },
    {
      type: 'p',
      text: 'The rule covers homeowners policies issued or renewed on or after July 1, 2022, but not mobile home policies, and insurers can still decline for other lawful reasons (s. 627.7011(6)). Without proof, the roof’s real age is hard to show.',
    },
    { type: 'h2', text: 'Documents that show when your roof was installed' },
    {
      type: 'ul',
      items: [
        '**Roofing permit and final inspection.** The permit application date and final approval are the strongest proof. Your city or county building department keeps permit records if you lost your copy.',
        '**Paid contract and final invoice,** showing the address, full or partial replacement and the completion date.',
        '**Product approval numbers** for the roof covering (Florida Building Code or Miami-Dade), often listed on the permit or contract.',
        '**Photos** of each roof slope after the job and before each renewal.',
        '**A current wind mitigation report** and, if you have one, **a FORTIFIED certificate**.',
      ],
    },
    { type: 'h2', text: 'What the wind mitigation form records about your roof' },
    {
      type: 'p',
      text: 'The Florida Office of Insurance Regulation revised the Uniform Mitigation Verification Inspection Form, [OIR-B1-1802](' + URL.oir1802 + '), effective April 1, 2026. Question 4 lists every roof covering on the home, from shingle to tile and metal, with its permit application date, or its product approval number and the year of installation or replacement. If none of that can be verified, the inspector checks “no information provided for compliance.” A roofing permit application dated on or after March 1, 2002 is one way to show the covering meets the Florida Building Code.',
    },
    {
      type: 'p',
      text: 'At least one photo or document must back up each feature marked in questions 2 through 9. [OIR](' + URL.oirWind + ') says the form is valid for up to five years if the structure has no material changes, so get a new one after a reroof. [Citizens](' + URL.citForm + ') still accepts the older Rev. 01/12 form if it was completed within five years before April 1, 2026 and the home has not changed. More in our [wind mitigation guide](/en/blog/wind-mitigation-inspection-florida).',
    },
    { type: 'h2', text: 'FORTIFIED shingle roofs: the 15-year limit from Jan. 1, 2027' },
    {
      type: 'p',
      text: 'FORTIFIED is a voluntary construction and re-roofing program of the Insurance Institute for Business & Home Safety (IBHS), not a state law. A [designation](' + URL.ibhsDes + ') is generally valid for five years and then renewed through re-designation. The certificate is issued to the property, not the owner, and shows a FORTIFIED ID number, the level and the expiration date.',
    },
    {
      type: 'p',
      text: 'IBHS [Technical Bulletin FH 2026-03](' + URL.ibhsTb + ') (Sept. 29, 2026) sets a limit for Roof, Silver and Gold homes when any required roof area has asphalt shingles, for applications submitted on or after January 1, 2027:',
    },
    {
      type: 'ul',
      items: [
        '**Shingles installed for the initial designation:** up to 15 years from that designation date (usually the first term plus two re-designations).',
        '**Existing shingle roof with a documented installation date:** up to 15 years from that date.',
        '**Existing shingle roof with an unknown date:** one term of up to five years, and no re-designation until the shingles are replaced.',
      ],
    },
    {
      type: 'p',
      text: 'Designations issued before 2027 keep their expiration dates; a late or early re-designation may be shorter than five years to stay within the limit. Per the [IBHS FAQ](' + URL.ibhsFaq + '), the limit does not set shingle service life or mean the roof must be replaced at 15 years, and the FORTIFIED upgrades keep protecting the home. Replacing the shingle areas to current requirements can start a new eligibility period. There is currently no similar time limit for metal or tile.',
    },
    {
      type: 'p',
      text: 'A valid certificate can support the roof and opening protection answers on the wind mitigation form. Only certificates issued by IBHS count. Other Jan. 1, 2027 dates are in our [2027 changes roundup](/en/blog/florida-insurance-changes-january-2027).',
    },
    { type: 'h2', text: 'Roofs 15 years or older and Citizens' },
    {
      type: 'p',
      text: 'If your roof is 15 or older, ask which inspectors the insurer accepts and make sure the report states remaining useful life in years. **Citizens Property Insurance Corporation** has its own limits: per its [FAQ updated March 17, 2026](' + URL.cit2513 + '), it requires proof of a full replacement for shingle and other roofs over 25 years old, tile, slate, clay, concrete or metal roofs over 50 years, and mobile home roofs over 25 years, unless documentation shows at least five years of remaining useful life. Citizens calls that a [trained professional’s estimate](' + URL.cit2871 + '). Weighing a take-out offer? See our [Citizens take-out guide](/en/blog/citizens-takeout-offer).',
    },
    { type: 'h2', text: 'Your roof folder checklist' },
    {
      type: 'ol',
      items: [
        'Get a copy of the final roofing permit if you don’t have one, and keep it with the contract and invoice.',
        'Order a new wind mitigation report after any reroof or when yours is near five years old.',
        'If your home is FORTIFIED, note the certificate’s expiration date and the shingle installation date.',
        'Photograph each slope and fix leaks before renewal. Planning upgrades? Read about [My Safe Florida Home](/en/blog/my-safe-florida-home-2026), then review the folder with your agent before your [year-end renewal](/en/blog/year-end-homeowners-renewal-checklist-florida).',
      ],
    },
    { type: 'h2', text: 'Talk with M&K Agency' },
    {
      type: 'p',
      text: 'M&K Agency is at 33550 S Dixie Hwy Ste 102, Florida City, FL 33034, open Monday to Friday 9 a.m. to 6 p.m. and Saturday by appointment. Bring your roof folder and we’ll review it with you in English, Spanish or Russian. Coverage and eligibility depend on the policy and each insurer’s underwriting, so talk with a licensed agent about your situation. [Request a quote](/en/quote) or call **(305) 859-3953**.',
    },
  ],
  faq: [
    {
      q: 'Does the FORTIFIED 15-year limit mean my shingle roof must be replaced at 15 years?',
      a: 'No. IBHS says the limit applies only to FORTIFIED designation eligibility and does not set shingle service life or require replacement at a particular age. Florida’s roof-age rule in s. 627.7011(5) is a separate state law.',
    },
    {
      q: 'I don’t know when my shingle roof was installed. What can I do?',
      a: 'Check permit records and any contractor paperwork from the purchase. Without a documented date, the wind mitigation inspector may mark “no information,” and an existing-roof FORTIFIED designation is limited to one term of up to five years.',
    },
    {
      q: 'Is a wind mitigation report the same as a FORTIFIED certificate?',
      a: 'No. Form OIR-B1-1802 is a state form a qualified inspector completes to record wind-resistant features. A FORTIFIED certificate is issued by IBHS after its own evaluation, and a valid one can support several answers on the form.',
    },
  ],
  sources: [
    { label: 'Florida Statutes s. 627.7011 (2026): roof age, authorized inspector, how roof age is counted (subsections 5 and 6)', url: URL.s7011 },
    { label: 'IBHS: FORTIFIED Technical Bulletin FH 2026-03, re-designation eligibility for asphalt shingle roofs (Sept. 29, 2026)', url: URL.ibhsTb },
    { label: 'IBHS: FAQ on Technical Bulletin FH 2026-03', url: URL.ibhsFaq },
    { label: 'IBHS FORTIFIED: designations and re-designation', url: URL.ibhsDes },
    { label: 'Florida Office of Insurance Regulation: Form OIR-B1-1802 (Rev. 04/26), Uniform Mitigation Verification Inspection Form', url: URL.oir1802 },
    { label: 'Florida Office of Insurance Regulation: Wind Mitigation Resources', url: URL.oirWind },
    { label: 'Citizens Property Insurance: Uniform Mitigation Verification Inspection Form changes (Mar. 19, 2026)', url: URL.citForm },
    { label: 'Citizens Property Insurance: roof age requirements for personal residential policies (Answer ID 2513, updated Mar. 17, 2026)', url: URL.cit2513 },
    { label: 'Citizens Property Insurance: how the remaining useful life of a roof is determined (Answer ID 2871)', url: URL.cit2871 },
  ],
};

const es: PostTranslation = {
  title: 'Edad del techo y documentos FORTIFIED en Florida: qué papeles prueban la edad de su techo',
  metaTitle: 'Edad del techo y documentos FORTIFIED en Florida | M&K Agency',
  description:
    'Qué papeles prueban la edad de su techo en Florida: permisos, el formulario OIR-B1-1802 y el certificado FORTIFIED, más el límite de 2027 para tejas asfálticas.',
  ogAlt:
    'Ilustración de una casa de Florida con techo de tejas asfálticas, una carpeta de documentos del techo, un calendario y un escudo azul con una marca de verificación',
  excerpt:
    'La edad del techo sale en cada renovación. Qué documentos prueban cuándo se instaló, qué anota el formulario de mitigación de viento y qué significa el límite FORTIFIED de 15 años desde el 1 de enero de 2027.',
  category: 'Seguro de casa',
  body: [
    {
      type: 'p',
      text: 'Si tiene casa en Florida City o Homestead, le preguntarán la edad del techo al pedir el seguro y en cada renovación. La regla no cambió este año, pero sí los papeles: el formulario estatal de mitigación de viento se actualizó en abril de 2026 y, desde el 1 de enero de 2027, el programa FORTIFIED aplica un límite de 15 años a las casas con tejas asfálticas. Veamos qué prueba la edad del techo para su [póliza de casa](/es/homeowners-insurance-florida-city).',
    },
    {
      type: 'callout',
      title: 'En resumen',
      text: 'La ley de Florida cuenta la edad del techo desde el último reemplazo **completo**. Guarde el permiso, el contrato y un informe de mitigación vigente (OIR-B1-1802). Si su casa es FORTIFIED con tejas asfálticas, revise el certificado: desde el **1 de enero de 2027**, IBHS no extenderá esa designación más allá de **15 años**. El límite se refiere solo a la designación; no obliga a cambiar el techo.',
    },
    { type: 'h2', text: 'Cómo cuenta la ley de Florida la edad del techo' },
    {
      type: 'p',
      text: 'Según la [sección 627.7011(5)(d)](' + URL.s7011 + ') de los Estatutos de Florida, la edad se cuenta desde la última fecha en que se construyó o reemplazó el 100 % del techo conforme al código vigente en ese momento. Si se cambió por partes, cuenta desde el primer reemplazo parcial de la serie que cubrió todo el techo.',
    },
    {
      type: 'ul',
      items: [
        '**Menos de 15 años:** la aseguradora no puede negarse a emitir o renovar la póliza solo por la edad del techo (s. 627.7011(5)(b)).',
        '**15 años o más:** antes de exigir el reemplazo, debe permitirle una inspección por un inspector autorizado, a su cargo. Si el informe muestra al menos 5 años de vida útil restante, la edad sola no justifica un rechazo (s. 627.7011(5)(c)).',
      ],
    },
    {
      type: 'p',
      text: 'Rige para pólizas emitidas o renovadas desde el 1 de julio de 2022, no para casas móviles, y no impide rechazos por otros motivos legales (s. 627.7011(6)). Sin pruebas, es difícil demostrar la edad real del techo.',
    },
    { type: 'h2', text: 'Documentos que prueban cuándo se instaló el techo' },
    {
      type: 'ul',
      items: [
        '**Permiso de techo e inspección final:** la mejor prueba. Si perdió su copia, el departamento de construcción de su ciudad o condado guarda el registro.',
        '**Contrato pagado y factura final,** con la dirección, el alcance (total o parcial) y la fecha de terminación.',
        '**Números de aprobación del producto** (Florida o Miami-Dade), que suelen figurar en el permiso o el contrato.',
        '**Fotos** del techo al terminar la obra y antes de renovar.',
        '**Un informe de mitigación de viento vigente** y, si lo tiene, **el certificado FORTIFIED**.',
      ],
    },
    { type: 'h2', text: 'Qué anota el formulario de mitigación de viento sobre el techo' },
    {
      type: 'p',
      text: 'La Oficina de Regulación de Seguros de Florida (OIR) actualizó el formulario [OIR-B1-1802](' + URL.oir1802 + ') con vigencia desde el 1 de abril de 2026. La pregunta 4 recoge cada cubierta del techo con la fecha de solicitud del permiso, o con el número de aprobación del producto y el año de instalación o reemplazo. Si nada se puede verificar, el inspector marca “sin información para comprobar el cumplimiento”. Un permiso solicitado desde el 1 de marzo de 2002 es una forma de mostrar que la cubierta cumple el código de Florida.',
    },
    {
      type: 'p',
      text: 'Cada característica marcada en las preguntas 2 a 9 necesita una foto o documento. Según la [OIR](' + URL.oirWind + '), el formulario vale hasta cinco años si la casa no tiene cambios importantes, así que pida uno nuevo después de cambiar el techo. [Citizens](' + URL.citForm + ') sigue aceptando la versión anterior (Rev. 01/12) si se hizo dentro de los cinco años previos al 1 de abril de 2026 y la casa no cambió. Más en nuestra [guía de mitigación de viento](/es/blog/wind-mitigation-inspection-florida).',
    },
    { type: 'h2', text: 'Techos FORTIFIED de tejas asfálticas: el límite de 15 años desde 2027' },
    {
      type: 'p',
      text: 'FORTIFIED es un programa voluntario de construcción y reemplazo de techos del Insurance Institute for Business & Home Safety (IBHS), no una ley estatal. La [designación](' + URL.ibhsDes + ') suele valer cinco años y luego se renueva. El certificado es de la propiedad e indica el nivel y la fecha de vencimiento.',
    },
    {
      type: 'p',
      text: 'El [boletín técnico FH 2026-03](' + URL.ibhsTb + ') de IBHS (29 de septiembre de 2026) fija un límite para las casas Roof, Silver y Gold cuando alguna parte requerida del techo tiene tejas asfálticas, en solicitudes presentadas desde el 1 de enero de 2027:',
    },
    {
      type: 'ul',
      items: [
        '**Tejas instaladas para la primera designación:** hasta 15 años desde esa fecha (normalmente el primer plazo y dos renovaciones).',
        '**Techo existente con fecha de instalación documentada:** hasta 15 años desde esa fecha.',
        '**Techo existente sin fecha conocida:** un solo plazo de hasta cinco años y ninguna renovación hasta cambiar las tejas.',
      ],
    },
    {
      type: 'p',
      text: 'Las designaciones emitidas antes de 2027 conservan su vencimiento; una renovación tardía o anticipada puede ser más corta para no pasar del límite. Según las [preguntas frecuentes de IBHS](' + URL.ibhsFaq + '), el límite no fija la vida útil de las tejas ni obliga a cambiar el techo, y las mejoras FORTIFIED siguen protegiendo la casa. Cambiar las tejas según los requisitos actuales puede abrir un nuevo período. No hay un límite parecido para techos de metal o de teja de barro o concreto.',
    },
    {
      type: 'p',
      text: 'Un certificado válido puede respaldar las respuestas sobre el techo y la protección de aberturas en el formulario de mitigación. Solo cuentan los certificados emitidos por IBHS. Otras fechas del 1 de enero de 2027 están en nuestro [resumen de cambios de 2027](/es/blog/florida-insurance-changes-january-2027).',
    },
    { type: 'h2', text: 'Techos de 15 años o más y Citizens' },
    {
      type: 'p',
      text: 'Si su techo tiene 15 años o más, pregunte qué inspectores acepta la aseguradora y pida que el informe indique la vida útil restante en años. **Citizens Property Insurance Corporation** tiene sus propios límites: según su [respuesta actualizada el 17 de marzo de 2026](' + URL.cit2513 + '), pide prueba de reemplazo completo si el techo de tejas asfálticas u otro material tiene más de 25 años, si el de teja, pizarra, barro, concreto o metal tiene más de 50, o si el de una casa móvil pasa de 25, salvo que se documenten al menos cinco años de vida útil restante. Citizens la define como la [estimación de un profesional capacitado](' + URL.cit2871 + '). Si recibió una oferta de take-out, lea nuestra [guía](/es/blog/citizens-takeout-offer).',
    },
    { type: 'h2', text: 'Su carpeta del techo, paso a paso' },
    {
      type: 'ol',
      items: [
        'Consiga copia del permiso final y guárdela con el contrato y la factura.',
        'Pida un informe de mitigación nuevo tras cambiar el techo o cuando el suyo se acerque a los cinco años.',
        'Si su casa es FORTIFIED, anote el vencimiento del certificado y la fecha de las tejas.',
        'Fotografíe el techo y repare filtraciones antes de renovar. Si planea mejoras, vea [My Safe Florida Home](/es/blog/my-safe-florida-home-2026), y revise la carpeta con su agente antes de la [renovación de fin de año](/es/blog/year-end-homeowners-renewal-checklist-florida).',
      ],
    },
    { type: 'h2', text: 'Hable con M&K Agency' },
    {
      type: 'p',
      text: 'M&K Agency está en 33550 S Dixie Hwy Ste 102, Florida City, FL 33034, de lunes a viernes de 9 a.m. a 6 p.m. y los sábados con cita. Traiga su carpeta y la revisamos juntos en español, inglés o ruso. La cobertura y la elegibilidad dependen de la póliza y de cada aseguradora; consulte su caso con un agente con licencia. [Pida una cotización](/es/quote) o llame al **(305) 859-3953**.',
    },
  ],
  faq: [
    {
      q: '¿El límite FORTIFIED de 15 años significa que debo cambiar mi techo de tejas asfálticas a los 15 años?',
      a: 'No. Según IBHS, el límite afecta solo a la designación FORTIFIED; no fija la vida útil de las tejas ni exige cambiarlas a cierta edad. La sección 627.7011(5) es una ley estatal aparte.',
    },
    {
      q: 'No sé cuándo se instaló mi techo de tejas asfálticas. ¿Qué hago?',
      a: 'Revise el registro de permisos y los papeles del contratista que recibió al comprar. Sin fecha documentada, el inspector puede marcar “sin información” y una designación FORTIFIED de techo existente se limita a un plazo de hasta cinco años.',
    },
    {
      q: '¿El informe de mitigación de viento es lo mismo que un certificado FORTIFIED?',
      a: 'No. El OIR-B1-1802 es un formulario estatal que llena un inspector calificado. El certificado FORTIFIED lo emite IBHS tras su propia evaluación, y uno válido puede respaldar varias respuestas del formulario.',
    },
  ],
  sources: [
    { label: 'Estatutos de Florida, s. 627.7011 (2026): edad del techo, inspector autorizado, cálculo de la edad (incisos 5 y 6)', url: URL.s7011 },
    { label: 'IBHS: boletín técnico FORTIFIED FH 2026-03 sobre techos de tejas asfálticas (29 de septiembre de 2026, en inglés)', url: URL.ibhsTb },
    { label: 'IBHS: preguntas frecuentes sobre el boletín FH 2026-03 (en inglés)', url: URL.ibhsFaq },
    { label: 'IBHS FORTIFIED: designaciones y renovación (en inglés)', url: URL.ibhsDes },
    { label: 'Oficina de Regulación de Seguros de Florida: formulario OIR-B1-1802 (Rev. 04/26)', url: URL.oir1802 },
    { label: 'Oficina de Regulación de Seguros de Florida: recursos de mitigación de viento (en inglés)', url: URL.oirWind },
    { label: 'Citizens Property Insurance: cambios en el formulario de verificación de mitigación (19 de marzo de 2026, en inglés)', url: URL.citForm },
    { label: 'Citizens Property Insurance: requisitos de edad del techo (Answer ID 2513, actualizado el 17 de marzo de 2026, en inglés)', url: URL.cit2513 },
    { label: 'Citizens Property Insurance: cómo se determina la vida útil restante del techo (Answer ID 2871, en inglés)', url: URL.cit2871 },
  ],
};

const ru: PostTranslation = {
  title: 'Возраст крыши и документы FORTIFIED во Флориде: чем подтвердить, сколько лет вашей крыше',
  metaTitle: 'Возраст крыши и документы FORTIFIED во Флориде | M&K Agency',
  description:
    'Какие бумаги подтверждают возраст крыши во Флориде: разрешение, форма OIR-B1-1802, сертификат FORTIFIED и лимит 15 лет для битумной черепицы с 2027 года.',
  ogAlt:
    'Иллюстрация: дом во Флориде с крышей из битумной черепицы, папка с документами на крышу, календарь и синий щит с галочкой',
  excerpt:
    'О возрасте крыши спрашивают при каждом продлении. Какие документы подтверждают дату установки, что записывают в форму ветровой митигации и что значит 15-летний лимит FORTIFIED с 1 января 2027 года.',
  category: 'Страхование дома',
  body: [
    {
      type: 'p',
      text: 'Если у вас дом во Флорида-Сити, Хомстеде или в другом городе Южной Флориды, о возрасте крыши спросят и при оформлении полиса, и при каждом продлении. Само правило в этом году не менялось, а вот документы вокруг него — да: в апреле 2026 года обновили государственную форму ветровой митигации, а с 1 января 2027 года программа FORTIFIED вводит 15-летний лимит для домов с битумной черепицей (asphalt shingles). Разберём, чем подтвердить возраст крыши для [страховки дома](/ru/homeowners-insurance-florida-city).',
    },
    {
      type: 'callout',
      title: 'Коротко',
      text: 'По закону Флориды возраст крыши считают с последней **полной** замены. Храните разрешение (permit), оплаченный договор и действующий отчёт о ветровой митигации (форма OIR-B1-1802). Если дом сертифицирован по FORTIFIED и покрыт битумной черепицей, проверьте сертификат: **с 1 января 2027 года** IBHS не будет продлевать такую сертификацию дольше **15 лет**. Лимит касается только статуса FORTIFIED и не обязывает менять крышу.',
    },
    { type: 'h2', text: 'Как закон Флориды считает возраст крыши' },
    {
      type: 'p',
      text: 'Согласно [ст. 627.7011(5)(d)](' + URL.s7011 + ') Законов Флориды, возраст крыши отсчитывают от последней даты, когда 100% её поверхности были построены или заменены по действовавшим тогда нормам. Если крышу меняли частями, отсчёт идёт от первой частичной замены в той серии работ, которая в итоге охватила всю крышу.',
    },
    {
      type: 'ul',
      items: [
        '**Крыше меньше 15 лет:** страховщик не вправе отказать в выдаче или продлении полиса homeowners только из-за её возраста (ст. 627.7011(5)(b)).',
        '**Крыше 15 лет и больше:** прежде чем требовать замену, страховщик обязан дать вам провести осмотр у уполномоченного инспектора за ваш счёт. Если в отчёте указано не менее 5 лет оставшегося срока службы, один лишь возраст не может быть причиной отказа (ст. 627.7011(5)(c)).',
      ],
    },
    {
      type: 'p',
      text: 'Правило действует для полисов homeowners, выданных или продлённых с 1 июля 2022 года, но не для мобильных домов, и страховщик может отказать по другим законным причинам (ст. 627.7011(6)). Без документов трудно доказать, сколько лет крыше на самом деле.',
    },
    { type: 'h2', text: 'Какие документы подтверждают дату установки крыши' },
    {
      type: 'ul',
      items: [
        '**Разрешение на кровельные работы и финальная инспекция.** Дата заявки на permit и итоговое одобрение — самое надёжное доказательство. Если копия потерялась, записи есть в строительном департаменте города или округа.',
        '**Оплаченный договор и итоговый счёт** с адресом, объёмом работ (полная или частичная замена) и датой окончания.',
        '**Номера сертификации материала** (Florida Building Code или Miami-Dade) — их обычно указывают в разрешении или договоре.',
        '**Фотографии** каждого ската после работ и перед каждым продлением.',
        '**Действующий отчёт о ветровой митигации** и, если есть, **сертификат FORTIFIED**.',
      ],
    },
    { type: 'h2', text: 'Что записывают о крыше в форму ветровой митигации' },
    {
      type: 'p',
      text: 'Управление по регулированию страхования Флориды (OIR) обновило форму [OIR-B1-1802](' + URL.oir1802 + '), новая редакция действует с 1 апреля 2026 года. В вопросе 4 инспектор перечисляет все покрытия крыши — от битумной черепицы до керамической и металла — с датой заявки на разрешение либо с номером сертификации материала и годом установки или замены. Если ничего подтвердить нельзя, он отмечает «нет информации для подтверждения соответствия». Заявка на кровельное разрешение, поданная 1 марта 2002 года или позже, — один из способов показать, что покрытие соответствует строительному кодексу Флориды.',
    },
    {
      type: 'p',
      text: 'Каждую отмеченную характеристику в вопросах 2–9 подтверждают хотя бы одним фото или документом. По данным [OIR](' + URL.oirWind + '), форма действительна до пяти лет, если в доме не было существенных изменений, так что после замены крыши закажите новую. [Citizens](' + URL.citForm + ') пока принимает и старую редакцию (Rev. 01/12), если её заполнили в течение пяти лет до 1 апреля 2026 года и дом не менялся. Подробнее — в нашем [гиде по ветровой митигации](/ru/blog/wind-mitigation-inspection-florida).',
    },
    { type: 'h2', text: 'FORTIFIED и битумная черепица: лимит 15 лет с 1 января 2027 года' },
    {
      type: 'p',
      text: 'FORTIFIED — добровольная программа строительства и перекрытия крыш от Insurance Institute for Business & Home Safety (IBHS), а не закон штата. [Сертификация](' + URL.ibhsDes + ') обычно действует пять лет, затем её продлевают. Сертификат выдают на дом, а не на владельца; в нём указаны номер FORTIFIED, уровень и срок действия.',
    },
    {
      type: 'p',
      text: '[Технический бюллетень IBHS FH 2026-03](' + URL.ibhsTb + ') (29 сентября 2026 года) вводит лимит для домов уровней Roof, Silver и Gold, если любая обязательная часть крыши покрыта битумной черепицей. Он применяется к заявкам, поданным с 1 января 2027 года:',
    },
    {
      type: 'ul',
      items: [
        '**Черепица уложена для первой сертификации:** не дольше 15 лет с этой даты (обычно первый срок и два продления).',
        '**Существующая крыша с подтверждённой датой установки:** не дольше 15 лет с этой даты.',
        '**Существующая крыша с неизвестной датой:** один срок до пяти лет и никаких продлений, пока черепицу не заменят.',
      ],
    },
    {
      type: 'p',
      text: 'Сертификаты, выданные до 2027 года, сохраняют свой срок; позднее или досрочное продление может оказаться короче пяти лет, чтобы уложиться в лимит. Как сказано в [ответах IBHS](' + URL.ibhsFaq + '), лимит не определяет срок службы черепицы и не означает, что крышу нужно менять в 15 лет, а улучшения FORTIFIED продолжают защищать дом. Замена черепицы по текущим требованиям может открыть новый период. Похожего лимита для металлических и черепичных (керамика, бетон) крыш сейчас нет.',
    },
    {
      type: 'p',
      text: 'Действующий сертификат FORTIFIED можно приложить к форме ветровой митигации в подтверждение ответов о крыше, креплении крыши к стенам и защите проёмов. Засчитываются только сертификаты, выданные IBHS; работы «как по FORTIFIED» сертификацией не являются. Другие изменения с 1 января 2027 года — в нашем [обзоре на 2027 год](/ru/blog/florida-insurance-changes-january-2027).',
    },
    { type: 'h2', text: 'Крыше 15 лет и больше: что учесть, в том числе с Citizens' },
    {
      type: 'p',
      text: 'Если крыше 15 лет или больше, до записи на осмотр узнайте, каких инспекторов принимает страховщик, и убедитесь, что в отчёте оставшийся срок службы указан в годах. У **Citizens Property Insurance Corporation** свои лимиты: по её [ответу, обновлённому 17 марта 2026 года](' + URL.cit2513 + '), подтверждение полной замены нужно для крыш из битумной черепицы и прочих материалов старше 25 лет, из керамической или бетонной черепицы, сланца и металла старше 50 лет, а у мобильных домов — старше 25 лет, если только документы не показывают, что крыше осталось не менее пяти лет службы. Citizens называет это [оценкой квалифицированного специалиста](' + URL.cit2871 + '). Получили предложение перейти из Citizens? Читайте наш [гид по take-out](/ru/blog/citizens-takeout-offer).',
    },
    { type: 'h2', text: 'Папка документов на крышу: чек-лист' },
    {
      type: 'ol',
      items: [
        'Получите копию финального разрешения на крышу, если её нет, и храните вместе с договором и счётом.',
        'Закажите новый отчёт о митигации после замены крыши или когда старому почти пять лет.',
        'Если дом сертифицирован по FORTIFIED, запишите срок действия сертификата и дату укладки черепицы.',
        'Перед продлением сфотографируйте каждый скат и устраните протечки. Планируете укрепление дома? Читайте о программе [My Safe Florida Home](/ru/blog/my-safe-florida-home-2026) и пройдитесь по папке с агентом до [продления в конце года](/ru/blog/year-end-homeowners-renewal-checklist-florida).',
      ],
    },
    { type: 'h2', text: 'Обращайтесь в M&K Agency' },
    {
      type: 'p',
      text: 'M&K Agency находится по адресу 33550 S Dixie Hwy Ste 102, Florida City, FL 33034; мы работаем с понедельника по пятницу с 9:00 до 18:00, в субботу — по записи. Приносите папку с документами на крышу — разберём её вместе на русском, английском или испанском. Подробнее о нас — на странице [русскоязычного страхового агента в Майами](/ru/russian-speaking-insurance-agent-miami). Покрытие и право на страховку зависят от полиса и правил андеррайтинга каждой компании, поэтому обсудите свою ситуацию с лицензированным агентом. [Запросите расчёт](/ru/quote) или позвоните по номеру **(305) 859-3953**.',
    },
  ],
  faq: [
    {
      q: 'Лимит FORTIFIED в 15 лет означает, что крышу из битумной черепицы нужно менять в 15 лет?',
      a: 'Нет. IBHS поясняет, что лимит касается только права на сертификацию FORTIFIED, не определяет срок службы черепицы и не требует замены в каком-то возрасте. Правило ст. 627.7011(5) о возрасте крыши — отдельный закон штата.',
    },
    {
      q: 'Я не знаю, когда уложили черепицу. Что делать?',
      a: 'Начните с архива разрешений в строительном департаменте и бумаг подрядчика, полученных при покупке дома. Без подтверждённой даты инспектор может отметить «нет информации», а сертификация FORTIFIED для существующей крыши ограничится одним сроком до пяти лет.',
    },
    {
      q: 'Отчёт о ветровой митигации и сертификат FORTIFIED — одно и то же?',
      a: 'Нет. OIR-B1-1802 — государственная форма, которую заполняет квалифицированный инспектор, чтобы зафиксировать ветрозащитные характеристики дома. Сертификат FORTIFIED выдаёт IBHS после собственной проверки, и действующий сертификат подтверждает ряд ответов в форме.',
    },
  ],
  sources: [
    { label: 'Законы Флориды, ст. 627.7011 (2026): возраст крыши, уполномоченный инспектор, расчёт возраста (п. 5 и 6; на английском)', url: URL.s7011 },
    { label: 'IBHS: технический бюллетень FORTIFIED FH 2026-03 о крышах из битумной черепицы (29 сентября 2026; на английском)', url: URL.ibhsTb },
    { label: 'IBHS: вопросы и ответы по бюллетеню FH 2026-03 (на английском)', url: URL.ibhsFaq },
    { label: 'IBHS FORTIFIED: сертификация и её продление (на английском)', url: URL.ibhsDes },
    { label: 'Управление по регулированию страхования Флориды (OIR): форма OIR-B1-1802 (Rev. 04/26; на английском)', url: URL.oir1802 },
    { label: 'OIR: материалы по ветровой митигации (на английском)', url: URL.oirWind },
    { label: 'Citizens Property Insurance: изменения формы проверки ветровой митигации (19 марта 2026; на английском)', url: URL.citForm },
    { label: 'Citizens Property Insurance: требования к возрасту крыши (Answer ID 2513, обновлено 17 марта 2026; на английском)', url: URL.cit2513 },
    { label: 'Citizens Property Insurance: как определяют оставшийся срок службы крыши (Answer ID 2871; на английском)', url: URL.cit2871 },
  ],
};

export const post: BlogPost = {
  slug: 'roof-age-home-insurance-florida',
  datePublished: '2026-10-06',
  dateModified: '2026-11-29',
  translations: { en, es, ru },
};
