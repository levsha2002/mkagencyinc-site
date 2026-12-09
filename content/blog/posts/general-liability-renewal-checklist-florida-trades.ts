import type { BlogPost, PostTranslation } from '../types';

// New article 2026-12-09 (ET) (content plan 2026-11, row 2026-12-11, moved up because rows 2026-12-09 and
// 2026-12-10 are refreshes of content_calendar rows 1-5, which are not rewritten; content_calendar.csv row 80).
// Facts checked the morning of 2026-12-09 against official sources (raw copies in /workspace/glrenew/raw/,
// notes in /workspace/articles/general-liability-renewal-checklist-florida-trades_sources.md):
// - s. 489.115(5)(a) F.S. (2026): affidavit of workers' comp (ch. 440), public liability and property damage
//   insurance, in amounts set by board rule, before initial issuance or renewal of a certificate or registration.
// - DBPR Construction Industry FAQs: active licensees must maintain minimum insurance at all times; general and
//   building contractors $300,000 liability / $50,000 property damage; all other categories $100,000 / $25,000 or
//   as defined by board rule; workers' comp or an exemption.
// - DBPR answer 1364: certified contractors renew Aug 31 of even-numbered years, registered Aug 31 of odd years.
// - DBPR Online Services "Verify a Licensee" (wl11.asp).
// - s. 489.116(1) F.S.: no contracting without an active status certificate or registration.
// - Miami-Dade RER e-licensing renewal page: Chapter 10 certificate holders always maintain public liability
//   insurance with Chapter 10 limits; endorsement: insurer notifies the CTQB secretary at least 30 days before
//   cancellation; certificate holder = Miami-Dade RER; certificates renewed before expiration; 16 CE hours.
// - Miami-Dade Tax Collector: local business tax receipt Oct 1 - Sep 30; city + county receipts inside a city.
// - s. 440.10(1)(b)-(c) F.S.: contractor liable for uninsured sub's employees; must require evidence of WC;
//   exempt corporate officer gives a copy of the exemption certificate. s. 440.05: exemption valid 2 years.
// - DFS Division of Workers' Compensation data portal: Proof of Coverage database.
// - s. 558.004(13) F.S.: copy of a notice of claim to the insurer is not a claim unless the policy says otherwise;
//   policy conditions still apply.
// - s. 95.11(3)(b) F.S.: 4 years (from CO/TCO/certificate of completion/abandonment; latent defect from discovery),
//   and in any event within 7 years after the earliest of those dates.
// Generic renewal questions (completed operations, blanket vs. scheduled endorsements, inland marine, umbrella) are
// general, non-carrier-specific information. No private insurer named; no cost figures.
const L = (range: string, ch: string, sec: string) =>
  `https://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=${range}/${ch}/Sections/${ch}.${sec}.html`;
const S = {
  s489115: L('0400-0499', '0489', '115'),
  s489116: L('0400-0499', '0489', '116'),
  s44010: L('0400-0499', '0440', '10'),
  s44005: L('0400-0499', '0440', '05'),
  s558004: L('0500-0599', '0558', '004'),
  s9511: L('0000-0099', '0095', '11'),
  dbprFaq: 'https://www2.myfloridalicense.com/construction-industry/faqs/',
  cilb: 'https://myfloridalicense.custhelp.com/app/answers/detail/a_id/1364/',
  verify: 'https://www.myfloridalicense.com/wl11.asp',
  mdRenew: 'https://www.miamidade.gov/Apps/RER/CLRA/',
  lbtr: 'https://www.mdctaxcollector.gov/services/local-business-tax-receipt',
  poc: 'https://dwcdataportal.fldfs.com/POCData.aspx',
};
const TEL = 'tel:+13058593953';
const SLUG = 'general-liability-renewal-checklist-florida-trades';

const en: PostTranslation = {
  title: 'Year-End General Liability Renewal Checklist for Florida Trades',
  metaTitle: 'GL Renewal Checklist for Florida Contractors | M&K Agency',
  description: 'Is your general liability policy renewing? Check your license, county paperwork, work description, additional insureds and sub certificates before January.',
  ogAlt: 'Illustration of a yellow hard hat, a toolbox and a clipboard checklist beside a wall calendar with one day circled, a blue shield with a check mark and a palm tree',
  excerpt: 'Many contractors’ liability policies renew around the new year, right before the January certificate requests. A short checklist for license, paperwork and policy.',
  category: 'Contractor insurance',
  body: [
    { type: 'p', text: 'For many contractors, the general liability (GL) policy renews around the new year, and January brings a fresh round of certificate requests from general contractors, property managers and homeowners. This checklist covers what to confirm before the new term starts. For detail on each document, see our guides to [certificates of insurance](/en/blog/certificate-of-insurance-contractors-florida), [additional insured vs. a certificate](/en/blog/additional-insured-vs-certificate-florida) and [subcontractor certificates](/en/blog/subcontractor-insurance-certificates-florida).' },

    { type: 'h2', text: '1. Confirm your license is active and the insurance behind it still fits' },
    { type: 'p', text: 'If you hold a state certification or registration from the Construction Industry Licensing Board (CILB), insurance is part of the license. Before the license is renewed, you sign an affidavit that the business carries workers’ compensation as required by chapter 440, plus public liability and property damage insurance in amounts set by board rule ([s. 489.115(5)(a)](' + S.s489115 + ')). DBPR says active licensees must keep these minimums **at all times** ([DBPR](' + S.dbprFaq + ')):' },
    { type: 'ul', items: [
      '**General and building contractors:** $300,000 liability and $50,000 property damage.',
      '**All other categories:** $100,000 liability and $25,000 property damage, or the amounts defined by board rule.',
      '**Workers’ compensation:** coverage or an exemption.',
    ] },
    { type: 'p', text: 'Look up your own record with DBPR’s [Verify a Licensee](' + S.verify + ') search. Check that the status is active and that the business name matches the named insured on your policy. A certificate holder or registrant may not contract without an active license ([s. 489.116(1)](' + S.s489116 + ')). State licenses and GL policies run on different calendars: certified contractors renew on August 31 of even-numbered years and registered contractors on August 31 of odd-numbered years ([DBPR](' + S.cilb + ')), so registered contractors are next due on August 31, 2027.' },

    { type: 'h2', text: '2. County paperwork: certificate of competency and business tax' },
    { type: 'p', text: 'If you hold a Miami-Dade certificate of competency under Chapter 10 of the county code, the county requires you to keep public liability insurance with the Chapter 10 limits at all times. The policy must be endorsed so the insurer notifies the secretary of the Construction Trades Qualifying Board at least 30 days before canceling it, and the certificate goes to the county’s Department of Regulatory and Economic Resources ([Miami-Dade](' + S.mdRenew + ')). When your GL renews, make sure the county has the new certificate on file.' },
    { type: 'p', text: 'Your local business tax receipt is a separate item. In Miami-Dade it runs from October 1 to September 30, and a business located inside a city needs both a city receipt and a county receipt ([Miami-Dade Tax Collector](' + S.lbtr + ')). Our guide to [Miami-Dade small business licenses](/en/blog/start-small-business-miami-dade-licenses) has the full renewal calendar.' },

    { type: 'h2', text: '3. Describe the work you really do now' },
    { type: 'p', text: 'A GL policy is written around a description of your operations, so compare that description with this year’s jobs:' },
    { type: 'ul', items: [
      'new types of work you started this year, such as a painter who now does pressure washing or a handyman who took on small remodels;',
      'the mix of residential, commercial and new-construction jobs;',
      'the area you work in, such as Florida City, Homestead, Kendall or the rest of Miami-Dade;',
      'how much of the work you sub out, and to whom;',
      'how many employees you have now, including new hires and seasonal helpers.',
    ] },
    { type: 'p', text: 'If the description no longer matches, tell your agent before the renewal, not after a claim. Whether a particular job is covered depends on the policy wording.' },

    { type: 'h2', text: '4. Update your additional insured and certificate holder list' },
    { type: 'p', text: 'Before January, list every client that asks you for a certificate: general contractors, property managers, condo and homeowner associations, and the county. For each one, note:' },
    { type: 'ul', items: [
      'the exact legal name and mailing address;',
      'whether the contract asks to be named as an **additional insured** (an endorsement on the policy) or only for a certificate;',
      'the contract dates and any special wording the client requires.',
    ] },
    { type: 'p', text: 'A certificate only summarizes the policy; it does not add anyone to it. Our [additional insured guide](/en/blog/additional-insured-vs-certificate-florida) explains the difference.' },

    { type: 'h2', text: '5. Refresh your subcontractor certificates' },
    { type: 'p', text: 'When a contractor sublets part of a job, Florida law treats the employees of the contractor and the subcontractors on that work as employed in one business, and the contractor is liable for workers’ compensation for a sub’s employees unless the sub has secured it ([s. 440.10(1)(b)](' + S.s44010 + ')). The contractor must require evidence of workers’ comp from each sub, and a corporate sub with an exempt officer must provide a copy of the exemption certificate ([s. 440.10(1)(c)](' + S.s44010 + ')).' },
    { type: 'ul', items: [
      'List the subs you expect to use next year.',
      'Ask each one for a current workers’ comp certificate or exemption, plus a GL certificate.',
      'Check expiration dates against your job dates. A construction exemption is valid for 2 years ([s. 440.05](' + S.s44005 + ')).',
      'Look up reported workers’ comp policies in the Division of Workers’ Compensation [Proof of Coverage database](' + S.poc + ').',
    ] },
    { type: 'p', text: 'More on this: [subcontractor certificates](/en/blog/subcontractor-insurance-certificates-florida), [construction exemptions](/en/blog/workers-comp-exemption-florida-construction) and [employee or 1099 helper](/en/blog/helper-employee-or-1099-florida-workers-comp).' },

    { type: 'h2', text: '6. Gather the year’s incidents, claims and notices' },
    { type: 'p', text: 'Write down anything that happened this year: property damage on a job, an injury on site, a complaint about a defect, or a Chapter 558 notice of claim. Under Florida law, sending your insurer a copy of a 558 notice is not a claim for insurance purposes unless the policy says otherwise, but the law does not excuse you from the policy’s own conditions ([s. 558.004(13)](' + S.s558004 + ')). Our [Chapter 558 guide](/en/blog/chapter-558-notice-contractors-florida) explains the deadlines.' },
    { type: 'p', text: 'Keep your expired policies too. A lawsuit over the design or construction of an improvement to real property generally must be filed within 4 years, counted from the certificate of occupancy or completion (or abandonment), or from discovery for a latent defect, and in any case within **7 years** after the earliest of those dates ([s. 95.11(3)(b)](' + S.s9511 + ')). File the old policy and certificates with the job records.' },

    { type: 'h2', text: '7. Questions to ask at renewal' },
    { type: 'ul', items: [
      'Do my limits meet the license minimum and what my contracts ask for?',
      'Does the policy include completed-operations coverage for finished jobs?',
      'Are additional insured endorsements blanket or scheduled, and does the wording match my contracts?',
      'Are my tools and equipment covered under a separate policy, such as inland marine?',
      'Are my trucks on their own commercial auto policy? See our [commercial auto renewal checklist](/en/blog/commercial-auto-renewal-checklist-florida).',
      'Would an [umbrella policy](/en/umbrella-insurance-florida-city) help with contracts that ask for higher limits?',
    ] },
    { type: 'p', text: 'The answers depend on the policy and your business, and a licensed agent can go through them with you. More on coverage: [contractor insurance in Florida](/en/contractor-insurance-florida), [handyman insurance](/en/handyman-insurance-florida) and [commercial insurance](/en/commercial-insurance-florida-city).' },
    { type: 'callout', title: 'GL renewal coming up?', text: 'Send us your license number, the work you do and your certificate list through the [quote form](/en/quote) or call [(305) 859-3953](' + TEL + '). Our office is at 33550 S Dixie Hwy, Suite 102, Florida City (Monday–Friday 9–6, Saturday by appointment), and we work in English, Spanish and Russian. Coverage depends on the policy you choose. This is general information, not legal advice.' },
  ],
  faq: [
    { q: 'Does my DBPR license renew at the same time as my GL policy?', a: 'Usually not. Certified contractors renew on August 31 of even-numbered years and registered contractors on August 31 of odd-numbered years, while the policy follows its own term. The required insurance has to stay in force the whole time the license is active.' },
    { q: 'Does a certificate of insurance make my client an additional insured?', a: 'No. A certificate summarizes the policy. Additional insured status comes from an endorsement on the policy, so check what each contract asks for.' },
    { q: 'Should I tell my insurer about a Chapter 558 notice?', a: 'Read your policy’s notice conditions and talk to your agent promptly. Florida law says a copy of the notice sent to your insurer is not a claim unless the policy says otherwise, and the policy’s conditions still apply.' },
    { q: 'How long should I keep old GL policies?', a: 'A construction defect lawsuit can be filed up to 7 years after the certificate of occupancy or completion, so keep expired policies and certificates with the job records for at least that long. Ask an attorney about your own situation.' },
  ],
  sources: [
    { label: 'Florida Statutes, s. 489.115 (2026): certification and registration; insurance affidavit', url: S.s489115 },
    { label: 'DBPR: Construction Industry FAQs (insurance minimums)', url: S.dbprFaq },
    { label: 'DBPR: when do I renew my construction contractor license?', url: S.cilb },
    { label: 'DBPR Online Services: Verify a Licensee', url: S.verify },
    { label: 'Florida Statutes, s. 489.116 (2026): inactive and delinquent status', url: S.s489116 },
    { label: 'Miami-Dade County: contractor certificate of competency renewal', url: S.mdRenew },
    { label: 'Miami-Dade Tax Collector: local business tax receipt', url: S.lbtr },
    { label: 'Florida Statutes, s. 440.10 (2026): liability for compensation; subcontractors', url: S.s44010 },
    { label: 'Florida Statutes, s. 440.05 (2026): exemption certificates', url: S.s44005 },
    { label: 'Florida DFS, Division of Workers’ Compensation: Proof of Coverage', url: S.poc },
    { label: 'Florida Statutes, s. 558.004 (2026): notice and opportunity to repair', url: S.s558004 },
    { label: 'Florida Statutes, s. 95.11 (2026): limitations for construction actions', url: S.s9511 },
  ],
};

const es: PostTranslation = {
  title: 'Renovación del seguro de responsabilidad general a fin de año: lista para contratistas y oficios en Florida',
  metaTitle: 'Renovar el seguro GL: lista para contratistas | M&K Agency',
  description: '¿Se renueva su póliza de responsabilidad general? Revise la licencia, los trámites del condado, sus asegurados adicionales y los certificados de sus subs.',
  ogAlt: 'Ilustración de un casco amarillo, una caja de herramientas y una lista de verificación junto a un calendario con un día marcado, un escudo azul con una marca de visto bueno y una palmera',
  excerpt: 'Muchas pólizas de responsabilidad general de contratistas se renuevan cerca del año nuevo, justo antes de que lleguen los pedidos de certificados de enero. Una lista corta para tenerlo todo en orden.',
  category: 'Seguro para contratistas',
  body: [
    { type: 'p', text: 'Muchas pólizas de responsabilidad general (general liability o GL) de contratistas se renuevan cerca del año nuevo, y en enero vuelven los pedidos de certificados de contratistas generales, administradores y dueños de casa. Esta lista repasa lo que conviene confirmar antes del nuevo período. Vea nuestras guías sobre el [certificado de seguro](/es/blog/certificate-of-insurance-contractors-florida), el [asegurado adicional frente al certificado](/es/blog/additional-insured-vs-certificate-florida) y los [certificados de los subcontratistas](/es/blog/subcontractor-insurance-certificates-florida).' },

    { type: 'h2', text: '1. Confirme que su licencia está activa y que el seguro sigue cumpliendo' },
    { type: 'p', text: 'Si tiene una certificación o un registro estatal de la Junta de Licencias de la Industria de la Construcción (CILB), el seguro forma parte de la licencia. Antes de renovarla, usted firma una declaración jurada de que el negocio tiene workers’ compensation según el capítulo 440 y seguro de responsabilidad pública y de daños a la propiedad por los montos que fija la junta ([s. 489.115(5)(a)](' + S.s489115 + ')). Según el DBPR, los licenciatarios activos deben mantener estos mínimos **en todo momento** ([DBPR](' + S.dbprFaq + ')):' },
    { type: 'ul', items: [
      '**Contratistas generales y de edificación:** $300,000 de responsabilidad y $50,000 de daños a la propiedad.',
      '**Todas las demás categorías:** $100,000 de responsabilidad y $25,000 de daños a la propiedad, o los montos que defina la junta.',
      '**Workers’ compensation:** cobertura o una exención.',
    ] },
    { type: 'p', text: 'Busque su registro en [Verify a Licensee](' + S.verify + ') del DBPR y confirme que el estado sea activo y que el nombre del negocio coincida con el asegurado nombrado en su póliza. Quien tiene un certificado o registro no puede contratar obras sin una licencia activa ([s. 489.116(1)](' + S.s489116 + ')). La licencia estatal y la póliza GL van por calendarios distintos: los contratistas certificados renuevan el 31 de agosto de los años pares y los registrados el 31 de agosto de los años impares ([DBPR](' + S.cilb + ')); para los registrados, la próxima fecha es el 31 de agosto de 2027.' },

    { type: 'h2', text: '2. Los trámites del condado: certificado de competencia e impuesto local' },
    { type: 'p', text: 'Con un certificado de competencia de Miami-Dade (Capítulo 10 del código del condado), usted debe mantener siempre un seguro de responsabilidad pública con los límites del Capítulo 10. La póliza debe llevar un endoso para que la aseguradora avise al secretario de la Junta Calificadora de Oficios de la Construcción (CTQB) al menos 30 días antes de cancelarla, y el certificado va dirigido al Departamento de Recursos Regulatorios y Económicos (RER) del condado ([Miami-Dade](' + S.mdRenew + ')). Al renovar su GL, confirme que el condado tenga el certificado nuevo.' },
    { type: 'p', text: 'El recibo del impuesto local de negocios (business tax receipt) es aparte. En Miami-Dade va del 1 de octubre al 30 de septiembre, y un negocio ubicado dentro de una ciudad necesita el recibo de la ciudad y también el del condado ([Recaudador de Impuestos de Miami-Dade](' + S.lbtr + ')). En nuestra guía de [licencias para pequeños negocios en Miami-Dade](/es/blog/start-small-business-miami-dade-licenses) está el calendario completo.' },

    { type: 'h2', text: '3. Describa el trabajo que realmente hace hoy' },
    { type: 'p', text: 'La póliza GL se basa en la descripción de sus operaciones. Compárela con los trabajos de este año:' },
    { type: 'ul', items: [
      'trabajos nuevos, como el pintor que ahora también hace pressure washing;',
      'cuánto trabajo es residencial, comercial o de construcción nueva;',
      'dónde trabaja: Florida City, Homestead, Kendall u otras zonas de Miami-Dade;',
      'qué parte del trabajo subcontrata y a quién;',
      'cuántos empleados tiene ahora, incluidos los de temporada.',
    ] },
    { type: 'p', text: 'Si la descripción ya no coincide, dígaselo a su agente antes de la renovación, no después de un reclamo.' },

    { type: 'h2', text: '4. Ponga al día su lista de asegurados adicionales y titulares de certificados' },
    { type: 'p', text: 'Antes de enero, haga la lista de los clientes que le piden certificado (contratistas generales, administradores, asociaciones, el condado) y anote para cada uno:' },
    { type: 'ul', items: [
      'el nombre legal exacto y la dirección postal;',
      'si el contrato pide figurar como **asegurado adicional** (un endoso en la póliza) o solo un certificado;',
      'las fechas del contrato y cualquier redacción especial que exija el cliente.',
    ] },
    { type: 'p', text: 'El certificado solo resume la póliza. Nuestra [guía sobre el asegurado adicional](/es/blog/additional-insured-vs-certificate-florida) explica la diferencia.' },

    { type: 'h2', text: '5. Pida certificados nuevos a sus subcontratistas' },
    { type: 'p', text: 'Si usted subcontrata parte de una obra, la ley de Florida lo hace responsable del workers’ comp de los empleados del sub que no tenga su propia cobertura ([s. 440.10(1)(b)](' + S.s44010 + ')). El contratista debe exigir a cada sub prueba de workers’ comp, y un sub constituido como corporación con un oficial exento debe entregar copia del certificado de exención ([s. 440.10(1)(c)](' + S.s44010 + ')).' },
    { type: 'ul', items: [
      'Pida a cada uno un certificado vigente de workers’ comp o de exención, además del certificado GL.',
      'Compare los vencimientos con las fechas de sus obras. La exención en la construcción vale 2 años ([s. 440.05](' + S.s44005 + ')).',
      'Consulte las pólizas de workers’ comp reportadas en la [base de datos Proof of Coverage](' + S.poc + ') de la División de Compensación al Trabajador.',
    ] },
    { type: 'p', text: 'Más sobre el tema: [certificados de los subcontratistas](/es/blog/subcontractor-insurance-certificates-florida), [exenciones en la construcción](/es/blog/workers-comp-exemption-florida-construction) y [¿ayudante empleado o 1099?](/es/blog/helper-employee-or-1099-florida-workers-comp).' },

    { type: 'h2', text: '6. Reúna los incidentes, reclamos y avisos del año' },
    { type: 'p', text: 'Anote lo que pasó este año: daños en una obra, una lesión en el sitio, una queja por defectos o un aviso de reclamo del Capítulo 558. Según la ley de Florida, enviar a su aseguradora una copia del aviso 558 no cuenta como reclamo de seguro, salvo que la póliza diga otra cosa, pero eso no lo libera de las condiciones de la propia póliza ([s. 558.004(13)](' + S.s558004 + ')). Nuestra [guía del Capítulo 558](/es/blog/chapter-558-notice-contractors-florida) explica los plazos.' },
    { type: 'p', text: 'Guarde también las pólizas vencidas. Una demanda por el diseño o la construcción de una mejora a un inmueble por lo general debe presentarse dentro de 4 años, contados desde el certificado de ocupación o de terminación (o el abandono de la obra), o desde que se descubre un defecto oculto, y en todo caso dentro de **7 años** desde la primera de esas fechas ([s. 95.11(3)(b)](' + S.s9511 + ')). Archive la póliza vieja y los certificados con los papeles de cada obra.' },

    { type: 'h2', text: '7. Preguntas para la renovación' },
    { type: 'ul', items: [
      '¿Mis límites cumplen el mínimo de la licencia y lo que piden mis contratos?',
      '¿La póliza incluye cobertura de operaciones terminadas (completed operations)?',
      '¿Los endosos de asegurado adicional son generales (blanket) o por nombre, y su redacción coincide con mis contratos?',
      '¿Mis camionetas tienen su propia póliza de auto comercial? Vea nuestra [lista para renovar el auto comercial](/es/blog/commercial-auto-renewal-checklist-florida).',
      '¿Me serviría una [póliza umbrella](/es/umbrella-insurance-florida-city) para los contratos que piden límites más altos?',
    ] },
    { type: 'p', text: 'Un agente con licencia puede revisar las respuestas con usted. Más sobre coberturas: [seguro para contratistas en Florida](/es/contractor-insurance-florida), [seguro para handyman](/es/handyman-insurance-florida) y [seguros comerciales](/es/commercial-insurance-florida-city).' },
    { type: 'callout', title: '¿Se acerca la renovación de su GL?', text: 'Envíenos su número de licencia, el tipo de trabajo que hace y su lista de certificados por el [formulario de cotización](/es/quote) o llame al [(305) 859-3953](' + TEL + '). Nuestra oficina está en 33550 S Dixie Hwy, Suite 102, Florida City (lunes a viernes de 9 a 6, sábados con cita), y atendemos en español, inglés y ruso. La cobertura depende de la póliza que elija. Esta es información general, no asesoría legal.' },
  ],
  faq: [
    { q: '¿Mi licencia del DBPR se renueva al mismo tiempo que mi póliza GL?', a: 'Por lo general, no. Los contratistas certificados renuevan el 31 de agosto de los años pares y los registrados el 31 de agosto de los años impares, mientras que la póliza sigue su propio período.' },
    { q: '¿El certificado de seguro convierte a mi cliente en asegurado adicional?', a: 'No. El certificado resume la póliza. La condición de asegurado adicional viene de un endoso en la póliza, así que revise lo que pide cada contrato.' },
    { q: '¿Debo avisar a mi aseguradora de un aviso del Capítulo 558?', a: 'Lea las condiciones de aviso de su póliza y hable pronto con su agente. Según la ley, la copia enviada a la aseguradora no es un reclamo, salvo que la póliza diga otra cosa.' },
    { q: '¿Cuánto tiempo debo guardar las pólizas GL viejas?', a: 'Una demanda por defectos de construcción puede presentarse hasta 7 años después del certificado de ocupación o de terminación, así que guarde las pólizas y los certificados vencidos con los papeles de la obra al menos ese tiempo.' },
  ],
  sources: [
    { label: 'Estatutos de Florida, s. 489.115 (2026): certificación y registro; declaración de seguros', url: S.s489115 },
    { label: 'DBPR: preguntas frecuentes de la industria de la construcción (mínimos de seguro)', url: S.dbprFaq },
    { label: 'DBPR: cuándo se renueva la licencia de contratista', url: S.cilb },
    { label: 'DBPR Online Services: Verify a Licensee', url: S.verify },
    { label: 'Estatutos de Florida, s. 489.116 (2026): estado inactivo y moroso', url: S.s489116 },
    { label: 'Condado de Miami-Dade: renovación del certificado de competencia', url: S.mdRenew },
    { label: 'Recaudador de Impuestos de Miami-Dade: impuesto local de negocios', url: S.lbtr },
    { label: 'Estatutos de Florida, s. 440.10 (2026): responsabilidad por la compensación; subcontratistas', url: S.s44010 },
    { label: 'Estatutos de Florida, s. 440.05 (2026): certificados de exención', url: S.s44005 },
    { label: 'DFS de Florida, División de Compensación al Trabajador: Proof of Coverage', url: S.poc },
    { label: 'Estatutos de Florida, s. 558.004 (2026): aviso y oportunidad de reparar', url: S.s558004 },
    { label: 'Estatutos de Florida, s. 95.11 (2026): plazos para acciones de construcción', url: S.s9511 },
  ],
};

const ru: PostTranslation = {
  title: 'Продление general liability в конце года: чек-лист для подрядчиков и мастеров во Флориде',
  metaTitle: 'Продление GL: чек-лист для подрядчиков | M&K Agency',
  description: 'Скоро продлевать полис general liability? Проверьте лицензию, документы округа, описание работ, список additional insured и сертификаты субподрядчиков.',
  ogAlt: 'Иллюстрация: жёлтая строительная каска, ящик с инструментами и чек-лист на планшете рядом с настенным календарём с обведённым днём, синий щит с галочкой и пальма',
  excerpt: 'У многих подрядчиков полис общей ответственности продлевается под Новый год, как раз перед январскими запросами сертификатов. Короткий чек-лист: лицензия, документы и сам полис.',
  category: 'Страхование подрядчиков',
  body: [
    { type: 'p', text: 'У многих подрядчиков полис general liability (GL, страхование общей гражданской ответственности) продлевается в районе Нового года, а в январе генподрядчики, управляющие компании и домовладельцы снова начинают просить сертификаты. Продление — единственный момент в году, когда стоит положить рядом полис, документы по лицензии и бумаги, которые лежат у вас в машине, и сверить их. Ниже — что проверить до начала нового срока. Подробно о каждом документе — в наших материалах о [сертификате страхования (COI)](/ru/blog/certificate-of-insurance-contractors-florida), о [разнице между additional insured и сертификатом](/ru/blog/additional-insured-vs-certificate-florida) и о [сертификатах субподрядчиков](/ru/blog/subcontractor-insurance-certificates-florida).' },

    { type: 'h2', text: '1. Убедитесь, что лицензия активна и страховка под неё по-прежнему подходит' },
    { type: 'p', text: 'Если у вас есть государственная сертификация или регистрация от Совета по лицензированию в строительстве (CILB), страховка — часть лицензии. Перед продлением вы подписываете аффидевит о том, что у бизнеса есть workers’ compensation по главе 440, а также страхование ответственности перед третьими лицами и имущественного ущерба в суммах, установленных правилами совета ([s. 489.115(5)(a)](' + S.s489115 + ')). По данным DBPR, при активной лицензии эти минимумы нужно поддерживать **постоянно** ([DBPR](' + S.dbprFaq + ')):' },
    { type: 'ul', items: [
      '**Генеральные подрядчики и подрядчики категории building:** $300 000 ответственности и $50 000 имущественного ущерба.',
      '**Все остальные категории:** $100 000 ответственности и $25 000 имущественного ущерба или суммы, установленные правилами совета.',
      '**Workers’ compensation:** полис или освобождение (exemption).',
    ] },
    { type: 'p', text: 'Найдите свою запись через поиск DBPR [Verify a Licensee](' + S.verify + '). Проверьте, что статус активный и что название бизнеса совпадает с named insured в полисе. Без активной лицензии владелец сертификата или регистрации не вправе заниматься подрядными работами ([s. 489.116(1)](' + S.s489116 + ')). Лицензия штата и полис GL живут по разным календарям: сертифицированные подрядчики продлевают лицензию 31 августа чётных лет, зарегистрированные — 31 августа нечётных ([DBPR](' + S.cilb + ')). Значит, у зарегистрированных подрядчиков ближайший срок — 31 августа 2027 года. Запишите обе даты в одном месте.' },

    { type: 'h2', text: '2. Документы округа: certificate of competency и местный налог' },
    { type: 'p', text: 'Если у вас есть certificate of competency округа Майами-Дейд по главе 10 кодекса округа, округ требует постоянно держать страхование ответственности с лимитами из главы 10. В полисе должен быть эндорсмент, по которому страховщик уведомляет секретаря Construction Trades Qualifying Board (CTQB) не позднее чем за 30 дней до отмены полиса, а сертификат оформляется на Департамент регулирования и экономических ресурсов (RER) округа ([Майами-Дейд](' + S.mdRenew + ')). Когда продлится GL, убедитесь, что у округа есть новый сертификат.' },
    { type: 'p', text: 'Квитанция местного налога на бизнес (business tax receipt) — отдельный документ. В Майами-Дейд она действует с 1 октября по 30 сентября, а бизнесу, который находится в черте города, нужны две квитанции: городская и окружная ([налоговая служба Майами-Дейд](' + S.lbtr + ')). Полный календарь продлений — в нашем материале о [лицензиях для малого бизнеса в Майами-Дейд](/ru/blog/start-small-business-miami-dade-licenses).' },

    { type: 'h2', text: '3. Опишите, чем вы занимаетесь на самом деле' },
    { type: 'p', text: 'Полис GL оформляется по описанию вашей деятельности, поэтому сверьте это описание с работами за год:' },
    { type: 'ul', items: [
      'новые виды работ, которые вы начали делать: например, маляр, который теперь ещё и моет фасады под давлением, или хендимен, взявшийся за небольшой ремонт;',
      'соотношение жилых, коммерческих объектов и нового строительства;',
      'где вы работаете: Флорида-Сити, Хомстед, Кендалл или другие районы Майами-Дейд;',
      'какую часть работ отдаёте субподрядчикам и кому;',
      'сколько у вас сейчас сотрудников, включая новых и сезонных помощников.',
    ] },
    { type: 'p', text: 'Если описание уже не соответствует действительности, скажите об этом агенту до продления, а не после страхового случая. Покрыта ли конкретная работа, зависит от формулировок полиса.' },

    { type: 'h2', text: '4. Обновите список additional insured и получателей сертификатов' },
    { type: 'p', text: 'До января составьте список всех клиентов, которые просят у вас сертификат: генподрядчики, управляющие компании, ассоциации кондоминиумов и домовладельцев, округ. Для каждого запишите:' },
    { type: 'ul', items: [
      'точное юридическое название и почтовый адрес;',
      'нужно ли по договору включить клиента в полис как **additional insured** (через эндорсмент) или достаточно сертификата;',
      'сроки договора и особые формулировки, которых требует клиент;',
      'кому в офисе клиента отправлять новый сертификат.',
    ] },
    { type: 'p', text: 'Сертификат лишь кратко описывает полис и никого в него не добавляет. Разница подробно разобрана в нашем [материале об additional insured](/ru/blog/additional-insured-vs-certificate-florida). Если передать список вместе с продлением, новые сертификаты можно разослать сразу после того, как полис продлится.' },

    { type: 'h2', text: '5. Соберите свежие сертификаты субподрядчиков' },
    { type: 'p', text: 'Когда подрядчик передаёт часть работ субподрядчику, закон Флориды считает работников подрядчика и субподрядчиков на этом объекте занятыми в одном бизнесе, и подрядчик отвечает за workers’ comp для работников субподрядчика, если тот не оформил собственное покрытие ([s. 440.10(1)(b)](' + S.s44010 + ')). Подрядчик обязан требовать от каждого субподрядчика подтверждение workers’ comp, а корпорация-субподрядчик с освобождённым офицером должна дать копию сертификата освобождения ([s. 440.10(1)(c)](' + S.s44010 + ')).' },
    { type: 'ul', items: [
      'Составьте список субподрядчиков, с которыми планируете работать в следующем году.',
      'Попросите у каждого действующий сертификат workers’ comp или освобождения, а также сертификат GL.',
      'Сверьте сроки действия с датами ваших объектов. Освобождение в строительстве действует 2 года ([s. 440.05](' + S.s44005 + ')).',
      'Проверьте заявленные полисы workers’ comp в [базе Proof of Coverage](' + S.poc + ') Отдела компенсаций работникам.',
    ] },
    { type: 'p', text: 'Подробнее: [сертификаты субподрядчиков](/ru/blog/subcontractor-insurance-certificates-florida), [освобождение от workers’ comp в строительстве](/ru/blog/workers-comp-exemption-florida-construction) и [помощник — сотрудник или 1099?](/ru/blog/helper-employee-or-1099-florida-workers-comp).' },

    { type: 'h2', text: '6. Соберите происшествия, претензии и уведомления за год' },
    { type: 'p', text: 'Запишите всё, что случилось за год: ущерб имуществу на объекте, травму на площадке, жалобу на дефект или уведомление о претензии по главе 558. По закону Флориды копия уведомления 558, отправленная страховщику, не считается страховым требованием, если в полисе не сказано иное, но это не освобождает вас от условий самого полиса ([s. 558.004(13)](' + S.s558004 + ')). Сроки разобраны в нашем [материале о Chapter 558](/ru/blog/chapter-558-notice-contractors-florida).' },
    { type: 'p', text: 'Храните и старые полисы. Иск, связанный с проектированием или строительством объекта недвижимости, как правило, нужно подать в течение 4 лет — со дня выдачи certificate of occupancy или certificate of completion (либо с момента, когда стройку бросили), а при скрытом дефекте — с момента его обнаружения. И в любом случае не позднее **7 лет** с самой ранней из этих дат ([s. 95.11(3)(b)](' + S.s9511 + ')). Работа, сданная несколько лет назад, ещё может обернуться претензией, поэтому храните старый полис и сертификаты вместе с документами по объекту.' },

    { type: 'h2', text: '7. Что спросить при продлении' },
    { type: 'ul', items: [
      'Соответствуют ли мои лимиты минимуму для лицензии и требованиям моих договоров?',
      'Есть ли в полисе покрытие завершённых работ (completed operations)?',
      'Эндорсменты additional insured общие (blanket) или именные, и совпадают ли их формулировки с моими договорами?',
      'Застрахованы ли инструменты и оборудование отдельным полисом, например inland marine?',
      'Есть ли у моих рабочих машин собственный полис commercial auto? См. наш [чек-лист продления коммерческой автостраховки](/ru/blog/commercial-auto-renewal-checklist-florida).',
      'Поможет ли [полис umbrella](/ru/umbrella-insurance-florida-city) с договорами, где требуют более высокие лимиты?',
      'Меняются ли при продлении исключения для моего вида работ?',
    ] },
    { type: 'p', text: 'Ответы зависят от полиса и вашего бизнеса, и лицензированный агент может разобрать их вместе с вами. Подробнее о покрытии: [страхование подрядчиков во Флориде](/ru/contractor-insurance-florida), [страхование для хендименов](/ru/handyman-insurance-florida), [коммерческое страхование](/ru/commercial-insurance-florida-city) и [русскоязычный страховой агент в Майами](/ru/russian-speaking-insurance-agent-miami).' },
    { type: 'callout', title: 'Скоро продление GL?', text: 'Пришлите номер лицензии, описание работ и список сертификатов через [форму запроса](/ru/quote) или позвоните по номеру [(305) 859-3953](' + TEL + '). Наш офис: 33550 S Dixie Hwy, Suite 102, Florida City (понедельник–пятница 9–6, суббота по записи); говорим по-русски, по-английски и по-испански. Покрытие зависит от выбранного полиса. Это общая информация, а не юридическая консультация.' },
  ],
  faq: [
    { q: 'Лицензия DBPR продлевается одновременно с полисом GL?', a: 'Как правило, нет. Сертифицированные подрядчики продлевают лицензию 31 августа чётных лет, зарегистрированные — 31 августа нечётных, а у полиса свой срок. Обязательная страховка должна действовать всё время, пока лицензия активна.' },
    { q: 'Сертификат страхования делает моего клиента additional insured?', a: 'Нет. Сертификат лишь кратко описывает полис. Статус additional insured даёт эндорсмент к полису, поэтому проверяйте, что требует каждый договор.' },
    { q: 'Нужно ли сообщать страховщику об уведомлении по главе 558?', a: 'Прочитайте в полисе условия об уведомлении и сразу поговорите с агентом. По закону Флориды копия уведомления, отправленная страховщику, не считается требованием, если в полисе не сказано иное, а условия полиса продолжают действовать.' },
    { q: 'Сколько хранить старые полисы GL?', a: 'Иск о строительном дефекте можно подать в течение 7 лет после certificate of occupancy или certificate of completion, поэтому храните старые полисы и сертификаты вместе с документами по объекту как минимум столько же. По своей ситуации посоветуйтесь с юристом.' },
  ],
  sources: [
    { label: 'Статуты Флориды, s. 489.115 (2026): сертификация и регистрация; аффидевит о страховании', url: S.s489115 },
    { label: 'DBPR: частые вопросы строительной отрасли (минимумы страхования)', url: S.dbprFaq },
    { label: 'DBPR: когда продлевать лицензию подрядчика', url: S.cilb },
    { label: 'DBPR Online Services: Verify a Licensee', url: S.verify },
    { label: 'Статуты Флориды, s. 489.116 (2026): неактивный и просроченный статус', url: S.s489116 },
    { label: 'Округ Майами-Дейд: продление certificate of competency', url: S.mdRenew },
    { label: 'Налоговая служба Майами-Дейд: местный налог на бизнес', url: S.lbtr },
    { label: 'Статуты Флориды, s. 440.10 (2026): ответственность за компенсацию; субподрядчики', url: S.s44010 },
    { label: 'Статуты Флориды, s. 440.05 (2026): сертификаты освобождения', url: S.s44005 },
    { label: 'DFS Флориды, Отдел компенсаций работникам: Proof of Coverage', url: S.poc },
    { label: 'Статуты Флориды, s. 558.004 (2026): уведомление и возможность исправить дефект', url: S.s558004 },
    { label: 'Статуты Флориды, s. 95.11 (2026): сроки исковой давности по строительству', url: S.s9511 },
  ],
};

export const post: BlogPost = {
  slug: SLUG,
  datePublished: '2026-12-09',
  translations: { en, es, ru },
};
