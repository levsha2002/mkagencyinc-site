import type { BlogPost } from '../types';

// New article 2026-12-03 (ET) (content plan 2026-11, row 2026-12-03; calendar row 74).
// Distinct angle from sr22-florida-guia / non-owner-sr22-florida / florida-license-suspended-no-insurance:
// what happens to the filing itself when the policy behind it is canceled, versus when the required period ends.
// Facts checked 2026-12-03 against official sources (raw copies in /workspace/sr22lapse/raw/; notes in
// /workspace/articles/sr22-policy-canceled-or-lapsed-florida_sources.md):
// - 2026 F.S. (Online Sunshine): 324.181 (no cancellation of a policy obtained to return a license/registration
//   without 10 days' notice to FLHSMV and the insured; a later policy furnished as proof terminates the earlier one);
//   324.191 (FLHSMV consents to cancellation of the certificate only on substitution, death/permanent incapacity,
//   or surrender of license and all registrations); 324.201(1)-(3) (return license/registrations when the required
//   policy is canceled; unlawful to drive while suspended; plate seizure after 30+ days of suspension);
//   324.072(2) and 324.131 (proof must be given and maintained; 3 years for judgments); 324.0221(1)-(2)
//   (PIP/PDL cancellation reported within 10 days; written notice to insured; suspension of license and registration
//   after due notice and opportunity to be heard); 324.021(7) 10/20/10; 324.023 (100/300/50, min. 3 years);
//   627.733(1)(a) continuous security on registered vehicles.
// - FLHSMV Florida Insurance Requirements (read 2026-12-03): SR22 definition; continuous PIP/PDL; surrender plate
//   before canceling; suspension up to 3 years; no hardship license for insurance-related suspensions;
//   reinstatement fee "up to $500".
// - FLHSMV Received a Letter: insurers report electronically; letter copy in MyDMV Portal; FR sanction first digit.
// - FLHSMV DUI FAQs: FR-44 kept three years from the date of reinstatement.
// - FLHSMV FTP Procedures Manual (updated July 20, 2017): SR26/FR46 = certificate of cancellation of an SR22/FR44,
//   reported when a driver cancels required liability coverage / lapse; SR22/FR44 kept continuously 3 years from the
//   original suspension date of the FR case; a new filing when the policy number changes or after a lapse.
// No private insurers named. No rates or promotional claims. Not legal advice.
const LEG = 'https://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=0300-0399/0324/Sections/';
const TEL = 'tel:+13058593953';
const U = {
  s324181: LEG + '0324.181.html',
  s324191: LEG + '0324.191.html',
  s324201: LEG + '0324.201.html',
  s324072: LEG + '0324.072.html',
  s324131: LEG + '0324.131.html',
  s3240221: LEG + '0324.0221.html',
  s324021: LEG + '0324.021.html',
  s324023: LEG + '0324.023.html',
  s627733: 'https://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=0600-0699/0627/Sections/0627.733.html',
  ins: 'https://www.flhsmv.gov/insurance/',
  letter: 'https://www.flhsmv.gov/insurance/received-a-letter/',
  duiFaq: 'https://www.flhsmv.gov/driver-licenses-id-cards/education-courses/dui-and-iid/dui-faqs/',
  manual: 'https://www.flhsmv.gov/pdf/frmanual/ftp-procedure-manual.pdf',
};

export const post: BlogPost = {
  slug: 'sr22-policy-canceled-or-lapsed-florida',
  datePublished: '2026-12-03',
  translations: {
    en: {
      title: 'If Your SR-22 Policy Is Canceled or Lapses in Florida: What FLHSMV Does Next',
      metaTitle: 'SR-22 Canceled or Lapsed in Florida: What Happens | M&K Agency',
      description: 'Your SR-22 policy was canceled or lapsed in Florida? How the insurer notifies FLHSMV, why your license can be suspended again, and how this differs from the SR-22 period ending.',
      ogAlt: 'Flat illustration of a car beside a filed certificate, a calendar and a broken chain link, with a palm tree and a shield',
      excerpt: 'A canceled SR-22 policy and a finished SR-22 requirement are two different things. What the insurer reports to FLHSMV, what can happen to your license, and how to switch policies without a gap.',
      category: 'Auto insurance',
      body: [
        { type: 'p', text: 'If FLHSMV told you to keep an **SR-22** on file, your driving privilege now depends on one thing: the policy behind that filing staying in force. When that policy is canceled, for a missed payment, a switch that went wrong or a simple "I don’t need this anymore", the state finds out. This guide explains what the insurer reports, what FLHSMV can do next, and why a **canceled filing** is not the same as the **end of your SR-22 period**.' },
        { type: 'p', text: 'New to SR-22? Start with our [SR-22 guide](/en/blog/sr22-florida-guia) or the [SR-22 insurance page](/en/sr22-insurance-florida-city). This article picks up after the filing is already in place.' },

        { type: 'h2', text: 'Two different endings: a canceled filing vs. a finished requirement' },
        { type: 'ul', items: [
          '**Filing cancellation.** The policy that carries your SR-22 ends before the required period is over. The insurer tells FLHSMV with a certificate of cancellation, which FLHSMV’s insurer manual calls an **SR-26** (an **FR-46** for an FR-44). To the state, you no longer have proof on file.',
          '**End of the requirement.** The period in your FLHSMV letter has run out. The state no longer needs the certificate. You may still need insurance for other reasons, for example because you own a registered car.',
        ] },
        { type: 'p', text: 'The first one can cost you your license again. The second one is the goal. The trouble starts when people treat them as the same thing and cancel early.' },

        { type: 'h2', text: 'What happens when the SR-22 policy is canceled' },
        { type: 'ol', items: [
          '**Notice before cancellation.** Under [s. 324.181, Florida Statutes](' + U.s324181 + '), an insurer may not cancel a policy that was obtained to get a license or registration back unless it gives **10 days’ notice** to FLHSMV and to you.',
          '**The cancellation is reported.** FLHSMV says licensed insurers report policy starts and cancellations electronically. Its manual says the SR-26/FR-46 is reported when a driver cancels the required liability coverage.',
          '**Your proof is gone.** Sections [324.072(2)](' + U.s324072 + ') and [324.131](' + U.s324131 + ') require you not only to give proof of financial responsibility but to **maintain** it. Without a filing, you are out of compliance.',
          '**Return of license and plates.** Under [s. 324.201(1)](' + U.s324201 + '), a person whose required policy has been canceled or terminated must return the license and registrations to FLHSMV. If they are not returned, the department can file a complaint with a court that leads to a misdemeanor warrant.',
          '**A new letter.** FLHSMV sends a notice. Your letter carries an **FR sanction number** whose first digit shows the type of case, and you can view a copy in [MyDMV Portal](' + U.letter + ').',
        ] },
        { type: 'p', text: 'Driving with a suspended license under this chapter is unlawful (s. 324.201(2)). If you own the car you are driving and your license or registration has been suspended under the chapter for at least 30 days, the officer must seize the license plate (s. 324.201(3)). FLHSMV also says there is **no temporary or hardship license** for insurance-related suspensions.' },

        { type: 'h2', text: 'If you own a car, there is a second report' },
        { type: 'p', text: 'An SR-22 certifies liability limits of at least **10/20/10** ([s. 324.021(7)](' + U.s324021 + ')). Separately, every Florida-registered vehicle must carry **PIP and PDL** continuously ([s. 627.733](' + U.s627733 + ')). When the same policy ends, the insurer also reports the PIP/PDL cancellation **within 10 days**, and FLHSMV can suspend your license **and** registration after notice and a chance to be heard ([s. 324.0221](' + U.s3240221 + ')).' },
        { type: 'p', text: 'FLHSMV’s insurance page, read on December 3, 2026, says a failure to keep required coverage can lead to suspension for up to three years and a **reinstatement fee of up to $500**. Your letter shows what applies to your case. For that track, see [license suspended for no insurance](/en/blog/florida-license-suspended-no-insurance).' },

        { type: 'h2', text: 'Switching insurers or policies without a gap' },
        { type: 'p', text: 'Changing policies is allowed. The order matters:' },
        { type: 'ol', items: [
          'Bind the new policy with the limits your letter requires (10/20/10 for an SR-22, 100/300/50 for an [FR-44](/en/blog/bodily-injury-liability-fr44-florida)).',
          'Have the new insurer file a new certificate. FLHSMV’s manual says a renewal is not re-filed unless the **policy number changes** or there was a lapse, so a new policy means a new filing.',
          'Confirm that the filing reached FLHSMV. Under s. 324.181, once proof of a later policy is furnished, it replaces the earlier one for the vehicles listed in both.',
          'Only then cancel the old policy. If you no longer own a car, ask about a [non-owner SR-22](/en/blog/non-owner-sr22-florida) before the old policy ends.',
        ] },

        { type: 'h2', text: 'When the SR-22 period really ends' },
        { type: 'p', text: 'The length depends on why the filing was required. Your FLHSMV letter is the authority, but these are the common rules:' },
        { type: 'ul', items: [
          '**Most FR cases:** FLHSMV’s manual says SR-22/FR-44 filings are kept **continuously for 3 years from the original suspension date** of the FR case.',
          '**Unpaid crash judgments:** proof must be maintained for **3 years** (s. 324.131).',
          '**DUI (FR-44):** at least 3 years under [s. 324.023](' + U.s324023 + '); FLHSMV’s [DUI FAQs](' + U.duiFaq + ') say **three years from the date your driving privilege is reinstated**.',
        ] },
        { type: 'p', text: 'Before that date, the law lets FLHSMV consent to cancellation of the certificate only in a few cases: other acceptable proof is substituted, the person dies or is permanently unable to drive, or the person **surrenders the license and all registrations** ([s. 324.191](' + U.s324191 + ')).' },

        { type: 'h2', text: 'After the period: the filing can go, the insurance usually cannot' },
        { type: 'p', text: 'When the requirement ends, you can talk to your agent about removing the filing. That does not mean canceling the policy. If you own a Florida-registered car, PIP and PDL must stay in force for the whole registration period, even if the car is not driven. FLHSMV says to **surrender the plate before canceling** insurance. The [Florida minimum requirements guide](/en/blog/florida-minimum-car-insurance-requirements) covers the basics.' },

        { type: 'h2', text: 'Got a cancellation notice? What to do this week' },
        { type: 'ul', items: [
          'Read the notice date and the cancellation date. You have days, not weeks.',
          'If it is a missed payment, ask the insurer at once whether the policy can stay in force.',
          'If not, line up a replacement policy and a new filing before the cancellation date.',
          'Check your status and letters in MyDMV Portal and keep copies.',
          'Do not drive if FLHSMV shows your license as suspended.',
        ] },
        { type: 'callout', title: 'Please note', text: 'This is general insurance information, not legal advice. Your FLHSMV letter controls your case; contact FLHSMV or an attorney about your record.' },

        { type: 'h2', text: 'Need a new SR-22 filing?' },
        { type: 'p', text: 'M&K Agency helps drivers in Florida City, Homestead and across Miami-Dade keep SR-22 and FR-44 filings in place, in English, Spanish and Russian. Call [(305) 859-3953](' + TEL + '), [request a quote](/en/quote), or visit us at 33550 S Dixie Hwy, Suite 102, Florida City, FL 33034.' },
      ],
      faq: [
        { q: 'Does FLHSMV find out if my SR-22 policy is canceled?', a: 'Yes. Florida law requires the insurer to give FLHSMV and you 10 days’ notice before canceling a policy used to get your license back (s. 324.181), and the cancellation is reported electronically as an SR-26 (FR-46 for an FR-44).' },
        { q: 'Will my license be suspended again?', a: 'It can be. The law requires you to maintain proof for the whole period, and a person whose required policy is canceled must return the license and registrations (s. 324.201). Your FLHSMV letter shows the case and what you need to do.' },
        { q: 'Can I cancel my SR-22 once the period is over?', a: 'The filing can be removed once FLHSMV no longer requires it. Check the end date in your letter or MyDMV Portal first. If you own a registered car, keep PIP and PDL in force or surrender the plate before canceling.' },
        { q: 'I changed insurers. Do I need a new SR-22?', a: 'Yes. FLHSMV’s manual says a new filing is needed when the policy number changes. Have the new filing in place before the old policy ends.' },
      ],
      sources: [
        { label: 'Florida Statutes s. 324.181 (2026): cancellation of policies used to return a license; 10 days’ notice', url: U.s324181 },
        { label: 'Florida Statutes s. 324.191 (2026): consent to cancellation of the certificate', url: U.s324191 },
        { label: 'Florida Statutes s. 324.201 (2026): return of license or registration; plate seizure', url: U.s324201 },
        { label: 'Florida Statutes ss. 324.072 and 324.131 (2026): proof must be given and maintained', url: U.s324072 },
        { label: 'Florida Statutes s. 324.0221 (2026): insurer reports; suspension of license and registration', url: U.s3240221 },
        { label: 'Florida Statutes s. 324.021(7) and s. 324.023 (2026): 10/20/10 and FR-44 limits', url: U.s324023 },
        { label: 'Florida Statutes s. 627.733 (2026): required security (PIP/PDL) kept continuously', url: U.s627733 },
        { label: 'FLHSMV: Florida Insurance Requirements', url: U.ins },
        { label: 'FLHSMV: Received a Letter (FR sanctions, MyDMV Portal)', url: U.letter },
        { label: 'FLHSMV: DUI FAQs (FR-44 for three years from reinstatement)', url: U.duiFaq },
        { label: 'FLHSMV: FTP Procedures Manual (SR22/FR44 and SR26/FR46 filings)', url: U.manual },
      ],
    },
    es: {
      title: 'Si cancelan su póliza con SR-22 o se le vence en Florida: lo que hace el FLHSMV',
      metaTitle: 'SR-22 cancelado o vencido en Florida: qué pasa | M&K Agency',
      description: '¿Le cancelaron la póliza con SR-22 en Florida? Cómo avisa la aseguradora al FLHSMV, por qué pueden suspenderle la licencia otra vez y en qué se diferencia del fin del período.',
      ogAlt: 'Ilustración plana de un carro junto a un certificado archivado, un calendario y un eslabón roto, con una palmera y un escudo',
      excerpt: 'Una póliza con SR-22 cancelada y un requisito de SR-22 cumplido no son lo mismo. Qué reporta la aseguradora al FLHSMV, qué le puede pasar a su licencia y cómo cambiar de póliza sin quedarse sin cobertura.',
      category: 'Seguro de auto',
      body: [
        { type: 'p', text: 'Si el FLHSMV le pidió mantener un **SR-22**, su licencia depende ahora de algo muy concreto: que la póliza que respalda ese certificado siga vigente. Si esa póliza se cancela, por un pago atrasado o un cambio de compañía mal hecho, el estado se entera. Veamos qué reporta la aseguradora, qué puede hacer el FLHSMV y por qué **cancelar el certificado** no es lo mismo que **terminar el período del SR-22**.' },
        { type: 'p', text: 'Si apenas empieza con el SR-22, lea primero nuestra [guía del SR-22](/es/blog/sr22-florida-guia) o la [página de seguro SR-22](/es/sr22-insurance-florida-city). Aquí partimos de que ya está presentado.' },

        { type: 'h2', text: 'Dos finales distintos: certificado cancelado o requisito cumplido' },
        { type: 'ul', items: [
          '**Cancelación del certificado.** La póliza que lleva su SR-22 termina antes de que se cumpla el período exigido. La aseguradora se lo comunica al FLHSMV con un certificado de cancelación, que el manual del FLHSMV para aseguradoras llama **SR-26** (o **FR-46** si se trata de un FR-44). Para el estado, usted ya no tiene prueba presentada.',
          '**Fin del requisito.** Se cumplió el plazo que indica su carta del FLHSMV y el estado ya no necesita el certificado. Puede que siga necesitando seguro por otras razones, como un carro registrado.',
        ] },
        { type: 'p', text: 'Lo primero le puede costar la licencia otra vez; lo segundo es la meta. El problema surge cuando se confunden y se cancela antes de tiempo.' },

        { type: 'h2', text: 'Qué pasa cuando se cancela la póliza con SR-22' },
        { type: 'ol', items: [
          '**Aviso previo.** Según la [sección 324.181 de los Estatutos de Florida](' + U.s324181 + '), la aseguradora no puede cancelar una póliza que se compró para recuperar la licencia o el registro sin avisar con **10 días** de anticipación al FLHSMV y a usted.',
          '**Se reporta la cancelación.** Las aseguradoras reportan altas y cancelaciones al FLHSMV de forma electrónica. El manual dice que el SR-26/FR-46 se reporta cuando el conductor cancela la cobertura de responsabilidad exigida.',
          '**Se queda sin prueba.** Las secciones [324.072(2)](' + U.s324072 + ') y [324.131](' + U.s324131 + ') no solo piden presentar prueba de responsabilidad financiera: piden **mantenerla**. Sin certificado, usted ya no cumple.',
          '**Devolver licencia y placas.** Según la [sección 324.201(1)](' + U.s324201 + '), quien tenga cancelada la póliza exigida debe devolver la licencia y los registros al FLHSMV. Si no lo hace, el departamento puede presentar una denuncia ante un tribunal, que emite una orden por un delito menor.',
          '**Una carta nueva.** El FLHSMV le envía un aviso con un **número de sanción FR**; el primer dígito indica el tipo de caso. Puede ver una copia en [MyDMV Portal](' + U.letter + ').',
        ] },
        { type: 'p', text: 'Manejar con la licencia suspendida bajo este capítulo es ilegal (s. 324.201(2)). Si usted es el dueño del carro que maneja y su licencia o registro lleva al menos 30 días suspendido bajo este capítulo, el agente debe retirarle la placa (s. 324.201(3)). Además, el FLHSMV aclara que **no hay licencia temporal ni de privilegio especial (hardship)** para suspensiones relacionadas con el seguro.' },

        { type: 'h2', text: 'Si tiene carro, hay un segundo reporte' },
        { type: 'p', text: 'El SR-22 certifica límites de responsabilidad de al menos **10/20/10** ([s. 324.021(7)](' + U.s324021 + ')). Aparte de eso, todo vehículo registrado en Florida debe tener **PIP y PDL** sin interrupción ([s. 627.733](' + U.s627733 + ')). Cuando termina esa misma póliza, la aseguradora también reporta la cancelación de PIP/PDL **dentro de 10 días**, y el FLHSMV puede suspender su licencia **y** su registro después de notificarle y darle la oportunidad de ser oído ([s. 324.0221](' + U.s3240221 + ')).' },
        { type: 'p', text: 'La página de seguros del FLHSMV, consultada el 3 de diciembre de 2026, dice que no mantener la cobertura exigida puede llevar a una suspensión de hasta tres años y a una **tarifa de restitución de hasta $500**. Su carta indica lo que aplica en su caso. Para ese trámite, vea [licencia suspendida por falta de seguro](/es/blog/florida-license-suspended-no-insurance).' },

        { type: 'h2', text: 'Cómo cambiar de aseguradora o de póliza sin quedarse en el aire' },
        { type: 'p', text: 'Se puede cambiar de póliza; lo importante es el orden:' },
        { type: 'ol', items: [
          'Contrate la póliza nueva con los límites que pide su carta (10/20/10 para un SR-22; 100/300/50 para un [FR-44](/es/blog/bodily-injury-liability-fr44-florida)).',
          'Pida que la nueva aseguradora presente un certificado nuevo. Según el manual del FLHSMV, la renovación no se vuelve a reportar salvo que **cambie el número de póliza** o haya habido un corte; por eso una póliza nueva necesita un certificado nuevo.',
          'Confirme que el certificado llegó al FLHSMV. Según la s. 324.181, cuando se presenta prueba de una póliza posterior, esta reemplaza a la anterior para los vehículos que aparecen en ambas.',
          'Solo entonces cancele la póliza vieja. Si ya no tiene carro, pregunte por un [SR-22 sin vehículo (non-owner)](/es/blog/non-owner-sr22-florida) antes de que termine la anterior.',
        ] },

        { type: 'h2', text: 'Cuándo termina de verdad el período del SR-22' },
        { type: 'p', text: 'El plazo depende del motivo. Manda su carta del FLHSMV, pero estas son las reglas comunes:' },
        { type: 'ul', items: [
          '**La mayoría de los casos FR:** el manual del FLHSMV dice que los certificados SR-22/FR-44 se mantienen **de forma continua durante 3 años desde la fecha original de suspensión** del caso FR.',
          '**Sentencias por accidentes sin pagar:** la prueba se mantiene **3 años** (s. 324.131).',
          '**DUI (FR-44):** al menos 3 años según la [s. 324.023](' + U.s324023 + '); las [preguntas frecuentes sobre DUI del FLHSMV](' + U.duiFaq + ') dicen **tres años desde la fecha en que se restituye su privilegio de manejar**.',
        ] },
        { type: 'p', text: 'Antes de esa fecha, la ley solo permite que el FLHSMV acepte la cancelación del certificado en pocos casos: se presenta otra prueba válida, la persona fallece o queda incapacitada de forma permanente para manejar, o **entrega la licencia y todos los registros** ([s. 324.191](' + U.s324191 + ')).' },

        { type: 'h2', text: 'Después del período: el certificado se va, el seguro normalmente no' },
        { type: 'p', text: 'Cuando termina el requisito, su agente puede quitar el certificado, pero eso no significa cancelar la póliza. Si tiene un carro registrado en Florida, el PIP y el PDL deben seguir vigentes durante todo el período de registro, aunque no lo maneje. El FLHSMV recomienda **entregar la placa antes de cancelar** el seguro. Repase lo básico en la [guía de requisitos mínimos en Florida](/es/blog/florida-minimum-car-insurance-requirements).' },

        { type: 'h2', text: '¿Recibió un aviso de cancelación? Qué hacer esta semana' },
        { type: 'ul', items: [
          'Mire la fecha de cancelación: tiene días, no semanas.',
          'Si fue un pago atrasado, pregunte enseguida a la aseguradora si la póliza puede seguir vigente.',
          'Si no, consiga una póliza de reemplazo y un certificado nuevo antes de la fecha de cancelación.',
          'Revise sus cartas en MyDMV Portal y guarde copias.',
          'No maneje si el FLHSMV muestra su licencia como suspendida.',
        ] },
        { type: 'callout', title: 'Importante', text: 'Esta es información general sobre seguros, no asesoría legal. Lo que dice su carta del FLHSMV es lo que aplica a su caso; consulte al FLHSMV o a un abogado sobre su récord.' },

        { type: 'h2', text: '¿Necesita un SR-22 nuevo?' },
        { type: 'p', text: 'En M&K Agency ayudamos a conductores de Florida City, Homestead y todo Miami-Dade a mantener sus certificados SR-22 y FR-44, en español, inglés y ruso. Llame al [(305) 859-3953](' + TEL + '), [pida una cotización](/es/quote) o visítenos en 33550 S Dixie Hwy, Suite 102, Florida City, FL 33034.' },
      ],
      faq: [
        { q: '¿El FLHSMV se entera si me cancelan la póliza con SR-22?', a: 'Sí. La ley obliga a la aseguradora a avisarles al FLHSMV y a usted con 10 días de anticipación antes de cancelar una póliza usada para recuperar la licencia (s. 324.181), y la cancelación se reporta de forma electrónica como SR-26 (FR-46 en el caso de un FR-44).' },
        { q: '¿Me pueden volver a suspender la licencia?', a: 'Puede pasar. La ley exige mantener la prueba durante todo el período, y quien tenga cancelada la póliza exigida debe devolver la licencia y los registros (s. 324.201). Su carta del FLHSMV indica el caso y lo que debe hacer.' },
        { q: '¿Puedo cancelar el SR-22 cuando termine el período?', a: 'El certificado se puede retirar cuando el FLHSMV ya no lo exige. Antes, confirme la fecha final en su carta o en MyDMV Portal. Si tiene un carro registrado, mantenga el PIP y el PDL o entregue la placa antes de cancelar.' },
        { q: 'Cambié de aseguradora. ¿Necesito un SR-22 nuevo?', a: 'Sí. El manual del FLHSMV indica que se necesita un certificado nuevo cuando cambia el número de póliza. Tenga el nuevo presentado antes de que termine la póliza anterior.' },
      ],
      sources: [
        { label: 'Estatutos de Florida s. 324.181 (2026): cancelación de pólizas usadas para recuperar la licencia; aviso de 10 días', url: U.s324181 },
        { label: 'Estatutos de Florida s. 324.191 (2026): consentimiento para cancelar el certificado', url: U.s324191 },
        { label: 'Estatutos de Florida s. 324.201 (2026): devolución de licencia y registro; retiro de la placa', url: U.s324201 },
        { label: 'Estatutos de Florida ss. 324.072 y 324.131 (2026): presentar y mantener la prueba', url: U.s324072 },
        { label: 'Estatutos de Florida s. 324.0221 (2026): reportes de las aseguradoras; suspensión de licencia y registro', url: U.s3240221 },
        { label: 'Estatutos de Florida s. 324.021(7) y s. 324.023 (2026): límites 10/20/10 y FR-44', url: U.s324023 },
        { label: 'Estatutos de Florida s. 627.733 (2026): seguro obligatorio (PIP/PDL) sin interrupción', url: U.s627733 },
        { label: 'FLHSMV: requisitos de seguro en Florida', url: U.ins },
        { label: 'FLHSMV: recibió una carta (sanciones FR, MyDMV Portal)', url: U.letter },
        { label: 'FLHSMV: preguntas frecuentes sobre DUI (FR-44 por tres años desde la restitución)', url: U.duiFaq },
        { label: 'FLHSMV: manual de procedimientos FTP (SR22/FR44 y SR26/FR46)', url: U.manual },
      ],
    },
    ru: {
      title: 'Если полис с SR-22 аннулируют или он прервётся во Флориде: что сделает FLHSMV',
      metaTitle: 'SR-22 аннулирован или прервался во Флориде | M&K Agency',
      description: 'Полис с SR-22 во Флориде аннулирован или прервался? Как страховщик сообщает в FLHSMV, почему права могут снова приостановить и чем это отличается от окончания срока SR-22.',
      ogAlt: 'Плоская иллюстрация: машина рядом с поданным сертификатом, календарь и разорванное звено цепи, пальма и щит',
      excerpt: 'Аннулированный полис с SR-22 и закончившийся срок SR-22 — разные ситуации. Что страховщик сообщает в FLHSMV, что может случиться с правами и как сменить полис без перерыва.',
      category: 'Автострахование',
      body: [
        { type: 'p', text: 'Если FLHSMV обязал вас держать **SR-22**, ваши права теперь зависят от одного: полис, на котором стоит этот сертификат, должен действовать. Когда полис прекращается — из-за пропущенного платежа, неудачной смены страховщика или мысли «мне это больше не нужно», — штат об этом узнаёт. Ниже — что сообщает страховщик, что может сделать FLHSMV и почему **аннулирование сертификата** и **окончание срока SR-22** — это не одно и то же.' },
        { type: 'p', text: 'Если вы только столкнулись с SR-22, начните с нашего [руководства по SR-22](/ru/blog/sr22-florida-guia) или [страницы о страховании SR-22](/ru/sr22-insurance-florida-city). Здесь речь о том, что происходит, когда сертификат уже подан.' },

        { type: 'h2', text: 'Два разных «конца»: аннулированный сертификат и выполненное требование' },
        { type: 'ul', items: [
          '**Аннулирование сертификата.** Полис, к которому привязан SR-22, прекращается раньше, чем истёк обязательный срок. Страховщик уведомляет FLHSMV сертификатом об аннулировании — в руководстве FLHSMV для страховщиков он называется **SR-26** (для FR-44 — **FR-46**). Для штата у вас больше нет подтверждения.',
          '**Окончание требования.** Срок, указанный в письме FLHSMV, истёк, и сертификат штату больше не нужен. Страховка при этом может оставаться обязательной по другим причинам — например, если у вас есть зарегистрированная машина.',
        ] },
        { type: 'p', text: 'Первое может снова лишить вас прав, второе — это цель. Проблемы начинаются, когда одно путают с другим и отменяют полис раньше времени.' },

        { type: 'h2', text: 'Что происходит, когда полис с SR-22 аннулируют' },
        { type: 'ol', items: [
          '**Предупреждение заранее.** По [статье 324.181 Законов Флориды](' + U.s324181 + ') страховщик не может аннулировать полис, оформленный для возврата прав или регистрации, без уведомления FLHSMV и вас **за 10 дней**.',
          '**Аннулирование передаётся в FLHSMV.** По данным FLHSMV, лицензированные страховщики сообщают о начале и прекращении полисов в электронном виде. В руководстве сказано, что SR-26/FR-46 подаётся, когда водитель прекращает обязательное страхование ответственности.',
          '**Подтверждения больше нет.** Статьи [324.072(2)](' + U.s324072 + ') и [324.131](' + U.s324131 + ') требуют не только предоставить подтверждение финансовой ответственности, но и **поддерживать** его. Без сертификата вы нарушаете требование.',
          '**Вернуть права и номера.** По [статье 324.201(1)](' + U.s324201 + ') человек, чей обязательный полис аннулирован или прекращён, должен вернуть в FLHSMV права и регистрации. Если этого не сделать, департамент может обратиться в суд, и тот выдаст ордер по делу о мисдиминоре (мелком правонарушении).',
          '**Новое письмо.** FLHSMV присылает уведомление с **номером санкции FR**; первая цифра показывает тип дела. Копию можно посмотреть в [MyDMV Portal](' + U.letter + ').',
        ] },
        { type: 'p', text: 'Ездить с правами, приостановленными по этой главе, незаконно (s. 324.201(2)). Если вы владелец машины, за рулём которой находитесь, а права или регистрация приостановлены по этой главе не менее 30 дней, полицейский обязан снять номерной знак (s. 324.201(3)). FLHSMV также указывает, что при приостановке из-за страховки **временных или «hardship»-прав не выдают**.' },

        { type: 'h2', text: 'Если у вас есть машина — будет второе сообщение' },
        { type: 'p', text: 'SR-22 подтверждает лимиты ответственности не ниже **10/20/10** ([s. 324.021(7)](' + U.s324021 + ')). Отдельно от этого каждая машина с регистрацией Флориды должна непрерывно иметь **PIP и PDL** ([s. 627.733](' + U.s627733 + ')). Когда заканчивается тот же полис, страховщик **в течение 10 дней** сообщает и о прекращении PIP/PDL, и FLHSMV может приостановить права **и** регистрацию после уведомления и возможности быть выслушанным ([s. 324.0221](' + U.s3240221 + ')).' },
        { type: 'p', text: 'На странице FLHSMV о страховании (проверено 3 декабря 2026 г.) сказано: если не поддерживать обязательное страхование, права и номер могут приостановить на срок до трёх лет, а **сбор за восстановление — до $500**. Что применимо к вам, указано в письме. Подробнее об этой ситуации — в статье [права приостановлены из-за отсутствия страховки](/ru/blog/florida-license-suspended-no-insurance).' },

        { type: 'h2', text: 'Как сменить страховщика или полис без перерыва' },
        { type: 'p', text: 'Менять полис можно — важно соблюдать порядок:' },
        { type: 'ol', items: [
          'Оформите новый полис с лимитами из вашего письма (10/20/10 для SR-22, 100/300/50 для [FR-44](/ru/blog/bodily-injury-liability-fr44-florida)).',
          'Попросите нового страховщика подать новый сертификат. По руководству FLHSMV продление заново не подаётся, если только **не меняется номер полиса** или не было перерыва, — значит, новый полис требует новой подачи.',
          'Убедитесь, что сертификат дошёл до FLHSMV. По s. 324.181, когда подано подтверждение более позднего полиса, оно заменяет прежнее для машин, указанных в обоих.',
          'Только после этого отменяйте старый полис. Если машины у вас больше нет, спросите о [SR-22 без автомобиля (non-owner)](/ru/blog/non-owner-sr22-florida) до окончания старого полиса.',
        ] },

        { type: 'h2', text: 'Когда срок SR-22 действительно заканчивается' },
        { type: 'p', text: 'Срок зависит от причины, по которой потребовали сертификат. Решающее слово за письмом FLHSMV, но общие правила такие:' },
        { type: 'ul', items: [
          '**Большинство дел FR:** по руководству FLHSMV сертификаты SR-22/FR-44 поддерживаются **непрерывно 3 года с исходной даты приостановки** по делу FR.',
          '**Неоплаченные судебные решения по ДТП:** подтверждение нужно держать **3 года** (s. 324.131).',
          '**DUI (FR-44):** не менее 3 лет по [s. 324.023](' + U.s324023 + '); в [ответах FLHSMV о DUI](' + U.duiFaq + ') сказано — **три года с даты восстановления права управления**.',
        ] },
        { type: 'p', text: 'До этой даты закон разрешает FLHSMV согласиться на аннулирование сертификата лишь в нескольких случаях: представлено другое допустимое подтверждение, человек умер или навсегда утратил способность водить, либо он **сдал права и все регистрации** ([s. 324.191](' + U.s324191 + ')).' },

        { type: 'h2', text: 'После окончания срока: сертификат можно убрать, страховку — обычно нет' },
        { type: 'p', text: 'Когда требование закончилось, можно обсудить с агентом снятие сертификата. Но это не значит отменить полис. Если у вас машина с регистрацией Флориды, PIP и PDL должны действовать весь период регистрации, даже если машина стоит. FLHSMV советует **сдать номер до отмены** страховки. Основы — в [статье о минимальных требованиях во Флориде](/ru/blog/florida-minimum-car-insurance-requirements).' },

        { type: 'h2', text: 'Пришло уведомление об аннулировании? Что сделать на этой неделе' },
        { type: 'ul', items: [
          'Посмотрите дату уведомления и дату аннулирования: счёт идёт на дни, а не на недели.',
          'Если причина — пропущенный платёж, сразу спросите страховщика, можно ли сохранить полис.',
          'Если нельзя — оформите замену и новый сертификат до даты аннулирования.',
          'Проверьте статус и письма в MyDMV Portal и сохраните копии.',
          'Не садитесь за руль, если FLHSMV показывает, что права приостановлены.',
        ] },
        { type: 'callout', title: 'Обратите внимание', text: 'Это общая информация о страховании, а не юридическая консультация. Для вашего дела решающее значение имеет письмо FLHSMV; по вопросам о записи обращайтесь в FLHSMV или к адвокату.' },

        { type: 'h2', text: 'Нужен новый SR-22?' },
        { type: 'p', text: 'M&K Agency помогает водителям Florida City, Homestead и всего Майами-Дейд сохранять сертификаты SR-22 и FR-44 — на русском, английском и испанском. Звоните по номеру [(305) 859-3953](' + TEL + '), [оставьте заявку](/ru/quote) или приходите: 33550 S Dixie Hwy, Suite 102, Florida City, FL 33034. Мы говорим по-русски — [о нас](/ru/russian-speaking-insurance-agent-miami).' },
      ],
      faq: [
        { q: 'Узнает ли FLHSMV, если мой полис с SR-22 аннулируют?', a: 'Да. Закон обязывает страховщика уведомить FLHSMV и вас за 10 дней до аннулирования полиса, оформленного для возврата прав (s. 324.181), а само аннулирование передаётся в электронном виде как SR-26 (FR-46 для FR-44).' },
        { q: 'Могут ли снова приостановить права?', a: 'Могут. Закон требует поддерживать подтверждение весь срок, а человек, чей обязательный полис аннулирован, должен вернуть права и регистрации (s. 324.201). В письме FLHSMV указано дело и что нужно сделать.' },
        { q: 'Можно ли отменить SR-22, когда срок закончился?', a: 'Сертификат можно снять, когда FLHSMV его больше не требует. Сначала проверьте дату окончания в письме или в MyDMV Portal. Если у вас зарегистрированная машина, сохраните PIP и PDL или сдайте номер до отмены полиса.' },
        { q: 'Я сменил страховщика. Нужен новый SR-22?', a: 'Да. По руководству FLHSMV новая подача нужна, когда меняется номер полиса. Новый сертификат должен быть подан до окончания старого полиса.' },
      ],
      sources: [
        { label: 'Законы Флориды s. 324.181 (2026): аннулирование полиса, оформленного для возврата прав; уведомление за 10 дней', url: U.s324181 },
        { label: 'Законы Флориды s. 324.191 (2026): согласие на аннулирование сертификата', url: U.s324191 },
        { label: 'Законы Флориды s. 324.201 (2026): возврат прав и регистрации; изъятие номера', url: U.s324201 },
        { label: 'Законы Флориды ss. 324.072 и 324.131 (2026): предоставлять и поддерживать подтверждение', url: U.s324072 },
        { label: 'Законы Флориды s. 324.0221 (2026): сообщения страховщиков; приостановка прав и регистрации', url: U.s3240221 },
        { label: 'Законы Флориды s. 324.021(7) и s. 324.023 (2026): лимиты 10/20/10 и FR-44', url: U.s324023 },
        { label: 'Законы Флориды s. 627.733 (2026): обязательное страхование (PIP/PDL) без перерывов', url: U.s627733 },
        { label: 'FLHSMV: требования к страхованию во Флориде', url: U.ins },
        { label: 'FLHSMV: получили письмо (санкции FR, MyDMV Portal)', url: U.letter },
        { label: 'FLHSMV: вопросы о DUI (FR-44 три года с восстановления)', url: U.duiFaq },
        { label: 'FLHSMV: руководство FTP (SR22/FR44 и SR26/FR46)', url: U.manual },
      ],
    },
  },
};
