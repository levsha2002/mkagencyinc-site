import type { BlogPost, PostTranslation } from '../types';

// Refreshed 2026-12-11 (ET), calendar row 82 (content plan 2026-11, row 2026-12-10). Every fact re-checked the morning
// of Friday, Dec. 11, 2026 against official sources only (notes: /workspace/articles/citizens-flood-insurance-requirement-2027_sources.md):
// - citizensfla.com/flood: phases (SFHA; Coverage A $600k/2024, $500k/2025, $400k/2026; 01.01.27 all policies regardless
//   of value); exempt: condo unit-owner, tenant contents, policies excluding windstorm or hail; proof = CIT FW01 + one of
//   (pending application + proof of payment as initial proof / flood dec page / qualifying endorsement for wind-only);
//   dwelling policies: flood building coverage >= Citizens Coverage A, or NFIP maximum ($250,000 Regular, $35,000 Emergency).
// - s. 627.351(6)(aa), F.S. (2026, Online Sunshine): condition of coverage; signed affirmation form; may deny coverage if
//   the insured refuses; "for policies effective on or after" Jan. 1, 2027 for all other personal lines residential
//   property; minimum = NFIP dwelling coverage or s. 627.715(1)(a)1.-3. s. 627.715(6): Citizens may not write flood;
//   (8): signed written notice before an agent moves an NFIP-insured property to an admitted/surplus lines flood policy.
// - 44 CFR 61.11 (eCFR): (d) 30th calendar day after application + payment; (b) loan-closing exception; (f) 10-day rule.
// - FEMA Congressional Reauthorization page (last updated Sept. 28, 2026): reauthorize by 11:59 p.m. Dec. 11, 2026; in a
//   lapse FEMA would stop selling and renewing policies, valid claims paid with available funds.
// - congress.gov H.R. 1520 (Further Continuing Appropriations ... and Extensions Act, 2027): House agreed Dec. 9, 2026 to a
//   House amendment that replaces the section 106(3) date of P.L. 119-103 with March 19, 2027; latest action Dec. 9
//   (Senate cloture motion filed); not law. congress.gov public-laws list: newest P.L. 119-155 (Dec. 3), no NFIP law.
// - CRS IN10835 (v62, Sept. 11, 2026): new contracts stop on expiration, existing contracts run to end of 1-year term;
//   in most past lapses Congress reauthorized retroactively.
// - P.L. 119-103 (congress.gov slip law): sec. 139(a) applies NFIA 1309(a)/1319 with the sec. 106(3) date.
// - Miami-Dade County Flood Zone Maps page: X areas submit more than 20% of NFIP claims; hotline 305-372-6466.
// - Federal Register 91 FR 65238 (Oct. 14, 2026): new Miami-Dade FIRMs effective Feb. 19, 2027.
// Dropped from the Sept./Oct. version: 2026 bill history (SB 1024/HB 909 were about Citizens eligibility, not needed),
// the 2023 Citizens news items (the current flood page covers the rules), FloodSmart (refuses fetches).
// No private insurer named, no rates, no predictions about Congress.

const S = {
  citizens: 'https://www.citizensfla.com/flood',
  statute: 'https://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=0600-0699/0627/Sections/0627.351.html',
  s715: 'https://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=0600-0699/0627/Sections/0627.715.html',
  cfr: 'https://www.ecfr.gov/current/title-44/chapter-I/subchapter-B/part-61/section-61.11',
  fema: 'https://www.fema.gov/flood-insurance/rules-legislation/congressional-reauthorization',
  hr1520: 'https://www.congress.gov/bill/119th-congress/house-bill/1520/all-actions',
  pl103: 'https://www.congress.gov/119/plaws/publ103/PLAW-119publ103.htm',
  crs: 'https://www.congress.gov/crs-product/IN10835',
  mdc: 'https://www.miamidade.gov/global/economy/building/flood-protection/flood-zone-maps.page',
  fr: 'https://www.federalregister.gov/documents/2026/10/14/2026-20917/final-flood-hazard-determinations',
};
const TEL = 'tel:+13058593953';

const en: PostTranslation = {
  title: 'Citizens Flood Insurance Requirement: The Phase That Begins Jan. 1, 2027',
  metaTitle: 'Citizens Flood Requirement Jan. 1, 2027: What to Do | M&K Agency',
  description: 'From Jan. 1, 2027, Citizens home policies with wind coverage need flood insurance at any value. Your renewal date, the 30-day wait, NFIP status and proof.',
  excerpt: 'Three weeks before the last phase of the Citizens flood rule: who it covers, why your renewal date is the real deadline, how the 30-day wait works and where the NFIP date stands.',
  ogAlt: 'Illustration of a Florida home on a calendar page with a rising water line, a flood policy document and a blue shield',
  category: 'Flood insurance',
  body: [
    { type: 'p', text: 'If Citizens Property Insurance Corporation insures your home and the policy includes wind coverage, flood insurance becomes a condition of that policy at your first new or renewal policy **effective on or after January 1, 2027**, no matter what the home is worth or which flood zone it is in. As of the morning of Friday, December 11, 2026, that date is three weeks away and it is still in Florida law.' },
    { type: 'callout', title: 'In short', text: 'Find your Citizens renewal date, apply for flood coverage now, and keep a copy of the application and proof of payment. Citizens accepts those two documents, plus its signed form CIT FW01, as initial proof while a flood application is pending.' },

    { type: 'h2', text: 'What changes on January 1, 2027' },
    { type: 'p', text: 'The requirement is in [section 627.351(6)(aa), Florida Statutes](' + S.statute + '), and Citizens has phased it in since 2023. Homes in a FEMA Special Flood Hazard Area (zones such as A, AE, AH and VE) have needed flood coverage since 2023. Outside those areas, the rule reached homes with a dwelling limit (Coverage A) of $600,000 or more in 2024, $500,000 or more in 2025 and $400,000 or more in 2026. The final step, per the [Citizens flood page](' + S.citizens + '), covers **all remaining personal residential policies with wind coverage, regardless of value**.' },
    { type: 'p', text: 'Citizens lists three kinds of policies that do not need flood insurance: condominium unit-owner policies, tenant contents policies, and policies that exclude windstorm or hail coverage. If you have a Citizens wind-only policy, a qualifying flood endorsement on your underlying multiperil policy can meet the rule.' },

    { type: 'h2', text: 'Your deadline is your renewal date' },
    { type: 'p', text: 'The statute applies the last phase to policies **effective on or after** January 1, 2027. For most current customers that means the first renewal in 2027, not New Year’s Day. Your renewal date is on your Citizens declarations page.' },
    { type: 'ul', items: [
      'A policy that renews on **January 5, 2027** needs flood coverage in place for that renewal.',
      'A policy that renews on **March 20, 2027** has more time, but the same rule applies on that date.',
      'A policy that renews in **late December 2026** is not yet in the last phase. If no earlier phase applies to it, the requirement starts at the following renewal, in late 2027. An earlier phase already applies if the home is in a high-risk zone or Coverage A is $400,000 or more.',
    ] },

    { type: 'h2', text: 'The 30-day wait, on the calendar' },
    { type: 'p', text: 'Under [44 CFR 61.11](' + S.cfr + '), a new NFIP policy generally takes effect at 12:01 a.m. on the **30th calendar day** after the application date and payment. An application paid on December 11 would start January 10. The waiting period is counted from the application date only if the application and full payment reach the insurer within 10 days, so don’t leave paperwork sitting.' },
    { type: 'p', text: 'The main exception is a purchase tied to making, increasing, extending or renewing a loan: that coverage can start at the loan closing. A private flood policy follows its own terms, so ask when it would begin before you choose.' },
    { type: 'p', text: 'This is why the Citizens rule on proof matters. Citizens accepts **a copy of the submitted flood application and proof of payment** as initial proof of compliance while the application is pending. If your renewal falls in early January, applying now still gives you a document to send.' },

    { type: 'h2', text: 'Where the NFIP deadline stands today' },
    { type: 'p', text: 'The [FEMA reauthorization page](' + S.fema + ') says Congress must reauthorize the NFIP by **11:59 p.m. on December 11, 2026**. If it lapses, FEMA says it could still pay valid claims with available funds but would stop selling and renewing policies. The [CRS](' + S.crs + ') adds that policies already in force continue to the end of their one-year term and that, in most past lapses, Congress reauthorized the program retroactively.' },
    { type: 'p', text: 'On December 9 the House passed [H.R. 1520](' + S.hr1520 + '), a stopgap funding bill whose text would move the date the NFIP is tied to from December 11, 2026 to March 19, 2027. As of this morning, Congress.gov showed the bill still before the Senate. It is not law until the Senate passes it and the President signs it. Our [NFIP deadline guide](/en/blog/nfip-reauthorization-deadline-december-2026) explains what pauses during a lapse.' },
    { type: 'p', text: 'If the program does lapse, new NFIP policies can’t be issued until Congress acts. A private flood policy that meets Florida’s standard is the other route Citizens accepts.' },

    { type: 'h2', text: 'How much coverage, and what Citizens asks for' },
    { type: 'p', text: 'For dwelling policies, Citizens requires flood building coverage **equal to or greater than your Citizens Coverage A**. If the NFIP can’t provide that much, Citizens accepts the maximum you are eligible for: $250,000 in the NFIP Regular Program or $35,000 in the Emergency Program. The flood policy can come from the NFIP or from another insurer, as long as it meets the minimum in the statute. Contents coverage is not part of the rule, but it is worth discussing.' },
    { type: 'p', text: 'Along with proof, new applicants and renewing policyholders sign the **Policyholder Affirmation Regarding Flood Insurance (CIT FW01)**. Proof can be the pending application with payment, the flood declarations page, or, for wind-only policies, the qualifying endorsement. The law lets Citizens deny coverage to someone who refuses to secure and maintain flood insurance.' },

    { type: 'h2', text: 'A checklist for the next three weeks' },
    { type: 'ol', items: [
      '**Find your renewal date and Coverage A** on your Citizens declarations page.',
      '**Look up your flood zone** with Miami-Dade County’s flood zone map tool or by calling 305-372-6466. New county flood maps take effect February 19, 2027 ([Federal Register](' + S.fr + ')); see [Zone X and elevation certificates](/en/blog/flood-zone-x-elevation-certificate-florida).',
      '**Apply and pay for flood coverage now**, and keep the application and payment receipt.',
      '**Sign form CIT FW01** and send it with your proof to Citizens through your agent before the renewal date.',
      '**Review the whole package.** If you have a take-out offer, read [how to compare a Citizens take-out offer](/en/blog/citizens-takeout-offer).',
    ] },

    { type: 'h2', text: 'Why it matters in South Miami-Dade' },
    { type: 'p', text: 'Citizens can’t cover flood: [Florida law](' + S.s715 + ') bars it from writing flood insurance. [Miami-Dade County](' + S.mdc + ') notes that moderate-to-low-risk areas submit more than 20 percent of NFIP claims, so a Zone X address does not mean a home can’t flood. For zones, limits and what flood insurance covers, see [flood insurance in Homestead and Florida City](/en/flood-insurance-homestead-fl).' },

    { type: 'h2', text: 'How M&K Agency can help' },
    { type: 'p', text: 'Bring or email your Citizens declarations page. A licensed agent will check your renewal date and Coverage A, look up your flood zone with you, go over NFIP and other flood options and their start dates, and help you assemble the proof Citizens asks for. Call [(305) 859-3953](' + TEL + '), visit 33550 S Dixie Hwy, Suite 102, Florida City (Monday–Friday 9–6, Saturday by appointment), or [request a quote](/en/quote). For the rest of your home coverage, see [homeowners insurance in Florida City](/en/homeowners-insurance-florida-city).' },
    { type: 'p', text: 'Coverage depends on the terms of the policy you choose. Talk with a licensed agent about your situation.' },
  ],
  faq: [
    { q: 'My Citizens policy renews in the first week of January. Is it too late?', a: 'A new NFIP policy applied for today would not start until about January 10, but Citizens accepts a copy of the submitted flood application and proof of payment as initial proof while the application is pending. Apply as soon as possible and send that proof with form CIT FW01.' },
    { q: 'My home is outside a flood zone and insured for less than $400,000. Does this apply to me?', a: 'Yes, if it is a Citizens personal residential policy with wind coverage. For policies effective on or after January 1, 2027, value and flood zone no longer decide whether flood insurance is required.' },
    { q: 'What happens if the NFIP lapses after December 11?', a: 'FEMA says it would stop selling and renewing NFIP policies until Congress acts, while policies in force continue and valid claims can be paid with available funds. A private flood policy that meets Florida’s standard can also satisfy Citizens.' },
  ],
  sources: [
    { label: 'Citizens Property Insurance Corporation: Flood insurance requirements', url: S.citizens },
    { label: 'Florida Statutes s. 627.351 (2026), paragraph (6)(aa)', url: S.statute },
    { label: 'Florida Statutes s. 627.715 (2026), flood insurance', url: S.s715 },
    { label: '44 CFR 61.11: effective date of NFIP coverage (eCFR)', url: S.cfr },
    { label: 'FEMA: Congressional Reauthorization for the NFIP', url: S.fema },
    { label: 'Congress.gov: H.R. 1520 (119th Congress), all actions', url: S.hr1520 },
    { label: 'Public Law 119-103, sections 106(3) and 139 (NFIP date)', url: S.pl103 },
    { label: 'Congressional Research Service: What Happens If the NFIP Lapses? (IN10835, Sept. 11, 2026)', url: S.crs },
    { label: 'Miami-Dade County: Flood Zone Maps', url: S.mdc },
    { label: 'Federal Register 91 FR 65238: Final Flood Hazard Determinations (Oct. 14, 2026)', url: S.fr },
  ],
};

const es: PostTranslation = {
  title: 'Requisito de seguro de inundación de Citizens: la etapa que empieza el 1 de enero de 2027',
  metaTitle: 'Citizens y el seguro de inundación en 2027 | M&K Agency',
  description: 'Desde el 1 de enero de 2027, las pólizas de casa de Citizens con viento necesitan seguro de inundación. Su fecha de renovación, la espera de 30 días y el NFIP.',
  excerpt: 'A tres semanas de la última etapa del requisito de Citizens: a quién alcanza, por qué su fecha de renovación es el verdadero plazo, cómo funciona la espera de 30 días y en qué está el NFIP.',
  ogAlt: 'Ilustración de una casa en Florida sobre una hoja de calendario, con una línea de agua, un documento de póliza de inundación y un escudo azul',
  category: 'Seguro de inundación',
  body: [
    { type: 'p', text: 'Si Citizens Property Insurance Corporation asegura su casa con cobertura de viento, el seguro de inundación será condición de la póliza en la primera póliza nueva o renovación **que entre en vigor a partir del 1 de enero de 2027**, valga lo que valga la casa y esté en la zona que esté. Al viernes 11 de diciembre de 2026 faltan tres semanas, y la fecha sigue en la ley de Florida.' },
    { type: 'callout', title: 'En resumen', text: 'Busque su fecha de renovación, solicite ya el seguro de inundación y guarde la solicitud y el comprobante de pago. Con el formulario firmado CIT FW01, Citizens los acepta como prueba inicial mientras la solicitud está en trámite.' },

    { type: 'h2', text: 'Qué cambia el 1 de enero de 2027' },
    { type: 'p', text: 'El requisito está en la [sección 627.351(6)(aa) de los Estatutos de Florida](' + S.statute + ') y se aplica por etapas: desde 2023 para casas en un Área Especial de Riesgo de Inundación de FEMA (zonas A, AE, AH, VE y otras) y, fuera de ellas, según el límite de vivienda (Cobertura A): $600,000 o más en 2024, $500,000 o más en 2025 y $400,000 o más en 2026. La última etapa, según la [página de inundación de Citizens](' + S.citizens + '), abarca **todas las demás pólizas residenciales personales con cobertura de viento, sin importar el valor**.' },
    { type: 'p', text: 'Quedan exentas las pólizas de dueños de unidades de condominio, las de contenido para inquilinos y las que excluyen viento o granizo. En una póliza solo de viento (wind-only) sirve un endoso de inundación que califique en la póliza principal.' },

    { type: 'h2', text: 'Su plazo real es su fecha de renovación' },
    { type: 'p', text: 'La ley aplica la última etapa a las pólizas **que entren en vigor a partir del** 1 de enero de 2027. Para la mayoría de los clientes, eso es la primera renovación de 2027, no el Año Nuevo. La fecha está en su página de declaraciones.' },
    { type: 'ul', items: [
      'Una póliza que renueva el **5 de enero de 2027** necesita la cobertura de inundación para esa renovación.',
      'Una póliza que renueva a **finales de diciembre de 2026** aún no entra en la última etapa: si no le aplica una anterior (zona de alto riesgo o Cobertura A de $400,000 o más), el requisito llega en la renovación de finales de 2027.',
    ] },

    { type: 'h2', text: 'La espera de 30 días, en el calendario' },
    { type: 'p', text: 'Según el [44 CFR 61.11](' + S.cfr + '), una póliza nueva del NFIP por lo general entra en vigor a las 12:01 a.m. del **día 30** después de la fecha de solicitud y el pago. Una solicitud pagada el 11 de diciembre empezaría el 10 de enero. La espera cuenta desde la solicitud solo si esta y el pago completo llegan a la aseguradora en 10 días.' },
    { type: 'p', text: 'La excepción principal es la compra ligada a un préstamo (nuevo, ampliado, extendido o renovado), que puede empezar al cierre. Una póliza privada sigue sus propios términos: pregunte cuándo empezaría.' },
    { type: 'p', text: 'Por eso importa la regla de la prueba: Citizens acepta **una copia de la solicitud presentada y el comprobante de pago** como prueba inicial mientras la solicitud está en trámite. Si renueva a principios de enero, solicitar ahora le da un documento para enviar.' },

    { type: 'h2', text: 'En qué está hoy el plazo del NFIP' },
    { type: 'p', text: 'La [página de FEMA sobre la reautorización](' + S.fema + ') fija el plazo para reautorizar el NFIP: las **11:59 p.m. del 11 de diciembre de 2026**. Si vence, FEMA seguiría pagando reclamos válidos con los fondos disponibles, pero dejaría de vender y renovar pólizas. Según el [CRS](' + S.crs + '), las pólizas vigentes siguen hasta el final de su año y, en la mayoría de los vencimientos anteriores, el Congreso reautorizó el programa con efecto retroactivo.' },
    { type: 'p', text: 'El 9 de diciembre la Cámara aprobó el [H.R. 1520](' + S.hr1520 + '), un proyecto de financiamiento temporal que movería la fecha del NFIP del 11 de diciembre de 2026 al 19 de marzo de 2027. Esta mañana, según Congress.gov, seguía en el Senado: no es ley hasta que el Senado lo apruebe y el Presidente lo firme. Nuestra [guía sobre el plazo del NFIP](/es/blog/nfip-reauthorization-deadline-december-2026) explica qué se detiene durante un vencimiento.' },
    { type: 'p', text: 'Durante un vencimiento no se emiten pólizas nuevas del NFIP; la otra vía que Citizens acepta es una póliza privada que cumpla el estándar de Florida.' },

    { type: 'h2', text: 'Cuánta cobertura y qué le pide Citizens' },
    { type: 'p', text: 'En las pólizas de vivienda, Citizens exige cobertura de inundación para la estructura **igual o mayor que su Cobertura A con Citizens**. Si el NFIP no ofrece esa cantidad, Citizens acepta el máximo al que usted tenga derecho: $250,000 en el Programa Regular del NFIP o $35,000 en el Programa de Emergencia. La póliza puede ser del NFIP o de otra aseguradora, siempre que cumpla el mínimo que fija la ley. El contenido no es parte del requisito, pero conviene hablarlo.' },
    { type: 'p', text: 'Junto con la prueba (la solicitud en trámite con el pago, la página de declaraciones de inundación o, en pólizas solo de viento, el endoso), se firma la **Policyholder Affirmation Regarding Flood Insurance (CIT FW01)**. La ley permite a Citizens negar la cobertura a quien se niegue a mantener el seguro de inundación.' },

    { type: 'h2', text: 'Lista para las próximas tres semanas' },
    { type: 'ol', items: [
      '**Busque su fecha de renovación y su Cobertura A** en la página de declaraciones de Citizens.',
      '**Averigüe su zona de inundación** con la herramienta de mapas del Condado Miami-Dade o llamando al 305-372-6466. Los nuevos mapas de inundación del condado entran en vigor el 19 de febrero de 2027 ([Federal Register](' + S.fr + ')); vea [Zona X y certificados de elevación](/es/blog/flood-zone-x-elevation-certificate-florida).',
      '**Solicite y pague ya la cobertura de inundación**, y guarde la solicitud y el recibo de pago.',
      '**Firme el formulario CIT FW01** y envíelo con su prueba a Citizens por medio de su agente antes de la renovación.',
      '**Revise el paquete completo.** Si recibió una oferta de traspaso (take-out), lea [cómo comparar una oferta de traspaso de Citizens](/es/blog/citizens-takeout-offer).',
    ] },

    { type: 'h2', text: 'Por qué importa en el sur de Miami-Dade' },
    { type: 'p', text: 'Citizens no puede cubrir inundaciones: la [ley de Florida](' + S.s715 + ') no le permite vender ese seguro. El [Condado Miami-Dade](' + S.mdc + ') señala que las zonas de riesgo moderado a bajo presentan más del 20 por ciento de los reclamos del NFIP, así que la Zona X no descarta una inundación. Para zonas, límites y lo que cubre el seguro de inundación, vea [seguro de inundación en Homestead y Florida City](/es/flood-insurance-homestead-fl).' },

    { type: 'h2', text: 'Cómo le ayuda M&K Agency' },
    { type: 'p', text: 'Traiga o envíenos su página de declaraciones de Citizens. Un agente con licencia revisará su renovación y su Cobertura A, buscará su zona de inundación, le explicará las opciones de inundación y cuándo empiezan, y le ayudará a reunir la prueba que pide Citizens. Llame al [(305) 859-3953](' + TEL + '), visítenos en 33550 S Dixie Hwy, Suite 102, Florida City (de lunes a viernes de 9 a 6, sábados con cita) o [pida una cotización](/es/quote). Más sobre el [seguro de casa en Florida City](/es/homeowners-insurance-florida-city).' },
    { type: 'p', text: 'La cobertura depende de los términos de la póliza que elija. Hable con un agente con licencia sobre su caso.' },
  ],
  faq: [
    { q: 'Mi póliza de Citizens renueva la primera semana de enero. ¿Ya es tarde?', a: 'Una póliza nueva del NFIP solicitada hoy empezaría hacia el 10 de enero, pero Citizens acepta la solicitud presentada y el comprobante de pago como prueba inicial. Solicítela cuanto antes y envíe esa prueba con el formulario CIT FW01.' },
    { q: 'Mi casa no está en zona de inundación y está asegurada por menos de $400,000. ¿Me aplica?', a: 'Sí, si es una póliza residencial personal de Citizens con cobertura de viento. Para las pólizas que entren en vigor a partir del 1 de enero de 2027, ni el valor ni la zona deciden si se exige el seguro de inundación.' },
    { q: '¿Qué pasa si el NFIP vence después del 11 de diciembre?', a: 'FEMA dejaría de vender y renovar pólizas del NFIP hasta que el Congreso actúe; las vigentes siguen y los reclamos válidos se pagan con los fondos disponibles. Una póliza privada que cumpla el estándar de Florida también sirve para Citizens.' },
  ],
  sources: [
    { label: 'Citizens Property Insurance Corporation: requisitos de seguro de inundación (en inglés)', url: S.citizens },
    { label: 'Estatutos de Florida, sección 627.351 (2026), párrafo (6)(aa) (en inglés)', url: S.statute },
    { label: 'Estatutos de Florida, sección 627.715 (2026), seguro de inundación (en inglés)', url: S.s715 },
    { label: '44 CFR 61.11: fecha de inicio de la cobertura del NFIP (eCFR, en inglés)', url: S.cfr },
    { label: 'FEMA: reautorización del NFIP por el Congreso (en inglés)', url: S.fema },
    { label: 'Congress.gov: H.R. 1520 (119.º Congreso), trámites (en inglés)', url: S.hr1520 },
    { label: 'Ley Pública 119-103, secciones 106(3) y 139: fecha del NFIP (en inglés)', url: S.pl103 },
    { label: 'Servicio de Investigación del Congreso (CRS): What Happens If the NFIP Lapses? (IN10835, 11 de septiembre de 2026, en inglés)', url: S.crs },
    { label: 'Condado Miami-Dade: mapas de zonas de inundación (en inglés)', url: S.mdc },
    { label: 'Federal Register 91 FR 65238: determinaciones finales de riesgo de inundación (14 de octubre de 2026, en inglés)', url: S.fr },
  ],
};

const ru: PostTranslation = {
  title: 'Требование Citizens о страховке от наводнения: этап, который начинается 1 января 2027 года',
  metaTitle: 'Citizens и страховка от наводнения с 1 января 2027 | M&K Agency',
  description: 'С 1 января 2027 года полисам Citizens с покрытием ветра нужна страховка от наводнения при любой стоимости дома. Дата продления, 30 дней ожидания и статус NFIP.',
  excerpt: 'До последнего этапа требования Citizens три недели: кого он касается, почему настоящий срок — дата продления вашего полиса, как работает 30-дневное ожидание и что сейчас с NFIP.',
  ogAlt: 'Иллюстрация: дом во Флориде на листе календаря, линия подъёма воды, полис от наводнения и синий щит',
  category: 'Страхование от наводнения',
  body: [
    { type: 'p', text: 'Если ваш дом застрахован в Citizens Property Insurance Corporation и полис включает покрытие от ветра, страховка от наводнения становится условием этого полиса — начиная с первого нового полиса или продления, **которые вступают в силу 1 января 2027 года или позже**. Стоимость дома и зона затопления значения не имеют. На утро пятницы, 11 декабря 2026 года, до этой даты три недели, и она по-прежнему записана в законе Флориды.' },
    { type: 'callout', title: 'Коротко', text: 'Узнайте дату продления полиса Citizens, подайте заявку на страховку от наводнения уже сейчас и сохраните копию заявки и подтверждение оплаты. Пока заявка на рассмотрении, Citizens принимает эти два документа вместе с подписанной формой CIT FW01 как первичное подтверждение.' },

    { type: 'h2', text: 'Что меняется 1 января 2027 года' },
    { type: 'p', text: 'Требование закреплено в [статье 627.351(6)(aa) Законов Флориды](' + S.statute + '), и Citizens вводит его поэтапно с 2023 года. Для домов в зоне особой опасности затопления FEMA (Special Flood Hazard Area — зоны A, AE, AH, VE и другие) оно действует с 2023 года. За пределами этих зон требование распространили на дома с лимитом на строение (Coverage A) от $600 000 в 2024 году, от $500 000 в 2025-м и от $400 000 в 2026-м. Последний этап, как указано на [странице Citizens о наводнении](' + S.citizens + '), охватывает **все остальные личные жилые полисы с покрытием ветра, независимо от стоимости**.' },
    { type: 'p', text: 'Citizens называет три вида полисов, которым страховка от наводнения не нужна: полисы владельцев квартир в кондоминиуме, полисы арендаторов на имущество и полисы, исключающие покрытие ветра или града. Если у вас полис Citizens только от ветра (wind-only), требование можно выполнить подходящим дополнением (endorsement) о наводнении к основному комплексному полису.' },

    { type: 'h2', text: 'Ваш настоящий срок — дата продления' },
    { type: 'p', text: 'Закон применяет последний этап к полисам, **вступающим в силу 1 января 2027 года или позже**. Для большинства нынешних клиентов это первое продление в 2027 году, а не сам Новый год. Дата продления указана на странице деклараций (declarations page) вашего полиса Citizens.' },
    { type: 'ul', items: [
      'Полис продлевается **5 января 2027 года** — к этому продлению страховка от наводнения уже нужна.',
      'Полис продлевается **20 марта 2027 года** — времени больше, но в эту дату правило действует так же.',
      'Полис продлевается **в конце декабря 2026 года** — последний этап его ещё не касается. Если более ранний этап к нему не относится, требование наступит при следующем продлении, в конце 2027 года. Ранний этап уже действует, если дом в зоне высокого риска или Coverage A составляет $400 000 и больше.',
    ] },

    { type: 'h2', text: '30 дней ожидания: считаем по календарю' },
    { type: 'p', text: 'По правилу [44 CFR 61.11](' + S.cfr + ') новый полис NFIP, как правило, начинает действовать в 00:01 **на 30-й календарный день** после даты заявки и оплаты. Заявка, оплаченная 11 декабря, вступит в силу 10 января. Срок отсчитывается от даты заявки, только если заявка и полная оплата поступят страховщику в течение 10 дней, поэтому с документами лучше не тянуть.' },
    { type: 'p', text: 'Главное исключение — покупка, связанная с оформлением, увеличением или продлением кредита: тогда покрытие может начаться в день закрытия сделки по кредиту. У частного полиса от наводнения свои условия, поэтому, прежде чем выбирать, уточните, когда он начнёт действовать.' },
    { type: 'p', text: 'Вот почему так важно правило Citizens о подтверждении. Citizens принимает **копию поданной заявки на страховку от наводнения и подтверждение оплаты** как первичное доказательство, пока заявка рассматривается. Если продление приходится на начало января, заявка, поданная сейчас, всё равно даёт вам документ, который можно отправить.' },

    { type: 'h2', text: 'Что сегодня со сроком NFIP' },
    { type: 'p', text: 'На [странице FEMA о продлении программы](' + S.fema + ') сказано, что Конгресс должен продлить NFIP не позднее **23:59 11 декабря 2026 года**. Если полномочия истекут, FEMA, по её словам, сможет оплачивать обоснованные претензии из имеющихся средств, но перестанет продавать и продлевать полисы. [CRS](' + S.crs + ') добавляет, что действующие полисы продолжают работать до конца годового срока и что в большинстве прошлых перерывов Конгресс продлевал программу задним числом.' },
    { type: 'p', text: '9 декабря Палата представителей приняла [H.R. 1520](' + S.hr1520 + ') — временный закон о финансировании, по тексту которого дата, к которой привязана NFIP, переносится с 11 декабря 2026 года на 19 марта 2027 года. На сегодняшнее утро, по данным Congress.gov, законопроект всё ещё в Сенате. Законом он станет, только когда его примет Сенат и подпишет президент. Что приостанавливается на время перерыва, мы разобрали в [материале о сроке NFIP](/ru/blog/nfip-reauthorization-deadline-december-2026).' },
    { type: 'p', text: 'Если перерыв всё же наступит, новые полисы NFIP не будут выдавать, пока Конгресс не примет решение. Другой путь, который принимает Citizens, — частный полис, отвечающий стандарту Флориды.' },

    { type: 'h2', text: 'Какой лимит нужен и что просит Citizens' },
    { type: 'p', text: 'Для полисов на дом Citizens требует страховку строения от наводнения **не меньше вашего лимита Coverage A в Citizens**. Если NFIP не даёт такой суммы, Citizens принимает максимум, на который вы имеете право: $250 000 в обычной программе NFIP (Regular Program) или $35 000 в экстренной (Emergency Program). Полис может быть от NFIP или от другого страховщика, если он соответствует минимуму, установленному законом. Имущество в требование не входит, но обсудить его стоит.' },
    { type: 'p', text: 'Вместе с подтверждением новые клиенты и те, кто продлевает полис, подписывают **Policyholder Affirmation Regarding Flood Insurance (CIT FW01)** — заявление страхователя о страховке от наводнения. Подтверждением может быть заявка в процессе рассмотрения с оплатой, страница деклараций полиса от наводнения или, для полисов только от ветра, подходящее дополнение. Закон разрешает Citizens отказать в страховке тому, кто отказывается оформить и поддерживать страховку от наводнения.' },

    { type: 'h2', text: 'План на ближайшие три недели' },
    { type: 'ol', items: [
      '**Найдите дату продления и Coverage A** на странице деклараций Citizens.',
      '**Узнайте зону затопления** с помощью карты округа Майами-Дейд или по телефону 305-372-6466. Новые карты зон затопления в округе вступают в силу 19 февраля 2027 года ([Federal Register](' + S.fr + ')); подробнее — в статье [о зоне X и elevation certificate](/ru/blog/flood-zone-x-elevation-certificate-florida).',
      '**Подайте заявку и оплатите страховку от наводнения сейчас**, сохраните заявку и чек об оплате.',
      '**Подпишите форму CIT FW01** и до даты продления отправьте её вместе с подтверждением в Citizens через своего агента.',
      '**Посмотрите на всю картину.** Если вам пришло предложение о переводе полиса (take-out), прочитайте, [как сравнить такое предложение от Citizens](/ru/blog/citizens-takeout-offer).',
    ] },

    { type: 'h2', text: 'Почему это важно на юге Майами-Дейд' },
    { type: 'p', text: 'Citizens не может покрывать наводнение: [закон Флориды](' + S.s715 + ') запрещает ей продавать такую страховку. [Округ Майами-Дейд](' + S.mdc + ') отмечает, что на зоны умеренного и низкого риска приходится больше 20 процентов претензий NFIP, так что адрес в зоне X не означает, что дом не может затопить. О зонах, лимитах и о том, что покрывает страховка от наводнения, читайте на странице [о страховке от наводнения в Хомстеде и Флорида-Сити](/ru/flood-insurance-homestead-fl).' },

    { type: 'h2', text: 'Чем поможет M&K Agency' },
    { type: 'p', text: 'Принесите или пришлите нам по электронной почте страницу деклараций Citizens. Лицензированный агент проверит дату продления и Coverage A, вместе с вами найдёт зону затопления, расскажет о вариантах NFIP и других полисов от наводнения и о том, когда они начинают действовать, и поможет собрать документы, которые просит Citizens. Звоните по номеру [(305) 859-3953](' + TEL + '), приходите по адресу 33550 S Dixie Hwy, Suite 102, Florida City (с понедельника по пятницу с 9 до 6, в субботу по записи) или [оставьте заявку](/ru/quote). Мы говорим по-русски — подробнее на странице [русскоговорящего страхового агента в Майами](/ru/russian-speaking-insurance-agent-miami). О страховке дома в целом — на странице [страхование дома во Флорида-Сити](/ru/homeowners-insurance-florida-city).' },
    { type: 'p', text: 'Покрытие зависит от условий выбранного полиса. Обсудите свою ситуацию с лицензированным агентом.' },
  ],
  faq: [
    { q: 'Мой полис Citizens продлевается в первую неделю января. Уже поздно?', a: 'Новый полис NFIP, оформленный сегодня, начнёт действовать примерно 10 января, но Citizens принимает копию поданной заявки на страховку от наводнения и подтверждение оплаты как первичное доказательство, пока заявка рассматривается. Подайте заявку как можно скорее и отправьте это подтверждение вместе с формой CIT FW01.' },
    { q: 'Дом не в зоне затопления и застрахован меньше чем на $400 000. Меня это касается?', a: 'Да, если это личный жилой полис Citizens с покрытием ветра. Для полисов, вступающих в силу 1 января 2027 года или позже, ни стоимость, ни зона уже не решают, нужна ли страховка от наводнения.' },
    { q: 'Что будет, если полномочия NFIP истекут после 11 декабря?', a: 'FEMA пишет, что перестанет продавать и продлевать полисы NFIP до решения Конгресса; действующие полисы продолжат работать, а обоснованные претензии можно будет оплачивать из имеющихся средств. Требование Citizens можно выполнить и частным полисом, соответствующим стандарту Флориды.' },
  ],
  sources: [
    { label: 'Citizens Property Insurance Corporation: требования о страховке от наводнения (на английском)', url: S.citizens },
    { label: 'Законы Флориды, ст. 627.351 (2026), пункт (6)(aa) (на английском)', url: S.statute },
    { label: 'Законы Флориды, ст. 627.715 (2026), страхование от наводнения (на английском)', url: S.s715 },
    { label: '44 CFR 61.11: дата начала покрытия NFIP (eCFR, на английском)', url: S.cfr },
    { label: 'FEMA: продление NFIP Конгрессом (на английском)', url: S.fema },
    { label: 'Congress.gov: H.R. 1520 (119-й Конгресс), ход рассмотрения (на английском)', url: S.hr1520 },
    { label: 'Публичный закон 119-103, разделы 106(3) и 139: срок NFIP (на английском)', url: S.pl103 },
    { label: 'Исследовательская служба Конгресса (CRS): What Happens If the NFIP Lapses? (IN10835, 11 сентября 2026 года, на английском)', url: S.crs },
    { label: 'Округ Майами-Дейд: карты зон затопления (на английском)', url: S.mdc },
    { label: 'Federal Register 91 FR 65238: окончательные данные о зонах затопления (14 октября 2026 года, на английском)', url: S.fr },
  ],
};

export const post: BlogPost = {
  slug: 'citizens-flood-insurance-requirement-2027',
  datePublished: '2026-09-26',
  dateModified: '2026-12-11',
  translations: { en, es, ru },
};
