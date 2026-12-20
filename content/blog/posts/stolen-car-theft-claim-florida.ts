import type { BlogPost, PostTranslation } from '../types';

// New article 2026-12-20 (ET). Facts checked 2026-12-20 against official sources only:
// ss. 812.014, 812.062, 319.30 and 626.9743 (2026, leg.state.fl.us); FLHSMV Information Notice
// INFO 26-002 (Feb 27, 2026); Florida DFS Personal Automobile Insurance Overview, Automobile
// Insurance Toolkit and Filing an Auto Claim brochure; FDLE FCIC Public Access System.
// No private insurer is named. No premium figures.
const LEG = 'https://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=';
const S = {
  s812014: LEG + '0800-0899/0812/Sections/0812.014.html',
  s812062: LEG + '0800-0899/0812/Sections/0812.062.html',
  s31930: LEG + '0300-0399/0319/Sections/0319.30.html',
  s6269743: LEG + '0600-0699/0626/Sections/0626.9743.html',
  info: 'https://www.flhsmv.gov/pdf/bulletins/2026/info0326.pdf',
  dfs: 'https://www.myfloridacfo.com/division/consumers/understanding-insurance/personal-automobile-insurance-overview',
  toolkit:
    'https://www.myfloridacfo.com/docs-sf/consumer-services-libraries/consumerservices-documents/understanding-coverage/consumer-guides/english---automobile-insurance-toolkit.pdf',
  filing:
    'https://www.myfloridacfo.com/docs-sf/consumer-services-libraries/consumerservices-documents/understanding-coverage/consumer-guides/filing-an-auto-claim_eng.pdf',
};

const en: PostTranslation = {
  title: 'Stolen Car in Florida: What to Do and How the Insurance Claim Works',
  metaTitle: 'Stolen Car in Florida: Steps and Claim | M&K Agency',
  description:
    'Your car was stolen in Florida: who to call first, why comprehensive is the coverage that matters, and what happens to the claim and title if the car turns up.',
  excerpt:
    'A stolen car is a comprehensive claim, not a collision claim. The police report, the call to your insurer, and what Florida law says if the car is paid as a theft total loss and later recovered.',
  ogAlt:
    'Empty parking space in a Florida driveway at dusk beside a palm tree, with a police report clipboard, a car key and a blue shield nearby',
  category: 'Auto insurance',
  body: [
    {
      type: 'p',
      text: 'You walk outside in Florida City, Homestead or anywhere in South Florida and the car is gone. Two separate things have to start: a police report and, if you carry the right coverage, an insurance claim.',
    },
    {
      type: 'callout',
      title: 'Which coverage pays for a stolen car',
      text: 'Theft of your car falls under **comprehensive**, also called **other than collision** ([Florida DFS](' +
        S.dfs +
        ')). Florida’s required coverages, PIP and property damage liability, do not pay to replace your own stolen car, and neither does collision or uninsured motorist coverage. Comprehensive is optional, so check your declarations page.',
    },

    { type: 'h2', text: 'Step 1: Report the theft to police' },
    {
      type: 'p',
      text: 'Call the police as soon as you know the car is missing. Have these details ready:',
    },
    {
      type: 'ul',
      items: [
        'The **VIN**, plus the license plate number, make, model, year and color.',
        'Where and when you last saw the car, and anything unusual you noticed.',
        'Whether you still have all the keys.',
      ],
    },
    {
      type: 'p',
      text: 'Write down the **case or report number** and the name of the agency. Keep it with your claim papers. Under Florida law, theft of a motor vehicle is **grand theft**, a felony ([s. 812.014(2)(c)6.](' +
        S.s812014 +
        ')).',
    },

    { type: 'h2', text: 'Step 2: Call your insurance company and your agent' },
    {
      type: 'p',
      text: 'The Florida Department of Financial Services advises calling your insurance company and agent immediately after a loss, and warns that an insurer may deny payment if a loss is not reported in a timely manner. It also advises reading your policy to understand your duties ([DFS, Filing an Auto Claim](' +
        S.filing +
        ')). Give the adjuster the police report number and ask what documents they need.',
    },
    {
      type: 'p',
      text: 'If the car was financed or leased, most loan agreements require you to keep comprehensive and collision for the term of the loan and to list the lender as a loss payee on the policy ([DFS Automobile Insurance Toolkit](' +
        S.toolkit +
        ')). Tell the lender about the theft and ask how it handles a total loss payment.',
    },

    { type: 'h2', text: 'If the car is not found: a theft total loss' },
    {
      type: 'p',
      text: 'Florida’s title law says a motor vehicle is a **total loss** “when an insurance company pays the owner upon the theft of the motor vehicle” ([s. 319.30(3)(a)1.a.](' +
        S.s31930 +
        ')). So once the insurer pays you for a stolen car, the law treats it as a total loss.',
    },
    {
      type: 'p',
      text: 'How much is paid depends on the policy. When a policy settles first-party total losses on actual cash value, [s. 626.9743(5)](' +
        S.s6269743 +
        ') lists the methods the insurer must use, such as comparable local vehicles, a recognized used-vehicle guide or database, or dealer quotes. DFS explains that actual cash value means the cost to replace less depreciation, so a newer car can have a loan balance higher than the settlement. DFS suggests talking with your lender about gap coverage in that situation ([DFS brochure](' +
        S.filing +
        ')). See our guide on [when a car is totaled in Florida](/en/blog/when-is-a-car-totaled-florida).',
    },
    {
      type: 'p',
      text: 'The comprehensive deductible applies to the claim. The deductible you chose is on your declarations page.',
    },

    { type: 'h2', text: 'If the car is recovered' },
    {
      type: 'p',
      text: 'When a law enforcement agency recovers a vehicle that was unlawfully taken, it must notify the agency that started the stolen vehicle report within **72 hours**. That agency must then, within **7 days** after being notified, tell the registered owner, the insurer and any registered lienholder, if known, that the car was recovered ([s. 812.062](' +
        S.s812062 +
        ')). Even so, tell your insurer yourself as soon as you hear.',
    },
    { type: 'h3', text: 'Recovered before the claim is paid' },
    {
      type: 'p',
      text: 'A recovered car may come back damaged, for example with broken windows or locks or missing parts. Damage from the theft is part of the comprehensive claim. If the car was towed to a storage lot, ask the police and the insurer how and when it can be released.',
    },
    { type: 'h3', text: 'Recovered after the insurer paid for the theft' },
    {
      type: 'p',
      text: 'FLHSMV’s Information Notice INFO 26-002 (February 27, 2026) explains that once an insurance company pays the owner to replace a stolen vehicle, the vehicle is a total loss and a Florida title must be issued branded **salvage theft**. Once a title is branded, the brand carries forward for the life of the vehicle. Even if the car is later recovered substantially intact and the total loss designation no longer applies, the salvage theft brand **cannot be removed** ([FLHSMV INFO 26-002](' +
        S.info +
        ')).',
    },
    {
      type: 'p',
      text: 'The same notice says a recovered vehicle that is substantially intact and resalable can receive a **rebuilt** designation after a rebuilt inspection at an FLHSMV regional office, and once the title shows **rebuild theft**, a registration and license plate may be issued ([FLHSMV](' +
        S.info +
        ')). Ask the adjuster how the settlement handles a car recovered after payment before you take possession. For how title brands affect a used-car purchase, see our guide to [flood-damaged used cars in Florida](/en/blog/flood-damaged-used-car-florida).',
    },

    { type: 'h2', text: 'Break-ins, stolen parts and belongings' },
    {
      type: 'p',
      text: 'A break-in that leaves the car behind is still a theft or vandalism loss, and DFS lists both theft and vandalism among the causes comprehensive covers ([DFS](' +
        S.dfs +
        ')). Report it the same way.',
    },
    {
      type: 'p',
      text: 'Belongings taken from inside the car are a separate question. Ask your agent how your auto policy and any homeowners or renters policy treat personal property stolen from a vehicle. If you use your vehicle for work, also ask about tools and permanently attached equipment.',
    },

    { type: 'h2', text: 'Getting around while the claim is open' },
    {
      type: 'p',
      text: '**Rental reimbursement** is an optional coverage. It reimburses car rental costs up to the limits in your policy when a covered loss triggers the need for a rental, and the insurer is not responsible for it unless that happens. Many contracts require you to pay for the rental and then submit receipts ([DFS toolkit](' +
        S.toolkit +
        ')). Call before you rent, so you know whether you have it and what limits apply. Our guide to [rental cars and insurance in Florida](/en/blog/rental-car-insurance-florida-holidays) explains how coverage follows a rental.',
    },

    { type: 'h2', text: 'If the claim is delayed or denied' },
    {
      type: 'p',
      text: 'DFS says Florida law does not set a timeframe for an auto insurer to settle a claim, and that 30 days is normally ample time, though unavoidable delays can happen ([DFS overview](' +
        S.dfs +
        ')). If your claim is denied, the insurer must give you written notice. If you disagree with a settlement, DFS says you may be eligible for auto mediation through the department. The DFS Consumer Helpline is 1-877-MY-FL-CFO (1-877-693-5236).',
    },

    { type: 'h2', text: 'Review your coverage before anything happens' },
    {
      type: 'p',
      text: 'Look at your declarations page now: it shows whether comprehensive is listed, the deductible, and whether you have rental reimbursement. If you are not sure, [request a quote](/en/quote) or call M&K Agency at [(305) 859-3953](tel:+13058593953). You can also read [comprehensive vs. collision in Florida](/en/blog/comprehensive-vs-collision-florida), [Florida minimum car insurance requirements](/en/blog/florida-minimum-car-insurance-requirements) and [what to do after an accident in Miami-Dade](/en/auto-insurance-after-accident-miami-dade), or visit our [car insurance page for Florida City](/en/car-insurance-florida-city).',
    },
    {
      type: 'callout',
      title: 'Talk with a licensed agent',
      text: 'Coverage depends on your policy terms, limits and exclusions. This article is general information, not legal advice. A licensed agent can review your policy and explain your options.',
    },
  ],
  faq: [
    {
      q: 'Does liability insurance cover a stolen car in Florida?',
      a: 'No. Florida’s required PIP and property damage liability coverages do not replace your own stolen car. Theft of your car is covered by comprehensive (other than collision), which is optional.',
    },
    {
      q: 'Why should I get a police report number?',
      a: 'The police report documents the theft. Keep the case number with your claim papers, and call your insurer and agent promptly, because DFS warns a claim may be denied if a loss is not reported in a timely manner.',
    },
    {
      q: 'My stolen car was found after the insurer paid me. Can the salvage theft brand be removed?',
      a: 'No. FLHSMV says the salvage theft brand stays for the life of the vehicle, even if the car is recovered substantially intact. It may receive a rebuilt designation after a rebuilt inspection.',
    },
    {
      q: 'Will insurance pay for a rental car while my stolen car is missing?',
      a: 'Only if your policy includes rental reimbursement and the theft is a covered loss. It pays up to the limits shown on your policy, so call your insurer or agent before renting.',
    },
  ],
  sources: [
    { label: 'Florida Statutes s. 812.014 (2026): Theft, including theft of a motor vehicle', url: S.s812014 },
    { label: 'Florida Statutes s. 812.062 (2026): Notice to owner and insurer when a stolen vehicle is recovered', url: S.s812062 },
    { label: 'Florida Statutes s. 319.30 (2026): Total loss and salvage titles', url: S.s31930 },
    { label: 'Florida Statutes s. 626.9743 (2026): Claim settlement practices for motor vehicle insurance', url: S.s6269743 },
    { label: 'FLHSMV Information Notice INFO 26-002 (Feb. 27, 2026): Titles branded salvage or salvage theft', url: S.info },
    { label: 'Florida DFS: Personal Automobile Insurance Overview', url: S.dfs },
    { label: 'Florida DFS: Automobile Insurance Toolkit', url: S.toolkit },
    { label: 'Florida DFS: Filing an Auto Claim (July 2024)', url: S.filing },
  ],
};

const es: PostTranslation = {
  title: 'Carro robado en Florida: qué hacer y cómo funciona el reclamo al seguro',
  metaTitle: 'Carro robado en Florida: pasos y reclamo | M&K Agency',
  description:
    'Le robaron el carro en Florida: a quién llamar primero, por qué la cobertura amplia es la que importa y qué pasa con el reclamo y el título si el carro aparece.',
  excerpt:
    'El robo del carro es un reclamo de cobertura amplia, no de colisión. El reporte policial, la llamada a su aseguradora y lo que dice la ley de Florida si el carro se paga como pérdida total por robo y luego aparece.',
  ogAlt:
    'Espacio vacío en la entrada de una casa en Florida al anochecer junto a una palmera, con un portapapeles de reporte policial, una llave de carro y un escudo azul cerca',
  category: 'Seguro de auto',
  body: [
    {
      type: 'p',
      text: 'Sale de su casa en Florida City, Homestead o el sur de Florida y el carro ya no está. Hay que iniciar dos cosas distintas: un reporte policial y, si tiene la cobertura adecuada, un reclamo al seguro.',
    },
    {
      type: 'callout',
      title: 'Qué cobertura paga un carro robado',
      text: 'El robo de su carro corresponde a la **cobertura amplia** (comprehensive) ([DFS de Florida](' +
        S.dfs +
        ')). Las coberturas que exige Florida, PIP y responsabilidad por daños a la propiedad, no pagan para reponer su propio carro robado, y tampoco lo hacen la colisión ni la cobertura de motorista no asegurado. La cobertura amplia es opcional, así que revise su página de declaraciones.',
    },

    { type: 'h2', text: 'Paso 1: Reporte el robo a la policía' },
    {
      type: 'p',
      text: 'Llame a la policía en cuanto sepa que falta el carro. Tenga a mano:',
    },
    {
      type: 'ul',
      items: [
        'El **VIN** (número de identificación del vehículo), además del número de placa, la marca, el modelo, el año y el color.',
        'Dónde y cuándo lo vio por última vez.',
        'Si todavía tiene todas las llaves.',
      ],
    },
    {
      type: 'p',
      text: 'Anote el **número de caso o de reporte** y el nombre de la agencia, y guárdelo con los papeles del reclamo. Según la ley de Florida, el robo de un vehículo motorizado es **hurto mayor** (grand theft), un delito grave ([s. 812.014(2)(c)6.](' +
        S.s812014 +
        ')).',
    },

    { type: 'h2', text: 'Paso 2: Llame a su aseguradora y a su agente' },
    {
      type: 'p',
      text: 'El Departamento de Servicios Financieros de Florida recomienda llamar de inmediato a su aseguradora y a su agente tras una pérdida, y advierte que la aseguradora puede negar el pago si la pérdida no se reporta a tiempo. También aconseja leer su póliza ([DFS, Cómo presentar un reclamo de auto](' +
        S.filing +
        ')). Dé al ajustador el número del reporte policial.',
    },
    {
      type: 'p',
      text: 'Si el carro está financiado o arrendado (lease), la mayoría de los contratos de préstamo exigen mantener la cobertura amplia y la de colisión durante el plazo del préstamo e incluir al prestamista como beneficiario por pérdida (loss payee) en la póliza ([Guía de seguro de auto del DFS](' +
        S.toolkit +
        ')). Avísele del robo.',
    },

    { type: 'h2', text: 'Si el carro no aparece: pérdida total por robo' },
    {
      type: 'p',
      text: 'La ley de títulos de Florida dice que un vehículo es **pérdida total** “cuando una aseguradora le paga al dueño por el robo del vehículo” ([s. 319.30(3)(a)1.a.](' +
        S.s31930 +
        ')). ',
    },
    {
      type: 'p',
      text: 'Cuando la póliza liquida las pérdidas totales propias según el valor real en efectivo, la [s. 626.9743(5)](' +
        S.s6269743 +
        ') enumera los métodos que debe usar la aseguradora, como vehículos comparables locales, una guía o base de datos reconocida de usados, o cotizaciones de concesionarios. El valor real en efectivo es el costo de reposición menos la depreciación, así que un carro más nuevo puede deber más de lo que paga el seguro; en ese caso, el DFS sugiere hablar con su prestamista sobre la cobertura gap ([folleto del DFS](' +
        S.filing +
        ')). Vea nuestra guía sobre [cuándo se considera pérdida total un carro en Florida](/es/blog/when-is-a-car-totaled-florida).',
    },
    {
      type: 'p',
      text: 'Al reclamo se le aplica el deducible de la cobertura amplia, que aparece en su página de declaraciones.',
    },

    { type: 'h2', text: 'Si el carro aparece' },
    {
      type: 'p',
      text: 'Cuando una agencia policial recupera un vehículo sustraído ilegalmente, debe avisar en un plazo de **72 horas** a la agencia que inició el reporte de vehículo robado. Luego, dentro de **7 días**, esa agencia debe informar de la recuperación al dueño registrado, a la aseguradora y a cualquier acreedor prendario registrado, si los conoce ([s. 812.062](' +
        S.s812062 +
        ')). Aun así, avise usted a su aseguradora en cuanto se entere.',
    },
    { type: 'h3', text: 'Si aparece antes de que se pague el reclamo' },
    {
      type: 'p',
      text: 'Un carro recuperado puede aparecer dañado, por ejemplo con ventanas o cerraduras rotas o con piezas faltantes. Los daños causados por el robo forman parte del reclamo de cobertura amplia. Si lo remolcaron a un lote de almacenamiento, pregunte a la policía y a la aseguradora cuándo puede retirarlo.',
    },
    { type: 'h3', text: 'Si aparece después de que la aseguradora pagó el robo' },
    {
      type: 'p',
      text: 'El Aviso Informativo INFO 26-002 de FLHSMV (27 de febrero de 2026) explica que, cuando una aseguradora le paga al dueño para reponer un vehículo robado, el vehículo es pérdida total y debe emitirse un título de Florida marcado como **salvage theft** (salvamento por robo). Aunque el carro aparezca después prácticamente intacto y la designación de pérdida total ya no aplique, la marca salvage theft **no se puede quitar** ([FLHSMV INFO 26-002](' +
        S.info +
        ')).',
    },
    {
      type: 'p',
      text: 'Según el mismo aviso, un vehículo recuperado prácticamente intacto y revendible puede recibir la designación de **reconstruido** (rebuilt) tras una inspección en una oficina regional de FLHSMV; cuando el título muestre **rebuild theft**, se le puede emitir registro y placa ([FLHSMV](' +
        S.info +
        ')). Pregunte al ajustador cómo trata el acuerdo un carro recuperado después del pago. Vea también nuestra guía sobre [carros usados dañados por inundación en Florida](/es/blog/flood-damaged-used-car-florida).',
    },

    { type: 'h2', text: 'Robos dentro del carro, piezas robadas y pertenencias' },
    {
      type: 'p',
      text: 'Un robo dentro del carro, aunque lo dejen, sigue siendo una pérdida por robo o vandalismo, y el DFS incluye tanto el robo como el vandalismo entre las causas que cubre la cobertura amplia ([DFS](' +
        S.dfs +
        ')). Repórtelo de la misma manera.',
    },
    {
      type: 'p',
      text: 'Las pertenencias robadas de dentro del carro son una cuestión aparte. Pregunte a su agente cómo las tratan su póliza de auto y su póliza de propietario o inquilino. Si lo usa para trabajar, pregunte también por herramientas y equipo instalado.',
    },

    { type: 'h2', text: 'Cómo movilizarse mientras el reclamo está abierto' },
    {
      type: 'p',
      text: 'El **reembolso de alquiler** (rental reimbursement) es una cobertura opcional. Reembolsa el alquiler de un carro hasta los límites de su póliza cuando una pérdida cubierta lo hace necesario; si eso no ocurre, la aseguradora no está obligada a pagarlo. Muchos contratos exigen pagar el alquiler y luego presentar los recibos ([guía del DFS](' +
        S.toolkit +
        ')). Llame antes de alquilar para saber si la tiene y qué límites aplican. Vea nuestra guía sobre [carros alquilados y seguro en Florida](/es/blog/rental-car-insurance-florida-holidays).',
    },

    { type: 'h2', text: 'Si el reclamo se retrasa o lo niegan' },
    {
      type: 'p',
      text: 'El DFS indica que la ley de Florida no fija un plazo para liquidar un reclamo de auto, y que 30 días normalmente basta, aunque puede haber retrasos inevitables ([resumen del DFS](' +
        S.dfs +
        ')). Si le niegan el reclamo, la aseguradora debe darle un aviso por escrito. Si no está de acuerdo con la liquidación, el DFS dice que podría ser elegible para una mediación de auto a través del departamento. La línea de ayuda al consumidor del DFS es 1-877-MY-FL-CFO (1-877-693-5236).',
    },

    { type: 'h2', text: 'Revise su cobertura antes de que pase algo' },
    {
      type: 'p',
      text: 'Revise hoy su página de declaraciones: muestra si tiene cobertura amplia, el deducible y el reembolso de alquiler. Si no está seguro, [pida una cotización](/es/quote) o llame a M&K Agency al [(305) 859-3953](tel:+13058593953). Lea también [cobertura amplia vs. colisión en Florida](/es/blog/comprehensive-vs-collision-florida), [los requisitos mínimos del seguro de auto en Florida](/es/blog/florida-minimum-car-insurance-requirements) y [qué hacer después de un accidente en Miami-Dade](/es/auto-insurance-after-accident-miami-dade), o visitar nuestra [página de seguro de auto en Florida City](/es/car-insurance-florida-city).',
    },
    {
      type: 'callout',
      title: 'Hable con un agente con licencia',
      text: 'La cobertura depende de los términos, límites y exclusiones de su póliza. Este artículo es información general, no asesoría legal. Un agente con licencia puede revisar su póliza y explicarle sus opciones.',
    },
  ],
  faq: [
    {
      q: '¿El seguro de responsabilidad cubre un carro robado en Florida?',
      a: 'No. PIP y la responsabilidad por daños a la propiedad no reponen su propio carro robado. Lo cubre la cobertura amplia (comprehensive), que es opcional.',
    },
    {
      q: '¿Por qué debo obtener el número del reporte policial?',
      a: 'El reporte policial documenta el robo. Guarde el número de caso y llame pronto a su aseguradora y a su agente, porque el DFS advierte que un reclamo puede negarse si la pérdida no se reporta a tiempo.',
    },
    {
      q: 'Mi carro robado apareció después de que la aseguradora me pagó. ¿Se puede quitar la marca salvage theft?',
      a: 'No. Según FLHSMV, la marca salvage theft se mantiene toda la vida del vehículo, aunque aparezca prácticamente intacto. Puede recibir la designación de reconstruido tras una inspección.',
    },
    {
      q: '¿El seguro paga un carro alquilado mientras mi carro robado no aparece?',
      a: 'Solo si su póliza incluye reembolso de alquiler y el robo es una pérdida cubierta, hasta los límites de su póliza. Llame antes de alquilar.',
    },
  ],
  sources: [
    { label: 'Estatutos de Florida, s. 812.014 (2026): Hurto, incluido el robo de un vehículo (en inglés)', url: S.s812014 },
    { label: 'Estatutos de Florida, s. 812.062 (2026): Aviso al dueño y a la aseguradora cuando se recupera un vehículo robado (en inglés)', url: S.s812062 },
    { label: 'Estatutos de Florida, s. 319.30 (2026): Pérdida total y títulos de salvamento (en inglés)', url: S.s31930 },
    { label: 'Estatutos de Florida, s. 626.9743 (2026): Prácticas de liquidación de reclamos de seguro de vehículos (en inglés)', url: S.s6269743 },
    { label: 'FLHSMV, Aviso Informativo INFO 26-002 (27 feb. 2026): Títulos marcados salvage o salvage theft (en inglés)', url: S.info },
    { label: 'DFS de Florida: Resumen del seguro personal de automóvil (en inglés)', url: S.dfs },
    { label: 'DFS de Florida: Guía de seguro de automóvil (en inglés)', url: S.toolkit },
    { label: 'DFS de Florida: Cómo presentar un reclamo de auto (julio 2024, en inglés)', url: S.filing },
  ],
};

const ru: PostTranslation = {
  title: 'Угнали машину во Флориде: что делать и как работает страховое требование',
  metaTitle: 'Угон машины во Флориде: шаги и требование | M&K Agency',
  description:
    'У вас угнали машину во Флориде: кому звонить сначала, почему важна именно comprehensive-страховка и что происходит с требованием и титулом, если машину найдут.',
  excerpt:
    'Угон машины — это требование по comprehensive, а не по collision. Заявление в полицию, звонок страховщику и что говорит закон Флориды, если за угнанную машину выплатили как за полную гибель, а потом её нашли.',
  ogAlt:
    'Пустое место на подъездной дорожке у дома во Флориде в сумерках рядом с пальмой, неподалёку планшет с полицейским протоколом, ключ от машины и синий щит',
  category: 'Автострахование',
  body: [
    {
      type: 'p',
      text: 'Вы выходите из дома во Florida City, Homestead или в любом другом месте Южной Флориды — а машины нет. Нужно запустить два отдельных процесса: заявление в полицию и, если у вас есть нужное покрытие, страховое требование.',
    },
    {
      type: 'callout',
      title: 'Какое покрытие платит за угнанную машину',
      text: 'Угон вашей машины относится к покрытию **comprehensive** (также называется **other than collision**, то есть «иное, чем столкновение») ([Департамент финансовых услуг Флориды, DFS](' +
        S.dfs +
        ')). Обязательные во Флориде покрытия PIP и ответственность за ущерб имуществу не оплачивают замену вашей собственной угнанной машины, как и collision или покрытие от незастрахованных водителей. Comprehensive — добровольное покрытие, поэтому проверьте свою declarations page (страницу деклараций полиса).',
    },

    { type: 'h2', text: 'Шаг 1. Заявите об угоне в полицию' },
    {
      type: 'p',
      text: 'Позвоните в полицию, как только поймёте, что машины нет. Подготовьте такие сведения:',
    },
    {
      type: 'ul',
      items: [
        '**VIN** (идентификационный номер автомобиля), а также номерной знак, марку, модель, год выпуска и цвет.',
        'Где и когда вы в последний раз видели машину и что необычного заметили.',
        'Все ли ключи остались у вас.',
      ],
    },
    {
      type: 'p',
      text: 'Запишите **номер дела или заявления** и название ведомства и храните его вместе с документами по требованию. По закону Флориды кража автомобиля — это **grand theft** (крупная кража), уголовное преступление категории felony ([ст. 812.014(2)(c)6.](' +
        S.s812014 +
        ')).',
    },

    { type: 'h2', text: 'Шаг 2. Позвоните страховщику и своему агенту' },
    {
      type: 'p',
      text: 'Департамент финансовых услуг Флориды советует после убытка сразу позвонить в страховую компанию и своему агенту за инструкциями и предупреждает, что страховщик может отказать в выплате, если об убытке не сообщили своевременно. Он также советует прочитать полис, чтобы понимать свои обязанности ([DFS, подача автотребования](' +
        S.filing +
        ')). Сообщите аджастеру номер полицейского заявления и спросите, какие документы нужны.',
    },
    {
      type: 'p',
      text: 'Если машина куплена в кредит или взята в лизинг, большинство кредитных договоров требуют сохранять comprehensive и collision на весь срок кредита и указывать кредитора в полисе как получателя выплаты при убытке (loss payee) ([справочник DFS по автострахованию](' +
        S.toolkit +
        ')). Сообщите кредитору об угоне и спросите, как он оформляет выплату при полной гибели.',
    },

    { type: 'h2', text: 'Если машину не нашли: полная гибель из-за угона' },
    {
      type: 'p',
      text: 'Закон Флориды о титулах говорит, что автомобиль считается **полной гибелью** (total loss), «когда страховая компания платит владельцу в связи с угоном автомобиля» ([ст. 319.30(3)(a)1.a.](' +
        S.s31930 +
        ')). То есть после того как страховщик выплатил вам за угнанную машину, закон считает её полной гибелью.',
    },
    {
      type: 'p',
      text: 'Сумма выплаты зависит от полиса. Если полис урегулирует полную гибель по собственному требованию по фактической денежной стоимости (actual cash value), [ст. 626.9743(5)](' +
        S.s6269743 +
        ') перечисляет методы, которые обязан использовать страховщик, например сопоставимые автомобили на местном рынке, признанный справочник или база данных подержанных машин либо предложения дилеров. DFS поясняет, что фактическая денежная стоимость — это стоимость замены за вычетом износа, поэтому у новой машины остаток кредита может превышать выплату. В такой ситуации DFS советует обсудить с кредитором gap-покрытие ([брошюра DFS](' +
        S.filing +
        ')). См. наш гид о том, [когда машина считается полностью погибшей во Флориде](/ru/blog/when-is-a-car-totaled-florida).',
    },
    {
      type: 'p',
      text: 'К требованию применяется франшиза (deductible) по comprehensive, указанная на странице деклараций.',
    },

    { type: 'h2', text: 'Если машину нашли' },
    {
      type: 'p',
      text: 'Когда правоохранительный орган находит автомобиль, незаконно изъятый у владельца, он обязан в течение **72 часов** уведомить орган, который принял заявление об угоне. Тот, в свою очередь, в течение **7 дней** после уведомления должен сообщить о находке зарегистрированному владельцу, страховщику и любому зарегистрированному залогодержателю, если они известны ([ст. 812.062](' +
        S.s812062 +
        ')). И всё же сообщите страховщику сами, как только узнаете.',
    },
    { type: 'h3', text: 'Машину нашли до выплаты по требованию' },
    {
      type: 'p',
      text: 'Найденная машина может вернуться повреждённой, например с разбитыми стёклами или сломанными замками либо без некоторых деталей. Повреждения, причинённые при угоне, входят в требование по comprehensive. Если машину отбуксировали на штрафстоянку, спросите в полиции и у страховщика, как и когда её можно забрать.',
    },
    { type: 'h3', text: 'Машину нашли после того, как страховщик выплатил за угон' },
    {
      type: 'p',
      text: 'Информационное уведомление FLHSMV INFO 26-002 (27 февраля 2026 г.) разъясняет: когда страховая компания платит владельцу за замену угнанного автомобиля, автомобиль считается полной гибелью, и должен быть выдан титул Флориды с отметкой **salvage theft** (утиль после угона). Если титул получил отметку, она сохраняется на весь срок службы автомобиля. Даже если машину позже нашли практически целой и статус полной гибели больше не применяется, отметку salvage theft **нельзя снять** ([FLHSMV INFO 26-002](' +
        S.info +
        ')).',
    },
    {
      type: 'p',
      text: 'В том же уведомлении сказано, что найденный автомобиль, который практически цел и пригоден к перепродаже, может получить статус **rebuilt** (восстановленный) после проверки восстановленного автомобиля в региональном офисе FLHSMV, а когда в титуле появится **rebuild theft**, на автомобиль можно оформить регистрацию и номерной знак ([FLHSMV](' +
        S.info +
        ')). Прежде чем забирать машину, спросите аджастера, как урегулирование учитывает машину, найденную после выплаты. О том, как отметки в титуле влияют на покупку подержанной машины, читайте в нашем гиде о [подержанных машинах после затопления во Флориде](/ru/blog/flood-damaged-used-car-florida).',
    },

    { type: 'h2', text: 'Кража из машины, украденные детали и вещи' },
    {
      type: 'p',
      text: 'Если из машины что-то украли, но саму машину оставили, это всё равно убыток от кражи или вандализма, а DFS относит и кражу, и вандализм к случаям, которые покрывает comprehensive ([DFS](' +
        S.dfs +
        ')). Сообщайте об этом так же.',
    },
    {
      type: 'p',
      text: 'Вещи, украденные из салона, — отдельный вопрос. Спросите агента, как ваш автополис и полис страхования жилья или арендатора относятся к личному имуществу, украденному из автомобиля. Если вы используете машину для работы, спросите также об инструментах и стационарно установленном оборудовании.',
    },

    { type: 'h2', text: 'Как передвигаться, пока требование открыто' },
    {
      type: 'p',
      text: '**Rental reimbursement** (возмещение аренды автомобиля) — добровольное покрытие. Оно возмещает расходы на аренду машины в пределах лимитов полиса, когда из-за покрытого убытка нужна аренда, и страховщик не обязан его платить, если этого не произошло. Многие договоры требуют сначала оплатить аренду, а потом подать чеки ([справочник DFS](' +
        S.toolkit +
        ')). Позвоните до аренды, чтобы узнать, есть ли у вас это покрытие и какие действуют лимиты. Наш гид об [арендованных машинах и страховке во Флориде](/ru/blog/rental-car-insurance-florida-holidays) объясняет, как покрытие распространяется на арендованную машину.',
    },

    { type: 'h2', text: 'Если выплату задерживают или в ней отказали' },
    {
      type: 'p',
      text: 'DFS сообщает, что закон Флориды не устанавливает срок, в который автостраховщик должен урегулировать требование, и что 30 дней обычно достаточно, хотя возможны неизбежные задержки ([обзор DFS](' +
        S.dfs +
        ')). При отказе страховщик обязан дать вам письменное уведомление. Если вы не согласны с решением по выплате, по словам DFS, вы можете иметь право на медиацию по автострахованию через департамент. Горячая линия DFS для потребителей: 1-877-MY-FL-CFO (1-877-693-5236).',
    },

    { type: 'h2', text: 'Проверьте своё покрытие заранее' },
    {
      type: 'p',
      text: 'Посмотрите страницу деклараций уже сейчас: там видно, есть ли comprehensive, какая франшиза и есть ли возмещение аренды. Если не уверены, [запросите расчёт](/ru/quote) или позвоните в M&K Agency по телефону [(305) 859-3953](tel:+13058593953). Читайте также [comprehensive и collision во Флориде](/ru/blog/comprehensive-vs-collision-florida), [минимальные требования к автострахованию во Флориде](/ru/blog/florida-minimum-car-insurance-requirements) и [что делать после аварии в Майами-Дейд](/ru/auto-insurance-after-accident-miami-dade) или посетите [страницу русскоязычного страхового агента в Майами](/ru/russian-speaking-insurance-agent-miami).',
    },
    {
      type: 'callout',
      title: 'Поговорите с лицензированным агентом',
      text: 'Покрытие зависит от условий, лимитов и исключений вашего полиса. Эта статья — общая информация, а не юридическая консультация. Лицензированный агент может проверить ваш полис и объяснить варианты.',
    },
  ],
  faq: [
    {
      q: 'Покрывает ли страхование ответственности угнанную машину во Флориде?',
      a: 'Нет. Обязательные во Флориде PIP и ответственность за ущерб имуществу не возмещают вашу собственную угнанную машину. Угон вашей машины покрывает comprehensive (other than collision) — добровольное покрытие.',
    },
    {
      q: 'Зачем нужен номер полицейского заявления?',
      a: 'Полицейское заявление документирует угон. Храните номер дела вместе с документами по требованию и сразу позвоните страховщику и агенту: DFS предупреждает, что в выплате могут отказать, если об убытке не сообщили своевременно.',
    },
    {
      q: 'Угнанную машину нашли после того, как страховщик мне заплатил. Можно ли снять отметку salvage theft?',
      a: 'Нет. По данным FLHSMV, отметка salvage theft сохраняется на весь срок службы автомобиля, даже если машину нашли практически целой. Она может получить статус rebuilt после проверки восстановленного автомобиля.',
    },
    {
      q: 'Оплатит ли страховка аренду машины, пока угнанную машину не нашли?',
      a: 'Только если в полис включено возмещение аренды (rental reimbursement) и угон является покрытым убытком. Оно платит в пределах лимитов, указанных в полисе, поэтому позвоните страховщику или агенту до аренды.',
    },
  ],
  sources: [
    { label: 'Статуты Флориды, ст. 812.014 (2026): кража, включая угон автомобиля (на англ.)', url: S.s812014 },
    { label: 'Статуты Флориды, ст. 812.062 (2026): уведомление владельца и страховщика о найденной угнанной машине (на англ.)', url: S.s812062 },
    { label: 'Статуты Флориды, ст. 319.30 (2026): полная гибель и salvage-титулы (на англ.)', url: S.s31930 },
    { label: 'Статуты Флориды, ст. 626.9743 (2026): практика урегулирования требований по автострахованию (на англ.)', url: S.s6269743 },
    { label: 'FLHSMV, уведомление INFO 26-002 (27 февр. 2026): титулы с отметкой salvage или salvage theft (на англ.)', url: S.info },
    { label: 'DFS Флориды: обзор личного автострахования (на англ.)', url: S.dfs },
    { label: 'DFS Флориды: справочник по автострахованию (на англ.)', url: S.toolkit },
    { label: 'DFS Флориды: подача автотребования (июль 2024, на англ.)', url: S.filing },
  ],
};

export const post: BlogPost = {
  slug: 'stolen-car-theft-claim-florida',
  datePublished: '2026-12-20',
  translations: { en, es, ru },
};
