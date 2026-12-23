import type { BlogPost, PostTranslation } from '../types';

// New article 2026-12-23 (ET). Facts checked 2026-12-23 against official sources only:
// Florida DFS Homeowners' Insurance Toolkit (property inventory section), DFS homeowners overview,
// DFS "What to Expect After Filing a Homeowners Claim"; F.S. 627.7011, 627.7142, 627.70131, 627.70132
// (2026, leg.state.fl.us); Citizens home inventory page; Ready.gov financial preparedness / EFFAK.
// No private insurer is named. No premium or cost figures.
const LEG = 'https://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=';
const S = {
  toolkit: 'https://www.myfloridacfo.com/docs-sf/consumer-services-libraries/consumerservices-documents/understanding-coverage/consumer-guides/english---homeowners-insurance-toolkit.pdf',
  overview: 'https://www.myfloridacfo.com/division/consumers/understanding-insurance/homeownersinsuranceoverview',
  expect: 'https://www.myfloridacfo.com/docs-sf/consumer-services-libraries/consumerservices-documents/understanding-coverage/consumer-guides/english---what-to-expect-after-filing-a-homeowners-claim.pdf',
  s7011: LEG + '0600-0699/0627/Sections/0627.7011.html',
  s7142: LEG + '0600-0699/0627/Sections/0627.7142.html',
  s70131: LEG + '0600-0699/0627/Sections/0627.70131.html',
  s70132: LEG + '0600-0699/0627/Sections/0627.70132.html',
  citizens: 'https://www.citizensfla.com/home-inventory',
  ready: 'https://www.ready.gov/financial-preparedness',
};
const TEL = 'tel:+13058593953';

const en: PostTranslation = {
  title: 'Home Inventory for Florida Insurance Claims: What to Document and How to Keep It Ready',
  metaTitle: 'Home Inventory for Florida Insurance Claims | M&K Agency',
  description:
    'How to build a room-by-room home inventory for a Florida insurance claim: what to record, where to store it, RCV vs. ACV on contents, and when to update it.',
  excerpt:
    'After a hurricane, fire, power surge or theft, a list of what you owned is one of the most useful things you can hand your insurer. Here is how Florida homeowners can build one room by room and keep it current.',
  ogAlt:
    'Flat illustration of a cozy Florida living room with a sofa and TV, a clipboard checklist, a camera, a tablet showing a cloud backup icon, a palm tree outside the window and a blue shield with a check mark',
  category: 'Homeowners insurance',
  body: [
    {
      type: 'p',
      text: 'After a hurricane, a house fire, a lightning strike or power surge, or a burglary, one of the hardest questions can be simple: what exactly did you own? Belongings add up quickly, and they are hard to recall once damaged or gone. A home inventory answers that question in advance. The Florida Department of Financial Services (DFS) recommends “a room-by-room inventory” so that, if you have a claim, you can give the insurer “complete and accurate information” and the process “can move forward quickly” ([DFS Homeowners’ Insurance Toolkit](' +
        S.toolkit +
        ')). The end of the year, just after holiday gifts arrive, is a natural time to start or refresh one.',
    },
    {
      type: 'callout',
      title: 'In short',
      text: 'Go room by room and record each item’s name, quantity, purchase date and price, brand, and model and serial number. Add photos or a narrated video, keep copies of receipts for major purchases, and store a backup outside your home. Update it at least once a year.',
    },

    { type: 'h2', text: 'Why a home inventory matters after a loss' },
    {
      type: 'p',
      text: 'Coverage C of a homeowners policy covers personal property: the contents of your home and belongings owned by you or family members who live with you, when damaged by a covered cause of loss. DFS explains that when you have a loss, “it is your responsibility to know what property you have, when it was purchased, how much you paid for it, and how much it will cost to replace it,” and that “you may be asked to prove that you owned the item in question” ([DFS homeowners overview](' +
        S.overview +
        ')).',
    },
    {
      type: 'p',
      text: 'Citizens Property Insurance Corporation notes that a complete inventory “can help you identify items that may be difficult to document after damage, especially smaller items.” Wind-driven rain, fire, a [lightning strike or power surge](/en/blog/hail-lightning-power-surge-home-claims-florida) or theft can all affect your belongings, and records made beforehand give you something concrete to work from.',
    },
    {
      type: 'p',
      text: 'Condo owners and renters should not skip this step. DFS notes that a condo unit-owner policy (HO-6) “primarily covers the personal property and liability of the insured,” and a renters policy (HO-4) covers personal property and liability too. See our guide to [condo association coverage vs. HO-6](/en/blog/condo-association-vs-ho6-florida).',
    },

    { type: 'h2', text: 'What Florida guidance says about documenting belongings' },
    {
      type: 'p',
      text: 'Florida’s Homeowner Claims Bill of Rights, which an insurer must give a policyholder within 14 days after the first communication about a claim, advises policyholders to keep damaged property if feasible, keep all receipts, and take photographs or video of damage before and after repairs ([F.S. 627.7142](' +
        S.s7142 +
        ')). DFS’s guide to what happens after a homeowners claim adds: “Make a list of damaged items along with specific product description information. Take photos or video of damaged items. Only dispose damaged items that present a health risk” ([DFS](' +
        S.expect +
        ')).',
    },
    {
      type: 'p',
      text: 'DFS also says the insured should compile “an inventory of all damaged personal property” listing “the date of purchase, quantity, description, value, and the amount paid for each item,” and may be asked for receipts and bills to support those amounts. A pre-loss inventory lets you build that list quickly. For the steps right after a storm, see our [hurricane claim checklist](/en/blog/hurricane-claim-checklist-florida).',
    },

    { type: 'h2', text: 'Replacement cost vs. actual cash value for your belongings' },
    {
      type: 'p',
      text: 'The DFS toolkit defines replacement cost as the amount needed to repair or replace damaged property with materials of similar kind and quality, without deducting for depreciation, and actual cash value as the amount needed to repair or replace an item, less depreciation.',
    },
    {
      type: 'p',
      text: 'Florida law requires insurers to offer replacement cost coverage for personal property that pays the replacement cost “without reservation or holdback for any depreciation in value, whether or not the insured replaces the property.” An insurer may also offer a version that can limit the first payment to actual cash value and pay more as you provide receipts for the replacements you buy ([F.S. 627.7011](' +
        S.s7011 +
        ')). Check your declarations page or ask your agent which version applies to your contents.',
    },

    { type: 'h2', text: 'Special limits and high-value items' },
    {
      type: 'p',
      text: 'Homeowners policies usually have special limits on certain personal property, such as cash, jewelry, silverware, guns, antiques, furs and electronics, including computers. In most cases, additional coverage may be available. Since policies differ, review your own policy for the list of items subject to limitations, and talk with your agent if you think you need more coverage.',
    },

    { type: 'h2', text: 'How to build your inventory, room by room' },
    {
      type: 'ol',
      items: [
        '**Start with one room.** For each item, record the name, quantity, purchase date and price, brand, and model and serial number, as the DFS sample forms do.',
        '**Don’t forget overlooked spaces:** closets, the attic, garage, porch, patio, workroom and sheds, plus outdoor furniture and tools.',
        '**Add photos or video.** Pictures add details a written list cannot. Citizens suggests walking through each room narrating the items, or photographing items and their serial numbers.',
        '**Keep proof of purchase.** DFS recommends keeping receipts for large purchases or credit card statements.',
        '**Note unique details** of jewelry, art or collectibles, and keep any appraisals with the inventory.',
        '**Compare the total with your coverage.** DFS recommends estimating the replacement cost of your belongings and comparing it with your personal property limit.',
      ],
    },
    {
      type: 'p',
      text: 'Ready.gov, FEMA’s preparedness site, gives similar advice: “Take photographs or record a video of the rooms in your home and any valuable belongings” ([Ready.gov](' +
        S.ready +
        ')).',
    },

    { type: 'h2', text: 'Where to keep your inventory safe' },
    {
      type: 'ul',
      items: [
        'Store a copy outside your home, for example in cloud storage or a safe deposit box (Citizens).',
        'Keep a copy with your policy and other important papers (Citizens).',
        'DFS advises keeping copies of important documents, including receipts, in another location.',
        'During a claim, DFS says never to hand over original documents; provide copies.',
      ],
    },

    { type: 'h2', text: 'When to update it' },
    {
      type: 'p',
      text: 'DFS says it is “very important to update your inventory at least once a year.” Citizens suggests a reminder to update it quarterly or after a major purchase, such as a new TV or refrigerator. Good moments include after holiday gifts arrive, after a renovation or new appliances, and at your annual renewal, when the inventory helps you and your agent review whether your personal property coverage is adequate. See our [year-end homeowners renewal checklist](/en/blog/year-end-homeowners-renewal-checklist-florida).',
    },

    { type: 'h2', text: 'Deadlines to keep in mind' },
    {
      type: 'p',
      text: 'Under F.S. 627.70132, a property insurance claim or reopened claim is barred unless notice is given within 1 year after the date of loss, and a supplemental claim within 18 months ([F.S. 627.70132](' +
        S.s70132 +
        ')). The insurer generally must pay or deny a claim within 60 days after receiving notice (F.S. 627.70131). With questions about a claim, you can call the DFS Insurance Consumer Helpline at 1-877-MY-FL-CFO (1-877-693-5236).',
    },

    { type: 'h2', text: 'Talk with a local agent' },
    {
      type: 'p',
      text: 'Coverage depends on your policy, so review your declarations page and talk with a licensed agent about your personal property limit and any special limits. M&K Agency in Florida City can review your [homeowners insurance](/en/homeowners-insurance-florida-city) with you. Call [(305) 859-3953](' +
        TEL +
        ') Monday through Friday, 9 a.m. to 6 p.m. (Saturday by appointment), or [request a quote online](/en/quote).',
    },
  ],
  faq: [
    {
      q: 'What should a home inventory include?',
      a: 'For each item, the DFS toolkit suggests the item name, quantity, purchase date and price, brand, and model and serial number. Add photos or video, and keep copies of receipts for major purchases.',
    },
    {
      q: 'Where should I store my home inventory?',
      a: 'Keep a copy outside your home, such as in cloud storage or a safe deposit box, and a copy with your important papers.',
    },
    {
      q: 'How often should I update my home inventory?',
      a: 'DFS says at least once a year. Citizens suggests quarterly or after a major purchase. Holiday gifts, new appliances and renovations are good reasons to add items.',
    },
    {
      q: 'Does it matter if my contents are covered for replacement cost or actual cash value?',
      a: 'Yes. Replacement cost does not deduct for depreciation, while actual cash value does. Under F.S. 627.7011, some replacement cost options for personal property involve sending receipts for replaced items. Check your policy or ask your agent.',
    },
  ],
  sources: [
    { label: 'Florida DFS: Homeowners’ Insurance Toolkit (property inventory and claim process)', url: S.toolkit },
    { label: 'Florida DFS: Homeowners’ insurance overview', url: S.overview },
    { label: 'Florida DFS: What to Expect After Filing a Homeowners Claim', url: S.expect },
    { label: 'Florida Statutes 627.7011: Replacement cost coverage', url: S.s7011 },
    { label: 'Florida Statutes 627.7142: Homeowner Claims Bill of Rights', url: S.s7142 },
    { label: 'Florida Statutes 627.70131: Insurer’s duty to acknowledge and pay claims', url: S.s70131 },
    { label: 'Florida Statutes 627.70132: Notice of property insurance claim', url: S.s70132 },
    { label: 'Citizens Property Insurance Corporation: Home Inventory', url: S.citizens },
    { label: 'Ready.gov: Financial Preparedness', url: S.ready },
  ],
};

const es: PostTranslation = {
  title: 'Inventario del hogar para reclamos de seguro en Florida: qué documentar y cómo tenerlo listo',
  metaTitle: 'Inventario del hogar para reclamos en Florida | M&K Agency',
  description:
    'Inventario del hogar cuarto por cuarto para un reclamo en Florida: qué anotar, dónde guardarlo, costo de reemplazo vs. valor real y cuándo actualizarlo.',
  excerpt:
    'Después de un huracán, un incendio, una subida de tensión o un robo, una lista de lo que usted tenía es de lo más útil que puede entregar a su aseguradora. Así pueden prepararla los propietarios en Florida.',
  ogAlt:
    'Ilustración plana de una sala acogedora en Florida con sofá y televisor, una tablilla con lista de verificación, una cámara, una tableta con un ícono de respaldo en la nube, una palmera fuera de la ventana y un escudo azul con una marca de verificación',
  category: 'Seguro de propietarios',
  body: [
    {
      type: 'p',
      text: 'Después de un huracán, un incendio, un rayo o una subida de tensión, o un robo, una de las preguntas más difíciles puede ser muy sencilla: ¿qué tenía exactamente? Las pertenencias suman rápido y es difícil recordarlas cuando ya están dañadas o desaparecieron. Un inventario del hogar responde esa pregunta con anticipación. El Departamento de Servicios Financieros de Florida (DFS) recomienda hacer un inventario cuarto por cuarto para que, si tiene un reclamo, pueda dar a la aseguradora información completa y exacta y el proceso avance rápido ([Guía de seguro de propietarios del DFS](' +
        S.toolkit +
        ')). El final del año, justo cuando llegan los regalos de las fiestas, es un buen momento para empezar uno o ponerlo al día.',
    },
    {
      type: 'callout',
      title: 'En resumen',
      text: 'Recorra la casa cuarto por cuarto y anote el nombre de cada artículo, la cantidad, la fecha y el precio de compra, la marca, y el modelo y número de serie. Agregue fotos o un video narrado, guarde copias de los recibos de compras importantes y guarde un respaldo fuera de casa. Actualícelo al menos una vez al año.',
    },

    { type: 'h2', text: 'Por qué importa el inventario después de una pérdida' },
    {
      type: 'p',
      text: 'La Cobertura C de una póliza de propietarios cubre la propiedad personal: el contenido de su casa y las pertenencias suyas o de los familiares que viven con usted, cuando las daña una causa cubierta. El DFS explica que, cuando ocurre una pérdida, es responsabilidad suya saber qué bienes tiene, cuándo los compró, cuánto pagó y cuánto costará reemplazarlos, y que podrían pedirle que demuestre que era dueño del artículo ([resumen del DFS](' +
        S.overview +
        ')).',
    },
    {
      type: 'p',
      text: 'Citizens Property Insurance Corporation señala que un inventario completo ayuda a identificar artículos difíciles de documentar después del daño, especialmente los más pequeños. La lluvia impulsada por el viento, un incendio, un [rayo o una subida de tensión](/es/blog/hail-lightning-power-surge-home-claims-florida) o un robo pueden afectar sus pertenencias, y los registros hechos antes le dan una base concreta.',
    },
    {
      type: 'p',
      text: 'Los dueños de condominios y los inquilinos tampoco deben omitirlo. Según el DFS, la póliza HO-6 cubre principalmente la propiedad personal y la responsabilidad civil del asegurado, y la de inquilinos (HO-4) también cubre ambas. Vea nuestra guía sobre [la póliza de la asociación vs. la HO-6](/es/blog/condo-association-vs-ho6-florida).',
    },

    { type: 'h2', text: 'Qué dice la guía oficial de Florida sobre documentar sus pertenencias' },
    {
      type: 'p',
      text: 'La Carta de Derechos del Propietario sobre Reclamos, que la aseguradora debe entregar al asegurado dentro de los 14 días siguientes a la primera comunicación sobre un reclamo, recomienda conservar lo dañado si es posible, guardar los recibos y fotografiar o grabar el daño antes y después de reparar ([F.S. 627.7142](' +
        S.s7142 +
        ')). La guía del DFS sobre qué esperar después de un reclamo agrega: haga una lista de los artículos dañados con la descripción específica del producto, tome fotos o video y solo deseche los que sean un riesgo para la salud ([DFS](' +
        S.expect +
        ')).',
    },
    {
      type: 'p',
      text: 'El DFS también indica que el asegurado debe preparar un inventario de toda la propiedad personal dañada con fecha de compra, cantidad, descripción, valor y monto pagado por cada artículo, y podrían pedirle recibos que lo respalden. Un inventario previo permite armar esa lista rápidamente. Para los pasos justo después de una tormenta, vea nuestra [lista de verificación para reclamos por huracán](/es/blog/hurricane-claim-checklist-florida).',
    },

    { type: 'h2', text: 'Costo de reemplazo vs. valor real en efectivo' },
    {
      type: 'p',
      text: 'El DFS define el costo de reemplazo como lo necesario para reparar o reemplazar lo dañado con materiales similares, sin descontar la depreciación, y el valor real en efectivo (actual cash value) como lo necesario para reparar o reemplazar un artículo, menos la depreciación.',
    },
    {
      type: 'p',
      text: 'La ley de Florida exige que las aseguradoras ofrezcan una cobertura de costo de reemplazo para la propiedad personal que pague el costo de reemplazo sin retener la depreciación, aunque el asegurado no reemplace la propiedad. También puede ofrecer una versión que limite el primer pago al valor real en efectivo y pague más cuando usted entregue los recibos de los reemplazos ([F.S. 627.7011](' +
        S.s7011 +
        ')). Revise su página de declaraciones o pregunte a su agente cuál aplica a su contenido.',
    },

    { type: 'h2', text: 'Límites especiales y artículos de alto valor' },
    {
      type: 'p',
      text: 'Las pólizas de propietarios suelen tener límites especiales para ciertos bienes, como dinero en efectivo, joyas, platería, armas de fuego, antigüedades, pieles y aparatos electrónicos, incluidas las computadoras. A menudo se puede comprar cobertura adicional. Como las pólizas difieren, revise la suya y hable con su agente si cree que necesita más cobertura.',
    },

    { type: 'h2', text: 'Cómo hacer su inventario, cuarto por cuarto' },
    {
      type: 'ol',
      items: [
        '**Empiece por un cuarto.** Anote nombre, cantidad, fecha y precio de compra, marca, modelo y número de serie de cada artículo.',
        '**No olvide los espacios que se pasan por alto:** closets, ático, garaje, porche, patio, taller y cobertizos, además de muebles de exterior y herramientas.',
        '**Agregue fotos o video.** Citizens sugiere recorrer cada cuarto narrando los artículos, o fotografiarlos junto con sus números de serie.',
        '**Guarde comprobantes de compra,** como recibos de compras grandes o estados de su tarjeta de crédito.',
        '**Anote detalles únicos** de joyas, obras de arte o coleccionables, y guarde las tasaciones con el inventario.',
        '**Compare el total con su cobertura.** El DFS recomienda calcular el costo de reemplazo de sus pertenencias y compararlo con el límite de su propiedad personal.',
      ],
    },
    {
      type: 'p',
      text: 'Ready.gov (FEMA) da un consejo parecido: tome fotos o grabe un video de los cuartos de su casa y de sus pertenencias valiosas ([Ready.gov](' +
        S.ready +
        ')).',
    },

    { type: 'h2', text: 'Dónde guardar su inventario' },
    {
      type: 'ul',
      items: [
        'Guarde una copia fuera de su casa, por ejemplo en la nube o en una caja de seguridad de un banco (Citizens).',
        'Mantenga una copia con su póliza y otros documentos importantes (Citizens).',
        'El DFS aconseja guardar copias de los documentos importantes, incluidos los recibos, en otro lugar.',
        'Durante un reclamo, el DFS indica que nunca entregue documentos originales; entregue copias.',
      ],
    },

    { type: 'h2', text: 'Cuándo actualizarlo' },
    {
      type: 'p',
      text: 'El DFS dice que es muy importante actualizar el inventario al menos una vez al año. Citizens sugiere actualizarlo cada trimestre o tras una compra importante. Otros buenos momentos: los regalos de las fiestas, una remodelación o electrodomésticos nuevos, y la renovación anual, cuando el inventario ayuda a revisar si la cobertura es adecuada. Vea nuestra [lista de verificación de renovación de fin de año](/es/blog/year-end-homeowners-renewal-checklist-florida).',
    },

    { type: 'h2', text: 'Plazos que debe tener en cuenta' },
    {
      type: 'p',
      text: 'Según la ley F.S. 627.70132, un reclamo de seguro de propiedad, o uno reabierto, queda prohibido si no se notifica dentro de 1 año después de la fecha de la pérdida, y un reclamo suplementario dentro de 18 meses ([F.S. 627.70132](' +
        S.s70132 +
        ')). La aseguradora generalmente debe pagar o negar el reclamo dentro de 60 días (F.S. 627.70131). Con preguntas, llame a la línea de ayuda del DFS al 1-877-MY-FL-CFO (1-877-693-5236).',
    },

    { type: 'h2', text: 'Hable con un agente local' },
    {
      type: 'p',
      text: 'La cobertura depende de su póliza; hable con un agente con licencia sobre su límite de propiedad personal y los límites especiales. M&K Agency, en Florida City, puede revisar con usted su [seguro de propietarios](/es/homeowners-insurance-florida-city). Llame al [(305) 859-3953](' +
        TEL +
        ') de lunes a viernes, de 9 a. m. a 6 p. m. (sábados con cita), o [solicite una cotización en línea](/es/quote).',
    },
  ],
  faq: [
    {
      q: '¿Qué debe incluir un inventario del hogar?',
      a: 'Nombre, cantidad, fecha y precio de compra, marca, modelo y número de serie de cada artículo, según la guía del DFS. Agregue fotos o video y copias de recibos.',
    },
    {
      q: '¿Dónde debo guardar mi inventario?',
      a: 'Guarde una copia fuera de su casa, como en la nube o en una caja de seguridad, y otra con sus documentos importantes.',
    },
    {
      q: '¿Cada cuánto debo actualizarlo?',
      a: 'Al menos una vez al año, según el DFS. Citizens sugiere cada trimestre o tras una compra importante.',
    },
    {
      q: '¿Importa si mi contenido está cubierto por costo de reemplazo o por valor real en efectivo?',
      a: 'Sí. El costo de reemplazo no descuenta la depreciación; el valor real en efectivo sí. Algunas opciones de costo de reemplazo implican enviar recibos de los reemplazos (F.S. 627.7011).',
    },
  ],
  sources: [
    { label: 'DFS de Florida: Guía de seguro de propietarios (inventario y proceso de reclamos)', url: S.toolkit },
    { label: 'DFS de Florida: Resumen del seguro de propietarios', url: S.overview },
    { label: 'DFS de Florida: Qué esperar después de presentar un reclamo de propietarios', url: S.expect },
    { label: 'Estatutos de Florida 627.7011: Cobertura de costo de reemplazo', url: S.s7011 },
    { label: 'Estatutos de Florida 627.7142: Carta de Derechos del Propietario sobre Reclamos', url: S.s7142 },
    { label: 'Estatutos de Florida 627.70131: Obligaciones de la aseguradora', url: S.s70131 },
    { label: 'Estatutos de Florida 627.70132: Aviso de reclamo de seguro de propiedad', url: S.s70132 },
    { label: 'Citizens Property Insurance Corporation: Inventario del hogar', url: S.citizens },
    { label: 'Ready.gov: Preparación financiera', url: S.ready },
  ],
};

const ru: PostTranslation = {
  title: 'Опись имущества для страховых случаев в доме во Флориде: что фиксировать и как держать её под рукой',
  metaTitle: 'Опись имущества для страховых случаев во Флориде | M&K Agency',
  description:
    'Опись имущества по комнатам для страхового случая во Флориде: что записывать, где хранить копию, восстановительная стоимость и ACV, когда обновлять.',
  excerpt:
    'После урагана, пожара, скачка напряжения или кражи список того, что у вас было, — одна из самых полезных вещей, которые можно передать страховщику. Рассказываем, как составить такую опись и поддерживать её в актуальном виде.',
  ogAlt:
    'Плоская иллюстрация: уютная гостиная во Флориде с диваном и телевизором, планшет-клипборд с чек-листом, фотоаппарат, планшет со значком облачного резервного копирования, пальма за окном и синий щит с галочкой',
  category: 'Страхование жилья',
  body: [
    {
      type: 'p',
      text: 'После урагана, пожара, удара молнии или скачка напряжения, или после кражи один из самых трудных вопросов может оказаться очень простым: что именно у вас было? Мебель, одежда, инструменты и праздничные подарки набегают быстро, а вспомнить каждую вещь, когда она повреждена или пропала, непросто. Опись домашнего имущества отвечает на этот вопрос заранее. Департамент финансовых услуг Флориды (DFS) рекомендует составить опись по комнатам, чтобы в случае страхового события вы могли предоставить страховщику полную и точную информацию и рассмотрение шло быстрее ([руководство DFS по страхованию жилья](' +
        S.toolkit +
        ')). Конец года, сразу после праздничных подарков, — удобное время, чтобы начать опись или обновить её.',
    },
    {
      type: 'callout',
      title: 'Коротко',
      text: 'Пройдите по комнатам и запишите название каждой вещи, количество, дату и стоимость покупки, марку, модель и серийный номер. Добавьте фотографии или видео с комментариями, сохраните копии чеков на крупные покупки и держите резервную копию вне дома. Обновляйте опись хотя бы раз в год.',
    },

    { type: 'h2', text: 'Почему опись важна после ущерба' },
    {
      type: 'p',
      text: 'Покрытие C в полисе домовладельца защищает личное имущество: содержимое дома и вещи, принадлежащие вам или живущим с вами членам семьи, если их повредила покрываемая причина. DFS поясняет, что при наступлении убытка именно вы должны знать, какое имущество у вас есть, когда оно было куплено, сколько вы за него заплатили и сколько будет стоить его замена, и что вас могут попросить доказать, что вещь принадлежала вам ([обзор DFS](' +
        S.overview +
        ')).',
    },
    {
      type: 'p',
      text: 'Citizens Property Insurance Corporation отмечает, что полная опись помогает выявить вещи, которые трудно задокументировать после повреждения, особенно мелкие. Разные события повреждают вещи по-разному: косой дождь может промочить мебель, огонь и дым — испортить комнату, [молния или скачок напряжения](/ru/blog/hail-lightning-power-surge-home-claims-florida) — вывести из строя телевизоры и технику, а при краже вещи могут исчезнуть совсем. Записи, сделанные заранее, дают конкретную основу.',
    },
    {
      type: 'p',
      text: 'Владельцам кондоминиумов и арендаторам тоже не стоит пропускать этот шаг. По данным DFS, полис HO-6 в основном покрывает личное имущество и гражданскую ответственность застрахованного, а полис арендатора (HO-4) также покрывает и то и другое. Прочитайте наш материал о [полисе ассоциации и HO-6](/ru/blog/condo-association-vs-ho6-florida).',
    },

    { type: 'h2', text: 'Что говорят официальные рекомендации Флориды' },
    {
      type: 'p',
      text: '«Билль о правах домовладельца при страховых случаях», который страховщик обязан предоставить страхователю в течение 14 дней после первого обращения по заявлению, советует по возможности сохранять повреждённое имущество, хранить все чеки и фотографировать или снимать на видео повреждения до и после ремонта ([F.S. 627.7142](' +
        S.s7142 +
        ')). Памятка DFS о том, чего ожидать после подачи заявления, добавляет: составьте список повреждённых вещей с конкретным описанием каждой, сфотографируйте их или снимите на видео и выбрасывайте только то, что опасно для здоровья ([DFS](' +
        S.expect +
        ')).',
    },
    {
      type: 'p',
      text: 'DFS также указывает, что страхователь должен составить опись всего повреждённого личного имущества с датой покупки, количеством, описанием, стоимостью и уплаченной суммой по каждой вещи, и у него могут запросить чеки и счета в подтверждение. Опись, сделанная заранее, позволяет быстро составить такой список. О действиях сразу после шторма читайте в нашем [чек-листе по страховому случаю после урагана](/ru/blog/hurricane-claim-checklist-florida).',
    },

    { type: 'h2', text: 'Восстановительная и фактическая стоимость имущества' },
    {
      type: 'p',
      text: 'DFS определяет восстановительную стоимость (replacement cost) как сумму, необходимую для ремонта или замены повреждённого имущества материалами аналогичного вида и качества, без вычета износа, а фактическую стоимость (actual cash value, ACV) — как сумму, необходимую для ремонта или замены вещи, за вычетом износа.',
    },
    {
      type: 'p',
      text: 'Закон Флориды обязывает страховщиков предлагать покрытие личного имущества по восстановительной стоимости без удержания суммы износа, независимо от того, заменяет ли страхователь имущество. Страховщик также может предложить вариант, при котором первая выплата ограничивается фактической стоимостью, а дальнейшие выплаты производятся по мере предоставления чеков на купленные взамен вещи ([F.S. 627.7011](' +
        S.s7011 +
        ')). Посмотрите страницу деклараций полиса или спросите агента, какой вариант действует для вашего имущества.',
    },

    { type: 'h2', text: 'Специальные лимиты и дорогостоящие вещи' },
    {
      type: 'p',
      text: 'В полисах домовладельцев обычно есть специальные лимиты для некоторых видов имущества, например наличных денег, ювелирных изделий, серебра, огнестрельного оружия, антиквариата, мехов и электроники, включая компьютеры. В большинстве случаев можно приобрести дополнительное покрытие. Поскольку полисы различаются, проверьте в своём полисе, на какие вещи распространяются ограничения, и поговорите с агентом, если считаете, что вам нужно больше покрытия.',
    },

    { type: 'h2', text: 'Как составить опись по комнатам' },
    {
      type: 'ol',
      items: [
        '**Начните с одной комнаты.** Для каждой вещи запишите название, количество, дату и стоимость покупки, марку, модель и серийный номер, как в образцах форм DFS.',
        '**Не забудьте о местах, которые легко пропустить:** шкафы, чердак, гараж, крыльцо, патио, мастерская и сараи, а также садовая мебель и инструменты.',
        '**Добавьте фото или видео.** Фотографии передают детали, которые не покажет список. Citizens предлагает пройти по комнатам, называя вещи вслух, или сфотографировать вещи и их серийные номера.',
        '**Сохраните подтверждение покупки.** DFS рекомендует хранить чеки на крупные покупки или выписки по кредитной карте.',
        '**Отметьте уникальные особенности** ювелирных изделий, произведений искусства или коллекционных предметов и храните заключения экспертов вместе с описью.',
        '**Сравните итог с покрытием.** DFS рекомендует рассчитать восстановительную стоимость ваших вещей и сравнить её с лимитом на личное имущество.',
      ],
    },
    {
      type: 'p',
      text: 'Ready.gov, сайт FEMA по подготовке к чрезвычайным ситуациям, даёт похожий совет: сфотографируйте или снимите на видео комнаты в доме и дорогостоящие вещи ([Ready.gov](' +
        S.ready +
        ')).',
    },

    { type: 'h2', text: 'Где безопасно хранить опись' },
    {
      type: 'ul',
      items: [
        'Храните копию вне дома, например в облачном хранилище или в банковской ячейке (Citizens).',
        'Держите копию вместе с полисом и другими важными документами (Citizens).',
        'DFS советует хранить копии важных документов, включая чеки, в другом месте.',
        'При урегулировании страхового случая DFS рекомендует не отдавать оригиналы документов, а передавать копии.',
      ],
    },

    { type: 'h2', text: 'Когда обновлять опись' },
    {
      type: 'p',
      text: 'DFS подчёркивает, что очень важно обновлять опись хотя бы раз в год. Citizens предлагает поставить напоминание, чтобы обновлять её раз в квартал или после крупной покупки, например нового телевизора или холодильника. Удобные моменты: после праздничных подарков, после ремонта или покупки новой техники, а также при ежегодном продлении полиса, когда опись помогает вам и агенту проверить, достаточно ли покрытие личного имущества. Смотрите наш [чек-лист продления полиса в конце года](/ru/blog/year-end-homeowners-renewal-checklist-florida).',
    },

    { type: 'h2', text: 'Сроки, о которых стоит помнить' },
    {
      type: 'p',
      text: 'Согласно F.S. 627.70132, заявление об убытке или повторно открытое заявление не принимается, если страховщик не уведомлён в течение 1 года после даты убытка, а дополнительное заявление — в течение 18 месяцев ([F.S. 627.70132](' +
        S.s70132 +
        ')). Как правило, страховщик должен выплатить возмещение или отказать в течение 60 дней после уведомления (F.S. 627.70131). С вопросами по заявлению можно обратиться на горячую линию DFS для потребителей: 1-877-MY-FL-CFO (1-877-693-5236).',
    },

    { type: 'h2', text: 'Обсудите ситуацию с местным агентом' },
    {
      type: 'p',
      text: 'Покрытие зависит от вашего полиса, поэтому проверьте страницу деклараций и обсудите с лицензированным агентом лимит на личное имущество и специальные лимиты. M&K Agency в Florida City поможет разобраться в вашем [страховании жилья](/ru/homeowners-insurance-florida-city). Мы [говорим по-русски](/ru/russian-speaking-insurance-agent-miami). Звоните по телефону [(305) 859-3953](' +
        TEL +
        ') с понедельника по пятницу с 9:00 до 18:00 (в субботу по записи) или [запросите расчёт онлайн](/ru/quote).',
    },
  ],
  faq: [
    {
      q: 'Что должно быть в описи домашнего имущества?',
      a: 'Для каждой вещи руководство DFS предлагает указать название, количество, дату и стоимость покупки, марку, модель и серийный номер. Добавьте фото или видео и храните копии чеков на крупные покупки.',
    },
    {
      q: 'Где хранить опись имущества?',
      a: 'Держите копию вне дома, например в облачном хранилище или банковской ячейке, и ещё одну вместе с важными документами.',
    },
    {
      q: 'Как часто обновлять опись?',
      a: 'DFS рекомендует хотя бы раз в год. Citizens предлагает раз в квартал или после крупной покупки. Праздничные подарки, новая техника и ремонт — хороший повод добавить вещи.',
    },
    {
      q: 'Есть ли разница, застраховано ли имущество по восстановительной или по фактической стоимости?',
      a: 'Да. При восстановительной стоимости износ не вычитается, а при фактической — вычитается. По F.S. 627.7011 некоторые варианты покрытия по восстановительной стоимости предполагают предоставление чеков на заменённые вещи. Проверьте полис или спросите агента.',
    },
  ],
  sources: [
    { label: 'DFS Флориды: руководство по страхованию жилья (опись имущества и рассмотрение заявлений)', url: S.toolkit },
    { label: 'DFS Флориды: обзор страхования жилья', url: S.overview },
    { label: 'DFS Флориды: чего ожидать после подачи заявления по страхованию жилья', url: S.expect },
    { label: 'Статуты Флориды 627.7011: покрытие по восстановительной стоимости', url: S.s7011 },
    { label: 'Статуты Флориды 627.7142: Билль о правах домовладельца при страховых случаях', url: S.s7142 },
    { label: 'Статуты Флориды 627.70131: обязанности страховщика', url: S.s70131 },
    { label: 'Статуты Флориды 627.70132: уведомление о страховом случае', url: S.s70132 },
    { label: 'Citizens Property Insurance Corporation: опись домашнего имущества', url: S.citizens },
    { label: 'Ready.gov: финансовая подготовка', url: S.ready },
  ],
};
export const post: BlogPost = {
  slug: 'home-inventory-florida-insurance-claims',
  datePublished: '2026-12-23',
  translations: { en, es, ru },
};
