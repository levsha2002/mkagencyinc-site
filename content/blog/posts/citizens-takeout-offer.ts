import type { BlogPost } from '../types';

// Created 2026-09-26. Refreshed 2026-12-11 (ET), calendar row 84; every fact re-checked the morning of Friday, Dec. 11, 2026
// against official sources only (notes: /workspace/articles/citizens-takeout-offer_sources.md):
// - citizensfla.com/depoppl and /depopulation: packet, Policyholder Choice vs Depopulation Offer, register by Offer Form date (online with
//   policy number + registration code, or agent), no choice = lowest estimated premium, no 30-day return after assumption, remain
//   confirmations, unsuccessful assumption, validation of eligibility at renewal remarketing, Commercial Nonresidential cannot opt out,
//   myPolicy, assessments.
// - citizensfla.com/depopulation-resources: personal lines rounds posted through 12.15.26; letter names; commercial 01.19.27.
// - Citizens 2027 Personal Lines Depopulation Calendar (TOC): 2/16/2027 assumption, packets 12/30/2026, choice deadline 2/5/2027;
//   later dates 4/20, 6/15, 8/17, 10/19, 12/14/2027. OIR 2027 Personal Residential calendar PDF: same assumption dates.
// - Citizens Policyholder Choice article (June 3, 2025): 20% rule at assumption and renewal, may return if renewal > 20% above Citizens.
// - Citizens agent bulletin 09.17.26: returning after an assumption (new business, 20% test on take-out dec page, flood required,
//   not effective before expiration, document exception up to 45 days after expiration, new roof = new documents).
// - Citizens bulletin 12.10.26: flood required from 1/1/2027 for wind policies (not condo unit-owner/tenant contents), nonrenew
//   without proof; 2023 Citizens article: private insurers not required to request flood.
// - s. 627.351(6)(c)5.a.-b. and (6)(ii)3., s. 627.701(3) F.S. (2026, leg.state.fl.us); OIR take-out companies page.
// Deliberately generic: no private insurer is named.
export const post: BlogPost = {
  slug: 'citizens-takeout-offer',
  datePublished: '2026-09-26',
  dateModified: '2026-12-11',
  translations: {
    en: {
      title: 'Got a Citizens Take-Out Offer? How to Compare It Before You Accept',
      metaTitle: 'Citizens Take-Out Offer? How to Compare It | M&K Agency',
      description: 'Got a Citizens take-out letter? How the 20% rule works, what happens if you miss the deadline, and a checklist to compare the offer with your Citizens policy.',
      ogAlt: 'Illustration of a Florida home with a large envelope in front, a blue mailbox and two arrows pointing in opposite directions',
      excerpt: 'A take-out letter from Citizens comes with a deadline, and doing nothing is a decision. Here is how the 20% rule works and what to compare before you accept.',
      category: 'Homeowners insurance',
      body: [
        { type: 'p', text: 'Citizens Property Insurance Corporation is Florida’s state-created insurer, meant to be the insurer of last resort. Florida law requires it to move policies back to the private market through its **Depopulation Program**, and insurers approved by the Florida Office of Insurance Regulation (OIR) can ask to "take out" Citizens policies. If one or more of them picked yours, you will get a Depopulation Packet from Citizens.' },
        { type: 'p', text: 'Don’t file it away. The packet has a deadline, and if you do nothing, Citizens decides for you. Here is how the process works and how to compare an offer with your current policy before you choose.' },

        { type: 'h2', text: 'Which letter did you get?' },
        { type: 'p', text: 'Citizens sends one of two kinds of letters, and the difference matters:' },
        { type: 'ul', items: [
          '**Policyholder Choice Offer:** your policy was selected by one or more private insurers, and you are still **eligible to stay** with Citizens if you want to.',
          '**Policyholder Depopulation Offer:** at least one offer makes you **ineligible to stay**. You can choose among the offers (or find other private coverage with your agent), but remaining with Citizens is not an option.',
        ] },
        { type: 'p', text: 'Either way, the packet lists every available offer with its estimated renewal premium next to the estimated renewal premium for your Citizens policy, and it includes coverage worksheets for each one. Those worksheets are the most useful pages in the envelope.' },

        { type: 'h2', text: 'The 20% rule, in plain English' },
        { type: 'p', text: 'For a primary residence, Florida law says that if a take-out offer’s estimated premium is **not more than 20% higher** than Citizens’ estimated renewal premium for comparable coverage, the home is **no longer eligible** for Citizens. If every offer comes in more than 20% higher, you may stay with Citizens, but only if you actively register that choice.' },
        { type: 'p', text: 'The rule comes back at renewal. After a private insurer assumes your policy, it sends you a renewal offer before the term ends. If that renewal premium is within 20% of Citizens’ premium for comparable coverage, you cannot go back to Citizens, even if you turn the renewal down. Rules for homes that are not a primary residence differ in some details, so ask your agent if the property is a second home or a rental.' },

        { type: 'h2', text: 'Where the rounds stand this winter' },
        { type: 'p', text: 'Citizens’ [Depopulation Resources page](https://www.citizensfla.com/depopulation-resources) lists **December 15, 2026** as the latest personal lines assumption date it has posted. Its [2027 Personal Lines calendar](https://www.citizensfla.com/documents/20702/107636/2027+Personal+Lines+Calendar_TOC.pdf/d7230a22-a9d5-c461-f5e3-2f8ad58b2e83?t=1784816337495) schedules the next assumption for **February 16, 2027**: packets are due to go out on **December 30, 2026**, with a policyholder choice deadline of **February 5, 2027**. The other 2027 assumption dates are April 20, June 15, August 17, October 19 and December 14, and the OIR publishes the same [2027 deadlines](https://floir.gov/docs-sf/property-casualty-libraries/take-out-companies/take-out-companies-page-docs/pra-2027-calendar.pdf?Status=Master). Calendars can change, so the date on your own letter is the one that counts. Commercial Nonresidential policies can’t choose to stay: they must accept the offer or rewrite coverage with another company.' },

        { type: 'h2', text: 'Deadlines and what happens if you do nothing' },
        { type: 'ul', items: [
          '**Register a choice by the date on your Offer Form.** You can do it online with your policy number and the registration code on the form, or your agent can submit it for you. You can follow your offers in Citizens’ myPolicy.',
          '**Silence is a choice.** If no choice is registered by the deadline, Citizens assigns your policy to the private insurer that offered the lowest estimated premium, whether or not you were eligible to stay.',
          '**Assumptions are final.** There is no longer a 30-day window to return to Citizens after an assumption.',
          '**Your current term doesn’t change.** If your policy is assumed, your existing premium and coverage stay the same until the current term expires.',
          '**Staying isn’t permanent.** If you opt to remain with Citizens, you may receive more offers later, and you must respond to each one to keep your Citizens policy. Florida law requires continued eligibility checks at renewal, and rejecting an offer does not exempt you.',
        ] },

        { type: 'h2', text: 'If the renewal offer comes in more than 20% higher' },
        { type: 'p', text: 'After an assumption, the transfer is final, and for a primary residence [Florida law](https://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=0600-0699/0627/Sections/0627.351.html) does not keep you eligible for Citizens past the end of that policy term. Citizens says that if the private insurer’s renewal premium is more than 20% above Citizens’ premium for comparable coverage, you may return to Citizens ([Citizens](https://www.citizensfla.com/-/making-the-most-of-depopulation-with-policyholder-choice)).' },
        { type: 'p', text: 'Citizens’ [September 17, 2026 agent bulletin](https://www.citizensfla.com/-/20260917-depopulation-reminder-of-process-for-risks-returning-to-citizens) describes the steps. The agent uses the declarations page from the private insurer to test the 20% rule, compares a quote against other private-market options and, if the risk qualifies, submits it as new business. The new Citizens policy must meet all underwriting requirements, including required flood insurance, and can’t take effect before your current policy expires. For policies starting on that expiration date or up to 45 days later, Citizens allows a document exception so you don’t need new inspection documents, except for a roof replaced since the old forms were completed. Keep your declarations page and past inspection reports.' },

        { type: 'h2', text: 'What to compare, line by line' },
        { type: 'p', text: 'The estimated premium is only one line. Use the coverage worksheets to compare these items side by side:' },
        { type: 'ol', items: [
          '**Dwelling limit (Coverage A).** Is it enough to rebuild your home at today’s construction costs, and does it match what your Citizens policy has now?',
          '**Hurricane deductible.** Florida law requires insurers to offer hurricane deductibles of $500 and 2%, 5% and 10% of the dwelling limit, with some exceptions for higher-value homes. Turn the percentage into dollars: on a $300,000 dwelling limit, a 2% hurricane deductible is $6,000 and a 5% deductible is $15,000 out of your pocket before the policy pays for a hurricane claim.',
          '**All-other-perils deductible** for things like fire, theft or a burst pipe.',
          '**Roof settlement.** Is roof damage paid at replacement cost, actual cash value, or on a schedule based on the roof’s age?',
          '**Water damage.** Look for limits or exclusions on non-weather water damage and on mold.',
          '**Personal property.** Replacement cost or actual cash value, and the limit.',
          '**Loss of use, liability and medical payments, ordinance or law** (toward bringing a damaged home up to current code), **other structures and screened enclosures,** and sinkhole versus catastrophic ground cover collapse coverage.',
          '**Endorsements you have today.** Make sure nothing you rely on quietly disappears in the new policy.',
        ] },
        { type: 'callout', title: 'Remember: these are estimates', text: 'Premiums in the packet are estimated renewal premiums. The final premium, and the exact coverage, are set when the policy is issued or renewed.' },

        { type: 'h2', text: 'Look beyond the premium' },
        { type: 'ul', items: [
          '**Check the company.** OIR keeps a public [take-out companies page](https://floir.gov/property-casualty/take-out-companies) listing each approved insurer, its approval date, assumption dates and consent order. OIR says it provides this so policyholders can review financial status and coverage details before deciding.',
          '**Assessment risk.** Citizens explains that its policyholders can be required to pay an assessment if Citizens runs short of money to pay claims after a major hurricane or series of storms, and that private-market policyholders can be subject to a much lower assessment.',
          '**Flood insurance.** Citizens’ [December 10, 2026 bulletin](https://www.citizensfla.com/-/20261210-flood-coverage-required-for-policies-with-wind-coverage) says that from January 1, 2027 Florida law requires its policies with wind coverage (except condominium unit-owner and tenant contents policies) to secure and maintain flood coverage, and that a renewing policy without proof is set to nonrenew ([here is what that means](/en/blog/citizens-flood-insurance-requirement-2027)). Citizens has noted that private insurers are not required to request flood insurance for eligibility, so compare the Citizens premium plus a flood policy against the private offer. Don’t drop flood coverage just because a new policy doesn’t require it. In South Miami-Dade, [flood coverage](/en/flood-insurance-homestead-fl) is worth keeping.',
        ] },

        { type: 'h2', text: 'How M&K Agency can help' },
        { type: 'p', text: 'Bring your Depopulation Packet and your current declarations page to our office at 33550 S Dixie Hwy, Suite 102, Florida City, or call (305) 859-3953. A licensed agent will go through the coverage worksheets with you in English, Spanish or Russian and explain the trade-offs in dollars, before your deadline. We are open Monday through Friday, 9 to 6, and Saturdays by appointment. You can also review your [homeowners insurance options](/en/homeowners-insurance-florida-city) or [request a quote](/en/quote).' },
        { type: 'p', text: 'Coverage depends on the terms, limits and exclusions of each policy. Talk with a licensed agent before you accept or decline an offer.' },
      ],
      faq: [
        { q: 'Can I say no to a Citizens take-out offer?', a: 'Only if you are eligible to stay, meaning every offer’s estimated premium is more than 20% above Citizens’ estimated renewal premium for comparable coverage. Even then you must register your choice by the deadline; otherwise your policy goes to the lowest-premium offer.' },
        { q: 'Can I return to Citizens after my policy is assumed?', a: 'Not right away. The old 30-day post-assumption return period no longer exists. At the new insurer’s renewal, the 20% rule is applied again.' },
        { q: 'Does my premium change the day my policy is assumed?', a: 'No. Citizens says your current premium and coverage stay the same until your policy term expires; the new insurer then offers a renewal.' },
      ],
      sources: [
        { label: 'Citizens Property Insurance Corporation: Personal Lines Depopulation Program', url: 'https://www.citizensfla.com/depoppl' },
        { label: 'Citizens: Depopulation overview (assessments, coverage worksheets)', url: 'https://www.citizensfla.com/depopulation' },
        { label: 'Citizens: Making the Most of Depopulation with Policyholder Choice', url: 'https://www.citizensfla.com/-/making-the-most-of-depopulation-with-policyholder-choice' },
        { label: 'Citizens: New Flood Requirements Begin January 1', url: 'https://www.citizensfla.com/-/new-flood-requirements-begin-january-1' },
        { label: 'Florida Office of Insurance Regulation: Take-Out Companies', url: 'https://floir.gov/property-casualty/take-out-companies' },
        { label: 'Florida Statutes s. 627.351 (2026), paragraphs (6)(c)5. and (6)(ii)', url: 'https://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=0600-0699/0627/Sections/0627.351.html' },
        { label: 'Florida Statutes s. 627.701 (2026), hurricane deductible options', url: 'https://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=0600-0699/0627/Sections/0627.701.html' },
        { label: 'Citizens: Depopulation Resources (offers by assumption date, letters)', url: 'https://www.citizensfla.com/depopulation-resources' },
        { label: 'Citizens: Depopulation: Reminder of Process for Risks Returning to Citizens (Sept. 17, 2026)', url: 'https://www.citizensfla.com/-/20260917-depopulation-reminder-of-process-for-risks-returning-to-citizens' },
        { label: 'Citizens: 2027 Personal Lines Depopulation Calendar', url: 'https://www.citizensfla.com/documents/20702/107636/2027+Personal+Lines+Calendar_TOC.pdf/d7230a22-a9d5-c461-f5e3-2f8ad58b2e83?t=1784816337495' },
        { label: 'Florida OIR: Personal Residential Assumption Deadlines for 2027', url: 'https://floir.gov/docs-sf/property-casualty-libraries/take-out-companies/take-out-companies-page-docs/pra-2027-calendar.pdf?Status=Master' },
        { label: 'Citizens: Flood Coverage Required for Policies With Wind Coverage (Dec. 10, 2026)', url: 'https://www.citizensfla.com/-/20261210-flood-coverage-required-for-policies-with-wind-coverage' },
      ],
    },
    es: {
      title: '¿Recibió una oferta de take-out de Citizens? Cómo compararla antes de aceptar',
      metaTitle: 'Oferta de take-out de Citizens: cómo compararla | M&K Agency',
      description: '¿Le llegó una carta de take-out de Citizens? La regla del 20%, qué pasa si no responde a tiempo y cómo comparar la oferta con su póliza actual.',
      ogAlt: 'Ilustración de una casa en Florida con un sobre grande al frente, un buzón azul y dos flechas en direcciones opuestas',
      excerpt: 'Una carta de take-out de Citizens tiene una fecha límite, y no hacer nada también es una decisión. Así funciona la regla del 20% y qué comparar antes de aceptar.',
      category: 'Seguro de casa',
      body: [
        { type: 'p', text: 'Citizens Property Insurance Corporation es la aseguradora creada por el estado de Florida, pensada como la aseguradora de último recurso. La ley de Florida le exige devolver pólizas al mercado privado mediante su **Programa de Despoblación** (Depopulation Program), y las aseguradoras aprobadas por la Oficina de Regulación de Seguros de Florida (OIR) pueden pedir "retirar" (take out) pólizas de Citizens. Si una o más eligieron la suya, recibirá un Paquete de Despoblación de Citizens.' },
        { type: 'p', text: 'No lo archive. El paquete tiene una fecha límite, y si no hace nada, Citizens decide por usted. Así funciona el proceso y cómo comparar una oferta con su póliza actual antes de elegir.' },

        { type: 'h2', text: '¿Qué carta recibió?' },
        { type: 'p', text: 'Citizens envía uno de dos tipos de cartas, y la diferencia importa:' },
        { type: 'ul', items: [
          '**Oferta de Elección del Asegurado (Policyholder Choice Offer):** su póliza fue seleccionada por una o más aseguradoras privadas, y usted aún es **elegible para quedarse** en Citizens si lo desea.',
          '**Oferta de Despoblación del Asegurado (Policyholder Depopulation Offer):** al menos una oferta hace que usted **no sea elegible para quedarse**. Puede elegir entre las ofertas (o buscar otra cobertura privada con su agente), pero quedarse en Citizens no es una opción.',
        ] },
        { type: 'p', text: 'En ambos casos, el paquete enumera cada oferta disponible con su prima estimada de renovación junto a la prima estimada de renovación de su póliza de Citizens, e incluye hojas de comparación de cobertura de cada una. Esas hojas son las páginas más útiles del sobre.' },

        { type: 'h2', text: 'La regla del 20%, en lenguaje simple' },
        { type: 'p', text: 'Para una residencia principal, la ley de Florida dice que si la prima estimada de una oferta de take-out **no supera en más del 20%** la prima estimada de renovación de Citizens por una cobertura comparable, la vivienda **ya no es elegible** para Citizens. Si todas las ofertas superan ese 20%, puede quedarse en Citizens, pero solo si registra activamente esa elección.' },
        { type: 'p', text: 'La regla vuelve a aplicarse en la renovación. Después de que una aseguradora privada asuma su póliza, le enviará una oferta de renovación antes de que termine el plazo. Si esa prima de renovación está dentro del 20% de la prima de Citizens por una cobertura comparable, no podrá volver a Citizens, aunque rechace la renovación. Las reglas para viviendas que no son residencia principal difieren en algunos detalles; pregunte a su agente si la propiedad es una segunda vivienda o un alquiler.' },

        { type: 'h2', text: 'En qué punto están las rondas este invierno' },
        { type: 'p', text: 'La [página de recursos de despoblación](https://www.citizensfla.com/depopulation-resources) de Citizens muestra el **15 de diciembre de 2026** como la última fecha de asunción de líneas personales publicada. Su [calendario 2027 de líneas personales](https://www.citizensfla.com/documents/20702/107636/2027+Personal+Lines+Calendar_TOC.pdf/d7230a22-a9d5-c461-f5e3-2f8ad58b2e83?t=1784816337495) fija la siguiente asunción para el **16 de febrero de 2027**: los paquetes deben salir el **30 de diciembre de 2026**, con fecha límite de elección el **5 de febrero de 2027**. Las demás de 2027 son el 20 de abril, el 15 de junio, el 17 de agosto, el 19 de octubre y el 14 de diciembre (la OIR publica los mismos [plazos de 2027](https://floir.gov/docs-sf/property-casualty-libraries/take-out-companies/take-out-companies-page-docs/pra-2027-calendar.pdf?Status=Master)). Los calendarios pueden cambiar; cuenta la fecha de su carta. Las pólizas comerciales no residenciales no pueden elegir quedarse: deben aceptar la oferta o contratar con otra compañía.' },

        { type: 'h2', text: 'Fechas límite y qué pasa si no hace nada' },
        { type: 'ul', items: [
          '**Registre una elección antes de la fecha indicada en su formulario de oferta.** Puede hacerlo en línea con su número de póliza y el código de registro del formulario, o su agente puede enviarla por usted. Puede seguir sus ofertas en myPolicy de Citizens.',
          '**El silencio es una elección.** Si no se registra ninguna elección antes de la fecha límite, Citizens asigna su póliza a la aseguradora privada que ofreció la prima estimada más baja, fuera o no elegible para quedarse.',
          '**Las asunciones son definitivas.** Ya no existe el plazo de 30 días para volver a Citizens después de una asunción.',
          '**Su plazo actual no cambia.** Si su póliza es asumida, su prima y cobertura actuales se mantienen hasta que expire el plazo vigente.',
          '**Quedarse no es permanente.** Si opta por permanecer en Citizens, puede recibir más ofertas después, y debe responder a cada una para conservar su póliza de Citizens. La ley de Florida exige seguir verificando la elegibilidad en cada renovación, y rechazar una oferta no lo exime.',
        ] },

        { type: 'h2', text: 'Si la oferta de renovación sube más del 20%' },
        { type: 'p', text: 'Tras una asunción, el traspaso es definitivo y, en una residencia principal, la [ley de Florida](https://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=0600-0699/0627/Sections/0627.351.html) no la mantiene elegible para Citizens después de terminar ese plazo de la póliza. Citizens dice que si la prima de renovación de la aseguradora privada supera en más del 20% la de Citizens por una cobertura comparable, usted puede volver a Citizens ([Citizens](https://www.citizensfla.com/-/making-the-most-of-depopulation-with-policyholder-choice)).' },
        { type: 'p', text: 'El [boletín para agentes del 17 de septiembre de 2026](https://www.citizensfla.com/-/20260917-depopulation-reminder-of-process-for-risks-returning-to-citizens) describe los pasos. El agente aplica la regla del 20% con la página de declaraciones de la aseguradora privada, compara una cotización con otras opciones del mercado privado y, si el riesgo califica, lo presenta como negocio nuevo. La nueva póliza de Citizens debe cumplir todos los requisitos de suscripción, incluido el seguro de inundación obligatorio, y no puede empezar antes de que venza la actual. Si empieza en esa fecha de vencimiento o hasta 45 días después, Citizens permite una excepción de documentos para no pedir nuevas inspecciones, salvo si el techo se reemplazó después de completarse los formularios anteriores. Guarde su página de declaraciones y sus inspecciones anteriores.' },

        { type: 'h2', text: 'Qué comparar, línea por línea' },
        { type: 'p', text: 'La prima estimada es solo una línea. Use las hojas de comparación de cobertura para contrastar estos puntos lado a lado:' },
        { type: 'ol', items: [
          '**Límite de la vivienda (Cobertura A).** ¿Alcanza para reconstruir su casa a los costos de construcción de hoy, y coincide con lo que tiene ahora su póliza de Citizens?',
          '**Deducible por huracán.** La ley de Florida exige que las aseguradoras ofrezcan deducibles por huracán de $500 y de 2%, 5% y 10% del límite de la vivienda, con algunas excepciones para viviendas de alto valor. Convierta el porcentaje a dólares: con un límite de vivienda de $300,000, el 2% son $6,000 y el 5%, $15,000 de su bolsillo antes de que la póliza pague un reclamo por huracán.',
          '**Deducible por otros riesgos** para cosas como incendio, robo o una tubería rota.',
          '**Liquidación del techo.** ¿El daño al techo se paga a costo de reemplazo, valor en efectivo actual, o según una tabla basada en la edad del techo?',
          '**Daños por agua.** Busque límites o exclusiones para daños por agua no relacionados con el clima y para moho.',
          '**Propiedad personal.** Costo de reemplazo o valor en efectivo actual, y el límite.',
          '**Pérdida de uso, responsabilidad civil y pagos médicos, ordenanzas o ley** (para adecuar una casa dañada al código vigente), **otras estructuras y cerramientos de malla (screened enclosures),** y cobertura de sumideros (sinkhole) frente a colapso catastrófico del suelo.',
          '**Endosos que tiene hoy.** Asegúrese de que nada de lo que usa desaparezca silenciosamente en la nueva póliza.',
        ] },
        { type: 'callout', title: 'Recuerde: son estimados', text: 'Las primas del paquete son primas estimadas de renovación. La prima final y la cobertura exacta se fijan cuando la póliza se emite o se renueva.' },

        { type: 'h2', text: 'Mire más allá de la prima' },
        { type: 'ul', items: [
          '**Verifique la compañía.** La OIR mantiene una [página pública de compañías de take-out](https://floir.gov/property-casualty/take-out-companies) con cada aseguradora aprobada, su fecha de aprobación, fechas de asunción y orden de consentimiento. La OIR indica que la ofrece para que los asegurados puedan revisar el estado financiero y los detalles de cobertura antes de decidir.',
          '**Riesgo de recargos (assessments).** Citizens explica que sus asegurados pueden tener que pagar un recargo si Citizens se queda sin dinero para pagar reclamos después de un huracán mayor o una serie de tormentas, y que los asegurados del mercado privado pueden estar sujetos a un recargo mucho menor.',
          '**Seguro de inundación.** El [boletín de Citizens del 10 de diciembre de 2026](https://www.citizensfla.com/-/20261210-flood-coverage-required-for-policies-with-wind-coverage) dice que desde el 1 de enero de 2027 la ley de Florida exige a sus pólizas con cobertura de viento (salvo las de dueños de unidades de condominio y las de contenido para inquilinos) tener y mantener seguro de inundación, y que la póliza que renueva sin comprobante queda en no renovación ([qué significa](/es/blog/citizens-flood-insurance-requirement-2027)). Citizens ha señalado que las aseguradoras privadas no están obligadas a pedirlo para la elegibilidad: compare la prima de Citizens más una póliza de inundación con la oferta privada, y no cancele la cobertura de inundación solo porque una póliza nueva no la exige. En el sur de Miami-Dade vale la pena mantener la [cobertura de inundación](/es/flood-insurance-homestead-fl).',
        ] },

        { type: 'h2', text: 'Cómo puede ayudar M&K Agency' },
        { type: 'p', text: 'Traiga su Paquete de Despoblación y su página de declaraciones actual a nuestra oficina en 33550 S Dixie Hwy, Suite 102, Florida City, o llame al (305) 859-3953. Un agente licenciado revisará con usted las hojas de cobertura en inglés, español o ruso y le explicará las diferencias en dólares, antes de su fecha límite. Abrimos de lunes a viernes, de 9 a 6, y los sábados con cita. También puede revisar sus [opciones de seguro de vivienda](/es/homeowners-insurance-florida-city) o [pedir una cotización](/es/quote).' },
        { type: 'p', text: 'La cobertura depende de los términos, límites y exclusiones de cada póliza. Hable con un agente licenciado antes de aceptar o rechazar una oferta.' },
      ],
      faq: [
        { q: '¿Puedo decir que no a una oferta de take-out de Citizens?', a: 'Solo si es elegible para quedarse, es decir, si la prima estimada de cada oferta supera en más del 20% la prima estimada de renovación de Citizens por una cobertura comparable. Aun así debe registrar su elección antes de la fecha límite; de lo contrario su póliza va a la oferta de prima más baja.' },
        { q: '¿Puedo volver a Citizens después de que mi póliza sea asumida?', a: 'No de inmediato. El antiguo período de retorno de 30 días después de la asunción ya no existe. En la renovación con la nueva aseguradora, la regla del 20% se aplica de nuevo.' },
        { q: '¿Cambia mi prima el día en que mi póliza es asumida?', a: 'No. Citizens indica que su prima y cobertura actuales se mantienen hasta que expire el plazo de su póliza; luego la nueva aseguradora ofrece una renovación.' },
      ],
      sources: [
        { label: 'Citizens Property Insurance Corporation: Programa de Despoblación de Líneas Personales', url: 'https://www.citizensfla.com/depoppl' },
        { label: 'Citizens: resumen de despoblación (recargos, hojas de cobertura)', url: 'https://www.citizensfla.com/depopulation' },
        { label: 'Citizens: Cómo aprovechar la despoblación con Policyholder Choice', url: 'https://www.citizensfla.com/-/making-the-most-of-depopulation-with-policyholder-choice' },
        { label: 'Citizens: Nuevos requisitos de inundación desde el 1 de enero', url: 'https://www.citizensfla.com/-/new-flood-requirements-begin-january-1' },
        { label: 'Oficina de Regulación de Seguros de Florida: compañías de take-out', url: 'https://floir.gov/property-casualty/take-out-companies' },
        { label: 'Estatutos de Florida s. 627.351 (2026), apartados (6)(c)5. y (6)(ii)', url: 'https://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=0600-0699/0627/Sections/0627.351.html' },
        { label: 'Estatutos de Florida s. 627.701 (2026), opciones de deducible por huracán', url: 'https://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=0600-0699/0627/Sections/0627.701.html' },
        { label: 'Citizens: recursos de despoblación (ofertas por fecha de asunción y cartas, en inglés)', url: 'https://www.citizensfla.com/depopulation-resources' },
        { label: 'Citizens: Depopulation: Reminder of Process for Risks Returning to Citizens (17 sept. 2026, en inglés)', url: 'https://www.citizensfla.com/-/20260917-depopulation-reminder-of-process-for-risks-returning-to-citizens' },
        { label: 'Citizens: calendario de despoblación de líneas personales 2027 (en inglés)', url: 'https://www.citizensfla.com/documents/20702/107636/2027+Personal+Lines+Calendar_TOC.pdf/d7230a22-a9d5-c461-f5e3-2f8ad58b2e83?t=1784816337495' },
        { label: 'OIR de Florida: plazos de asunción residencial personal 2027 (en inglés)', url: 'https://floir.gov/docs-sf/property-casualty-libraries/take-out-companies/take-out-companies-page-docs/pra-2027-calendar.pdf?Status=Master' },
        { label: 'Citizens: seguro de inundación obligatorio en pólizas con cobertura de viento (10 dic. 2026, en inglés)', url: 'https://www.citizensfla.com/-/20261210-flood-coverage-required-for-policies-with-wind-coverage' },
      ],
    },
    ru: {
      title: 'Получили предложение take-out от Citizens? Как сравнить его до принятия',
      metaTitle: 'Предложение take-out от Citizens: как сравнить | M&K Agency',
      description: 'Получили письмо о take-out от Citizens? Как работает правило 20%, что будет, если пропустить срок, и чек-лист сравнения предложения с вашим полисом Citizens.',
      ogAlt: 'Иллюстрация: дом во Флориде с большим конвертом впереди, синий почтовый ящик и две стрелки в противоположных направлениях',
      excerpt: 'У письма Citizens о take-out есть дедлайн, и бездействие — тоже решение. Вот как работает правило 20% и что сравнить перед принятием предложения.',
      category: 'Страхование дома',
      body: [
        { type: 'p', text: 'Citizens Property Insurance Corporation — страховщик, созданный штатом Флорида как страховщик последней инстанции. Закон Флориды обязывает его возвращать полисы на частный рынок через **Программу депопуляции** (Depopulation Program), а страховщики, одобренные Управлением страхового регулирования Флориды (OIR), могут запрашивать «вывод» (take out) полисов Citizens. Если один или несколько из них выбрали ваш полис, вы получите от Citizens пакет депопуляции (Depopulation Packet).' },
        { type: 'p', text: 'Не откладывайте его в сторону. У пакета есть дедлайн, и если вы ничего не сделаете, Citizens решит за вас. Вот как устроен процесс и как сравнить предложение с вашим текущим полисом до выбора.' },

        { type: 'h2', text: 'Какое письмо вы получили?' },
        { type: 'p', text: 'Citizens присылает письма двух видов, и разница важна:' },
        { type: 'ul', items: [
          '**Policyholder Choice Offer:** ваш полис выбрал один или несколько частных страховщиков, и вы по-прежнему **имеете право остаться** в Citizens, если хотите.',
          '**Policyholder Depopulation Offer:** как минимум одно предложение делает вас **не имеющим права остаться**. Вы можете выбрать среди предложений (или найти другое частное покрытие через своего агента), но остаться в Citizens нельзя.',
        ] },
        { type: 'p', text: 'В любом случае в пакете перечислены все доступные предложения с их оценочной премией продления рядом с оценочной премией продления вашего полиса Citizens, а также таблицы сравнения покрытий по каждому предложению. Эти таблицы — самые полезные страницы в конверте.' },

        { type: 'h2', text: 'Правило 20% простыми словами' },
        { type: 'p', text: 'Для основного жилья закон Флориды гласит: если оценочная премия предложения take-out **не более чем на 20% выше** оценочной премии продления Citizens за сравнимое покрытие, дом **больше не имеет права** оставаться в Citizens. Если все предложения выше более чем на 20%, остаться в Citizens можно, но только если вы активно зарегистрируете этот выбор.' },
        { type: 'p', text: 'Правило возвращается при продлении. После того как частный страховщик примет ваш полис, он пришлёт предложение продления до окончания срока. Если премия продления в пределах 20% от премии Citizens за сравнимое покрытие, вернуться в Citizens нельзя, даже если вы откажетесь от продления. Для жилья, не являющегося основным, правила в некоторых деталях отличаются — спросите агента, если это второй дом или объект аренды.' },

        { type: 'h2', text: 'Где сейчас находятся раунды' },
        { type: 'p', text: 'На [странице ресурсов по депопуляции](https://www.citizensfla.com/depopulation-resources) Citizens последней опубликованной датой перехода по личным линиям указано **15 декабря 2026 года**. По [календарю Citizens на 2027 год](https://www.citizensfla.com/documents/20702/107636/2027+Personal+Lines+Calendar_TOC.pdf/d7230a22-a9d5-c461-f5e3-2f8ad58b2e83?t=1784816337495) следующий переход запланирован на **16 февраля 2027 года**: пакеты должны уйти **30 декабря 2026 года**, срок выбора для этого раунда — **5 февраля 2027 года**. Остальные даты переходов в 2027 году — 20 апреля, 15 июня, 17 августа, 19 октября и 14 декабря; те же [сроки на 2027 год](https://floir.gov/docs-sf/property-casualty-libraries/take-out-companies/take-out-companies-page-docs/pra-2027-calendar.pdf?Status=Master) публикует OIR. Календари могут меняться, так что решает дата в вашем письме. Коммерческие нежилые полисы остаться в Citizens не могут: нужно принять предложение или оформить покрытие в другой компании.' },

        { type: 'h2', text: 'Сроки и что будет, если ничего не делать' },
        { type: 'ul', items: [
          '**Зарегистрируйте выбор до даты на вашем бланке предложения.** Это можно сделать онлайн по номеру полиса и регистрационному коду из бланка, или ваш агент может отправить выбор за вас. Следить за предложениями можно в myPolicy на сайте Citizens.',
          '**Молчание — это выбор.** Если выбор не зарегистрирован к дедлайну, Citizens назначает ваш полис частному страховщику, предложившему самую низкую оценочную премию, — независимо от того, имели ли вы право остаться.',
          '**Переход окончателен.** 30-дневного окна для возврата в Citizens после перехода больше не существует.',
          '**Текущий срок не меняется.** Если полис переходит, ваши текущие премия и покрытие сохраняются до конца действующего срока.',
          '**Остаться — не навсегда.** Если вы решите остаться в Citizens, позже могут прийти новые предложения, и на каждое нужно отвечать, чтобы сохранить полис Citizens. Закон Флориды требует продолжать проверять право на Citizens при каждом продлении, и отказ от предложения от этого не освобождает.',
        ] },

        { type: 'h2', text: 'Если предложение о продлении выше больше чем на 20%' },
        { type: 'p', text: 'После перехода полиса передача окончательна, и для основного жилья [закон Флориды](https://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=0600-0699/0627/Sections/0627.351.html) не сохраняет за вами право на Citizens после окончания этого срока полиса. Citizens пишет: если премия продления у частного страховщика больше чем на 20% выше премии Citizens за сравнимое покрытие, вы можете вернуться в Citizens ([Citizens](https://www.citizensfla.com/-/making-the-most-of-depopulation-with-policyholder-choice)).' },
        { type: 'p', text: 'Шаги описаны в [бюллетене Citizens для агентов от 17 сентября 2026 года](https://www.citizensfla.com/-/20260917-depopulation-reminder-of-process-for-risks-returning-to-citizens). Агент по странице деклараций частного страховщика проверяет правило 20%, сравнивает расчёт с другими предложениями частного рынка и, если риск подходит, подаёт его как новый бизнес. Новый полис Citizens должен соответствовать всем требованиям андеррайтинга, включая обязательное страхование от наводнения, и не может начаться раньше окончания текущего полиса. Для полисов, начинающихся в день окончания или до 45 дней после, Citizens допускает исключение по документам: новые инспекции не нужны, кроме случая, когда крышу заменили после оформления прежних форм. Сохраните страницу деклараций и прежние отчёты об инспекциях.' },

        { type: 'h2', text: 'Что сравнивать, строка за строкой' },
        { type: 'p', text: 'Оценочная премия — только одна строка. Сравнивайте по таблицам покрытий следующие пункты рядом друг с другом:' },
        { type: 'ol', items: [
          '**Лимит жилья (Coverage A).** Хватит ли его, чтобы отстроить дом по сегодняшним ценам строительства, и совпадает ли он с тем, что сейчас в вашем полисе Citizens?',
          '**Франшиза по урагану (hurricane deductible).** Закон Флориды обязывает страховщиков предлагать франшизы по урагану $500 и 2%, 5% и 10% от лимита жилья, с некоторыми исключениями для дорогих домов. Переведите процент в доллары: при лимите жилья $300,000 франшиза 2% — это $6,000, а 5% — $15,000 из вашего кармана до выплат по ураганному ущербу.',
          '**Франшиза по прочим рискам** — пожар, кража, прорванная труба.',
          '**Расчёт по крыше.** Ущерб крыше оплачивается по восстановительной стоимости, по фактической стоимости с учётом износа или по шкале в зависимости от возраста крыши?',
          '**Ущерб от воды.** Ищите лимиты или исключения по воде не от погоды и по плесени.',
          '**Личное имущество.** Восстановительная или фактическая стоимость, и лимит.',
          '**Потеря использования (loss of use), ответственность и медицинские выплаты, «постановление или закон» (ordinance or law, доплата за приведение дома к текущим нормам), прочие строения и сетчатые веранды (screened enclosures),** а также покрытие провалов грунта (sinkhole) против катастрофического обрушения грунта.',
          '**Дополнения (endorsements), которые у вас есть сейчас.** Убедитесь, что ничего из того, на что вы полагаетесь, тихо не исчезнет в новом полисе.',
        ] },
        { type: 'callout', title: 'Помните: это оценки', text: 'Премии в пакете — оценочные премии продления. Итоговая премия и точное покрытие определяются при выпуске или продлении полиса.' },

        { type: 'h2', text: 'Смотрите дальше премии' },
        { type: 'ul', items: [
          '**Проверьте компанию.** OIR ведёт публичную [страницу компаний take-out](https://floir.gov/property-casualty/take-out-companies) со списком одобренных страховщиков, датами одобрения, датами переходов и приказами о согласии. OIR поясняет, что публикует её, чтобы страхователи могли проверить финансовое состояние и детали покрытия до решения.',
          '**Риск доначислений (assessments).** Citizens объясняет: его страхователи могут быть обязаны заплатить доначисление, если Citizens не хватит денег на выплаты после крупного урагана или серии штормов, а страхователи частного рынка могут подлежать гораздо меньшему доначислению.',
          '**Страхование от наводнения.** В [бюллетене Citizens от 10 декабря 2026 года](https://www.citizensfla.com/-/20261210-flood-coverage-required-for-policies-with-wind-coverage) сказано: с 1 января 2027 года закон Флориды требует, чтобы её полисы с покрытием ветра (кроме полисов владельцев кондоминиумов и полисов на имущество арендаторов) оформляли и поддерживали страхование от наводнения, а продлеваемый полис без подтверждения ставится на неподновление ([что это значит](/ru/blog/citizens-flood-insurance-requirement-2027)). Citizens отмечала, что частные страховщики не обязаны требовать страхование от наводнения для допуска, поэтому сравнивайте премию Citizens плюс полис от наводнения с частным предложением. Не бросайте покрытие от наводнения только потому, что новый полис его не требует. В южном Miami-Dade [покрытие от наводнения](/ru/flood-insurance-homestead-fl) стоит сохранить.',
        ] },

        { type: 'h2', text: 'Как M&K Agency может помочь' },
        { type: 'p', text: 'Принесите ваш пакет депопуляции и текущую страницу деклараций в наш офис: 33550 S Dixie Hwy, Suite 102, Florida City, или позвоните (305) 859-3953. Лицензированный агент пройдёт с вами таблицы покрытий на английском, испанском или русском и объяснит компромиссы в долларах — до вашего дедлайна. Мы открыты с понедельника по пятницу с 9 до 6, по субботам — по предварительной записи. Также можно посмотреть ваши [варианты страхования жилья](/ru/homeowners-insurance-florida-city) или [запросить расчёт](/ru/quote).' },
        { type: 'p', text: 'Покрытие зависит от условий, лимитов и исключений каждого полиса. Поговорите с лицензированным агентом, прежде чем принимать предложение или отказываться от него.' },
      ],
      faq: [
        { q: 'Можно ли отказаться от предложения take-out от Citizens?', a: 'Только если вы имеете право остаться, то есть оценочная премия каждого предложения более чем на 20% выше оценочной премии продления Citizens за сравнимое покрытие. Даже в этом случае выбор нужно зарегистрировать до дедлайна; иначе полис уйдёт предложению с самой низкой премией.' },
        { q: 'Можно ли вернуться в Citizens после перехода полиса?', a: 'Не сразу. Старого 30-дневного периода возврата после перехода больше нет. При продлении у нового страховщика правило 20% применяется снова.' },
        { q: 'Меняется ли премия в день перехода полиса?', a: 'Нет. Citizens говорит, что текущие премия и покрытие сохраняются до конца срока полиса; затем новый страховщик предлагает продление.' },
      ],
      sources: [
        { label: 'Citizens Property Insurance Corporation: программа депопуляции личных линий', url: 'https://www.citizensfla.com/depoppl' },
        { label: 'Citizens: обзор депопуляции (доначисления, таблицы покрытий)', url: 'https://www.citizensfla.com/depopulation' },
        { label: 'Citizens: как использовать депопуляцию с Policyholder Choice', url: 'https://www.citizensfla.com/-/making-the-most-of-depopulation-with-policyholder-choice' },
        { label: 'Citizens: новые требования по наводнению с 1 января', url: 'https://www.citizensfla.com/-/new-flood-requirements-begin-january-1' },
        { label: 'Управление страхового регулирования Флориды: компании take-out', url: 'https://floir.gov/property-casualty/take-out-companies' },
        { label: 'Статуты Флориды, s. 627.351 (2026), пункты (6)(c)5. и (6)(ii)', url: 'https://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=0600-0699/0627/Sections/0627.351.html' },
        { label: 'Статуты Флориды, s. 627.701 (2026), варианты франшизы по урагану', url: 'https://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=0600-0699/0627/Sections/0627.701.html' },
        { label: 'Citizens: ресурсы по депопуляции (предложения по датам перехода, письма, на английском)', url: 'https://www.citizensfla.com/depopulation-resources' },
        { label: 'Citizens: Depopulation: Reminder of Process for Risks Returning to Citizens (17 сентября 2026, на английском)', url: 'https://www.citizensfla.com/-/20260917-depopulation-reminder-of-process-for-risks-returning-to-citizens' },
        { label: 'Citizens: календарь депопуляции по личным линиям на 2027 год (на английском)', url: 'https://www.citizensfla.com/documents/20702/107636/2027+Personal+Lines+Calendar_TOC.pdf/d7230a22-a9d5-c461-f5e3-2f8ad58b2e83?t=1784816337495' },
        { label: 'OIR Флориды: сроки переходов по личному жилью на 2027 год (на английском)', url: 'https://floir.gov/docs-sf/property-casualty-libraries/take-out-companies/take-out-companies-page-docs/pra-2027-calendar.pdf?Status=Master' },
        { label: 'Citizens: обязательное страхование от наводнения для полисов с покрытием ветра (10 декабря 2026, на английском)', url: 'https://www.citizensfla.com/-/20261210-flood-coverage-required-for-policies-with-wind-coverage' },
      ],
    },
  },
};
