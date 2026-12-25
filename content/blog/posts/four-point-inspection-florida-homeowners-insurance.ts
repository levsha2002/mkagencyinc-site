import type { BlogPost, PostTranslation } from '../types';

// New article 2026-12-25 (ET). Facts checked 2026-12-25 against official sources only:
// Citizens Property Insurance Corporation 4-Point Inspection Form (Insp4pt 03 25),
// Citizens form-update notice (03.20.25) and Citizens FAQ answers 2868 and 3251;
// F.S. 627.7011(5), 468.8311 and 468.8314 (2026, leg.state.fl.us);
// Florida DFS Homeowners Insurance Overview (inspections section);
// Florida Office of the Insurance Consumer Advocate four-point inspection guide;
// Florida DBPR home inspector FAQs.
// No private insurer is named. No premium or inspection cost figures. No coverage promises.
const LEG = 'https://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=';
const S = {
  citForm: 'https://www.citizensfla.com/documents/20702/48575/4-Point+Inspection+Form.pdf',
  citUpdate: 'https://www.citizensfla.com/-/20250320-roof-and-4-point-inspection-form-updates',
  citRoof: 'https://securesupport.citizensfla.com/app/answers/detail/a_id/2868/~/can-an-agent-submit-the-citizens-four-point-inspection-form-to-meet-the-roof',
  citAge: 'https://securesupport.citizensfla.com/app/answers/detail/a_id/3251',
  s6277011: LEG + '0600-0699/0627/Sections/0627.7011.html',
  s4688311: LEG + '0400-0499/0468/Sections/0468.8311.html',
  s4688314: LEG + '0400-0499/0468/Sections/0468.8314.html',
  dfsOverview: 'https://www.myfloridacfo.com/division/consumers/understanding-insurance/homeownersinsuranceoverview',
  icaGuide: 'https://myfloridacfo.com/docs-sf/insurance-consumer-advocate-libraries/ica-documents/four-point-inspection-guide.pdf',
  dbprFaq: 'https://www2.myfloridalicense.com/home-inspectors/faqs/',
  dbprVerify: 'https://www2.myfloridalicense.com/how-to-verify-a-license/',
};
const TEL = 'tel:+13058593953';

const en: PostTranslation = {
  title: 'Florida 4-Point Inspection for Homeowners Insurance: What Inspectors Check and How to Prepare',
  metaTitle: 'Florida 4-Point Inspection for Home Insurance | M&K Agency',
  description:
    'What a Florida 4-point inspection checks on the roof, electrical, plumbing and HVAC, who can sign it, which photos are required, and how to prepare your home.',
  excerpt:
    'Buying or renewing coverage on an older home in South Miami-Dade? Here is what a 4-point inspection looks at, who may complete it, and how to get your home ready.',
  ogAlt:
    'Flat illustration of a one-story Florida home with a tile roof, an inspector holding a clipboard, and four icons for the roof, electrical panel, plumbing and air conditioner',
  category: 'Homeowners insurance',
  body: [
    {
      type: 'p',
      text: 'If you are buying a home in Homestead or Florida City, or your homeowners policy is up for renewal, you may be asked for a 4-point inspection. The Florida Department of Financial Services (DFS) says that if an insurer requests a 4-point or specialized inspection and it is not provided, the insurer may refuse certain coverage or may refuse to insure the property ([DFS homeowners overview](' +
        S.dfsOverview +
        ')).',
    },
    {
      type: 'callout',
      title: 'In short',
      text: 'A 4-point inspection reviews four systems: the roof, electrical, plumbing and HVAC. A verifiable Florida-licensed professional signs it, with photos attached.',
    },

    { type: 'h2', text: 'What a 4-point inspection is, and what it is not' },
    {
      type: 'p',
      text: 'The Florida Office of the Insurance Consumer Advocate describes a four-point inspection as a specialized evaluation commonly required by homeowners insurance companies in Florida when issuing or renewing a policy. It focuses on roofing, electrical, plumbing, and HVAC (heating, ventilation and air conditioning), and assesses their condition and safety to help determine insurability ([Consumer Advocate guide](' +
        S.icaGuide +
        ')).',
    },
    {
      type: 'p',
      text: 'It is not a full home inspection, which under [s. 468.8311](' +
        S.s4688311 +
        ') also covers the structure, interior and exterior components, and site conditions. It is also different from a wind mitigation inspection, which documents wind mitigation features on the Uniform Mitigation Verification Inspection Form (OIR-B1-1802). See our [wind mitigation inspection guide](/en/blog/wind-mitigation-inspection-florida).',
    },

    { type: 'h2', text: 'What inspectors check in each of the four systems' },
    {
      type: 'p',
      text: 'The [Citizens Property Insurance Corporation 4-Point Inspection Form](' +
        S.citForm +
        ') (Insp4pt 03 25) shows the detail underwriting expects. Citizens says this specific form is not required, but any other report must include at least this level of detail. “Acceptable condition” means each system is working as intended with no visible hazards or deficiencies.',
    },
    { type: 'h3', text: 'Roof' },
    {
      type: 'p',
      text: 'The form asks for the covering material, roof age, remaining useful life and the date of the last update. It lists visible damage such as cracking, curling, excessive granule loss, exposed felt, missing or cracked tiles, soft decking and hail damage, and asks about leaks in the attic or on interior ceilings. With photos of each roof slope, this section can replace the separate Roof Inspection Form ([Citizens FAQ](' +
        S.citRoof +
        ')).',
    },
    { type: 'h3', text: 'Electrical' },
    {
      type: 'p',
      text: 'The inspector records whether each panel uses breakers or fuses and the total amperage. The form asks about cloth wiring, active knob and tube, and aluminum branch wiring, and lists hazards such as double taps, exposed wiring, tripping breakers, improper grounding and corrosion. If single-strand aluminum branch wiring was remediated, separate documentation certified by a licensed electrician is required ([Citizens form updates](' +
        S.citUpdate +
        ')).',
    },
    { type: 'h3', text: 'Plumbing' },
    {
      type: 'p',
      text: 'This section asks whether the water heater has a temperature pressure relief valve, whether there are signs of an active or prior leak, and where the water heater is located. Fixtures and appliance connections are rated satisfactory or unsatisfactory. Supplemental details cover the age of the supply and drain piping, whether it is original or re-piped, the pipe material, and the age of the water heater.',
    },
    { type: 'h3', text: 'HVAC' },
    {
      type: 'p',
      text: 'The HVAC section asks whether the home has central air and heat, whether the systems are in good working order, and the date of the last servicing. It also asks about a wood-burning stove or central gas fireplace and whether it was professionally installed, and about blockage or leakage at the condensate line or drain pan. The form asks for the system’s age and photos of the equipment, including the dated manufacturer’s plate.',
    },

    { type: 'h2', text: 'Who can complete and sign a 4-point inspection' },
    {
      type: 'p',
      text: 'Citizens states that all 4-Point Inspection Forms must be completed and signed by a verifiable Florida-licensed inspector, such as a general, residential or building contractor, a building code inspector, or a home inspector. A trade-specific licensed professional may sign only the section for their trade; an electrician, for example, may sign only the electrical section.',
    },
    {
      type: 'p',
      text: 'Home inspectors are licensed by the Florida Department of Business and Professional Regulation (DBPR). [Section 468.8314](' +
        S.s4688314 +
        ') provides that the department licenses applicants it certifies as qualified, and DBPR says a license has been required for home inspections since July 1, 2010 ([DBPR FAQs](' +
        S.dbprFaq +
        ')). Verify any inspector’s license on DBPR’s [license verification page](' +
        S.dbprVerify +
        ').',
    },

    { type: 'h2', text: 'Roof age: the 15-year rule in Florida law' },
    {
      type: 'p',
      text: 'Under [s. 627.7011(5)](' +
        S.s6277011 +
        '), an insurer may not refuse to issue or renew a homeowners policy on a residential structure with a roof less than 15 years old solely because of the roof’s age. For a roof at least 15 years old, the insurer must allow the homeowner to have a roof inspection by an authorized inspector, at the homeowner’s expense, before requiring replacement as a condition of issuing or renewing. The insurer may not refuse solely because of roof age if that inspection shows 5 years or more of useful life remaining.',
    },
    {
      type: 'p',
      text: 'An “authorized inspector” is approved by the insurer and may be a licensed home inspector, building code inspector, contractor, professional engineer or architect, among others. Roof age runs from the last date on which 100 percent of the roof surface was built or replaced. The rule applies to homeowners policies issued or renewed on or after July 1, 2022, and not to mobile home policies. See [roof age and home insurance in Florida](/en/blog/roof-age-home-insurance-florida).',
    },

    { type: 'h2', text: 'Photos and how recent the report must be' },
    {
      type: 'p',
      text: 'Photos must accompany each Citizens 4-Point Inspection Form: each side of the dwelling, each roof slope, the water heater including the relief valve, under-cabinet plumbing and drains, exposed valves, the main electrical panel with its interior door label, the electrical box with the panel off, and all noted hazards or deficiencies.',
    },
    {
      type: 'p',
      text: 'Citizens says a four-point report for new business must be dated within the last 12 months before the application is submitted, with shorter windows in some cases. Four-point inspections do not apply to tenant or condominium unit policies ([Citizens FAQ](' +
        S.citAge +
        ')). The Consumer Advocate guide notes that each company sets its own timeframe, so confirm it with your agent.',
    },

    { type: 'h2', text: 'How to prepare for a 4-point inspection' },
    {
      type: 'ol',
      items: [
        '**Ask first.** Confirm with your agent whether a 4-point inspection is needed, which form is accepted, and how recent it must be.',
        '**Check the license** of the Florida-licensed professional you hire.',
        '**Clear access** to the electrical panel, water heater, under-sink areas, HVAC equipment and attic.',
        '**Gather records,** such as permits and invoices for roof, electrical, plumbing or HVAC updates.',
        '**Fix known problems,** such as visible leaks, using licensed trades where required.',
        '**Review the report.** If hazards are noted, ask your agent what proof of repairs the insurer will want.',
      ],
    },
    {
      type: 'p',
      text: 'Depending on the findings, homeowners may need to complete repairs before an insurance company will issue a policy ([Consumer Advocate guide](' +
        S.icaGuide +
        ')). Review your policy again at renewal with our [year-end homeowners renewal checklist](/en/blog/year-end-homeowners-renewal-checklist-florida). This is general information, not legal advice.',
    },

    { type: 'h2', text: 'Talk with a local agent' },
    {
      type: 'p',
      text: 'Inspection and underwriting requirements depend on the insurer and the policy. M&K Agency Inc, at 33550 S Dixie Hwy Ste 102, Florida City, FL 33034, can help you understand what is being requested. Visit our [homeowners insurance page](/en/homeowners-insurance-florida-city), call [(305) 859-3953](' +
        TEL +
        ') Monday through Friday, 9 a.m. to 6 p.m., or Saturday by appointment, or [request a quote online](/en/quote).',
    },
  ],
  faq: [
    {
      q: 'What does a 4-point inspection check?',
      a: 'Four systems: the roof, electrical, plumbing and HVAC, including each system’s age, type and condition, with photos.',
    },
    {
      q: 'Who can sign a 4-point inspection in Florida?',
      a: 'A verifiable Florida-licensed inspector, such as a general, residential or building contractor, a building code inspector, or a home inspector. A trade-specific licensee may sign only the section for that trade.',
    },
    {
      q: 'Is a 4-point inspection the same as a wind mitigation inspection?',
      a: 'No. A 4-point inspection reviews the condition of the roof, electrical, plumbing and HVAC systems. A wind mitigation inspection documents features that may qualify a home for wind mitigation credits.',
    },
    {
      q: 'Does a roof that is 15 years old automatically fail?',
      a: 'No. Under s. 627.7011(5), for a roof at least 15 years old the insurer must allow an inspection by an authorized inspector before requiring replacement, and may not refuse solely because of roof age if 5 years or more of useful life remain.',
    },
  ],
  sources: [
    { label: 'Citizens Property Insurance Corporation: 4-Point Inspection Form (Insp4pt 03 25, PDF)', url: S.citForm },
    { label: 'Citizens: Roof and 4-Point Inspection Form Updates (March 20, 2025)', url: S.citUpdate },
    { label: 'Citizens FAQ: Four-Point Inspection Form in lieu of the Roof Inspection Form', url: S.citRoof },
    { label: 'Citizens FAQ: Acceptable age of a four-point inspection report', url: S.citAge },
    { label: 'Florida Statutes 627.7011: Homeowners’ policies; roof age provisions', url: S.s6277011 },
    { label: 'Florida Statutes 468.8311: Home inspection definitions', url: S.s4688311 },
    { label: 'Florida Statutes 468.8314: Home inspector licensure', url: S.s4688314 },
    { label: 'Florida DFS: Homeowners insurance overview (inspections)', url: S.dfsOverview },
    { label: 'Florida Office of the Insurance Consumer Advocate: Four-Point Inspection guide (PDF)', url: S.icaGuide },
    { label: 'Florida DBPR: Home Inspectors FAQs', url: S.dbprFaq },
    { label: 'Florida DBPR: How to verify a license', url: S.dbprVerify },
  ],
};

const es: PostTranslation = {
  title: 'Inspección de 4 puntos en Florida para el seguro de propietarios: qué revisan y cómo prepararse',
  metaTitle: 'Inspección de 4 puntos en Florida | M&K Agency',
  description:
    'Qué revisa la inspección de 4 puntos en Florida en techo, electricidad, plomería y HVAC, quién puede firmarla, qué fotos pide y cómo preparar su casa.',
  excerpt:
    '¿Compra una casa o renueva su póliza en el sur de Miami-Dade? Le explicamos qué revisa la inspección de 4 puntos, quién puede hacerla y cómo dejar la casa lista.',
  ogAlt:
    'Ilustración plana de una casa de una planta en Florida con techo de tejas, un inspector con portapapeles y cuatro iconos: techo, panel eléctrico, plomería y aire acondicionado',
  category: 'Seguro de propietarios',
  body: [
    {
      type: 'p',
      text: 'Si compra una casa en Homestead o Florida City, o renueva su póliza de propietarios, podrían pedirle una inspección de 4 puntos. El Departamento de Servicios Financieros de Florida (DFS) indica que, si la aseguradora solicita una inspección de 4 puntos u otra inspección especializada y no se entrega, puede negarse a ofrecer ciertas coberturas o a asegurar la propiedad ([resumen de DFS](' +
        S.dfsOverview +
        ')).',
    },
    {
      type: 'callout',
      title: 'En resumen',
      text: 'La inspección de 4 puntos revisa cuatro sistemas: techo, electricidad, plomería y climatización (HVAC). La firma un profesional con licencia verificable de Florida, con fotos adjuntas.',
    },

    { type: 'h2', text: 'Qué es una inspección de 4 puntos y qué no es' },
    {
      type: 'p',
      text: 'Según la Oficina del Defensor del Consumidor de Seguros de Florida, las compañías de seguro de propietarios suelen exigir esta evaluación especializada al emitir o renovar una póliza. Se centra en el techo, la electricidad, la plomería y el HVAC (calefacción, ventilación y aire acondicionado), y evalúa su estado y seguridad para ayudar a determinar si la propiedad es asegurable ([guía del Defensor del Consumidor](' +
        S.icaGuide +
        ')).',
    },
    {
      type: 'p',
      text: 'No es una inspección completa de la vivienda, que según la [sección 468.8311](' +
        S.s4688311 +
        ') también abarca la estructura, los componentes interiores y exteriores y las condiciones del terreno. Tampoco equivale a la inspección de mitigación de viento (formulario OIR-B1-1802). Consulte nuestra [guía de inspección de mitigación de viento](/es/blog/wind-mitigation-inspection-florida).',
    },

    { type: 'h2', text: 'Qué revisa el inspector en cada uno de los cuatro sistemas' },
    {
      type: 'p',
      text: 'El [formulario de inspección de 4 puntos de Citizens Property Insurance Corporation](' +
        S.citForm +
        ') (Insp4pt 03 25) muestra el detalle que espera el área de suscripción. Citizens aclara que cualquier otro informe debe incluir al menos ese nivel de detalle. Un “estado aceptable” significa que cada sistema funciona como debe y no presenta peligros ni deficiencias visibles.',
    },
    { type: 'h3', text: 'Techo' },
    {
      type: 'p',
      text: 'El formulario pide el material de la cubierta, la edad del techo, la vida útil restante y la fecha de la última actualización. Enumera daños visibles como grietas, pérdida de gránulos, tejas faltantes o rotas y daño por granizo, y pregunta por filtraciones. Con fotos de cada vertiente, esta sección puede sustituir al formulario de inspección de techo ([preguntas frecuentes de Citizens](' +
        S.citRoof +
        ')).',
    },
    { type: 'h3', text: 'Electricidad' },
    {
      type: 'p',
      text: 'El inspector anota si cada panel usa interruptores o fusibles y el amperaje total. También pregunta por cableado de tela, de perilla y tubo (knob and tube) o de aluminio, y por peligros como cableado expuesto, conexiones a tierra inadecuadas y corrosión. Si se corrigió cableado de aluminio de un solo hilo, se exige documentación aparte certificada por un electricista con licencia ([actualización de formularios de Citizens](' +
        S.citUpdate +
        ')).',
    },
    { type: 'h3', text: 'Plomería' },
    {
      type: 'p',
      text: 'Esta sección pregunta si el calentador de agua tiene válvula de alivio de temperatura y presión y si hay indicios de fugas. También se anotan la edad y el material de las tuberías y la edad del calentador.',
    },
    { type: 'h3', text: 'Climatización (HVAC)' },
    {
      type: 'p',
      text: 'La sección de HVAC pregunta si hay aire y calefacción centrales, si funcionan bien y cuándo fue el último mantenimiento. También pregunta por estufas de leña o chimeneas de gas y por fugas en la línea de condensado. El formulario pide la edad del sistema y fotos del equipo, incluida la placa del fabricante con la fecha.',
    },

    { type: 'h2', text: 'Quién puede hacer y firmar una inspección de 4 puntos' },
    {
      type: 'p',
      text: 'Citizens exige que el formulario lo complete y firme un inspector con licencia verificable de Florida, como un contratista general, residencial o de construcción, un inspector del código de construcción o un inspector de viviendas. Un profesional con licencia de un oficio específico solo puede firmar la sección de su oficio; un electricista, por ejemplo, solo la sección eléctrica.',
    },
    {
      type: 'p',
      text: 'El DBPR (Departamento de Regulación de Negocios y Profesiones) licencia a los inspectores de viviendas. La [sección 468.8314](' +
        S.s4688314 +
        ') regula esa licencia, y el DBPR señala que desde el 1 de julio de 2010 se requiere licencia para inspeccionar viviendas ([preguntas frecuentes del DBPR](' +
        S.dbprFaq +
        ')). Verifique la licencia de cualquier inspector en la [página de verificación del DBPR](' +
        S.dbprVerify +
        ').',
    },

    { type: 'h2', text: 'Edad del techo: la regla de los 15 años en la ley de Florida' },
    {
      type: 'p',
      text: 'Según la [sección 627.7011(5)](' +
        S.s6277011 +
        '), una aseguradora no puede negarse a emitir o renovar una póliza de propietarios de una vivienda cuyo techo tenga menos de 15 años únicamente por la edad del techo. Si el techo tiene 15 años o más, la aseguradora debe permitir que el propietario lo haga inspeccionar por un inspector autorizado, a su costa, antes de exigir el reemplazo como condición para emitir o renovar. No puede negarse solo por la edad del techo si esa inspección indica que le quedan 5 años o más de vida útil.',
    },
    {
      type: 'p',
      text: 'Un “inspector autorizado” es aprobado por la aseguradora y puede ser, entre otros, un inspector de viviendas o del código de construcción, un contratista, un ingeniero o un arquitecto con licencia. La edad del techo se cuenta desde la última fecha en que se construyó o reemplazó el 100 por ciento de su superficie. La regla se aplica a pólizas de propietarios emitidas o renovadas a partir del 1 de julio de 2022 y no a pólizas de casas móviles. Consulte [la edad del techo y el seguro de casa en Florida](/es/blog/roof-age-home-insurance-florida).',
    },

    { type: 'h2', text: 'Fotos y antigüedad permitida del informe' },
    {
      type: 'p',
      text: 'Las fotos mínimas son: cada lado de la vivienda, cada vertiente del techo, el calentador de agua con la válvula de alivio, la plomería y los desagües debajo de los gabinetes, las válvulas expuestas, el panel eléctrico principal con la etiqueta interior de la puerta, la caja eléctrica sin la tapa del panel y todos los peligros o deficiencias anotados.',
    },
    {
      type: 'p',
      text: 'Citizens indica que, para una póliza nueva, el informe de cuatro puntos debe tener fecha dentro de los últimos 12 meses anteriores a la solicitud, con plazos más cortos en algunos casos. Estas inspecciones no se aplican a inquilinos ni a unidades en condominio ([preguntas frecuentes de Citizens](' +
        S.citAge +
        ')). Cada compañía fija su propio plazo; confírmelo con su agente.',
    },

    { type: 'h2', text: 'Cómo prepararse para una inspección de 4 puntos' },
    {
      type: 'ol',
      items: [
        '**Pregunte primero** si se necesita y qué antigüedad admite el informe.',
        '**Verifique la licencia** del profesional que contrate.',
        '**Despeje el acceso** al panel eléctrico, al calentador de agua, al equipo de HVAC y al ático.',
        '**Reúna documentos,** como permisos y facturas de actualizaciones.',
        '**Repare problemas conocidos,** como fugas visibles.',
        '**Revise el informe** y pregunte qué comprobante de reparaciones pedirá la aseguradora.',
      ],
    },
    {
      type: 'p',
      text: 'Según los resultados, podrían hacer falta reparaciones antes de que se emita la póliza ([guía del Defensor del Consumidor](' +
        S.icaGuide +
        ')). Revise el informe de nuevo al renovar con nuestra [lista de verificación de renovación de fin de año](/es/blog/year-end-homeowners-renewal-checklist-florida). Esta es información general, no asesoría legal.',
    },

    { type: 'h2', text: 'Hable con un agente local' },
    {
      type: 'p',
      text: 'Los requisitos dependen de la aseguradora y de la póliza. M&K Agency Inc, en 33550 S Dixie Hwy Ste 102, Florida City, FL 33034, puede orientarle. Visite nuestra [página de seguro de propietarios](/es/homeowners-insurance-florida-city), llame al [(305) 859-3953](' +
        TEL +
        ') de lunes a viernes, de 9 a. m. a 6 p. m., o los sábados con cita, o [solicite una cotización en línea](/es/quote).',
    },
  ],
  faq: [
    {
      q: '¿Qué revisa una inspección de 4 puntos?',
      a: 'Cuatro sistemas: techo, electricidad, plomería y HVAC, con la edad, el tipo y el estado de cada uno, y fotos.',
    },
    {
      q: '¿Quién puede firmar una inspección de 4 puntos en Florida?',
      a: 'Un inspector con licencia verificable de Florida, como un contratista, un inspector del código de construcción o un inspector de viviendas. Un profesional de un oficio específico solo firma su sección.',
    },
    {
      q: '¿La inspección de 4 puntos es lo mismo que la de mitigación de viento?',
      a: 'No. La de 4 puntos revisa el estado del techo, la electricidad, la plomería y el HVAC. La de mitigación de viento documenta características que pueden dar derecho a créditos de mitigación.',
    },
    {
      q: '¿Un techo de 15 años se rechaza automáticamente?',
      a: 'No. Según la sección 627.7011(5), si el techo tiene 15 años o más, la aseguradora debe permitir que lo inspeccione un inspector autorizado antes de exigir su reemplazo, y no puede negarse solo por su edad si le quedan 5 años o más de vida útil.',
    },
  ],
  sources: [
    { label: 'Citizens Property Insurance Corporation: formulario de inspección de 4 puntos (Insp4pt 03 25, PDF, en inglés)', url: S.citForm },
    { label: 'Citizens: actualización de los formularios de techo y de 4 puntos (20 de marzo de 2025, en inglés)', url: S.citUpdate },
    { label: 'Citizens: formulario de 4 puntos en lugar del formulario de inspección de techo (en inglés)', url: S.citRoof },
    { label: 'Citizens: antigüedad aceptable de un informe de inspección de cuatro puntos (en inglés)', url: S.citAge },
    { label: 'Estatutos de Florida 627.7011: pólizas de propietarios y edad del techo', url: S.s6277011 },
    { label: 'Estatutos de Florida 468.8311: definiciones de inspección de viviendas', url: S.s4688311 },
    { label: 'Estatutos de Florida 468.8314: licencia de inspector de viviendas', url: S.s4688314 },
    { label: 'DFS de Florida: resumen del seguro de propietarios (inspecciones)', url: S.dfsOverview },
    { label: 'Oficina del Defensor del Consumidor de Seguros de Florida: guía de inspección de cuatro puntos (PDF, en inglés)', url: S.icaGuide },
    { label: 'DBPR de Florida: preguntas frecuentes sobre inspectores de viviendas', url: S.dbprFaq },
    { label: 'DBPR de Florida: cómo verificar una licencia', url: S.dbprVerify },
  ],
};

const ru: PostTranslation = {
  title: 'Инспекция 4-point во Флориде для страховки дома: что проверяют и как подготовиться',
  metaTitle: 'Инспекция 4-point во Флориде для страховки | M&K Agency',
  description:
    'Что проверяет инспекция 4-point во Флориде: крыша, электрика, сантехника и кондиционирование. Кто может её подписать, какие нужны фото и как подготовить дом.',
  excerpt:
    'Покупаете дом или продлеваете полис на юге Miami-Dade? Рассказываем, что смотрит инспекция 4-point, кто вправе её проводить и как подготовить дом к визиту инспектора.',
  ogAlt:
    'Плоская иллюстрация: одноэтажный дом во Флориде с черепичной крышей, инспектор с планшетом и четыре значка — крыша, электрощит, сантехника и кондиционер',
  category: 'Страхование жилья',
  body: [
    {
      type: 'p',
      text: 'Если вы покупаете дом в Homestead или Florida City либо у вас подходит срок продления страховки дома, вас могут попросить предоставить инспекцию 4-point. Департамент финансовых услуг Флориды (DFS) сообщает: если страховщик запросил инспекцию 4-point или другую специальную проверку, а её не предоставили, он может отказать в некоторых видах покрытия или вообще отказаться страховать объект ([обзор DFS](' +
        S.dfsOverview +
        ')).',
    },
    {
      type: 'callout',
      title: 'Коротко',
      text: 'Инспекция 4-point проверяет четыре системы: крышу, электрику, сантехнику и систему отопления, вентиляции и кондиционирования (HVAC). Её проводит и подписывает специалист с проверяемой лицензией штата Флорида, а к отчёту прикладываются фотографии. Каждая страховая компания сама решает, когда она нужна.',
    },

    { type: 'h2', text: 'Что такое инспекция 4-point и чем она не является' },
    {
      type: 'p',
      text: 'Управление страхового омбудсмена Флориды (Office of the Insurance Consumer Advocate) описывает инспекцию 4-point как специальную оценку объекта, которую страховые компании во Флориде часто требуют при оформлении или продлении полиса страхования жилья. Она сосредоточена на крыше, электрике, сантехнике и HVAC и оценивает их состояние и безопасность, чтобы понять, можно ли застраховать объект ([руководство омбудсмена](' +
        S.icaGuide +
        ')).',
    },
    {
      type: 'p',
      text: 'Это не полный осмотр дома перед покупкой, который, согласно [статье 468.8311],(' +
        S.s4688311 +
        ') охватывает также конструкцию, внутренние и наружные элементы и состояние участка. Это и не инспекция wind mitigation, которая фиксирует меры защиты от ветра на единой форме проверки мер защиты от ветра (OIR-B1-1802). Подробнее — в нашей [статье об инспекции wind mitigation](/ru/blog/wind-mitigation-inspection-florida).',
    },

    { type: 'h2', text: 'Что проверяют в каждой из четырёх систем' },
    {
      type: 'p',
      text: '[Форма инспекции 4-point компании Citizens Property Insurance Corporation](' +
        S.citForm +
        ') (Insp4pt 03 25) показывает, какой детализации ожидает андеррайтинг. Citizens уточняет, что именно эта форма не обязательна, но любой другой отчёт должен содержать как минимум столько же сведений. «Приемлемое состояние» означает, что каждая система работает как положено и на ней нет видимых опасностей или дефектов.',
    },
    { type: 'h3', text: 'Крыша' },
    {
      type: 'p',
      text: 'Форма спрашивает материал покрытия, возраст крыши, оставшийся срок службы и дату последнего обновления. В ней перечислены видимые повреждения: трещины, загибание краёв, сильная потеря гранулята, открытый подкладочный слой, отсутствующая или треснувшая черепица, мягкие участки настила и повреждения от града. Также спрашивают о протечках на чердаке или на потолках. Если приложены фотографии каждого ската, этот раздел может заменить отдельную форму осмотра крыши ([разъяснение Citizens](' +
        S.citRoof +
        ')).',
    },
    { type: 'h3', text: 'Электрика' },
    {
      type: 'p',
      text: 'Инспектор отмечает, стоят ли в каждом щите автоматические выключатели или предохранители, указывает общую силу тока и отвечает, хватает ли её для текущей нагрузки. Форма спрашивает о проводке в тканевой изоляции, действующей проводке типа «кнопка и трубка» (knob and tube) и алюминиевой проводке, а среди опасностей называет два провода под одним автоматом, открытую проводку, срабатывающие автоматы, неправильное заземление и коррозию. Если одножильная алюминиевая проводка была исправлена, требуется отдельное подтверждение работ, заверенное лицензированным электриком ([обновление форм Citizens](' +
        S.citUpdate +
        ')).',
    },
    { type: 'h3', text: 'Сантехника' },
    {
      type: 'p',
      text: 'В этом разделе спрашивают, есть ли на водонагревателе предохранительный клапан температуры и давления, есть ли признаки действующей или прошлой протечки и где расположен водонагреватель. Сантехнические приборы и подключения техники оцениваются как удовлетворительные или неудовлетворительные. Дополнительно указываются возраст труб подачи и слива, оригинальные они или заменены, материал труб и возраст водонагревателя.',
    },
    { type: 'h3', text: 'Отопление, вентиляция и кондиционирование (HVAC)' },
    {
      type: 'p',
      text: 'В разделе HVAC спрашивают, есть ли в доме центральное кондиционирование и отопление, исправно ли работают системы и когда проводилось последнее обслуживание. Также спрашивают о дровяной печи или центральном газовом камине и о том, устанавливали ли их профессионалы, и о засорах или протечках у линии отвода конденсата или поддона. Форма просит указать возраст системы и приложить фото оборудования, включая заводскую табличку с датой.',
    },

    { type: 'h2', text: 'Кто может провести и подписать инспекцию 4-point' },
    {
      type: 'p',
      text: 'Citizens указывает, что все формы инспекции 4-point должны быть заполнены и подписаны инспектором с проверяемой лицензией штата Флорида, например генеральным, жилым или строительным подрядчиком, инспектором строительных норм или домашним инспектором. Специалист с лицензией на отдельный вид работ может подписать только раздел по своей специальности: электрик, например, только раздел об электрике.',
    },
    {
      type: 'p',
      text: 'Домашних инспекторов лицензирует Департамент регулирования бизнеса и профессий Флориды (DBPR). [Статья 468.8314](' +
        S.s4688314 +
        ') предусматривает, что департамент выдаёт лицензию заявителям, которых признаёт квалифицированными, а DBPR сообщает, что лицензия для осмотров домов обязательна с 1 июля 2010 года ([ответы DBPR на частые вопросы](' +
        S.dbprFaq +
        ')). Проверьте лицензию любого инспектора на [странице проверки лицензий DBPR](' +
        S.dbprVerify +
        ').',
    },

    { type: 'h2', text: 'Возраст крыши: правило 15 лет в законе Флориды' },
    {
      type: 'p',
      text: 'Согласно [статье 627.7011(5)](' +
        S.s6277011 +
        '), страховщик не может отказать в выдаче или продлении полиса страхования жилья для жилого строения с крышей моложе 15 лет только из-за возраста крыши. Если крыше 15 лет или больше, страховщик обязан разрешить владельцу провести осмотр крыши уполномоченным инспектором за свой счёт, прежде чем требовать её замену как условие выдачи или продления полиса. Страховщик не может отказать только из-за возраста крыши, если такой осмотр показывает, что у неё осталось 5 или более лет срока службы.',
    },
    {
      type: 'p',
      text: '«Уполномоченный инспектор» одобряется страховщиком и может быть, в частности, лицензированным домашним инспектором, инспектором строительных норм, подрядчиком, инженером или архитектором. Возраст крыши считается от последней даты, когда было построено или заменено 100 процентов её поверхности. Правило применяется к полисам страхования жилья, выданным или продлённым начиная с 1 июля 2022 года, и не распространяется на полисы для мобильных домов. См. статью о [возрасте крыши и страховании дома во Флориде](/ru/blog/roof-age-home-insurance-florida).',
    },

    { type: 'h2', text: 'Фотографии и допустимый возраст отчёта' },
    {
      type: 'p',
      text: 'К каждой форме инспекции 4-point Citizens должны прилагаться фотографии: каждая сторона дома, каждый скат крыши, водонагреватель вместе с предохранительным клапаном, трубы и сливы под шкафами, открытые вентили, главный электрощит с этикеткой на внутренней стороне дверцы, электрощит со снятой крышкой и все отмеченные опасности или дефекты.',
    },
    {
      type: 'p',
      text: 'Citizens сообщает, что для нового полиса отчёт инспекции 4-point должен быть датирован в пределах последних 12 месяцев до подачи заявления, а в некоторых случаях срок короче, например при отдельных ситуациях со страховкой, оформленной кредитором, и для объектов с прежним страховым случаем по просадке грунта (sinkhole). Такие инспекции не применяются к полисам арендаторов и владельцев квартир в кондоминиумах ([разъяснение Citizens](' +
        S.citAge +
        ')). В руководстве омбудсмена сказано, что каждая компания сама определяет срок, поэтому уточните его у своего агента.',
    },

    { type: 'h2', text: 'Как подготовиться к инспекции 4-point' },
    {
      type: 'ol',
      items: [
        '**Сначала спросите.** Уточните у агента, нужна ли инспекция 4-point, какая форма принимается и насколько свежим должен быть отчёт.',
        '**Проверьте лицензию** специалиста штата Флорида, которого вы нанимаете.',
        '**Освободите доступ** к электрощиту, водонагревателю, местам под раковинами, оборудованию HVAC и чердаку.',
        '**Соберите документы,** например разрешения и счета по обновлению крыши, электрики, сантехники или HVAC.',
        '**Устраните известные проблемы,** такие как видимые протечки, привлекая лицензированных специалистов там, где это требуется.',
        '**Прочитайте отчёт.** Если отмечены опасности, спросите агента, какие подтверждения ремонта захочет увидеть страховщик.',
      ],
    },
    {
      type: 'p',
      text: 'В зависимости от результатов владельцу, возможно, придётся сделать ремонт, прежде чем страховая компания выдаст полис ([руководство омбудсмена](' +
        S.icaGuide +
        ')). Пересмотрите отчёт при продлении с помощью нашего [чек-листа продления страховки дома в конце года](/ru/blog/year-end-homeowners-renewal-checklist-florida). Это общая информация, а не юридическая консультация.',
    },

    { type: 'h2', text: 'Поговорите с местным агентом' },
    {
      type: 'p',
      text: 'Требования к инспекциям и андеррайтингу зависят от страховой компании и полиса. M&K Agency Inc по адресу 33550 S Dixie Hwy Ste 102, Florida City, FL 33034 поможет понять, что именно у вас запрашивают. Загляните на нашу [страницу страхования жилья](/ru/homeowners-insurance-florida-city), позвоните по телефону [(305) 859-3953](' +
        TEL +
        ') с понедельника по пятницу с 9:00 до 18:00 или в субботу по договорённости либо [запросите расчёт онлайн](/ru/quote). Мы говорим по-русски, по-английски и по-испански.',
    },
  ],
  faq: [
    {
      q: 'Что проверяет инспекция 4-point?',
      a: 'Она проверяет четыре системы: крышу, электрику, сантехнику и HVAC. Инспектор записывает возраст, тип и состояние каждой системы, отмечает видимые опасности или дефекты и делает фотографии.',
    },
    {
      q: 'Кто может подписать инспекцию 4-point во Флориде?',
      a: 'Citizens требует, чтобы форму заполнил и подписал инспектор с проверяемой лицензией штата Флорида, например генеральный, жилой или строительный подрядчик, инспектор строительных норм или домашний инспектор. Специалист по отдельному виду работ может подписать только раздел своей специальности.',
    },
    {
      q: 'Инспекция 4-point и инспекция wind mitigation — это одно и то же?',
      a: 'Нет. Инспекция 4-point оценивает состояние крыши, электрики, сантехники и HVAC. Инспекция wind mitigation фиксирует особенности дома, которые могут дать право на скидки за ветрозащиту.',
    },
    {
      q: 'Крышу возрастом 15 лет отклоняют автоматически?',
      a: 'Нет. По статье 627.7011(5), если крыше 15 лет или больше, страховщик обязан разрешить осмотр крыши уполномоченным инспектором, прежде чем требовать её замену как условие выдачи или продления, и не может отказать только из-за возраста крыши, если у неё осталось 5 или более лет срока службы.',
    },
  ],
  sources: [
    { label: 'Citizens Property Insurance Corporation: форма инспекции 4-point (Insp4pt 03 25, PDF, на англ.)', url: S.citForm },
    { label: 'Citizens: обновление форм осмотра крыши и инспекции 4-point (20 марта 2025, на англ.)', url: S.citUpdate },
    { label: 'Citizens: форма 4-point вместо формы осмотра крыши (на англ.)', url: S.citRoof },
    { label: 'Citizens: допустимый возраст отчёта инспекции 4-point (на англ.)', url: S.citAge },
    { label: 'Статуты Флориды 627.7011: полисы страхования жилья и возраст крыши', url: S.s6277011 },
    { label: 'Статуты Флориды 468.8311: определения осмотра домов', url: S.s4688311 },
    { label: 'Статуты Флориды 468.8314: лицензирование домашних инспекторов', url: S.s4688314 },
    { label: 'DFS Флориды: обзор страхования жилья (инспекции)', url: S.dfsOverview },
    { label: 'Управление страхового омбудсмена Флориды: руководство по инспекции 4-point (PDF, на англ.)', url: S.icaGuide },
    { label: 'DBPR Флориды: частые вопросы о домашних инспекторах', url: S.dbprFaq },
    { label: 'DBPR Флориды: как проверить лицензию', url: S.dbprVerify },
  ],
};

export const post: BlogPost = {
  slug: 'four-point-inspection-florida-homeowners-insurance',
  datePublished: '2026-12-25',
  translations: { en, es, ru },
};
