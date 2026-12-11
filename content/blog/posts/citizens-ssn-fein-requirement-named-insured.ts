import type { BlogPost, PostTranslation } from '../types';

// New 2026-12-11 (ET), calendar row 83, requested by the owner on Dec. 11. Every fact checked the morning of Friday, Dec. 11, 2026
// against official sources only (notes: /workspace/articles/citizens-ssn-fein-requirement-named-insured_sources.md):
// - Citizens Agent Updates Bulletin 12.10.26 "Reminder: Valid Social Security Numbers/FEINs Requirements": OFAC/SDN list; valid
//   SSN/FEIN required on Personal and Commercial lines new business for first named insureds and additional named insureds;
//   additional interests screened but no SSN/FEIN required; screening when a named insured or additional interest is added or
//   updated; date of birth required for individual named insureds; also used for loss history reports, claims, unclaimed property;
//   PolicyCenter: "A valid SSN or FEIN or is required"; if found on OFAC list post-issuance the account is blocked and notified;
//   SSNs/FEINs encrypted, used only for these reasons.
// - Citizens bulletin 11.29.21 (original): new business effective Feb. 1, 2022 and later; refers to the Oct. 28, 2021 bulletin.
// - Citizens Privacy Policy page: SSN purposes (loss history s. 627.351(6)(n); clearinghouse s. 627.3518(3)(e); unclaimed property
//   ch. 717; claims s. 627.351(6)(k); OFAC 31 CFR 501 et seq.), s. 119.071(5) F.S.
// - Citizens bulletin 10.01.26 (2026 Personal Lines form changes, effective Dec. 1, 2026): privacy notices updated on SSN purposes.
// - Citizens Personal Lines New Business Submission Guide (03.18.2025): SSN/Taxpayer ID required; enter correct legal name, DOB, SSN/TIN,
//   address; LLC = "New Company".
// - OFAC FAQ 1; IRS EIN page (CP575, Letter 147C); SSA pub EN-05-10064; SSA OIG alert 2026-08-31; IdentityTheft.gov (FTC);
//   Citizens support answer 3111 (Customer Care 866.411.2742).
// No private insurer named, no rates. Not described as a new law: Citizens itself calls it a reminder.

const S = {
  bulletin: 'https://www.citizensfla.com/-/20261210-reminder-valid-social-security-numbers/feins-requirements',
  original: 'https://www.citizensfla.com/-/20211129-social-security-numbers/feins-requirements',
  privacy: 'https://www.citizensfla.com/privacy',
  forms: 'https://www.citizensfla.com/-/20261001-2026-form-changes-1',
  guide: 'https://citizenstraining.citizensfla.com/courses/core/CIS_Resources/Job_Aids/PolicyCenter/NewBusinessSubmission.pdf',
  ofac: 'https://ofac.treasury.gov/faqs/topic/1501',
  irs: 'https://www.irs.gov/businesses/small-businesses-self-employed/employer-id-numbers',
  ssaPub: 'https://www.ssa.gov/pubs/EN-05-10064.pdf',
  oig: 'https://oig.ssa.gov/scam-alerts/2026-08-31-protect-your-social-security-number/',
  idtheft: 'https://www.identitytheft.gov/',
  care: 'https://securesupport.citizensfla.com/app/answers/detail/a_id/3111/~/what-documentation-is-required-to-change-or-delete-a-named-insured',
};
const TEL = 'tel:+13058593953';

const en: PostTranslation = {
  title: 'Citizens and Your SSN or FEIN: What the Dec. 10, 2026 Reminder Says',
  metaTitle: 'Citizens SSN/FEIN Requirement for Named Insureds | M&K Agency',
  description: 'Citizens’ Dec. 10, 2026 bulletin reminds agents a valid SSN or FEIN is required for named insureds on new business. What it covers and how to share it safely.',
  excerpt: 'On Dec. 10, 2026 Citizens reminded agents that new Personal and Commercial lines business needs a valid SSN or FEIN for each named insured. Here is what it covers, why, and how to share it safely.',
  ogAlt: 'Illustration of a policy folder with a blue padlock, an ID-style card with a check mark and a magnifying glass on a desk',
  category: 'Homeowners insurance',
  body: [
    { type: 'p', text: 'On December 10, 2026, Citizens Property Insurance Corporation published a bulletin for agents called [Reminder: Valid Social Security Numbers/FEINs Requirements](' + S.bulletin + '). If you are applying for a new Citizens policy, or adding someone to one, expect your agent to ask for a valid Social Security number (SSN) for each person on the policy, or a Federal Employer Identification Number (FEIN) when the named insured is a company, such as an LLC. Citizens calls it a **reminder**: the requirement is not new, and we’ll show where it started.' },
    { type: 'callout', title: 'In short', text: 'Citizens requires a valid SSN or FEIN for the first named insured and each additional named insured on new Personal and Commercial lines business, plus a date of birth for individuals. It says the numbers are used for federal sanctions screening, loss history reports, claims and unclaimed property reporting. Give your number only in a conversation you started yourself.' },

    { type: 'h2', text: 'What the bulletin says' },
    { type: 'ul', items: [
      '**Who:** the **first named insured** and every **additional named insured**.',
      '**Which business:** **new business** in both Personal and Commercial lines. The bulletin does not mention renewals.',
      '**What number:** a valid SSN for an individual, or a valid FEIN for an entity. In Citizens’ policy system, PolicyCenter, the bulletin says a valid SSN or FEIN “is required.”',
      '**Date of birth:** Citizens also requires it for named insureds who are individuals.',
      '**Additional interests:** they are screened too, but Citizens says it does **not** require their SSNs or FEINs.',
      '**Changes:** screening also takes place if any named insured or additional interest is added or updated on a policy.',
    ] },

    { type: 'h2', text: 'It is a reminder, not a new rule' },
    { type: 'p', text: 'Citizens first announced this in a [bulletin dated November 29, 2021](' + S.original + '), which refers to an Agent Updates Bulletin of October 28, 2021. That bulletin said Citizens would require SSNs and FEINs on Personal and Commercial lines new business with an effective date of **February 1, 2022** or later, for the same two groups: first named insureds and additional named insureds. The 2026 reminder repeats that list and stresses that the number must be **valid**. It does not say why Citizens chose to repeat it now, so we won’t guess.' },

    { type: 'h2', text: 'Why Citizens asks for it' },
    { type: 'p', text: 'The stated main reason is sanctions compliance. The U.S. Treasury’s [Office of Foreign Assets Control (OFAC)](' + S.ofac + ') administers and enforces economic and trade sanctions, and keeps the Specially Designated Nationals (SDN) list. Citizens says it is prohibited from doing business with anyone on that list, so it runs OFAC screenings, and the SSN or FEIN is what it uses to do so.' },
    { type: 'p', text: 'Citizens adds that the number makes results more accurate when it is **obtaining loss history reports**, **processing insurance claims** and **reporting unclaimed property** to state government agencies. Its [privacy page](' + S.privacy + ') lists the same purposes, adds the Property Insurance Clearinghouse under section 627.3518(3)(e), Florida Statutes, and cites 31 CFR 501 et seq. for the OFAC purpose. It also says Citizens collects Social Security numbers only where specifically authorized or imperative for its duties, under section 119.071(5), Florida Statutes.' },
    { type: 'p', text: 'Citizens updated its privacy notices for the December 1, 2026 policy forms “regarding the purposes for which Social Security numbers are collected” ([2026 form changes bulletin](' + S.forms + ')).' },

    { type: 'h2', text: 'What “valid” means at the application' },
    { type: 'p', text: 'The agent enters the information in PolicyCenter. Citizens’ [agent guide for new business](' + S.guide + ') says a Social Security or taxpayer identification number is required, and tells agents to enter the **correct legal name, date of birth, Social Security number and address** so that loss history reports don’t come back excessive or incorrect. For an LLC, it says to add the applicant as a company so the format is correct.' },
    { type: 'p', text: 'In practice, bring what lets us match each name to its number:' },
    { type: 'ul', items: [
      '**Each person on the policy:** full legal name, date of birth and SSN, including a spouse or co-owner who will be an additional named insured.',
      '**A company or LLC:** the exact registered name and FEIN. The IRS says an EIN can be confirmed with the CP575 notice or a Letter 147C, and its [EIN page](' + S.irs + ') explains how to find a lost number.',
    ] },
    { type: 'p', text: 'The bulletin speaks only of an SSN or FEIN. It doesn’t address someone who has neither, so if that is your situation, tell us before you apply and we will ask rather than guess.' },

    { type: 'h2', text: 'What happens if it is missing, or if there is a match' },
    { type: 'p', text: 'The bulletin lists a valid SSN or FEIN as required and describes no alternative. It doesn’t describe a separate penalty for leaving it out, so there is nothing more we can responsibly add.' },
    { type: 'p', text: 'It does describe one outcome. If, after a policy is issued, the individual or entity is found to be on an OFAC restrictions or sanctions list, Citizens says it will **block the corresponding account** under OFAC requirements and notify them of the blocked status.' },

    { type: 'h2', text: 'How to share your SSN safely' },
    { type: 'p', text: 'Citizens says SSNs and FEINs are encrypted in its systems and used only for the reasons above. Your side matters too. The Social Security Administration advises asking **why your number is needed, how it will be used and what happens if you refuse** ([SSA publication](' + S.ssaPub + ')). It also warns that scammers pose by phone, email, text or social media as someone who legitimately needs your information.' },
    { type: 'ol', items: [
      '**Give it only when you started the conversation:** with your licensed agent, as part of an application you asked for.',
      '**Don’t answer an unexpected request.** The SSA Office of Inspector General says: don’t share your SSN with anyone who contacts you first, and hang up on unexpected contacts ([alert, Aug. 31, 2026](' + S.oig + ')).',
      '**Verify first.** If a caller or message says it is from Citizens, call your agent or Citizens Customer Care at 866.411.2742 (the number on [Citizens’ support site](' + S.care + ')) rather than a number they gave you.',
      '**If your number was misused,** report it at [IdentityTheft.gov](' + S.idtheft + '), the Federal Trade Commission’s reporting site.',
    ] },

    { type: 'h2', text: 'Before you apply' },
    { type: 'ol', items: [
      'List every person and entity that will be a named insured, and who will be an additional named insured.',
      'Gather legal names, dates of birth and SSNs, or the exact entity name and FEIN.',
      'If you are also buying or renewing flood coverage, read [Citizens’ flood requirement](/en/blog/citizens-flood-insurance-requirement-2027), which starts Jan. 1, 2027.',
      'If you received a take-out letter, see [how to compare a Citizens take-out offer](/en/blog/citizens-takeout-offer) before the deadline on your letter.',
    ] },

    { type: 'h2', text: 'How M&K Agency can help' },
    { type: 'p', text: 'Call [(305) 859-3953](' + TEL + ') or visit 33550 S Dixie Hwy, Suite 102, Florida City (Monday–Friday 9–6, Saturday by appointment). A licensed agent can tell you before you apply what information each named insured needs to have ready, in English, Spanish or Russian. See also our [homeowners insurance](/en/homeowners-insurance-florida-city) page or [request a quote](/en/quote).' },
    { type: 'p', text: 'Coverage depends on the terms of the policy you choose. Talk with a licensed agent about your situation.' },
  ],
  faq: [
    { q: 'Is the Citizens SSN/FEIN requirement new in 2026?', a: 'No. Citizens announced it in 2021 for new business effective February 1, 2022 or later. Its December 10, 2026 bulletin is a reminder that a valid number is required.' },
    { q: 'Does an additional named insured need to give an SSN too?', a: 'Yes. The bulletin requires a valid SSN or FEIN for the first named insured and for additional named insureds. Additional interests are screened, but their SSNs or FEINs are not required.' },
    { q: 'I own the home through an LLC. What does Citizens need?', a: 'A valid FEIN for the entity as a named insured. Citizens’ agent guide says to enter an LLC as a company. The bulletin does not address any other situation.' },
    { q: 'Does the bulletin apply to renewals?', a: 'The bulletin speaks of new business. It also says screenings take place whenever a named insured or additional interest is added or updated on a policy.' },
  ],
  sources: [
    { label: 'Citizens Property Insurance Corporation: Reminder: Valid Social Security Numbers/FEINs Requirements (Dec. 10, 2026)', url: S.bulletin },
    { label: 'Citizens: Social Security Numbers/FEINs Requirements (Nov. 29, 2021)', url: S.original },
    { label: 'Citizens: Privacy Policy and Social Security number use', url: S.privacy },
    { label: 'Citizens: Personal Lines 2026 Form Changes (Oct. 1, 2026)', url: S.forms },
    { label: 'Citizens: Personal Lines New Business Submission Guide (agent job aid, March 2025)', url: S.guide },
    { label: 'U.S. Treasury OFAC: Basic Information on OFAC and Sanctions', url: S.ofac },
    { label: 'IRS: Employer identification number', url: S.irs },
    { label: 'Social Security Administration: Identity Theft and Your Social Security Number', url: S.ssaPub },
    { label: 'SSA Office of the Inspector General: Protect Your Social Security Number (Aug. 31, 2026)', url: S.oig },
    { label: 'Federal Trade Commission: IdentityTheft.gov', url: S.idtheft },
    { label: 'Citizens support: Customer Care contact', url: S.care },
  ],
};

const es: PostTranslation = {
  title: 'Citizens y su SSN o FEIN: qué dice el recordatorio del 10 de diciembre de 2026',
  metaTitle: 'Citizens: SSN o FEIN de los asegurados | M&K Agency',
  description: 'Citizens recordó el 10 de dic. de 2026 que el negocio nuevo exige un SSN o FEIN válido a los asegurados nombrados. Qué incluye y cómo darlo con seguridad.',
  excerpt: 'El 10 de diciembre de 2026 Citizens recordó a los agentes que el negocio nuevo de líneas personales y comerciales necesita un SSN o FEIN válido por cada asegurado nombrado. Qué incluye, para qué y cómo darlo con seguridad.',
  ogAlt: 'Ilustración de una carpeta de póliza con un candado azul, una tarjeta de identificación con una marca de verificación y una lupa sobre un escritorio',
  category: 'Seguro de casa',
  body: [
    { type: 'p', text: 'El 10 de diciembre de 2026, Citizens Property Insurance Corporation publicó para los agentes un boletín titulado [Reminder: Valid Social Security Numbers/FEINs Requirements](' + S.bulletin + ') (recordatorio sobre los números de Seguro Social y FEIN válidos). Si va a solicitar una póliza nueva de Citizens, o a añadir a alguien a una existente, es probable que su agente le pida un número de Seguro Social (SSN) válido de cada persona de la póliza o, si el asegurado nombrado es una empresa, como una LLC, su número de identificación patronal federal (FEIN). Citizens lo llama **recordatorio**: el requisito no es nuevo, y más abajo vemos de dónde viene.' },
    { type: 'callout', title: 'En resumen', text: 'Citizens exige un SSN o FEIN válido del primer asegurado nombrado y de cada asegurado nombrado adicional en el negocio nuevo de líneas personales y comerciales, además de la fecha de nacimiento de las personas físicas. Según Citizens, se usa para la verificación de sanciones federales, los informes de historial de pérdidas, los reclamos y el reporte de propiedad no reclamada. Dé su número solo en una conversación que usted mismo haya iniciado.' },

    { type: 'h2', text: 'Qué dice el boletín' },
    { type: 'ul', items: [
      '**A quién:** al **primer asegurado nombrado** (first named insured) y a cada **asegurado nombrado adicional** (additional named insured).',
      '**En qué negocio:** en el **negocio nuevo** de líneas personales y comerciales. El boletín no menciona las renovaciones.',
      '**Qué número:** un SSN válido si es una persona, o un FEIN válido si es una entidad. El boletín dice que, en PolicyCenter (el sistema de pólizas de Citizens), un SSN o FEIN válido “es obligatorio”.',
      '**Fecha de nacimiento:** Citizens también la exige a los asegurados nombrados que son personas físicas.',
      '**Intereses adicionales (additional interests):** también se revisan, pero Citizens dice que **no** exige su SSN ni su FEIN.',
      '**Cambios:** la verificación también se hace cuando se añade o se actualiza un asegurado nombrado o un interés adicional en una póliza.',
    ] },

    { type: 'h2', text: 'Es un recordatorio, no una regla nueva' },
    { type: 'p', text: 'Citizens lo anunció por primera vez en un [boletín del 29 de noviembre de 2021](' + S.original + '), que remite a un boletín para agentes del 28 de octubre de 2021. Allí decía que exigiría SSN y FEIN en el negocio nuevo de líneas personales y comerciales con fecha de vigencia del **1 de febrero de 2022** en adelante, para los mismos dos grupos: primeros asegurados nombrados y asegurados nombrados adicionales. El recordatorio de 2026 repite esa lista y subraya que el número debe ser **válido**. No explica por qué Citizens decidió repetirlo ahora, así que no vamos a suponerlo.' },

    { type: 'h2', text: 'Por qué lo pide Citizens' },
    { type: 'p', text: 'El motivo principal que indica es el cumplimiento de sanciones. La [Oficina de Control de Activos Extranjeros (OFAC)](' + S.ofac + ') del Departamento del Tesoro de EE. UU. administra y hace cumplir sanciones económicas y comerciales, y mantiene la lista de Nacionales Especialmente Designados (SDN). Citizens afirma que tiene prohibido hacer negocios con quien figure en esa lista, por eso realiza verificaciones OFAC, y para hacerlas usa el SSN o el FEIN.' },
    { type: 'p', text: 'Citizens añade que el número da resultados más precisos al **obtener informes de historial de pérdidas**, **tramitar reclamos** y **reportar propiedad no reclamada** a las agencias estatales. Su [página de privacidad](' + S.privacy + ') enumera los mismos fines, suma el Clearinghouse de seguros de propiedad (sección 627.3518(3)(e) de los Estatutos de Florida) y cita 31 CFR 501 y siguientes para el fin de OFAC. También dice que Citizens recopila números de Seguro Social solo cuando está específicamente autorizada o cuando es imprescindible para sus funciones, conforme a la sección 119.071(5) de los Estatutos de Florida.' },
    { type: 'p', text: 'Citizens actualizó sus avisos de privacidad para los formularios de póliza del 1 de diciembre de 2026 “sobre los fines para los que se recopilan los números de Seguro Social” (en inglés, [boletín de cambios de formularios 2026](' + S.forms + ')).' },

    { type: 'h2', text: 'Qué significa “válido” al presentar la solicitud' },
    { type: 'p', text: 'El agente captura los datos en PolicyCenter. La [guía de Citizens para agentes sobre negocio nuevo](' + S.guide + ') dice que el número de Seguro Social o de identificación tributaria es obligatorio y pide escribir el **nombre legal correcto, la fecha de nacimiento, el número de Seguro Social y la dirección**, para que los informes de historial de pérdidas no salgan excesivos ni incorrectos. Para una LLC indica añadirla como empresa, de modo que el formato sea el correcto.' },
    { type: 'p', text: 'En la práctica, traiga lo que permita relacionar cada nombre con su número:' },
    { type: 'ul', items: [
      '**Cada persona de la póliza:** nombre legal completo, fecha de nacimiento y SSN, incluido el cónyuge o copropietario que será asegurado nombrado adicional.',
      '**Una empresa o LLC:** el nombre registrado exacto y el FEIN. El IRS indica que el EIN se puede confirmar con el aviso CP575 o con una carta 147C, y su [página sobre el EIN](' + S.irs + ') explica cómo recuperar un número perdido.',
    ] },
    { type: 'p', text: 'El boletín habla solo de SSN o FEIN. No trata el caso de quien no tiene ninguno; si es su situación, avísenos antes de solicitar y preguntaremos en lugar de adivinar.' },

    { type: 'h2', text: 'Qué pasa si falta, o si hay una coincidencia' },
    { type: 'p', text: 'El boletín presenta un SSN o FEIN válido como obligatorio y no describe ninguna alternativa. Tampoco describe una sanción aparte por omitirlo, así que no podemos añadir nada más con responsabilidad.' },
    { type: 'p', text: 'Sí describe un resultado. Si, después de emitida la póliza, se descubre que la persona o entidad figura en una lista de restricciones o sanciones de OFAC, Citizens dice que **bloqueará la cuenta correspondiente** conforme a los requisitos de OFAC y le notificará el estado de bloqueo.' },

    { type: 'h2', text: 'Cómo dar su SSN con seguridad' },
    { type: 'p', text: 'Citizens indica que los SSN y FEIN están cifrados en sus sistemas y se usan solo para los fines mencionados. Pero su parte también cuenta. El Seguro Social (SSA) aconseja preguntar **para qué se necesita su número, cómo se usará y qué pasa si se niega** ([publicación de la SSA](' + S.ssaPub + '), en inglés). Además advierte que los estafadores se hacen pasar, por teléfono, correo, mensaje de texto o redes sociales, por alguien que necesita legítimamente sus datos.' },
    { type: 'ol', items: [
      '**Dé el número solo cuando usted inició la conversación:** con su agente con licencia, como parte de una solicitud que usted pidió.',
      '**No responda a una petición inesperada.** La Oficina del Inspector General de la SSA dice: no comparta su SSN con quien lo contacte primero y cuelgue ante contactos inesperados ([alerta del 31 de agosto de 2026](' + S.oig + ')).',
      '**Verifique primero.** Si una llamada o mensaje dice ser de Citizens, llame a su agente o al Servicio al Cliente de Citizens, 866.411.2742 (el número que aparece en el [sitio de soporte de Citizens](' + S.care + ')), y no a un número que le hayan dado ellos.',
      '**Si usaron su número indebidamente,** repórtelo en [IdentityTheft.gov](' + S.idtheft + '), el sitio de la Comisión Federal de Comercio (FTC) para denunciar robo de identidad.',
    ] },

    { type: 'h2', text: 'Antes de solicitar' },
    { type: 'ol', items: [
      'Haga una lista de cada persona y entidad que será asegurado nombrado y de quién será asegurado nombrado adicional.',
      'Reúna nombres legales, fechas de nacimiento y SSN, o el nombre exacto de la entidad y su FEIN.',
      'Si también va a contratar o renovar el seguro de inundación, lea el [requisito de inundación de Citizens](/es/blog/citizens-flood-insurance-requirement-2027), que empieza el 1 de enero de 2027.',
      'Si recibió una carta de take-out, vea [cómo comparar una oferta de take-out de Citizens](/es/blog/citizens-takeout-offer) antes de la fecha límite de su carta.',
    ] },

    { type: 'h2', text: 'Cómo puede ayudarle M&K Agency' },
    { type: 'p', text: 'Llame al [(305) 859-3953](' + TEL + ') o visítenos en 33550 S Dixie Hwy, Suite 102, Florida City (lunes a viernes de 9 a 6; sábados con cita). Antes de que solicite, un agente con licencia puede decirle qué datos debe tener listos cada asegurado nombrado, en español, inglés o ruso. Vea también nuestra página de [seguro de casa](/es/homeowners-insurance-florida-city) o [solicite una cotización](/es/quote).' },
    { type: 'p', text: 'La cobertura depende de los términos de la póliza que elija. Hable con un agente con licencia sobre su situación.' },
  ],
  faq: [
    { q: '¿El requisito de SSN o FEIN de Citizens es nuevo en 2026?', a: 'No. Citizens lo anunció en 2021 para el negocio nuevo con vigencia a partir del 1 de febrero de 2022. Su boletín del 10 de diciembre de 2026 es un recordatorio de que se exige un número válido.' },
    { q: '¿Un asegurado nombrado adicional también debe dar su SSN?', a: 'Sí. El boletín exige un SSN o FEIN válido al primer asegurado nombrado y a los adicionales. Los intereses adicionales se revisan, pero no se exige su SSN ni su FEIN.' },
    { q: 'La casa está a nombre de una LLC. ¿Qué necesita Citizens?', a: 'Un FEIN válido de la entidad como asegurado nombrado. La guía para agentes de Citizens indica registrar a la LLC como empresa. El boletín no trata ningún otro caso.' },
    { q: '¿El boletín se aplica a las renovaciones?', a: 'El boletín habla de negocio nuevo. También dice que se hacen verificaciones cuando se añade o se actualiza un asegurado nombrado o un interés adicional en una póliza.' },
  ],
  sources: [
    { label: 'Citizens Property Insurance Corporation: Reminder: Valid Social Security Numbers/FEINs Requirements (10 dic. 2026, en inglés)', url: S.bulletin },
    { label: 'Citizens: Social Security Numbers/FEINs Requirements (29 nov. 2021, en inglés)', url: S.original },
    { label: 'Citizens: Política de privacidad y uso de números de Seguro Social (en inglés)', url: S.privacy },
    { label: 'Citizens: Personal Lines 2026 Form Changes (1 oct. 2026, en inglés)', url: S.forms },
    { label: 'Citizens: guía de presentación de negocio nuevo de líneas personales (para agentes, marzo 2025, en inglés)', url: S.guide },
    { label: 'Departamento del Tesoro de EE. UU., OFAC: información básica sobre OFAC y sanciones (en inglés)', url: S.ofac },
    { label: 'IRS: número de identificación patronal (EIN, en inglés)', url: S.irs },
    { label: 'Administración del Seguro Social: robo de identidad y su número de Seguro Social (en inglés)', url: S.ssaPub },
    { label: 'Oficina del Inspector General de la SSA: proteja su número de Seguro Social (31 ago. 2026, en inglés)', url: S.oig },
    { label: 'Comisión Federal de Comercio: IdentityTheft.gov', url: S.idtheft },
    { label: 'Citizens, soporte: contacto del Servicio al Cliente (en inglés)', url: S.care },
  ],
};

const ru: PostTranslation = {
  title: 'Citizens и ваш SSN или FEIN: что сказано в напоминании от 10 декабря 2026 года',
  metaTitle: 'Citizens: SSN или FEIN застрахованных | M&K Agency',
  description: 'Citizens напомнила 10 декабря 2026: для named insured в новом бизнесе нужен действительный SSN или FEIN. Что это значит и как передать номер безопасно.',
  excerpt: '10 декабря 2026 года Citizens напомнил агентам, что для нового бизнеса по личным и коммерческим линиям нужен действительный SSN или FEIN каждого named insured. Что это, зачем и как передать номер безопасно.',
  ogAlt: 'Иллюстрация: папка с полисом, синий замок, карточка с галочкой и лупа на столе',
  category: 'Страхование дома',
  body: [
    { type: 'p', text: '10 декабря 2026 года Citizens Property Insurance Corporation опубликовала для агентов бюллетень [Reminder: Valid Social Security Numbers/FEINs Requirements](' + S.bulletin + ') («Напоминание: требования к действительным номерам Social Security и FEIN»). Если вы оформляете новый полис Citizens или добавляете в него человека, агент, скорее всего, попросит действительный номер социального страхования (SSN) каждого, кто указан в полисе, а если named insured — компания, например LLC, то её федеральный идентификационный номер работодателя (FEIN). Citizens называет это **напоминанием**: требование не новое, ниже показано, откуда оно взялось.' },
    { type: 'callout', title: 'Коротко', text: 'Для нового бизнеса по личным и коммерческим линиям Citizens требует действительный SSN или FEIN от первого named insured и от каждого дополнительного named insured, а у физических лиц ещё и дату рождения. По словам Citizens, номера нужны для проверки по федеральным санкционным спискам, отчётов об истории убытков, урегулирования претензий и передачи данных о невостребованном имуществе. Называйте номер только в разговоре, который начали сами.' },

    { type: 'h2', text: 'Что сказано в бюллетене' },
    { type: 'ul', items: [
      '**Кого касается:** **первого named insured** (основного застрахованного, указанного в полисе) и каждого **дополнительного named insured**.',
      '**Какой бизнес:** **новый бизнес** и по личным (Personal), и по коммерческим (Commercial) линиям. О продлениях бюллетень не говорит.',
      '**Какой номер:** действительный SSN для физического лица или действительный FEIN для организации. В PolicyCenter, системе оформления полисов Citizens, действительный SSN или FEIN, по бюллетеню, «обязателен».',
      '**Дата рождения:** Citizens требует её и у named insured, которые являются физическими лицами.',
      '**Additional interests** (дополнительные заинтересованные стороны): их тоже проверяют, но Citizens пишет, что их SSN и FEIN **не** требует.',
      '**Изменения:** проверка проводится и тогда, когда в полис добавляют или обновляют named insured или additional interest.',
    ] },

    { type: 'h2', text: 'Это напоминание, а не новое правило' },
    { type: 'p', text: 'Впервые Citizens объявила об этом в [бюллетене от 29 ноября 2021 года](' + S.original + '), где есть ссылка на бюллетень для агентов от 28 октября 2021 года. Там говорилось, что с новым бизнесом по личным и коммерческим линиям с датой начала действия **1 февраля 2022 года** и позже Citizens будет требовать SSN и FEIN у тех же двух групп: первых named insured и дополнительных named insured. Напоминание 2026 года повторяет этот список и подчёркивает, что номер должен быть **действительным**. Почему Citizens решила повторить это именно сейчас, в нём не сказано, и мы не будем гадать.' },

    { type: 'h2', text: 'Зачем это нужно Citizens' },
    { type: 'p', text: 'Главная названная причина — соблюдение санкций. [Управление по контролю за иностранными активами (OFAC)](' + S.ofac + ') Минфина США применяет экономические и торговые санкции и ведёт список Specially Designated Nationals (SDN). Citizens пишет, что ей запрещено работать с теми, кто есть в этом списке, поэтому она проводит проверки OFAC, а для них использует SSN или FEIN.' },
    { type: 'p', text: 'Кроме того, по словам Citizens, номер делает точнее **отчёты об истории убытков**, **обработку страховых претензий** и **передачу сведений о невостребованном имуществе** в государственные органы штата. На [странице о конфиденциальности](' + S.privacy + ') перечислены те же цели, добавлена программа Property Insurance Clearinghouse (раздел 627.3518(3)(e) Статутов Флориды) и для проверок OFAC указан 31 CFR 501 и следующие. Там же сказано, что Citizens собирает номера социального страхования только там, где это прямо разрешено или необходимо для её работы, согласно разделу 119.071(5) Статутов Флориды.' },
    { type: 'p', text: 'Для форм полисов с 1 декабря 2026 года Citizens обновила уведомления о конфиденциальности: они затрагивают «цели, для которых собираются номера социального страхования» ([бюллетень об изменениях форм 2026 года](' + S.forms + '), на английском).' },

    { type: 'h2', text: 'Что значит «действительный» при подаче заявки' },
    { type: 'p', text: 'Агент вносит данные в PolicyCenter. В [руководстве Citizens для агентов по новому бизнесу](' + S.guide + ') сказано, что номер социального страхования или налоговый идентификационный номер обязателен, а вводить нужно **правильное юридическое имя, дату рождения, номер социального страхования и адрес**, чтобы отчёт об истории убытков не оказался избыточным или неверным. LLC советуют добавлять как компанию, чтобы формат был правильным.' },
    { type: 'p', text: 'На практике возьмите то, что позволяет сопоставить каждое имя с номером:' },
    { type: 'ul', items: [
      '**Каждый человек в полисе:** полное юридическое имя, дата рождения и SSN, в том числе у супруга или совладельца, который будет дополнительным named insured.',
      '**Компания или LLC:** точное зарегистрированное название и FEIN. По данным IRS, EIN можно подтвердить уведомлением CP575 или письмом Letter 147C, а на [странице об EIN](' + S.irs + ') объясняется, как найти потерянный номер.',
    ] },
    { type: 'p', text: 'В бюллетене речь только об SSN и FEIN. Случай, когда нет ни того ни другого, он не разбирает. Если это ваша ситуация, скажите нам до подачи заявки: мы уточним, а не будем догадываться.' },

    { type: 'h2', text: 'Что будет, если номера нет или есть совпадение' },
    { type: 'p', text: 'В бюллетене действительный SSN или FEIN назван обязательным, и никакой альтернативы он не описывает. Отдельного наказания за отсутствие номера там тоже нет, так что добавить здесь ответственно нечего.' },
    { type: 'p', text: 'Один исход описан. Если после выпуска полиса выяснится, что физическое лицо или организация значится в списке ограничений или санкций OFAC, Citizens, по её словам, **заблокирует соответствующий аккаунт** в соответствии с требованиями OFAC и уведомит об этом.' },

    { type: 'h2', text: 'Как безопасно передать SSN' },
    { type: 'p', text: 'Citizens сообщает, что SSN и FEIN зашифрованы в её системах и используются только для перечисленных целей. Но многое зависит и от вас. Управление социального обеспечения (SSA) советует спрашивать, **зачем нужен ваш номер, как он будет использоваться и что будет, если отказаться** ([публикация SSA](' + S.ssaPub + '), на английском). Там же предупреждают, что мошенники по телефону, электронной почте, в SMS или соцсетях выдают себя за тех, кому ваши данные действительно нужны.' },
    { type: 'ol', items: [
      '**Называйте номер только тогда, когда разговор начали вы:** с вашим лицензированным агентом, в рамках заявки, которую вы сами запросили.',
      '**Не отвечайте на неожиданные просьбы.** Управление генерального инспектора SSA советует не сообщать SSN тем, кто связался с вами первым, и класть трубку при неожиданных контактах ([предупреждение от 31 августа 2026 года](' + S.oig + ')).',
      '**Сначала проверьте.** Если звонок или сообщение якобы от Citizens, позвоните своему агенту или в службу поддержки клиентов Citizens по номеру 866.411.2742 (он указан на [сайте поддержки Citizens](' + S.care + ')), а не по номеру, который вам дали.',
      '**Если номером воспользовались без вашего ведома,** сообщите на [IdentityTheft.gov](' + S.idtheft + ') — это сайт Федеральной торговой комиссии (FTC) для заявлений о краже личных данных.',
    ] },

    { type: 'h2', text: 'Что подготовить заранее' },
    { type: 'ol', items: [
      'Составьте список всех людей и организаций, которые будут named insured, и укажите, кто будет дополнительным named insured.',
      'Соберите юридические имена, даты рождения и SSN либо точное название организации и её FEIN.',
      'Если вы также оформляете или продлеваете страховку от наводнения, прочитайте про [требование Citizens по страхованию от наводнения](/ru/blog/citizens-flood-insurance-requirement-2027), которое начинает действовать с 1 января 2027 года.',
      'Если вы получили письмо о take-out, до крайнего срока в письме посмотрите, [как сравнить предложение take-out от Citizens](/ru/blog/citizens-takeout-offer).',
    ] },

    { type: 'h2', text: 'Чем поможет M&K Agency' },
    { type: 'p', text: 'Позвоните по номеру [(305) 859-3953](' + TEL + ') или приезжайте: 33550 S Dixie Hwy, Suite 102, Florida City (пн–пт с 9 до 6, суббота по записи). Лицензированный агент заранее скажет, какие данные должны быть у каждого named insured, по-русски, по-английски или по-испански. Посмотрите также нашу страницу о [страховании дома](/ru/homeowners-insurance-florida-city) или [запросите расчёт](/ru/quote).' },
    { type: 'p', text: 'Покрытие зависит от условий выбранного полиса. Обсудите свою ситуацию с лицензированным агентом.' },
  ],
  faq: [
    { q: 'Требование Citizens о SSN или FEIN появилось в 2026 году?', a: 'Нет. Citizens объявила о нём в 2021 году для нового бизнеса с датой начала действия с 1 февраля 2022 года. Бюллетень от 10 декабря 2026 года лишь напоминает, что нужен действительный номер.' },
    { q: 'Нужно ли давать SSN дополнительному named insured?', a: 'Да. Бюллетень требует действительный SSN или FEIN у первого named insured и у дополнительных. Additional interests проверяют, но их SSN и FEIN не требуют.' },
    { q: 'Дом оформлен на LLC. Что нужно Citizens?', a: 'Действительный FEIN организации как named insured. В руководстве для агентов сказано вводить LLC как компанию. Другие случаи бюллетень не разбирает.' },
    { q: 'Относится ли бюллетень к продлениям?', a: 'В бюллетене речь о новом бизнесе. Там же сказано, что проверки проводятся, когда в полис добавляют или обновляют named insured или additional interest.' },
  ],
  sources: [
    { label: 'Citizens Property Insurance Corporation: Reminder: Valid Social Security Numbers/FEINs Requirements (10 декабря 2026, на английском)', url: S.bulletin },
    { label: 'Citizens: Social Security Numbers/FEINs Requirements (29 ноября 2021, на английском)', url: S.original },
    { label: 'Citizens: политика конфиденциальности и использование номеров социального страхования (на английском)', url: S.privacy },
    { label: 'Citizens: Personal Lines 2026 Form Changes (1 октября 2026, на английском)', url: S.forms },
    { label: 'Citizens: руководство по подаче нового бизнеса по личным линиям (для агентов, март 2025, на английском)', url: S.guide },
    { label: 'Минфин США, OFAC: основные сведения об OFAC и санкциях (на английском)', url: S.ofac },
    { label: 'IRS: идентификационный номер работодателя (EIN, на английском)', url: S.irs },
    { label: 'Управление социального обеспечения: кража личных данных и ваш номер социального страхования (на английском)', url: S.ssaPub },
    { label: 'Управление генерального инспектора SSA: защитите свой номер социального страхования (31 августа 2026, на английском)', url: S.oig },
    { label: 'Федеральная торговая комиссия: IdentityTheft.gov', url: S.idtheft },
    { label: 'Citizens, поддержка: контакты службы поддержки клиентов (на английском)', url: S.care },
  ],
};

export const post: BlogPost = {
  slug: 'citizens-ssn-fein-requirement-named-insured',
  datePublished: '2026-12-11',
  translations: { en, es, ru },
};
