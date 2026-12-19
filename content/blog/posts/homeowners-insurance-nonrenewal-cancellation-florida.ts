import type { BlogPost, PostTranslation } from '../types';

// New article 2026-12-19 (ET). Facts checked 2026-12-19 against official sources only:
// ss. 627.4133, 627.4091 and 501.137 (2026 Florida Statutes); CFPB Regulation X, 12 CFR § 1024.37;
// Florida DFS Division of Consumer Services. No private insurer is named. No premium figures.
const LEG = 'https://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=';
const S = {
  s4133: LEG + '0600-0699/0627/Sections/0627.4133.html',
  s4091: LEG + '0600-0699/0627/Sections/0627.4091.html',
  s137: LEG + '0500-0599/0501/Sections/0501.137.html',
  cfpb: 'https://www.consumerfinance.gov/rules-policy/regulations/1024/37/',
  dfs: 'https://www.myfloridacfo.com/division/consumers/needourhelp',
};
const TEL = 'tel:+13058593953';

const en: PostTranslation = {
  title: 'Florida Homeowners Insurance Cancellation and Nonrenewal Notice Rules',
  metaTitle: 'Florida Home Policy Cancellation Rules | M&K Agency',
  description:
    'Florida requires 45-day renewal notices and 120-day cancellation or nonrenewal notices. What to do if your home policy is canceled or not renewed.',
  excerpt:
    'A cancellation or nonrenewal letter is a deadline. Florida law sets the notice period, when a home policy cannot be ended, and what happens if mortgage escrow misses a premium.',
  ogAlt:
    'Florida house beside a cancellation notice, a calendar, and a mortgage escrow folder on a kitchen table',
  category: 'Homeowners insurance',
  body: [
    {
      type: 'p',
      text: 'A cancellation or nonrenewal letter on a Florida City or Homestead home is a deadline. Florida law sets the required notice, when mid-term cancellation is barred, and what happens if escrow fails to pay. Coverage and timelines depend on the policy. Review any notice with a licensed agent.',
    },
    {
      type: 'callout',
      title: 'The dates that matter first',
      text: 'For a residential property policy, [s. 627.4133](' +
        S.s4133 +
        ') generally requires **45 days’** written notice of the renewal premium and **120 days’** written notice of cancellation, nonrenewal or termination, with the reason. **Nonpayment** uses **10 days’** written notice, with the reason.',
    },

    { type: 'h2', text: 'How much notice Florida requires' },
    {
      type: 'p',
      text:
        'Section 627.4133(2) covers residential policies. The insurer must give at least **45 days’** written notice of the **renewal premium**, and at least **120 days’** written notice of **nonrenewal, cancellation or termination**, stating the reason. For a renewal packet, see the [year-end homeowners renewal checklist](/en/blog/year-end-homeowners-renewal-checklist-florida).',
    },
    {
      type: 'p',
      text:
        'Cancellation for **nonpayment** requires at least **10 days’** written notice with the reason, including a missed installment or a dishonored check delivered to a licensed agent. If that check is the **initial** premium, the contract is void from the start unless cured within the earlier of **5 days** after receipt of certified-mail notice or **15 days** after notice is sent by certified or registered mail.',
    },
    {
      type: 'p',
      text:
        'Shorter periods apply in three cases: **45 days** when **Citizens Property Insurance Corporation** nonrenews a policy assumed under s. 627.351(6); **45 days** under an OIR-approved early cancellation plan; and **90 days** for a combined **home-and-motor-vehicle** policy. If Citizens is on the letter, see [Citizens through a local agent](/en/blog/citizens-property-insurance-local-agent) and [Citizens take-out offers](/en/blog/citizens-takeout-offer).',
    },

    { type: 'h2', text: 'The notice must state the specific reason' },
    {
      type: 'p',
      text:
        '[Section 627.4091(2)](' +
        S.s4091 +
        ') requires every cancellation or nonrenewal notice to state the **specific reasons**, including underwriting reasons if they apply. If a residential application is refused for adverse underwriting information, loss history or a consumer report, s. 627.4091(5) requires specific reasons and notice of the federal FACTA right to a copy of the report.',
    },
    {
      type: 'p',
      text:
        'Under s. 627.4133(7)(a), every residential renewal premium notice must list the **dollar amounts** recouped for assessments by the Florida Hurricane Catastrophe Fund, Citizens Property Insurance Corporation and the Florida Insurance Guaranty Association, and must separate an approved rate increase from coverage changes.',
    },

    { type: 'h2', text: 'When the insurer cannot cancel mid-term' },
    {
      type: 'p',
      text:
        'In the **first 60 days**, cancellation other than for nonpayment needs **20 days’** written notice, unless there is a material misstatement or a failure to meet underwriting requirements. **After 60 days**, mid-term cancellation is limited to material misstatement, nonpayment, failure within 60 days to meet underwriting requirements set before coverage began, a substantial change in risk, or cancellation of a whole class. After more than 60 days, cancellation also may not rest on **credit information in public records**.',
    },
    {
      type: 'p',
      text:
        'If a required notice under subsection (2) is missing, other than the 10-day nonpayment notice, coverage stays in effect until replacement coverage starts or the required days pass, whichever comes first. The premium stays the same, except a later rate-reduction filing applies if the missed notice was a nonrenewal notice.',
    },

    { type: 'h2', text: 'Claims, storms and repairs' },
    {
      type: 'p',
      text:
        'An **act of God** claim may not be a cause for cancellation or nonrenewal unless the insurer shows the insured failed to take requested action to prevent recurrence. A **single water-damage claim** may not be the sole cause unless the insured failed to take reasonably requested action to prevent a similar loss.',
    },
    {
      type: 'p',
      text:
        'After a hurricane or wind loss tied to a s. 252.36 emergency declaration and an Office of Insurance Regulation order, cancellation or nonrenewal is barred for **90 days after repair**. For any other covered peril, the bar lasts until **repair** or **1 year after final claim payment**, whichever is earlier. Exceptions: **10 days** for nonpayment, and **45 days** for claim-related fraud or material misstatement, unreasonable repair delay, or paid policy limits. A date **during a hurricane** is extended until the hurricane ends, unless replacement coverage is already in effect. See [roof age and home insurance](/en/blog/roof-age-home-insurance-florida).',
    },

    { type: 'h2', text: 'Transfers, escrow and force-placed insurance' },
    {
      type: 'p',
      text:
        'At expiration, s. 627.4133(8) lets an authorized insurer transfer a residential policy within the same group. That transfer is a **renewal**, not a nonrenewal, if statutory conditions are met, including Office of Insurance Regulation approval. Notice is **45 days**, or **60 days** with a change-in-terms notice under s. 627.43141.',
    },
    {
      type: 'p',
      text:
        'Many South Miami-Dade mortgages pay the premium from escrow. [Section 501.137](' +
        S.s137 +
        ') requires the lender to pay promptly when due. If escrow is short, the lender must notify the homeowner within **15 days**. Section 627.4133(5) points to that statute if cancellation follows a missed lender payment. If escrow was sufficient, the lender neglected to pay, and the premium is **not more than 90 days overdue**, the insurer must **reinstate** the policy retroactive to cancellation, and the lender must reimburse reinstatement fees. After 90 days, or if reinstatement is refused, the lender must pay the cost difference for a comparable policy for **2 years**.',
    },
    {
      type: 'p',
      text:
        'If hazard insurance appears missing, the servicer may buy **force-placed** coverage. Under [12 CFR § 1024.37](' +
        S.cfpb +
        '), it must send a first notice at least **45 days** before charging, and a reminder at least **30 days** later and at least **15 days** before charging. Within **15 days** of proof such as a declarations page, it must cancel that policy and refund overlapping charges.',
    },

    { type: 'h2', text: 'What to do when the letter arrives' },
    {
      type: 'ol',
      items: [
        'Note the date, the reason, and whether the letter is a cancellation, nonrenewal, nonpayment notice or transfer.',
        'Match the notice period to the statute: 120 days usually, 10 for nonpayment, 20 in the first 60 days, or the 45- and 90-day exceptions.',
        'If escrow pays the premium, ask whether it was sent and whether the account is short.',
        'If a covered loss is open, note repair status and the claim-payment date.',
        'If force-placed insurance appears, send the declarations page and request a refund of overlapping charges.',
        'If the insurer does not resolve the issue, contact the Florida DFS Division of Consumer Services ([DFS](' +
          S.dfs +
          ')).',
      ],
    },

    { type: 'h2', text: 'Review the notice with a licensed agent' },
    {
      type: 'p',
      text:
        'Coverage, eligibility and timelines depend on the policy. M&K Agency: 33550 S Dixie Hwy, Suite 102, Florida City, FL 33034. Call [(305) 859-3953](' +
        TEL +
        ') Monday through Friday, 9 a.m. to 6 p.m. Eastern, or [request a quote](/en/quote). See [homeowners insurance in Florida City](/en/homeowners-insurance-florida-city). This article is general information, not legal advice.',
    },
  ],
  faq: [
    {
      q: 'How many days’ notice does Florida require before a home policy is canceled or not renewed?',
      a: 'Usually 120 days’ written notice, with the reason. Nonpayment needs 10 days. In the first 60 days, other cancellations need 20 days.',
    },
    {
      q: 'Can the insurer cancel after 60 days just because of a claim?',
      a: 'After 60 days, mid-term cancellation is limited to listed grounds. An act of God claim or a single water-damage claim cannot be the cause unless a reasonable request to prevent recurrence was ignored.',
    },
    {
      q: 'What if the mortgage company did not pay the premium from escrow?',
      a: 'If escrow was sufficient and the premium is not more than 90 days overdue, the policy must be reinstated and the lender must reimburse fees. After 90 days, or if reinstatement is refused, the lender covers the cost difference for 2 years.',
    },
    {
      q: 'How long does the servicer have to cancel force-placed insurance?',
      a: 'Within 15 days after proof of compliant coverage, it must cancel the force-placed policy and refund overlapping charges. Before charging, it must send a 45-day notice and a later reminder.',
    },
    {
      q: 'Does a late cancellation notice keep my policy in force?',
      a: 'If a required notice other than the 10-day nonpayment notice is late, coverage continues until replacement coverage starts or the required period runs, whichever comes first.',
    },
  ],
  sources: [
    { label: 'Florida Statutes s. 627.4133 (2026): notice of cancellation, nonrenewal, or renewal premium', url: S.s4133 },
    { label: 'Florida Statutes s. 627.4091 (2026): specific reasons for denial, cancellation, or nonrenewal', url: S.s4091 },
    { label: 'Florida Statutes s. 501.137 (2026): mortgage lenders; tax and insurance payments from escrow', url: S.s137 },
    { label: 'CFPB Regulation X, 12 CFR § 1024.37: force-placed insurance', url: S.cfpb },
    { label: 'Florida Department of Financial Services, Division of Consumer Services: Get Insurance Help', url: S.dfs },
  ],
};

const es: PostTranslation = {
  title: 'Cancelación y no renovación del seguro de casa en Florida: plazos de aviso',
  metaTitle: 'Cancelación del seguro de casa en Florida | M&K Agency',
  description:
    'Florida exige 45 días de aviso de renovación y 120 días para cancelar o no renovar. Qué hacer si cancelan o no renuevan su seguro de casa.',
  excerpt:
    'Una carta de cancelación o no renovación marca un plazo. La ley de Florida fija el aviso, cuándo no se puede terminar la póliza y qué pasa si el escrow no paga la prima.',
  ogAlt:
    'Casa en Florida junto a un aviso de cancelación, un calendario y una carpeta de escrow hipotecario sobre la mesa',
  category: 'Seguro de casa',
  body: [
    {
      type: 'p',
      text: 'Una carta de cancelación o no renovación del seguro de casa en Florida City o Homestead marca un plazo. La ley fija el aviso, cuándo no cabe cancelar a mitad de término y qué pasa si el escrow no paga. Cobertura y plazos dependen de la póliza. Revise el aviso con un agente con licencia.',
    },
    {
      type: 'callout',
      title: 'Las fechas que conviene mirar primero',
      text: 'En una póliza residencial, la [sección 627.4133](' +
        S.s4133 +
        ') exige **45 días** de aviso escrito de la prima de renovación y **120 días** de aviso de cancelación, no renovación o terminación, con el motivo. El **impago** usa **10 días**, con el motivo.',
    },

    { type: 'h2', text: 'Cuánto aviso exige Florida' },
    {
      type: 'p',
      text:
        'La sección 627.4133(2) cubre pólizas residenciales. Hace falta al menos **45 días** de aviso escrito de la **prima de renovación** y **120 días** de aviso de **no renovación, cancelación o terminación**, con el motivo. Si el sobre es de renovación, vea la [lista de renovación de fin de año](/es/blog/year-end-homeowners-renewal-checklist-florida).',
    },
    {
      type: 'p',
      text:
        'La cancelación por **impago** pide **10 días** de aviso escrito con el motivo, incluida una cuota vencida o un cheque sin fondos. Si ese cheque es la prima **inicial**, el contrato queda nulo, salvo que se corrija en el plazo más corto entre **5 días** tras recibir el aviso certificado o **15 días** tras enviarlo por correo certificado o registrado.',
    },
    {
      type: 'p',
      text:
        'Hay plazos más cortos: **45 días** si **Citizens Property Insurance Corporation** no renueva una póliza asumida según la sección 627.351(6); **45 días** con un plan de cancelación anticipada aprobado por OIR; y **90 días** para una póliza de **casa y auto**. Si Citizens aparece en la carta, vea [Citizens con un agente local](/es/blog/citizens-property-insurance-local-agent) y [ofertas de take-out de Citizens](/es/blog/citizens-takeout-offer).',
    },

    { type: 'h2', text: 'El aviso debe decir el motivo concreto' },
    {
      type: 'p',
      text:
        'La [sección 627.4091(2)](' +
        S.s4091 +
        ') exige **motivos específicos** en todo aviso de cancelación o no renovación, incluidos los de suscripción. Si niegan una solicitud residencial por información adversa, historial de siniestros o un informe de consumidor, la sección 627.4091(5) pide motivos concretos y aviso del derecho federal FACTA a una copia del informe.',
    },
    {
      type: 'p',
      text:
        'Según la sección 627.4133(7)(a), el aviso de prima de renovación debe listar los **montos en dólares** de evaluaciones del Florida Hurricane Catastrophe Fund, Citizens Property Insurance Corporation y la Florida Insurance Guaranty Association, y separar la tarifa aprobada de los cambios de cobertura.',
    },

    { type: 'h2', text: 'Cuándo no se puede cancelar a mitad de término' },
    {
      type: 'p',
      text:
        'En los **primeros 60 días**, cancelar por un motivo distinto del impago exige **20 días** de aviso, salvo declaración material falsa o incumplimiento de suscripción. **Después de 60 días**, solo caben declaración material falsa, impago, incumplimiento en 60 días de requisitos previos a la cobertura, un cambio sustancial del riesgo o la cancelación de una clase. Tras más de 60 días, tampoco cabe cancelar con **crédito de registros públicos**.',
    },
    {
      type: 'p',
      text:
        'Si falta un aviso del apartado (2), distinto del de 10 días por impago, la cobertura sigue hasta el reemplazo o hasta que corran los días exigidos, lo que ocurra primero. La prima no cambia, salvo una reducción de tarifa posterior si el aviso omitido era de no renovación.',
    },

    { type: 'h2', text: 'Siniestros, tormentas y reparaciones' },
    {
      type: 'p',
      text:
        'Un siniestro por **acto de Dios** no puede causar cancelación o no renovación, salvo que el asegurado no tomara la acción pedida para evitar que se repitiera. Un **solo daño de agua** no puede ser la única causa, salvo que no se tomara la acción pedida de forma razonable para evitar un hecho similar.',
    },
    {
      type: 'p',
      text:
        'Tras un huracán o daño por viento con declaración de emergencia de la sección 252.36 y orden de la Oficina de Regulación de Seguros, no cabe cancelar ni no renovar **90 días después de la reparación**. En otro peligro cubierto, el límite llega a la **reparación** o a **1 año después del pago final**, lo primero. Excepciones: **10 días** por impago y **45 días** por fraude o declaración material del siniestro, demora irrazonable o pago de límites. Una fecha **durante un huracán** se aplaza hasta que termine, salvo reemplazo ya vigente. Vea [edad del techo y seguro de casa](/es/blog/roof-age-home-insurance-florida).',
    },

    { type: 'h2', text: 'Transferencias, escrow y seguro force-placed' },
    {
      type: 'p',
      text:
        'Al vencimiento, la sección 627.4133(8) permite transferir una póliza residencial dentro del mismo grupo. Es una **renovación**, no una no renovación, si se cumplen las condiciones, incluida la aprobación de la Oficina de Regulación de Seguros. El aviso es de **45 días**, o **60 días** con aviso de cambio de condiciones según la sección 627.43141.',
    },
    {
      type: 'p',
      text:
        'Muchas hipotecas del sur de Miami-Dade pagan la prima desde el escrow. La [sección 501.137](' +
        S.s137 +
        ') obliga al prestamista a pagar cuando vence. Si el escrow no alcanza, debe avisar al dueño en **15 días**. La sección 627.4133(5) remite a ese estatuto si cancelan por falta de pago del prestamista. Si el escrow alcanzaba, hubo negligencia y el atraso **no supera 90 días**, hay que **rehabilitar** la póliza desde la cancelación y reembolsar las tarifas. Tras 90 días, o si se niega la rehabilitación, el prestamista paga la diferencia de costo de una póliza comparable **2 años**.',
    },
    {
      type: 'p',
      text:
        'Si falta cobertura, el administrador puede comprar **force-placed**. Según [12 CFR § 1024.37](' +
        S.cfpb +
        '), envía un primer aviso **45 días** antes de cobrar y un recordatorio **30 días** después y **15 días** antes de cobrar. En **15 días** desde las declaraciones, cancela esa póliza y reembolsa los cargos solapados.',
    },

    { type: 'h2', text: 'Qué hacer cuando llega la carta' },
    {
      type: 'ol',
      items: [
        'Anote la fecha, el motivo y si es cancelación, no renovación, impago o transferencia.',
        'Compare el plazo: 120 días por lo general, 10 por impago, 20 en los primeros 60 días, o 45 y 90 días.',
        'Si el escrow paga la prima, pregunte si la enviaron y si la cuenta está corta.',
        'Si hay un siniestro abierto, anote la reparación y la fecha del pago.',
        'Si aparece force-placed, envíe las declaraciones y pida el reembolso de cargos solapados.',
        'Si la aseguradora no resuelve, acuda a la División de Servicios al Consumidor del DFS ([DFS](' +
          S.dfs +
          ')).',
      ],
    },

    { type: 'h2', text: 'Revise el aviso con un agente con licencia' },
    {
      type: 'p',
      text:
        'Cobertura, elegibilidad y plazos dependen de la póliza. M&K Agency: 33550 S Dixie Hwy, Suite 102, Florida City, FL 33034. Llame al [(305) 859-3953](' +
        TEL +
        '), lunes a viernes, 9 a. m. a 6 p. m., hora del Este, o [pida una cotización](/es/quote). Vea [seguro de casa en Florida City](/es/homeowners-insurance-florida-city). Información general, no asesoría legal.',
    },
  ],
  faq: [
    {
      q: '¿Cuántos días de aviso exige Florida antes de cancelar o no renovar el seguro de casa?',
      a: 'Por lo general, 120 días de aviso escrito, con el motivo. El impago exige 10 días. En los primeros 60 días, otras cancelaciones suelen exigir 20 días.',
    },
    {
      q: '¿Pueden cancelar después de 60 días solo por un siniestro?',
      a: 'Después de 60 días, la cancelación a mitad de término se limita a causas tasadas. Un acto de Dios o un solo daño de agua no bastan, salvo que se ignore un pedido razonable para evitar la repetición.',
    },
    {
      q: '¿Qué pasa si el banco no pagó la prima desde el escrow?',
      a: 'Si el escrow alcanzaba y el atraso no supera 90 días, hay que rehabilitar la póliza y reembolsar las tarifas. Tras 90 días, o si se niega la rehabilitación, el prestamista cubre la diferencia de costo 2 años.',
    },
    {
      q: '¿Cuánto tiempo tiene el administrador para cancelar el seguro force-placed?',
      a: 'Dentro de 15 días tras la prueba de cobertura, debe cancelar esa póliza y reembolsar los cargos solapados. Antes de cobrar, envía un aviso de 45 días y luego un recordatorio.',
    },
    {
      q: '¿Un aviso tardío mantiene vigente mi póliza?',
      a: 'Si falta un aviso exigido, distinto del de 10 días por impago, la cobertura sigue hasta el reemplazo o hasta que corra el plazo exigido, lo que ocurra primero.',
    },
  ],
  sources: [
    { label: 'Estatutos de Florida, s. 627.4133 (2026): aviso de cancelación, no renovación o prima de renovación (en inglés)', url: S.s4133 },
    { label: 'Estatutos de Florida, s. 627.4091 (2026): motivos específicos de denegación, cancelación o no renovación (en inglés)', url: S.s4091 },
    { label: 'Estatutos de Florida, s. 501.137 (2026): prestamistas hipotecarios; pagos de impuestos y seguro desde el escrow (en inglés)', url: S.s137 },
    { label: 'CFPB, Regulación X, 12 CFR § 1024.37: seguro force-placed (en inglés)', url: S.cfpb },
    { label: 'Departamento de Servicios Financieros de Florida, División de Servicios al Consumidor: ayuda con seguros', url: S.dfs },
  ],
};

const ru: PostTranslation = {
  title: 'Отмена и непродление страховки дома во Флориде: сроки уведомлений',
  metaTitle: 'Отмена страховки дома во Флориде | M&K Agency',
  description:
    'Во Флориде нужно 45 дней уведомления о продлении и 120 дней об отмене или непродлении. Что делать, если полис на дом отменяют или не продлевают.',
  excerpt:
    'Письмо об отмене или непродлении задаёт срок. Закон Флориды определяет уведомление, случаи, когда полис нельзя прекратить, и что будет, если escrow не оплатил премию.',
  ogAlt:
    'Дом во Флориде рядом с уведомлением об отмене, календарём и папкой escrow по ипотеке на кухонном столе',
  category: 'Страхование дома',
  body: [
    {
      type: 'p',
      text: 'Письмо об отмене или непродлении страховки дома во Флорида-Сити или Хомстеде задаёт срок. Закон Флориды определяет уведомление, случаи, когда полис нельзя отменить в середине срока, и что будет, если escrow не оплатил премию. Покрытие, право на полис и сроки зависят от договора. Любое уведомление стоит разобрать с лицензированным агентом.',
    },
    {
      type: 'callout',
      title: 'Сроки, которые смотрят в первую очередь',
      text: 'По жилищному полису [статья 627.4133](' +
        S.s4133 +
        ') обычно требует **45 дней** письменного уведомления о премии продления и **120 дней** письменного уведомления об отмене, непродлении или прекращении с причиной. При **неуплате** срок — **10 дней** письменного уведомления с причиной.',
    },

    { type: 'h2', text: 'Какой срок уведомления требует Флорида' },
    {
      type: 'p',
      text:
        'Статья 627.4133(2) относится к жилищным полисам. Страховщик обязан дать не менее **45 дней** письменного уведомления о **премии продления** и не менее **120 дней** письменного уведомления о **непродлении, отмене или прекращении** с причиной. Если в конверте продление, см. [чек-лист продления страховки дома в конце года](/ru/blog/year-end-homeowners-renewal-checklist-florida).',
    },
    {
      type: 'p',
      text:
        'Отмена из-за **неуплаты** требует не менее **10 дней** письменного уведомления с причиной, включая просроченный взнос или неоплаченный чек, переданный лицензированному агенту. Если этот чек — **первая** премия, договор недействителен с начала, если неуплату не устранят в более ранний срок: **5 дней** после получения заказного уведомления или **15 дней** после его отправки заказным или регистрируемым письмом.',
    },
    {
      type: 'p',
      text:
        'В трёх случаях срок короче: **45 дней**, если **Citizens Property Insurance Corporation** не продлевает полис, принятый по статье 627.351(6); **45 дней** при плане досрочной отмены, одобренном Управлением страхового регулирования; и **90 дней** для комбинированного полиса **на дом и автомобиль**. Если в письме Citizens, см. [Citizens через местного агента](/ru/blog/citizens-property-insurance-local-agent) и [предложения take-out от Citizens](/ru/blog/citizens-takeout-offer).',
    },

    { type: 'h2', text: 'В уведомлении должна быть конкретная причина' },
    {
      type: 'p',
      text:
        '[Статья 627.4091(2)](' +
        S.s4091 +
        ') требует, чтобы каждое уведомление об отмене или непродлении указывало **конкретные причины**, включая андеррайтинговые основания, если они есть. Если откажут в жилищном заявлении из-за неблагоприятных андеррайтинговых сведений, истории убытков или потребительского отчёта, статья 627.4091(5) требует назвать причины и сообщить о федеральном праве FACTA получить копию отчёта.',
    },
    {
      type: 'p',
      text:
        'По статье 627.4133(7)(a) каждое жилищное уведомление о премии продления должно указать **суммы в долларах**, взысканные на сборы Florida Hurricane Catastrophe Fund, Citizens Property Insurance Corporation и Florida Insurance Guaranty Association, и отдельно показать прибавку из-за утверждённого тарифа и изменения покрытия.',
    },

    { type: 'h2', text: 'Когда полис нельзя отменить в середине срока' },
    {
      type: 'p',
      text:
        'В **первые 60 дней** отмена не из-за неуплаты требует **20 дней** письменного уведомления, кроме существенного искажения или невыполнения андеррайтинговых требований. **После 60 дней** отмена в середине срока возможна только при существенном искажении, неуплате, невыполнении в течение 60 дней требований, установленных до начала покрытия, существенном изменении риска или отмене всего класса. После более чем 60 дней нельзя отменять и на основании **кредитных сведений из открытых реестров**.',
    },
    {
      type: 'p',
      text:
        'Если не направлено требуемое уведомление по подразделу (2), кроме 10-дневного уведомления о неуплате, покрытие сохраняется до начала замещающего покрытия или пока не истечёт требуемое число дней — что наступит раньше. Премия остаётся прежней, кроме случая, когда пропущенное уведомление было о непродлении и позже вступило в силу снижение тарифа.',
    },

    { type: 'h2', text: 'Убытки, ураганы и ремонт' },
    {
      type: 'p',
      text:
        'Убыток вследствие **стихийного бедствия** нельзя сделать основанием для отмены или непродления, если страховщик не докажет, что страхователь не принял запрошенных мер, чтобы ущерб не повторился. **Один убыток от воды** нельзя сделать единственной причиной, если страхователь не выполнил разумно запрошенные действия, чтобы похожий случай не повторился.',
    },
    {
      type: 'p',
      text:
        'После ущерба от урагана или ветра, связанного с чрезвычайным положением по статье 252.36 и приказом Управления страхового регулирования, полис нельзя отменить или не продлить **90 дней после ремонта**. При ином покрываемом риске ограничение действует до **ремонта** или **1 года после окончательной выплаты** — что наступит раньше. Исключения: **10 дней** при неуплате и **45 дней** при мошенничестве или существенном искажении по убытку, неразумной задержке ремонта либо выплате лимитов. Дата **во время урагана** переносится до его окончания, если замещающее покрытие ещё не действует. См. [возраст крыши и страхование дома](/ru/blog/roof-age-home-insurance-florida).',
    },

    { type: 'h2', text: 'Передача полиса, escrow и страховка force-placed' },
    {
      type: 'p',
      text:
        'По окончании срока статья 627.4133(8) позволяет передать жилищный полис другому страховщику той же группы. Такая передача — **продление**, а не непродление, если выполнены условия закона, включая одобрение Управления страхового регулирования. Уведомить нужно за **45 дней**, либо за **60 дней**, если одновременно направляют уведомление об изменении условий по статье 627.43141.',
    },
    {
      type: 'p',
      text:
        'Многие ипотеки на юге Майами-Дейд платят премию из escrow. [Статья 501.137](' +
        S.s137 +
        ') обязывает кредитора своевременно оплатить премию. Если на escrow не хватает денег, кредитор должен уведомить собственника в течение **15 дней**. Статья 627.4133(5) отсылает к этой норме, если полис отменили из-за неоплаты кредитором. Если средств хватало, кредитор не заплатил по небрежности и просрочка **не больше 90 дней**, страховщик обязан **восстановить** полис задним числом к дате отмены, а кредитор — возместить сборы. После 90 дней или при отказе в восстановлении кредитор оплачивает разницу в стоимости сопоставимого полиса **2 года**.',
    },
    {
      type: 'p',
      text:
        'Если страхования имущества, по мнению обслуживающей организации, нет, она может купить покрытие **force-placed**. По [12 CFR § 1024.37](' +
        S.cfpb +
        ') она должна направить первое уведомление не менее чем за **45 дней** до списания и напоминание не менее чем через **30 дней** и не менее чем за **15 дней** до списания. В течение **15 дней** после доказательства, например страницы деклараций, она должна отменить этот полис и вернуть пересекающиеся платежи.',
    },

    { type: 'h2', text: 'Что сделать, когда пришло письмо' },
    {
      type: 'ol',
      items: [
        'Запишите дату, причину и вид документа: отмена, непродление, неуплата или передача полиса.',
        'Сверьте срок с законом: обычно 120 дней, 10 дней при неуплате, 20 дней в первые 60 дней либо исключения на 45 и 90 дней.',
        'Если премию платит escrow, спросите, ушла ли оплата и хватает ли средств.',
        'Если покрываемый убыток открыт, зафиксируйте ремонт и дату выплаты.',
        'Если появилась страховка force-placed, отправьте страницу деклараций и попросите возврат пересекающихся платежей.',
        'Если страховщик не урегулирует вопрос, обратитесь в Отдел обслуживания потребителей DFS Флориды ([DFS](' +
          S.dfs +
          ')).',
      ],
    },

    { type: 'h2', text: 'Разберите уведомление с лицензированным агентом' },
    {
      type: 'p',
      text:
        'Покрытие, право на полис и сроки зависят от договора. M&K Agency: 33550 S Dixie Hwy, Suite 102, Florida City, FL 33034. Звоните [(305) 859-3953](' +
        TEL +
        ') с понедельника по пятницу с 9:00 до 18:00 по восточному времени или [оставьте заявку на расчёт](/ru/quote). См. [страхование дома во Флорида-Сити](/ru/homeowners-insurance-florida-city). Мы говорим по-русски: [русскоязычный страховой агент в Майами](/ru/russian-speaking-insurance-agent-miami). Это общая информация, а не юридическая консультация.',
    },
  ],
  faq: [
    {
      q: 'За сколько дней Флорида требует предупредить об отмене или непродлении страховки дома?',
      a: 'Обычно за 120 дней письменного уведомления с причиной. При неуплате нужно 10 дней. В первые 60 дней отмена не из-за неуплаты, как правило, требует 20 дней.',
    },
    {
      q: 'Могут ли отменить полис после 60 дней только из-за убытка?',
      a: 'После 60 дней отмена в середине срока ограничена перечисленными основаниями. Убыток от стихийного бедствия или один убыток от воды нельзя сделать причиной, если не проигнорировали разумную просьбу предотвратить повтор.',
    },
    {
      q: 'Что если банк не оплатил премию из escrow?',
      a: 'Если средств хватало и просрочка не больше 90 дней, полис нужно восстановить, а кредитор должен возместить сборы. После 90 дней или при отказе в восстановлении кредитор покрывает разницу в стоимости 2 года.',
    },
    {
      q: 'Сколько времени есть у обслуживающей организации, чтобы отменить страховку force-placed?',
      a: 'В течение 15 дней после доказательства надлежащего покрытия она должна отменить этот полис и вернуть пересекающиеся платежи. До списания она должна направить уведомление за 45 дней и затем напоминание.',
    },
    {
      q: 'Сохраняет ли опоздавшее уведомление мой полис в силе?',
      a: 'Если не направлено требуемое уведомление, кроме 10-дневного уведомления о неуплате, покрытие сохраняется до начала замещающего покрытия или пока не истечёт требуемый срок — что наступит раньше.',
    },
  ],
  sources: [
    { label: 'Статуты Флориды, ст. 627.4133 (2026): уведомление об отмене, непродлении или премии продления (на англ.)', url: S.s4133 },
    { label: 'Статуты Флориды, ст. 627.4091 (2026): конкретные причины отказа, отмены или непродления (на англ.)', url: S.s4091 },
    { label: 'Статуты Флориды, ст. 501.137 (2026): ипотечные кредиторы; налоги и страховка из escrow (на англ.)', url: S.s137 },
    { label: 'CFPB, Regulation X, 12 CFR § 1024.37: принудительно размещённое страхование (на англ.)', url: S.cfpb },
    { label: 'Департамент финансовых услуг Флориды, отдел обслуживания потребителей: помощь по страховке', url: S.dfs },
  ],
};

export const post: BlogPost = {
  slug: 'homeowners-insurance-nonrenewal-cancellation-florida',
  datePublished: '2026-12-19',
  translations: { en, es, ru },
};
