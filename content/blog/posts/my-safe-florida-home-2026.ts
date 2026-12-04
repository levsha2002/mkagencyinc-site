import type { BlogPost, PostTranslation } from '../types';

// Refreshed 2026-12-04 (ET), every fact re-checked that morning (~8 a.m. ET) against official sources only:
// - mysafeflhome.com home page: still showed the modernization notice ("applicant portal will be temporarily unavailable
//   starting November 10th while we move to the new, modernized platform"); HTTP 503 to curl at 7:55 a.m. ET.
// - MSFH Support "MSFH Program Modernization FAQs" (modified Nov 6, 2026) + attached PDF: portal closure expected Nov 10,
//   expected reopening Dec 4, 2026; new grant applications not accepted during the closure; status, case information and
//   completed milestones retained ("You will not be bumped"); program will email instructions to access the new system and
//   create a password; approved inspections still scheduled; approved grant work may continue; Support Center
//   850-427-2559, Mon–Fri 8 a.m.–5 p.m. ET; read the Homeowner's Guide while waiting.
// - MSFH Support articles: goals (Mar 2: DFS; re-established 2022 Special Session; inspection with no obligation; grant for
//   improvements recommended by the Initial Inspection); property eligibility (Jul 9); what is a mitigation inspection
//   (Jul 9: paid for by the program; not about age/condition; inspection approval ≠ grant approval); can't choose the
//   inspector (Mar 3); prior inspection can't be used (Mar 3); grant eligibility (Jul 9); insured value evidence (Jul 9:
//   Coverage A on a current declarations page); authorized improvements (Aug 11); grant extension (Oct 8: SB 1452, 18
//   months, no extensions beyond); insurer response for the Draw Request (Jul 9); RFI 60 days (Jul 9).
// - s. 215.5586, F.S. (2026, Online Sunshine): no entitlement; subject to annual appropriations; inspection eligibility;
//   grant criteria incl. low-/moderate-income (2026 text); $2:$1 match up to $10,000 state contribution; low-income up to
//   $10,000 with no match; priority order; 18 months; amendments by ch. 2026-233 expire July 1, 2027.
// Not used: program statistics and any average insurance figures from the PDF (promotional; not repeated). No private
// insurers named; no premium or rate claims; inspection described as "paid for by the program".

const KB = 'https://support.mysafeflhome.com/en/support/solutions/articles/';
const S = {
  home: 'https://mysafeflhome.com/',
  support: 'https://support.mysafeflhome.com/en/support/home',
  modern: KB + '156000390446-msfh-program-modernization-faqs',
  goals: KB + '156000024195-what-are-the-goals-of-the-my-safe-florida-home-program-',
  props: KB + '156000024918-what-types-of-properties-are-eligible-to-receive-initial-inspections-',
  insp: KB + '156000367649-what-is-a-hurricane-mitigation-inspection-',
  grant: KB + '156000024911-who-is-eligible-for-a-hurricane-mitigation-grant-',
  value: KB + '156000279529-what-should-i-provide-as-evidence-of-home-s-insured-value-',
  improv: KB + '156000024215-what-improvements-are-authorized-for-mitigation-projects-',
  ext: KB + '156000386592-can-i-request-a-grant-extension-',
  draw: KB + '156000024177-what-do-i-need-to-provide-my-insurance-company-for-the-draw-request-',
  rfi: KB + '156000256946-what-is-a-request-for-information-rfi-',
  statute: 'https://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=0200-0299/0215/Sections/0215.5586.html',
};

const en: PostTranslation = {
  title: 'My Safe Florida Home 2026: Check the Official Program Status Before You Apply',
  metaTitle: 'My Safe Florida Home Status, December 2026 | M&K Agency',
  description:
    'My Safe Florida Home paused its portal on Nov. 10 for an upgrade, with reopening expected Dec. 4. How to check the status, who qualifies and the grant rules.',
  ogAlt: 'Flat illustration of a Florida house with storm shutters, a laptop with a blank checklist, a calendar and a blue shield',
  excerpt:
    'The program’s applicant portal closed on November 10 for an upgrade, with reopening expected December 4. Here is how to confirm the status on the official site, plus the current eligibility and grant rules.',
  category: 'Homeowners insurance',
  body: [
    { type: 'p', text: 'If you own a home in Florida City, Homestead or anywhere in Miami-Dade, you may be waiting for **My Safe Florida Home (MSFH)** to open again. MSFH is the state program run by the Florida **Department of Financial Services (DFS)**. In the program’s own words, it has two parts: a **hurricane mitigation inspection**, paid for by the program and with no obligation to go further, and a **mitigation grant** toward improvements recommended in that initial inspection ([program goals](' + S.goals + ')).' },
    { type: 'p', text: 'This update, checked on **December 4, 2026**, focuses on one thing first: where the program stands this week and how to confirm it yourself. Application windows and portal status change, so the only place to rely on is the official site, [mysafeflhome.com](' + S.home + '), and its [Support Center](' + S.support + ').' },

    { type: 'h2', text: 'Where the program stands (checked December 4, 2026)' },
    { type: 'p', text: 'The program is moving to a new online system. Its [Program Modernization FAQs](' + S.modern + ') (updated November 6) say:' },
    { type: 'ul', items: [
      'The Applicant Portal was expected to close on **November 10, 2026**, and the new portal was expected to open on **December 4, 2026**.',
      'During the closure, **new grant applications cannot be accepted**. Interested homeowners are encouraged to read the program’s Homeowner’s Guide in the meantime.',
      'Current applicants **keep their place**. Case status, application information and completed steps carry over to the new system.',
      'If an MSFH inspection was already approved, the inspection company still contacts you to schedule it. If a grant was already approved, you may keep working on the approved improvements.',
      'The program will **email** current applicants when the new portal is ready, with instructions to sign in and create a password.',
    ] },
    { type: 'p', text: 'When we checked the program’s home page around 8 a.m. ET on December 4, it still showed the maintenance notice about the portal being unavailable. The reopening date was described as “expected,” so it can move. Go by the newest notice on mysafeflhome.com.' },
    { type: 'callout', title: 'Funding is never automatic', text: 'Under s. 215.5586, Florida Statutes, the program does not create an entitlement, depends on annual legislative appropriations, and may not accept more applications than available funds can cover. Several 2026 changes to the statute are set to expire July 1, 2027.' },

    { type: 'h2', text: 'How to check the status yourself' },
    { type: 'ol', items: [
      'Type **mysafeflhome.com** into your browser yourself instead of following links in unexpected texts or emails, and read the notice on the home page.',
      'Look for the newest article in the MSFH **Support Center** (support.mysafeflhome.com).',
      'Call the MSFH Support Center at **850-427-2559**, Monday–Friday, 8 a.m.–5 p.m. ET.',
      'If you already have a case, watch your email (including spam) for the program’s message about the new portal and password setup.',
    ] },

    { type: 'h2', text: 'Who can get a program inspection' },
    { type: 'p', text: 'Under the program’s [property eligibility article](' + S.props + ') and s. 215.5586(1), the home must be all of the following:' },
    { type: 'ul', items: [
      'A **single-family** home on its own parcel, either detached or an attached home of no more than three stories;',
      '**Site-built** and **owner-occupied**; and',
      'Covered by your **homestead exemption** under Chapter 196.',
    ] },
    { type: 'p', text: 'The program checks homestead status with county property appraiser data. Retirement homes, mobile and manufactured homes, and second, vacation or rental homes are not eligible. The program [assigns the inspector](' + S.insp + '), and the inspection looks at hurricane-resistant features, not the age or condition of the house. Approval for an inspection is **not** approval for a grant.' },

    { type: 'h2', text: 'Extra requirements for a grant' },
    { type: 'p', text: 'The program’s [grant eligibility article](' + S.grant + ') and the 2026 statute list these conditions, among others:' },
    { type: 'ul', items: [
      'An MSFH initial inspection within the **24 months** before the grant application (an inspection you arranged privately does not count);',
      'An **insured dwelling value of $700,000 or less**, shown under Coverage A on the declarations page of a current homeowners or dwelling policy ([insured value evidence](' + S.value + '));',
      'A home **built before January 1, 2008**, as shown on the county property appraiser’s website;',
      'The name and license number of the contractor you plan to use, a **final inspection** when the work is done, and an agreement to share what your insurer tells you after the work;',
      'Under the 2026 text of the statute, the applicant must be a **low- or moderate-income** person as defined in s. 420.0004.',
    ] },

    { type: 'h2', text: 'Grant amounts and deadlines, as written in the law' },
    { type: 'p', text: 'Section 215.5586 says grants are matched **$2 from the state for every $1 from the homeowner**, up to a **maximum state contribution of $10,000**. Low-income applicants may receive **up to $10,000 with no match**. These are program limits written in law, not an estimate of what any homeowner will receive or what an insurance policy will cost.' },
    { type: 'ul', items: [
      '**Do not start work before written grant approval.** The program says projects completed before approval will be denied.',
      'After approval you have **18 months** to finish and request the final inspection ([SB 1452 timeline](' + S.ext + ')). No extensions are granted beyond that.',
      'Answer any **Request for Information (RFI)** within **60 days**, or the case can be closed as abandoned ([RFI article](' + S.rfi + ')).',
    ] },

    { type: 'h2', text: 'Four improvements a grant can cover' },
    { type: 'p', text: 'Only items recommended in the initial report and confirmed in the final report qualify ([authorized improvements](' + S.improv + ')):' },
    { type: 'ol', items: [
      '**Opening protection**: impact-rated windows, doors, garage doors and skylights (only the openings the report recommends);',
      '**Roof-to-wall attachment**;',
      '**Roof deck attachment**;',
      '**Secondary water resistance** under the roof covering.',
    ] },

    { type: 'h2', text: 'Where your homeowners insurance comes in' },
    { type: 'p', text: 'MSFH is a state program and your policy is a separate contract, but the two meet twice. First, the grant application asks for your **declarations page** showing Coverage A. Second, at the payment step (the Draw Request), the program asks for proof that you sent the **final inspection report to your insurer**, along with the insurer’s written reply, whatever that reply says ([program article](' + S.draw + ')).' },
    { type: 'p', text: 'Keep the initial report, the final report, the approval letters and the insurer’s reply together with your insurance papers. A licensed agent at [M&K Agency](/en/homeowners-insurance-florida-city) can help you find the right declarations page, see how your current coverage is set up, and send mitigation paperwork at renewal. We cannot say how any insurer will rate your home. For the separate inspection form insurers use, read our [wind mitigation inspection guide](/en/blog/wind-mitigation-inspection-florida). Renewing soon? See the [year-end homeowners renewal checklist](/en/blog/year-end-homeowners-renewal-checklist-florida) and our note on [roof age and home insurance](/en/blog/roof-age-home-insurance-florida).' },
    { type: 'p', text: 'Questions about your homeowners coverage? [Request a quote](/en/quote) or call **(305) 859-3953**. Office: 33550 S Dixie Hwy, Suite 102, Florida City, FL 33034. Monday–Friday 9–6; Saturday by appointment.' },
    { type: 'p', text: 'This article is general information from official program sources and the statute. It is not legal advice or an assurance of eligibility or funding. Coverage depends on your policy; talk with a licensed agent about your situation.' },
  ],
  faq: [
    { q: 'Is My Safe Florida Home taking applications right now?', a: 'The program closed its applicant portal on November 10, 2026, for an upgrade and said the new portal was expected to open December 4, 2026. On the morning of December 4 the home page still showed the maintenance notice. Check mysafeflhome.com or call 850-427-2559 for the current status.' },
    { q: 'I already applied. Do I need to start over?', a: 'No. The program says current applicants keep their place, and case information and completed steps carry over. It will email instructions for signing in to the new portal and creating a password.' },
    { q: 'Can I use a wind mitigation inspection I already paid for?', a: 'Not for an MSFH grant. Grant work must be based on the MSFH initial inspection done through the program within the 24 months before you apply. A private inspection can still be useful for your insurance file.' },
    { q: 'What is the most a grant can pay?', a: 'Under s. 215.5586 the state pays $2 for every $1 from the homeowner, up to $10,000; low-income applicants may receive up to $10,000 with no match. That is a program limit, not a statement about your insurance premium.' },
  ],
  sources: [
    { label: 'My Safe Florida Home: home page notice on the applicant portal upgrade (read Dec. 4, 2026)', url: S.home },
    { label: 'MSFH Support: Program Modernization FAQs, with PDF (Nov. 6, 2026)', url: S.modern },
    { label: 'MSFH Support: What are the goals of the program?', url: S.goals },
    { label: 'MSFH Support: Properties eligible for initial inspections', url: S.props },
    { label: 'MSFH Support: What is a hurricane mitigation inspection?', url: S.insp },
    { label: 'MSFH Support: Who is eligible for a hurricane mitigation grant?', url: S.grant },
    { label: 'MSFH Support: Evidence of the home’s insured value', url: S.value },
    { label: 'MSFH Support: Authorized improvements', url: S.improv },
    { label: 'MSFH Support: Grant extension (18-month timeline, SB 1452)', url: S.ext },
    { label: 'MSFH Support: Insurance company response for the Draw Request', url: S.draw },
    { label: 'MSFH Support: Request for Information (RFI)', url: S.rfi },
    { label: 'Florida Statutes s. 215.5586 (2026), My Safe Florida Home Program', url: S.statute },
  ],
};

const es: PostTranslation = {
  title: 'My Safe Florida Home 2026: verifique el estado oficial del programa antes de solicitar',
  metaTitle: 'My Safe Florida Home: estado en diciembre 2026 | M&K Agency',
  description:
    'My Safe Florida Home cerró su portal el 10 de noviembre y esperaba reabrir el 4 de diciembre. Cómo verificar el estado, quién califica y reglas del subsidio.',
  ogAlt: 'Ilustración plana de una casa en Florida con contraventanas, una laptop con una lista sin texto, un calendario y un escudo azul',
  excerpt:
    'El portal de solicitantes cerró el 10 de noviembre por una actualización y se esperaba que reabriera el 4 de diciembre. Cómo confirmar el estado en el sitio oficial y qué reglas de elegibilidad y subsidio rigen hoy.',
  category: 'Seguro de vivienda',
  body: [
    { type: 'p', text: 'Si tiene casa en Florida City, Homestead o Miami-Dade, quizá espera que **My Safe Florida Home (MSFH)** vuelva a abrir. MSFH es el programa estatal del **Departamento de Servicios Financieros de Florida (DFS)**. Según el propio programa, tiene dos partes: una **inspección de mitigación de huracanes** que paga el programa, sin obligación de seguir adelante, y un **subsidio (grant)** para las mejoras que recomienda esa inspección inicial ([objetivos del programa](' + S.goals + ')).' },
    { type: 'p', text: 'Esta actualización, revisada el **4 de diciembre de 2026**, empieza por lo urgente: cómo está el programa esta semana y cómo confirmarlo. El estado del portal cambia, así que la única fuente confiable es el sitio oficial, [mysafeflhome.com](' + S.home + '), y su [Centro de Ayuda](' + S.support + ').' },

    { type: 'h2', text: 'En qué punto está el programa (revisado el 4 de diciembre de 2026)' },
    { type: 'p', text: 'Sus [preguntas frecuentes sobre la modernización](' + S.modern + ') (6 de noviembre) indican:' },
    { type: 'ul', items: [
      'Se esperaba que el portal de solicitantes cerrara el **10 de noviembre de 2026** y que el portal nuevo abriera el **4 de diciembre de 2026**.',
      'Mientras el portal está cerrado **no se aceptan solicitudes nuevas de subsidio**; el programa sugiere leer su guía para propietarios.',
      'Quienes ya solicitaron **conservan su lugar**; sus datos y pasos completados pasan al sistema nuevo.',
      'Si su inspección ya fue aprobada, la compañía de inspección lo llamará para coordinarla; si su subsidio ya fue aprobado, puede seguir con la obra.',
      'El programa enviará un **correo electrónico** a los solicitantes cuando el portal nuevo esté listo, con instrucciones para entrar y crear una contraseña.',
    ] },
    { type: 'p', text: 'Cuando revisamos la página principal del programa alrededor de las 8 a.m. (hora del Este) del 4 de diciembre, todavía mostraba el aviso de mantenimiento del portal. La fecha de reapertura era “esperada”, así que puede cambiar; guíese por el aviso más reciente de mysafeflhome.com.' },
    { type: 'callout', title: 'El financiamiento nunca es automático', text: 'Según la sección 215.5586 de los Estatutos de Florida, el programa no crea un derecho adquirido, depende de las asignaciones anuales de la Legislatura y no puede aceptar más solicitudes de las que cubren los fondos disponibles. Varios cambios de 2026 a esa ley vencen el 1 de julio de 2027.' },

    { type: 'h2', text: 'Cómo verificar el estado usted mismo' },
    { type: 'ol', items: [
      'Escriba usted mismo **mysafeflhome.com** en el navegador (no abra enlaces de mensajes inesperados) y lea el aviso de la página principal.',
      'Busque el artículo más reciente en el **Centro de Ayuda** de MSFH (support.mysafeflhome.com).',
      'Llame al Centro de Ayuda de MSFH al **850-427-2559**, de lunes a viernes, de 8 a.m. a 5 p.m. (hora del Este).',
      'Si ya tiene un caso, revise su correo (y el spam) por el aviso del portal nuevo.',
    ] },

    { type: 'h2', text: 'Quién puede recibir la inspección del programa' },
    { type: 'p', text: 'Según el [artículo del programa sobre propiedades elegibles](' + S.props + ') y la sección 215.5586(1), la vivienda debe cumplir todo esto:' },
    { type: 'ul', items: [
      'Ser una vivienda **unifamiliar** en su propio terreno, independiente o adosada de no más de tres pisos;',
      'Estar **construida en sitio** y **ocupada por el dueño**; y',
      'Tener la **exención de homestead** bajo el capítulo 196.',
    ] },
    { type: 'p', text: 'El programa verifica el homestead con los datos del tasador de propiedades del condado. No califican los hogares de retiro, las casas móviles o prefabricadas, ni las segundas viviendas, casas vacacionales o de alquiler. El programa [asigna al inspector](' + S.insp + '), y la inspección revisa las características que resisten huracanes, no la edad ni el estado de la casa. Que le aprueben la inspección **no** significa que le aprueben un subsidio.' },

    { type: 'h2', text: 'Requisitos adicionales para el subsidio' },
    { type: 'p', text: 'El [artículo sobre elegibilidad para el subsidio](' + S.grant + ') y la ley de 2026 incluyen, entre otras, estas condiciones:' },
    { type: 'ul', items: [
      'Una inspección inicial de MSFH en los **24 meses** anteriores a la solicitud del subsidio (una inspección que usted contrató por su cuenta no sirve para esto);',
      'Un **valor asegurado de la vivienda de $700,000 o menos**, que figure en la Cobertura A de la página de declaraciones de una póliza vigente ([prueba del valor asegurado](' + S.value + '));',
      'Una casa **construida antes del 1 de enero de 2008**, según el sitio web del tasador de propiedades del condado;',
      'El nombre y número de licencia del contratista que piensa usar, una **inspección final** al terminar la obra y el compromiso de compartir lo que le informe su aseguradora después de los trabajos;',
      'Según el texto de 2026 de la ley, el solicitante debe ser una persona de **ingresos bajos o moderados** según la sección 420.0004.',
    ] },

    { type: 'h2', text: 'Montos y plazos del subsidio según la ley' },
    { type: 'p', text: 'La sección 215.5586 dice que el estado aporta **$2 por cada $1 del propietario**, hasta un **aporte estatal máximo de $10,000**. Los solicitantes de ingresos bajos pueden recibir **hasta $10,000 sin aporte propio**. Son límites de la ley, no un cálculo de lo que recibirá cada propietario.' },
    { type: 'ul', items: [
      '**No empiece la obra antes de la aprobación escrita del subsidio.** El programa advierte que se negará el pago de proyectos hechos antes de la aprobación.',
      'Tras la aprobación tiene **18 meses** para terminar y pedir la inspección final ([plazo según la SB 1452](' + S.ext + ')). No se dan prórrogas más allá de ese plazo.',
      'Responda cualquier **solicitud de información (RFI)** dentro de **60 días**; si no, el caso puede cerrarse por abandono ([artículo sobre RFI](' + S.rfi + ')).',
    ] },

    { type: 'h2', text: 'Las cuatro mejoras que cubre el subsidio' },
    { type: 'p', text: 'Solo cuenta lo que recomienda el informe inicial y confirma el informe final ([mejoras autorizadas](' + S.improv + ')):' },
    { type: 'ol', items: [
      '**Protección de aberturas**: ventanas, puertas, puertas de garaje y tragaluces resistentes a impactos (solo las aberturas recomendadas);',
      '**Anclaje del techo a las paredes**;',
      '**Fijación de la cubierta del techo**;',
      '**Barrera secundaria contra el agua** debajo del techo.',
    ] },

    { type: 'h2', text: 'Dónde entra su seguro de vivienda' },
    { type: 'p', text: 'MSFH es un programa del estado y su póliza es un contrato aparte, pero se cruzan dos veces. Primero, la solicitud del subsidio pide su **página de declaraciones** con la Cobertura A. Segundo, en el paso de pago (Draw Request), el programa pide prueba de que envió el **informe de la inspección final a su aseguradora**, junto con la respuesta escrita de la aseguradora, diga lo que diga ([artículo del programa](' + S.draw + ')).' },
    { type: 'p', text: 'Guarde los informes, las cartas de aprobación y la respuesta de la aseguradora con los papeles de su seguro. Un agente con licencia de [M&K Agency](/es/homeowners-insurance-florida-city) puede ayudarle con la página de declaraciones, su cobertura y los documentos de mitigación al renovar. Sobre el formulario que usan las aseguradoras, lea nuestra [guía de la inspección de mitigación de viento](/es/blog/wind-mitigation-inspection-florida). ¿Renueva pronto? Vea la [lista para renovar el seguro de vivienda a fin de año](/es/blog/year-end-homeowners-renewal-checklist-florida) y nuestra nota sobre [la edad del techo y el seguro](/es/blog/roof-age-home-insurance-florida).' },
    { type: 'p', text: '¿Preguntas sobre su seguro de vivienda? [Pida una cotización](/es/quote) o llame al **(305) 859-3953**. Oficina: 33550 S Dixie Hwy, Suite 102, Florida City, FL 33034. De lunes a viernes de 9 a 6; sábados con cita.' },
    { type: 'p', text: 'Información general basada en fuentes oficiales y en la ley; no es asesoría legal ni asegura elegibilidad o fondos. La cobertura depende de su póliza; hable de su caso con un agente con licencia.' },
  ],
  faq: [
    { q: '¿My Safe Florida Home está aceptando solicitudes ahora?', a: 'El portal cerró el 10 de noviembre de 2026 y el nuevo se esperaba para el 4 de diciembre. Esa mañana la página principal aún mostraba el aviso de mantenimiento. Verifique en mysafeflhome.com o llame al 850-427-2559.' },
    { q: 'Ya había solicitado. ¿Tengo que empezar de nuevo?', a: 'No. Los solicitantes conservan su lugar y sus datos pasan al sistema nuevo. El programa enviará por correo cómo entrar y crear una contraseña.' },
    { q: '¿Puedo usar una inspección de mitigación que ya pagué?', a: 'No para el subsidio. La obra debe basarse en la inspección inicial del programa de los últimos 24 meses. La privada igual sirve para su expediente de seguro.' },
    { q: '¿Cuánto es lo máximo que paga el subsidio?', a: 'Según la sección 215.5586, el estado paga $2 por cada $1 del propietario, hasta $10,000; con ingresos bajos, hasta $10,000 sin aporte propio. Es un límite del programa, no una promesa sobre su prima.' },
  ],
  sources: [
    { label: 'My Safe Florida Home: aviso en la página principal sobre la actualización del portal (leído el 4 dic. 2026)', url: S.home },
    { label: 'MSFH Support: preguntas frecuentes sobre la modernización, con PDF (6 nov. 2026)', url: S.modern },
    { label: 'MSFH Support: objetivos del programa', url: S.goals },
    { label: 'MSFH Support: propiedades elegibles para la inspección inicial', url: S.props },
    { label: 'MSFH Support: qué es la inspección de mitigación de huracanes', url: S.insp },
    { label: 'MSFH Support: quién califica para el subsidio', url: S.grant },
    { label: 'MSFH Support: prueba del valor asegurado de la vivienda', url: S.value },
    { label: 'MSFH Support: mejoras autorizadas', url: S.improv },
    { label: 'MSFH Support: prórroga y plazo de 18 meses (SB 1452)', url: S.ext },
    { label: 'MSFH Support: respuesta de la aseguradora para el Draw Request', url: S.draw },
    { label: 'MSFH Support: solicitud de información (RFI)', url: S.rfi },
    { label: 'Estatutos de Florida, sección 215.5586 (2026), My Safe Florida Home Program', url: S.statute },
  ],
};

const ru: PostTranslation = {
  title: 'My Safe Florida Home 2026: проверьте статус программы на официальном сайте, прежде чем подавать заявку',
  metaTitle: 'My Safe Florida Home: статус на декабрь 2026 | M&K Agency',
  description:
    'Портал My Safe Florida Home закрыли 10 ноября на обновление, открытие ожидалось 4 декабря. Как проверить статус, кто подходит под программу и правила грантов.',
  ogAlt: 'Плоская иллюстрация: дом во Флориде со ставнями, ноутбук с чек-листом без текста, календарь и синий щит',
  excerpt:
    'Портал для заявителей закрылся 10 ноября на обновление, открытие ожидалось 4 декабря. Как проверить статус на официальном сайте и какие сейчас действуют условия инспекции и грантов.',
  category: 'Страхование дома',
  body: [
    { type: 'p', text: 'Если у вас дом во Флорида-Сити, Хомстеде или в любой части округа Майами-Дейд, возможно, вы ждёте, когда снова откроется **My Safe Florida Home (MSFH)**. Это государственная программа **Департамента финансовых услуг Флориды (DFS)**. По описанию самой программы, у неё две части: **инспекция защиты дома от ураганов**, которую оплачивает программа и которая ни к чему вас не обязывает, и **грант** на улучшения, рекомендованные по итогам этой первичной инспекции ([цели программы](' + S.goals + ')).' },
    { type: 'p', text: 'Это обновление проверено **4 декабря 2026 года**, и начинаем мы с главного: что происходит с программой на этой неделе и как убедиться в этом самому. Сроки приёма заявок и статус портала меняются, поэтому полагаться стоит только на официальный сайт [mysafeflhome.com](' + S.home + ') и его [центр поддержки](' + S.support + ').' },

    { type: 'h2', text: 'Что с программой сейчас (проверено 4 декабря 2026 года)' },
    { type: 'p', text: 'Программа переходит на новую онлайн-систему. В её [ответах на вопросы о модернизации](' + S.modern + ') (обновлены 6 ноября) сказано:' },
    { type: 'ul', items: [
      'Портал для заявителей планировали закрыть **10 ноября 2026 года**, а новый портал ожидался **4 декабря 2026 года**.',
      'Пока портал закрыт, **новые заявки на гранты не принимаются**. Тем, кто только собирается участвовать, программа советует пока изучить её руководство для домовладельцев (Homeowner’s Guide).',
      'Те, кто уже подал заявку, **сохраняют своё место в очереди**: статус дела, данные заявки и пройденные этапы переносятся в новую систему.',
      'Если инспекция MSFH уже одобрена, инспекционная компания всё равно свяжется с вами, чтобы назначить дату. Если грант уже одобрен, работы по одобренным улучшениям можно продолжать.',
      'Когда новый портал заработает, программа пришлёт заявителям **письмо** с инструкцией, как войти и создать пароль.',
    ] },
    { type: 'p', text: 'Когда мы открыли главную страницу программы около 8 утра по восточному времени 4 декабря, на ней всё ещё висело уведомление о техническом обслуживании портала. Дата открытия названа «ожидаемой», так что она может сдвинуться. Ориентируйтесь на самое свежее уведомление на mysafeflhome.com.' },
    { type: 'callout', title: 'Финансирование не автоматическое', text: 'По статье 215.5586 Свода законов Флориды программа не создаёт права на получение средств, зависит от ежегодных бюджетных ассигнований и не может принимать заявок больше, чем позволяют выделенные деньги. Часть поправок 2026 года к этой статье действует только до 1 июля 2027 года.' },

    { type: 'h2', text: 'Как проверить статус самостоятельно' },
    { type: 'ol', items: [
      'Наберите адрес **mysafeflhome.com** в браузере сами, а не переходите по ссылкам из неожиданных SMS и писем, и прочитайте уведомление на главной странице.',
      'Найдите самую свежую статью в **центре поддержки** MSFH (support.mysafeflhome.com).',
      'Позвоните в центр поддержки MSFH: **850-427-2559**, понедельник–пятница, с 8:00 до 17:00 по восточному времени (на английском).',
      'Если заявка уже подана, следите за почтой (и папкой «Спам»): программа пришлёт письмо о новом портале и пароле.',
    ] },

    { type: 'h2', text: 'Кому положена инспекция по программе' },
    { type: 'p', text: 'Согласно [статье программы о подходящих объектах](' + S.props + ') и подпункту 215.5586(1), дом должен отвечать всем условиям:' },
    { type: 'ul', items: [
      '**Односемейный** дом на отдельном участке: отдельно стоящий или сблокированный (таунхаус) не выше трёх этажей;',
      'Построен **на месте** (не заводской сборки) и в нём **живёт сам владелец**;',
      'На дом оформлено **освобождение homestead** по главе 196.',
    ] },
    { type: 'p', text: 'Программа сверяет homestead и код использования участка по данным оценщика недвижимости округа (Property Appraiser). Не подходят дома для престарелых, мобильные и сборные дома, а также вторые дома, дачи и сдаваемое жильё. Инспектора [назначает программа](' + S.insp + '), а инспекция оценивает элементы защиты от урагана, а не возраст или состояние дома. Одобрение инспекции **не означает** одобрения гранта.' },

    { type: 'h2', text: 'Дополнительные условия для гранта' },
    { type: 'p', text: 'В [статье об условиях получения гранта](' + S.grant + ') и в редакции закона 2026 года среди прочего перечислены:' },
    { type: 'ul', items: [
      'Первичная инспекция MSFH в течение **24 месяцев** до подачи заявки на грант (частная инспекция, которую вы заказали сами, не засчитывается);',
      '**Страховая стоимость дома не выше $700,000** по Coverage A на странице деклараций действующего полиса ([подтверждение страховой стоимости](' + S.value + '));',
      'Дом **построен до 1 января 2008 года** по данным сайта оценщика недвижимости округа;',
      'Имя и номер лицензии выбранного подрядчика, **финальная инспекция** после работ и согласие передать программе то, что сообщит ваша страховая компания после работ;',
      'По редакции закона 2026 года заявитель должен относиться к категории с **низким или умеренным доходом** по статье 420.0004.',
    ] },

    { type: 'h2', text: 'Размер гранта и сроки по закону' },
    { type: 'p', text: 'Статья 215.5586 устанавливает софинансирование: **$2 от штата на каждый $1 владельца**, но **не более $10,000 от штата**. Заявители с низким доходом могут получить **до $10,000 без собственного взноса**. Это предельные суммы, записанные в законе, а не прогноз того, сколько получит конкретный владелец или сколько будет стоить страховка.' },
    { type: 'ul', items: [
      '**Не начинайте работы до письменного одобрения гранта.** Программа предупреждает: за работы, сделанные до одобрения, денег не выплатят.',
      'После одобрения есть **18 месяцев**, чтобы закончить работы и запросить финальную инспекцию ([срок по закону SB 1452](' + S.ext + ')). Продлений сверх этого срока не дают.',
      'На **запрос дополнительной информации (RFI)** нужно ответить в течение **60 дней**, иначе дело могут закрыть как брошенное ([статья о RFI](' + S.rfi + ')).',
    ] },

    { type: 'h2', text: 'Четыре вида работ, которые покрывает грант' },
    { type: 'p', text: 'Засчитывается только то, что рекомендовано в первичном отчёте и подтверждено в финальном ([разрешённые улучшения](' + S.improv + ')):' },
    { type: 'ol', items: [
      '**Защита проёмов**: ударопрочные окна, двери, гаражные ворота и мансардные окна (только рекомендованные проёмы);',
      '**Крепление крыши к стенам**;',
      '**Крепление настила крыши**;',
      '**Дополнительная гидроизоляция** под кровельным покрытием.',
    ] },

    { type: 'h2', text: 'При чём здесь ваша страховка дома' },
    { type: 'p', text: 'MSFH — государственная программа, а ваш полис — отдельный договор, но пересекаются они дважды. Во-первых, для заявки на грант нужна **страница деклараций** полиса с Coverage A. Во-вторых, на этапе выплаты (Draw Request) программа просит подтвердить, что вы отправили **отчёт финальной инспекции своей страховой компании**, и приложить её письменный ответ, каким бы он ни был ([статья программы](' + S.draw + ')).' },
    { type: 'p', text: 'Храните первичный и финальный отчёты, письма об одобрении и ответ страховой вместе с документами по страховке. Лицензированный агент [M&K Agency](/ru/homeowners-insurance-florida-city) поможет найти нужную страницу деклараций, разобраться, как устроено ваше текущее покрытие, и передать документы о защите дома при продлении. Как страховая компания оценит ваш дом, мы сказать не можем. О форме инспекции, которую используют страховщики, читайте в нашем [руководстве по wind mitigation](/ru/blog/wind-mitigation-inspection-florida). Скоро продление? Посмотрите [чек-лист продления страховки дома в конце года](/ru/blog/year-end-homeowners-renewal-checklist-florida) и статью о [возрасте крыши и страховке](/ru/blog/roof-age-home-insurance-florida). Удобнее говорить по-русски? Вот наша страница [русскоязычного страхового агента в Майами](/ru/russian-speaking-insurance-agent-miami).' },
    { type: 'p', text: 'Вопросы о страховке дома? [Запросите расчёт](/ru/quote) или позвоните: **(305) 859-3953**. Офис: 33550 S Dixie Hwy, Suite 102, Florida City, FL 33034. Понедельник–пятница с 9 до 18, суббота по записи.' },
    { type: 'p', text: 'Статья носит общий информационный характер и основана на официальных материалах программы и тексте закона. Это не юридическая консультация и не подтверждение права на участие или финансирования. Покрытие зависит от условий полиса; обсудите свою ситуацию с лицензированным агентом.' },
  ],
  faq: [
    { q: 'Принимает ли My Safe Florida Home заявки прямо сейчас?', a: 'Программа закрыла портал 10 ноября 2026 года на обновление и сообщила, что новый портал ожидается 4 декабря 2026 года. Утром 4 декабря на главной странице всё ещё было уведомление о техническом обслуживании. Актуальный статус смотрите на mysafeflhome.com или уточняйте по телефону 850-427-2559.' },
    { q: 'Я уже подавал заявку. Придётся начинать заново?', a: 'Нет. Программа пишет, что заявители сохраняют место в очереди, а данные и пройденные этапы переносятся в новую систему. Инструкцию по входу в новый портал и созданию пароля пришлют по электронной почте.' },
    { q: 'Можно ли использовать wind mitigation инспекцию, за которую я уже заплатил?', a: 'Для гранта MSFH — нет. Работы должны основываться на первичной инспекции, проведённой через программу в течение 24 месяцев до заявки. Для документов по страховке частная инспекция всё равно может пригодиться.' },
    { q: 'Какой максимальный размер гранта?', a: 'По статье 215.5586 штат платит $2 на каждый $1 владельца, но не более $10,000; заявители с низким доходом могут получить до $10,000 без собственного взноса. Это лимит программы, а не обещание насчёт стоимости вашей страховки.' },
  ],
  sources: [
    { label: 'My Safe Florida Home: уведомление на главной странице об обновлении портала (прочитано 4 декабря 2026)', url: S.home },
    { label: 'MSFH Support: вопросы и ответы о модернизации программы, с PDF (6 ноября 2026)', url: S.modern },
    { label: 'MSFH Support: цели программы', url: S.goals },
    { label: 'MSFH Support: какие дома подходят для первичной инспекции', url: S.props },
    { label: 'MSFH Support: что такое инспекция защиты от ураганов', url: S.insp },
    { label: 'MSFH Support: кто может получить грант', url: S.grant },
    { label: 'MSFH Support: подтверждение страховой стоимости дома', url: S.value },
    { label: 'MSFH Support: разрешённые улучшения', url: S.improv },
    { label: 'MSFH Support: продление и 18-месячный срок (SB 1452)', url: S.ext },
    { label: 'MSFH Support: ответ страховой компании для Draw Request', url: S.draw },
    { label: 'MSFH Support: запрос дополнительной информации (RFI)', url: S.rfi },
    { label: 'Статья 215.5586 Свода законов Флориды (2026), My Safe Florida Home Program', url: S.statute },
  ],
};

export const post: BlogPost = {
  slug: 'my-safe-florida-home-2026',
  datePublished: '2026-10-04',
  dateModified: '2026-12-04',
  translations: { en, es, ru },
};
