import type { BlogPost, PostTranslation } from '../types';

// New article 2026-12-07 (ET) (content plan 2026-11, row 2026-12-07; content_calendar.csv row 78).
// Facts checked the morning of 2026-12-07 against official sources (notes in
// /workspace/articles/nfip-reauthorization-deadline-december-2026_sources.md):
// - FEMA Congressional Reauthorization page (last updated Sept. 28, 2026): signed Sept. 2, 2026; authorized to
//   11:59 p.m. Dec. 11, 2026; in a lapse FEMA can still pay valid claims with available funds but would stop selling
//   and renewing policies; NAR estimate ~1,300 property sales a day / ~40,000 closings a month.
// - CRS Insight IN10835 (updated Sept. 11, 2026): no single sunset; 36 short-term reauthorizations since end of FY2017;
//   P.L. 119-103 to Dec. 11, 2026; on expiration, authority for new contracts ends, existing contracts continue to the
//   end of their one-year term, borrowing authority drops from $30.425 billion to $1 billion; claims paid as premiums
//   come in; mandatory purchase requirement enforced by lenders; private flood can satisfy it if statutory conditions
//   are met; recent lapses Oct. 1-Nov. 12, 2025 and Feb. 1-3, 2026; most lapses reauthorized retroactively.
// - congress.gov Public Laws list, 119th Congress (checked Dec. 7): newest is P.L. 119-155 (Dec. 3, 2026, a permitting
//   and tax bill); no newer NFIP extension. FEMA page unchanged.
// - FEMA bulletin W-10063 (May 28, 2010): guidance in a past lapse (no new policies, no increases, renewals only if
//   premium received within the 30-day renewal grace period; claims on in-force policies paid as usual).
// - 44 CFR 61.11 (eCFR): 30th-day effective date; loan-closing exception; 13-month map-revision 1-day rule.
// - FEMA myths and facts fact sheet: homeowners policies generally do not cover flood; 30-day wait.
// - Citizens flood page: most new and renewing wind policies must have flood coverage by Jan. 1, 2027; a pending
//   application plus proof of payment is accepted as initial proof.
// - Federal Register 91 FR 65238 (Oct. 14, 2026): new Miami-Dade flood maps effective Feb. 19, 2027.
// No predictions, no politics, no private insurer named, no rates.
const S = {
  fema: 'https://www.fema.gov/flood-insurance/rules-legislation/congressional-reauthorization',
  crs: 'https://www.congress.gov/crs-product/IN10835',
  laws: 'https://www.congress.gov/public-laws/119th-congress',
  w10063: 'https://www.fema.gov/pdf/nfip/w_10063.pdf',
  cfr: 'https://www.ecfr.gov/current/title-44/chapter-I/subchapter-B/part-61/section-61.11',
  myths: 'https://www.fema.gov/press-release/20250602/fact-sheet-myths-and-facts-about-flood-insurance',
  citizens: 'https://www.citizensfla.com/flood',
  fr: 'https://www.federalregister.gov/documents/2026/10/14/2026-20917/final-flood-hazard-determinations',
};
const TEL = 'tel:+13058593953';

const en: PostTranslation = {
  title: 'NFIP Authorization and the Dec. 11, 2026 Date: What a Lapse Would and Would Not Change',
  metaTitle: 'NFIP Dec. 11, 2026 Date: What a Lapse Changes | M&K Agency',
  description: 'The NFIP is authorized through 11:59 p.m. Dec. 11, 2026. What a lapse would change for new policies, renewals and home closings, and what stays the same.',
  excerpt: 'Federal flood insurance runs on a deadline set by Congress. Here is what official sources say a lapse would stop, what it would leave alone, and what South Miami-Dade homeowners can check this week.',
  ogAlt: 'Illustration of a Florida house under a blue shield beside a wall calendar with one highlighted day, a clock and gentle floodwater',
  category: 'Flood insurance',
  body: [
    { type: 'p', text: 'As of the morning of Monday, December 7, 2026, the National Flood Insurance Program (NFIP) is authorized through **11:59 p.m. on Friday, December 11, 2026**. FEMA’s [reauthorization page](' + S.fema + ') still shows that date, and the [list of public laws on congress.gov](' + S.laws + ') shows no newer extension. The current date comes from legislation signed on September 2, 2026 (Public Law 119-103).' },
    { type: 'p', text: 'Most flood policies in Homestead, Florida City and the rest of Miami-Dade are written through the NFIP, so it helps to know what that date really controls. This guide sticks to what FEMA and the Congressional Research Service (CRS) say. It does not guess what Congress will do.' },
    { type: 'callout', title: 'In short', text: 'If the authorization lapsed, policies already in force would keep running to the end of their term and FEMA could still pay valid claims with available funds. What would stop is the sale of new NFIP policies, renewals and coverage increases until Congress acts.' },

    { type: 'h2', text: 'Why the NFIP has an expiration date at all' },
    { type: 'p', text: 'The NFIP was created by the National Flood Insurance Act of 1968. According to [CRS Insight IN10835](' + S.crs + '), the law has no single sunset date for the whole program. Instead, a few key authorities are tied to a date that Congress has to keep moving. Since the end of fiscal year 2017, Congress has passed **36 short-term reauthorizations**.' },
    { type: 'p', text: 'Lapses have happened. The CRS table lists a lapse from October 1 through November 12, 2025, and another from February 1 to 3, 2026. CRS also notes that in most past lapses Congress reauthorized the program retroactively.' },

    { type: 'h2', text: 'What a lapse would not change' },
    { type: 'ul', items: [
      '**Policies already in force.** CRS says contracts entered into before the expiration continue until the end of their one-year term. Your coverage, deductible and limits stay as written.',
      '**Claims.** FEMA says it would still have authority to pay valid claims with available funds. CRS explains that claims would be paid as premium dollars come in. Borrowing authority from the Treasury would drop from $30.425 billion to $1 billion, so if those funds ran out, claims could have to wait until more premiums arrived or Congress acted.',
      '**Flood maps and the lender requirement.** Mortgages backed by the federal government still require flood insurance for buildings in a Special Flood Hazard Area. Lenders, not FEMA, enforce that rule.',
      '**Your homeowners policy.** FEMA’s [myths and facts sheet](' + S.myths + ') reminds owners that homeowners policies generally do not cover flooding. A lapse does not change that.',
    ] },

    { type: 'h2', text: 'What a lapse would change' },
    { type: 'ul', items: [
      '**No new NFIP policies.** CRS says the authority to provide new flood insurance contracts expires on the date.',
      '**Renewals pause.** FEMA says it would stop selling and renewing policies until Congress acts. In guidance for a past lapse ([Bulletin W-10063, 2010](' + S.w10063 + ')), FEMA allowed a renewal only if the renewal notice went out before the lapse and the premium arrived within the 30-day renewal grace period.',
      '**No coverage increases.** The same 2010 guidance stopped endorsements that add coverage during the lapse.',
      '**Home closings in high-risk zones.** FEMA cites a National Association of Realtors estimate that a lapse might affect about **1,300 property sales a day**. CRS adds that federal agencies may accept private flood insurance if it meets the conditions set by law, but the requirement is still usually met with NFIP coverage.',
    ] },

    { type: 'h2', text: 'The 30-day waiting period still matters' },
    { type: 'p', text: 'A deadline can tempt people to wait and see. Keep in mind that a new NFIP policy normally takes effect at 12:01 a.m. on the **30th day** after the application and premium payment ([44 CFR 61.11](' + S.cfr + ')). There are limited exceptions: coverage bought in connection with making, increasing, extending or renewing a loan can start at closing, and coverage bought within 13 months after a revised flood map takes effect has a one-day wait.' },
    { type: 'p', text: 'That second exception is worth knowing here. New flood maps for Miami-Dade County take effect on **February 19, 2027** ([Federal Register, 91 FR 65238](' + S.fr + ')). Our guide to [Zone X and elevation certificates](/en/blog/flood-zone-x-elevation-certificate-florida) explains how to check your zone on the new maps.' },

    { type: 'h2', text: 'Who in South Miami-Dade should look at this now' },
    { type: 'ul', items: [
      '**Owners with a December or January renewal.** Find the renewal date on your declarations page. If a bill has arrived, pay it on time and confirm it was received, whether you pay directly or through escrow.',
      '**Buyers and refinancing owners** with a closing near December 11 on a property in a high-risk zone. Ask your lender in writing what proof of flood coverage it will accept and by when.',
      '**Citizens policyholders.** [Citizens](' + S.citizens + ') says most new and renewing personal residential policies with wind coverage must have flood insurance by January 1, 2027. It accepts a submitted flood application plus proof of payment as initial proof while the application is pending. Details are in our [Citizens flood requirement guide](/en/blog/citizens-flood-insurance-requirement-2027).',
      '**Anyone without flood coverage.** Water does not need to reach a high-risk zone to cause damage, as our [king tides guide](/en/blog/king-tides-flood-insurance-miami-dade) shows.',
    ] },

    { type: 'h2', text: 'A short checklist for this week' },
    { type: 'ol', items: [
      'Check FEMA’s [reauthorization page](' + S.fema + ') for the official date before you act on anything you read, including this article.',
      'Pull your flood declarations page and note the policy term, the building and contents limits, and who pays the premium.',
      'If you plan to buy a new NFIP policy, send a complete application with payment, and remember the 30-day wait.',
      'If you are closing on a home, line up your flood coverage with your lender and agent early in the week, not on Friday night.',
      'Keep your Citizens flood paperwork together if your Citizens renewal falls on or after January 1.',
    ] },
    { type: 'p', text: 'Coverage always depends on the policy, and every situation is different, so review yours with a licensed agent. M&K Agency is at 33550 S Dixie Hwy, Suite 102, in Florida City. You can [request a quote](/en/quote), read our [flood insurance page for Homestead and Florida City](/en/flood-insurance-homestead-fl) or call [(305) 859-3953](' + TEL + '), Monday through Friday, 9 a.m. to 6 p.m. Saturdays are by appointment. If you also want to review your home policy, see our [homeowners insurance page](/en/homeowners-insurance-florida-city).' },
  ],
  faq: [
    { q: 'Will my NFIP flood claim be paid if the program lapses?', a: 'FEMA says it would still have authority to pay valid claims with available funds, and CRS says claims would be paid as premium money comes in. A policy that was in force before the lapse stays in force to the end of its term.' },
    { q: 'Can I buy a new NFIP policy during a lapse?', a: 'No. The authority to issue new NFIP contracts is one of the provisions that expires. New policies and coverage increases wait until Congress reauthorizes the program. Your agent can explain any other options available to you.' },
    { q: 'My NFIP policy renews in December. What should I do?', a: 'Pay the renewal premium on time and confirm it was received. In past lapse guidance, FEMA allowed a renewal when the notice was issued before the lapse and payment arrived within the 30-day renewal grace period.' },
    { q: 'Has the NFIP lapsed before?', a: 'Yes. CRS lists recent lapses from October 1 to November 12, 2025, and from February 1 to 3, 2026. In most past lapses, Congress later reauthorized the program retroactively.' },
  ],
  sources: [
    { label: 'FEMA: Congressional Reauthorization for the National Flood Insurance Program (last updated Sept. 28, 2026; checked Dec. 7, 2026)', url: S.fema },
    { label: 'Congressional Research Service, IN10835: What Happens If the NFIP Lapses? (updated Sept. 11, 2026)', url: S.crs },
    { label: 'Congress.gov: Public Laws, 119th Congress (checked Dec. 7, 2026)', url: S.laws },
    { label: 'FEMA Bulletin W-10063: Lapse in NFIP Authority (May 28, 2010)', url: S.w10063 },
    { label: '44 CFR 61.11: Effective date and time of coverage (eCFR)', url: S.cfr },
    { label: 'FEMA: Fact sheet, myths and facts about flood insurance', url: S.myths },
    { label: 'Citizens Property Insurance Corporation: Flood requirements', url: S.citizens },
    { label: 'Federal Register, 91 FR 65238: Final Flood Hazard Determinations (Oct. 14, 2026)', url: S.fr },
  ],
};

const es: PostTranslation = {
  title: 'La autorización del NFIP y la fecha del 11 de diciembre de 2026: qué cambiaría y qué no si vence',
  metaTitle: 'NFIP y el 11 de diciembre: qué cambia si vence | M&K Agency',
  description: 'El NFIP está autorizado hasta las 11:59 p.m. del 11 de diciembre de 2026. Qué pasaría con pólizas nuevas, renovaciones y cierres si vence, y qué no cambia.',
  excerpt: 'El seguro federal de inundación depende de una fecha que fija el Congreso. Esto es lo que dicen FEMA y el CRS sobre lo que se detendría, lo que seguiría igual y lo que conviene revisar esta semana.',
  ogAlt: 'Ilustración de una casa de Florida bajo un escudo azul junto a un calendario con un día resaltado, un reloj y agua de inundación',
  category: 'Seguro de inundación',
  body: [
    { type: 'p', text: 'A la mañana del lunes 7 de diciembre de 2026, el Programa Nacional de Seguro contra Inundaciones (NFIP) está autorizado hasta las **11:59 p.m. del viernes 11 de diciembre de 2026**. La [página de reautorización de FEMA](' + S.fema + ') sigue mostrando esa fecha, y la [lista de leyes públicas en congress.gov](' + S.laws + ') no incluye ninguna prórroga más reciente. La fecha actual viene de la ley firmada el 2 de septiembre de 2026 (Ley Pública 119-103).' },
    { type: 'p', text: 'En Homestead, Florida City y el resto de Miami-Dade, la mayoría de las pólizas de inundación se emiten a través del NFIP, así que vale la pena entender qué controla realmente esa fecha. Aquí nos limitamos a lo que dicen FEMA y el Servicio de Investigación del Congreso (CRS). No hacemos pronósticos sobre lo que hará el Congreso.' },
    { type: 'callout', title: 'En resumen', text: 'Si la autorización vence, las pólizas vigentes siguen hasta el final de su período y FEMA todavía puede pagar reclamos válidos con los fondos disponibles. Lo que se detiene es la venta de pólizas nuevas del NFIP, las renovaciones y los aumentos de cobertura, hasta que el Congreso actúe.' },

    { type: 'h2', text: '¿Por qué el NFIP tiene fecha de vencimiento?' },
    { type: 'p', text: 'El NFIP nació con la Ley Nacional de Seguro contra Inundaciones de 1968. Según el [informe IN10835 del CRS](' + S.crs + '), la ley no tiene una sola fecha de vencimiento para todo el programa: algunas facultades clave dependen de una fecha que el Congreso tiene que ir extendiendo. Desde el final del año fiscal 2017, el Congreso ha aprobado **36 reautorizaciones de corto plazo**.' },
    { type: 'p', text: 'Ha habido interrupciones. La tabla del CRS registra una del 1 de octubre al 12 de noviembre de 2025 y otra del 1 al 3 de febrero de 2026. El CRS también señala que, en la mayoría de los casos anteriores, el Congreso reautorizó el programa de forma retroactiva.' },

    { type: 'h2', text: 'Lo que no cambiaría' },
    { type: 'ul', items: [
      '**Las pólizas vigentes.** El CRS indica que los contratos firmados antes del vencimiento continúan hasta el final de su período de un año. Su cobertura, deducible y límites siguen igual.',
      '**Los reclamos.** FEMA dice que seguiría teniendo autoridad para pagar reclamos válidos con los fondos disponibles. El CRS explica que se pagarían a medida que entren primas. La capacidad de pedir prestado al Tesoro bajaría de $30,425 millones a $1,000 millones; si esos fondos se agotaran, algunos reclamos podrían tener que esperar.',
      '**Los mapas y el requisito del prestamista.** Las hipotecas con respaldo federal siguen exigiendo seguro de inundación en una Zona Especial de Riesgo de Inundación. Quien hace cumplir esa regla es el prestamista, no FEMA.',
      '**Su póliza de propietario.** La [hoja de mitos y realidades de FEMA](' + S.myths + ') recuerda que las pólizas de propietario por lo general no cubren inundaciones. Eso no cambia con un vencimiento.',
    ] },

    { type: 'h2', text: 'Lo que sí cambiaría' },
    { type: 'ul', items: [
      '**No se emiten pólizas nuevas del NFIP.** Según el CRS, la facultad de ofrecer contratos nuevos vence en esa fecha.',
      '**Las renovaciones se detienen.** FEMA dice que dejaría de vender y renovar pólizas hasta que el Congreso actúe. En la guía de una interrupción anterior ([Boletín W-10063, 2010](' + S.w10063 + ')), FEMA permitió renovar solo si el aviso de renovación salió antes del vencimiento y la prima llegó dentro del período de gracia de 30 días.',
      '**No hay aumentos de cobertura.** La guía de 2010 también frenó los endosos que agregan cobertura.',
      '**Cierres de casas en zonas de alto riesgo.** FEMA cita un cálculo de la Asociación Nacional de Realtors: una interrupción podría afectar unas **1,300 ventas de propiedades al día**. El CRS añade que las agencias federales pueden aceptar seguro privado de inundación si cumple las condiciones de la ley, aunque el requisito todavía se cubre casi siempre con el NFIP.',
    ] },

    { type: 'h2', text: 'El período de espera de 30 días sigue contando' },
    { type: 'p', text: 'Una póliza nueva del NFIP normalmente entra en vigor a las 12:01 a.m. del **día 30** después de la solicitud y el pago de la prima ([44 CFR 61.11](' + S.cfr + ')). Hay pocas excepciones: si el seguro se compra junto con un préstamo (nuevo, aumentado, extendido o renovado), puede empezar al cierre; y si se compra dentro de los 13 meses después de que entra en vigor un mapa revisado, la espera es de un día.' },
    { type: 'p', text: 'Esa segunda excepción importa aquí: los nuevos mapas de inundación de Miami-Dade entran en vigor el **19 de febrero de 2027** ([Federal Register, 91 FR 65238](' + S.fr + ')). Nuestra guía sobre la [zona X y los certificados de elevación](/es/blog/flood-zone-x-elevation-certificate-florida) explica cómo revisar su zona en los mapas nuevos.' },

    { type: 'h2', text: '¿A quién en el sur de Miami-Dade le conviene revisar esto ya?' },
    { type: 'ul', items: [
      '**Si su póliza se renueva en diciembre o enero.** Busque la fecha en la página de declaraciones. Si ya le llegó la factura, páguela a tiempo y confirme que la recibieron, aunque la pague el escrow.',
      '**Si va a comprar o refinanciar** una propiedad en zona de alto riesgo con cierre cerca del 11 de diciembre. Pídale al prestamista por escrito qué prueba de seguro de inundación acepta y para cuándo.',
      '**Si tiene póliza con Citizens.** [Citizens](' + S.citizens + ') indica que la mayoría de las pólizas residenciales nuevas y renovadas con cobertura de viento deben tener seguro de inundación a más tardar el 1 de enero de 2027. Acepta como prueba inicial la solicitud enviada más el comprobante de pago mientras la solicitud está pendiente. Más detalles en nuestra [guía sobre el requisito de Citizens](/es/blog/citizens-flood-insurance-requirement-2027).',
      '**Si no tiene seguro de inundación.** El agua no necesita una zona de alto riesgo para causar daños, como explicamos en la [guía de las mareas reales](/es/blog/king-tides-flood-insurance-miami-dade).',
    ] },

    { type: 'h2', text: 'Lista rápida para esta semana' },
    { type: 'ol', items: [
      'Revise la [página de FEMA](' + S.fema + ') para confirmar la fecha oficial antes de actuar por algo que haya leído.',
      'Busque la página de declaraciones de su póliza de inundación y anote el período, los límites de estructura y contenido, y quién paga la prima.',
      'Si va a comprar una póliza nueva del NFIP, envíe la solicitud completa con el pago y tenga en cuenta los 30 días de espera.',
      'Si tiene un cierre, coordine el seguro de inundación con el prestamista y su agente a principios de semana, no el viernes en la noche.',
      'Si su renovación con Citizens cae el 1 de enero o después, tenga a mano los documentos del seguro de inundación.',
    ] },
    { type: 'p', text: 'La cobertura siempre depende de la póliza y cada caso es distinto, así que revise la suya con un agente con licencia. M&K Agency está en 33550 S Dixie Hwy, Suite 102, en Florida City. Puede [pedir una cotización](/es/quote), leer nuestra [página de seguro de inundación para Homestead y Florida City](/es/flood-insurance-homestead-fl) o llamar al [(305) 859-3953](' + TEL + '), de lunes a viernes de 9 a.m. a 6 p.m.; los sábados, con cita. Si también quiere revisar el seguro de su casa, vea nuestra [página de seguro de propietario](/es/homeowners-insurance-florida-city).' },
  ],
  faq: [
    { q: '¿Me pagarán un reclamo del NFIP si el programa vence?', a: 'FEMA dice que seguiría teniendo autoridad para pagar reclamos válidos con los fondos disponibles, y el CRS explica que se pagarían a medida que entren primas. Una póliza vigente antes del vencimiento sigue en vigor hasta el final de su período.' },
    { q: '¿Puedo comprar una póliza nueva del NFIP durante una interrupción?', a: 'No. La facultad de emitir contratos nuevos es una de las que vence. Las pólizas nuevas y los aumentos de cobertura esperan hasta que el Congreso reautorice el programa.' },
    { q: 'Mi póliza del NFIP se renueva en diciembre. ¿Qué hago?', a: 'Pague la prima de renovación a tiempo y confirme que la recibieron. En guías anteriores, FEMA permitió la renovación cuando el aviso salió antes de la interrupción y el pago llegó dentro del período de gracia de 30 días.' },
    { q: '¿El NFIP ya ha vencido antes?', a: 'Sí. El CRS registra interrupciones del 1 de octubre al 12 de noviembre de 2025 y del 1 al 3 de febrero de 2026. En la mayoría de los casos anteriores, el Congreso reautorizó el programa de forma retroactiva.' },
  ],
  sources: [
    { label: 'FEMA: Reautorización del Programa Nacional de Seguro contra Inundaciones (actualizada el 28 de sept. de 2026; revisada el 7 de dic. de 2026; en inglés)', url: S.fema },
    { label: 'Servicio de Investigación del Congreso, IN10835: What Happens If the NFIP Lapses? (actualizado el 11 de sept. de 2026)', url: S.crs },
    { label: 'Congress.gov: leyes públicas del 119.º Congreso (revisado el 7 de dic. de 2026)', url: S.laws },
    { label: 'FEMA, Boletín W-10063: Lapse in NFIP Authority (28 de mayo de 2010)', url: S.w10063 },
    { label: '44 CFR 61.11: fecha de vigencia de la cobertura (eCFR)', url: S.cfr },
    { label: 'FEMA: hoja informativa de mitos y realidades del seguro de inundación', url: S.myths },
    { label: 'Citizens Property Insurance Corporation: requisitos de seguro de inundación', url: S.citizens },
    { label: 'Federal Register, 91 FR 65238: determinaciones finales de riesgo de inundación (14 de oct. de 2026)', url: S.fr },
  ],
};

const ru: PostTranslation = {
  title: 'Полномочия NFIP и дата 11 декабря 2026 года: что изменится, а что нет, если программу не продлят',
  metaTitle: 'NFIP и 11 декабря 2026: что изменится без продления | M&K Agency',
  description: 'NFIP действует до 23:59 11 декабря 2026 года. Что будет с новыми полисами, продлением и сделками с домами, если полномочия истекут, и что останется как есть.',
  excerpt: 'Федеральная страховка от наводнения зависит от даты, которую назначает Конгресс. Что, по данным FEMA и CRS, остановится, что продолжит работать и что стоит проверить на этой неделе.',
  ogAlt: 'Иллюстрация: дом во Флориде под синим щитом, настенный календарь с выделенным днём, часы и вода',
  category: 'Страхование от наводнения',
  body: [
    { type: 'p', text: 'На утро понедельника, 7 декабря 2026 года, полномочия Национальной программы страхования от наводнений (NFIP) действуют до **23:59 пятницы, 11 декабря 2026 года**. Эта дата по-прежнему указана на [странице FEMA о продлении программы](' + S.fema + '), а в [списке федеральных законов на congress.gov](' + S.laws + ') более позднего продления нет. Нынешний срок установлен законом, подписанным 2 сентября 2026 года (Public Law 119-103).' },
    { type: 'p', text: 'В Хомстеде, Флорида-Сити и по всему Майами-Дейд большинство полисов от наводнения оформляется через NFIP, поэтому полезно понимать, на что эта дата влияет на самом деле. Здесь только то, что пишут FEMA и Исследовательская служба Конгресса (CRS). Прогнозов о решениях Конгресса мы не делаем.' },
    { type: 'callout', title: 'Коротко', text: 'Если полномочия истекут, действующие полисы продолжат работать до конца срока, а FEMA сможет оплачивать обоснованные претензии из имеющихся средств. Остановятся продажа новых полисов NFIP, продление и увеличение покрытия — до решения Конгресса.' },

    { type: 'h2', text: 'Почему у NFIP вообще есть срок' },
    { type: 'p', text: 'NFIP создана Законом о национальном страховании от наводнений 1968 года. Как объясняет [справка CRS IN10835](' + S.crs + '), единой даты прекращения для всей программы в законе нет: к определённой дате привязаны лишь несколько ключевых полномочий, и Конгресс раз за разом её переносит. С конца 2017 финансового года было **36 краткосрочных продлений**.' },
    { type: 'p', text: 'Перерывы уже случались. В таблице CRS указан перерыв с 1 октября по 12 ноября 2025 года и ещё один — с 1 по 3 февраля 2026 года. CRS также отмечает, что в большинстве прошлых случаев Конгресс продлевал программу задним числом.' },

    { type: 'h2', text: 'Что не изменится' },
    { type: 'ul', items: [
      '**Действующие полисы.** По данным CRS, договоры, заключённые до истечения срока, действуют до конца своего годового периода. Покрытие, франшиза и лимиты остаются прежними.',
      '**Выплаты.** FEMA пишет, что сохранит право оплачивать обоснованные претензии из имеющихся средств. CRS поясняет: выплаты пойдут по мере поступления страховых взносов. Лимит заимствований у Казначейства снизится с $30,425 млрд до $1 млрд, и если этих средств не хватит, часть выплат может подождать.',
      '**Карты зон и требование банка.** Ипотека с федеральной поддержкой по-прежнему требует страховки от наводнения для зданий в зоне особой опасности (Special Flood Hazard Area). Следит за этим кредитор, а не FEMA.',
      '**Ваша страховка дома.** В [памятке FEMA о мифах и фактах](' + S.myths + ') напоминается, что обычная страховка дома, как правило, наводнение не покрывает. Истечение срока NFIP этого не меняет.',
    ] },

    { type: 'h2', text: 'Что изменится' },
    { type: 'ul', items: [
      '**Новых полисов NFIP не будет.** По данным CRS, право заключать новые договоры истекает именно в эту дату.',
      '**Продление приостановится.** FEMA пишет, что прекратит продавать и продлевать полисы до решения Конгресса. В инструкции на один из прошлых перерывов ([бюллетень W-10063, 2010](' + S.w10063 + ')) FEMA разрешала продление, только если уведомление о продлении было отправлено до перерыва, а взнос пришёл в течение 30-дневного льготного периода.',
      '**Покрытие нельзя увеличить.** Та же инструкция 2010 года останавливала изменения полиса, добавляющие покрытие.',
      '**Сделки с домами в зонах высокого риска.** FEMA приводит оценку Национальной ассоциации риелторов: перерыв может затронуть около **1300 сделок с недвижимостью в день**. CRS добавляет, что федеральные ведомства могут принять частную страховку от наводнения, если она отвечает условиям закона, но чаще всего это требование всё же закрывают полисом NFIP.',
    ] },

    { type: 'h2', text: '30 дней ожидания никто не отменял' },
    { type: 'p', text: 'Перед дедлайном легко решить «подожду, посмотрю». Но новый полис NFIP обычно вступает в силу в 00:01 на **30-й день** после подачи заявки и оплаты ([44 CFR 61.11](' + S.cfr + ')). Исключений немного: если страховка покупается в связи с выдачей, увеличением, продлением или пересмотром кредита, она может начать действовать в день закрытия сделки, а при покупке в течение 13 месяцев после вступления в силу новой карты зон ожидание составит один день.' },
    { type: 'p', text: 'Второе исключение актуально для нас: новые карты зон затопления Майами-Дейд вступают в силу **19 февраля 2027 года** ([Federal Register, 91 FR 65238](' + S.fr + ')). Как проверить свою зону на новой карте, мы рассказали в статье о [зоне X и elevation certificate](/ru/blog/flood-zone-x-elevation-certificate-florida).' },

    { type: 'h2', text: 'Кому на юге Майами-Дейд стоит заняться этим сейчас' },
    { type: 'ul', items: [
      '**Если полис продлевается в декабре или январе.** Найдите дату продления на странице деклараций (declarations page). Если счёт уже пришёл, оплатите его вовремя и убедитесь, что платёж получен, — платите вы сами или через escrow.',
      '**Если вы покупаете дом или рефинансируете кредит** в зоне высокого риска и закрытие сделки приходится на дни около 11 декабря. Попросите кредитора письменно указать, какое подтверждение страховки от наводнения он примет и к какому сроку.',
      '**Если у вас полис Citizens.** [Citizens](' + S.citizens + ') сообщает, что большинство новых и продлеваемых полисов на жильё с покрытием от ветра должны иметь страховку от наводнения к 1 января 2027 года. Пока заявка на рассмотрении, первичным подтверждением служит поданная заявка вместе с подтверждением оплаты. Подробнее — в нашей [статье о требовании Citizens](/ru/blog/citizens-flood-insurance-requirement-2027).',
      '**Если страховки от наводнения у вас нет.** Вода может навредить и за пределами зоны высокого риска — об этом наша [статья о королевских приливах](/ru/blog/king-tides-flood-insurance-miami-dade).',
    ] },

    { type: 'h2', text: 'Короткий чек-лист на эту неделю' },
    { type: 'ol', items: [
      'Прежде чем что-то предпринимать, сверьте официальную дату на [странице FEMA](' + S.fema + ') — это касается и нашей статьи.',
      'Найдите страницу деклараций полиса от наводнения: срок действия, лимиты на здание и имущество и кто платит взнос.',
      'Если оформляете новый полис NFIP, подайте полную заявку сразу с оплатой и помните о 30 днях ожидания.',
      'Если у вас закрытие сделки, согласуйте страховку с кредитором и агентом в начале недели, а не в пятницу вечером.',
      'Если продление полиса Citizens приходится на 1 января или позже, держите документы о страховке от наводнения под рукой.',
    ] },
    { type: 'p', text: 'Покрытие всегда зависит от условий конкретного полиса, и каждая ситуация своя, поэтому обсудите свой полис с лицензированным агентом. M&K Agency находится по адресу 33550 S Dixie Hwy, Suite 102, Florida City. Можно [запросить расчёт](/ru/quote), открыть нашу [страницу о страховании от наводнения в Хомстеде и Флорида-Сити](/ru/flood-insurance-homestead-fl) или позвонить по номеру [(305) 859-3953](' + TEL + ') с понедельника по пятницу с 9:00 до 18:00, в субботу — по записи. У нас есть [русскоязычный агент](/ru/russian-speaking-insurance-agent-miami), а о страховке дома можно почитать на [этой странице](/ru/homeowners-insurance-florida-city).' },
  ],
  faq: [
    { q: 'Оплатят ли мою претензию по NFIP, если срок истечёт?', a: 'FEMA пишет, что сохранит право оплачивать обоснованные претензии из имеющихся средств, а CRS поясняет, что выплаты пойдут по мере поступления взносов. Полис, действовавший до перерыва, остаётся в силе до конца срока.' },
    { q: 'Можно ли купить новый полис NFIP во время перерыва?', a: 'Нет. Право выдавать новые договоры как раз истекает. Новые полисы и увеличение покрытия ждут, пока Конгресс не продлит программу. Агент подскажет, какие ещё варианты у вас есть.' },
    { q: 'Мой полис NFIP продлевается в декабре. Что делать?', a: 'Оплатите взнос за продление вовремя и убедитесь, что его получили. В прошлых инструкциях FEMA разрешала продление, если уведомление было отправлено до перерыва, а оплата пришла в течение 30-дневного льготного периода.' },
    { q: 'NFIP уже прерывалась раньше?', a: 'Да. CRS указывает перерывы с 1 октября по 12 ноября 2025 года и с 1 по 3 февраля 2026 года. В большинстве прошлых случаев Конгресс потом продлевал программу задним числом.' },
  ],
  sources: [
    { label: 'FEMA: Congressional Reauthorization for the NFIP (обновлено 28 сентября 2026; проверено 7 декабря 2026; на англ.)', url: S.fema },
    { label: 'Исследовательская служба Конгресса, IN10835: What Happens If the NFIP Lapses? (обновлено 11 сентября 2026)', url: S.crs },
    { label: 'Congress.gov: федеральные законы 119-го Конгресса (проверено 7 декабря 2026)', url: S.laws },
    { label: 'FEMA, бюллетень W-10063: Lapse in NFIP Authority (28 мая 2010)', url: S.w10063 },
    { label: '44 CFR 61.11: дата вступления покрытия в силу (eCFR)', url: S.cfr },
    { label: 'FEMA: памятка о мифах и фактах о страховании от наводнения', url: S.myths },
    { label: 'Citizens Property Insurance Corporation: требования о страховке от наводнения', url: S.citizens },
    { label: 'Federal Register, 91 FR 65238: Final Flood Hazard Determinations (14 октября 2026)', url: S.fr },
  ],
};

export const post: BlogPost = {
  slug: 'nfip-reauthorization-deadline-december-2026',
  datePublished: '2026-12-07',
  translations: { en, es, ru },
};
