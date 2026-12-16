import type { CityPage } from './types';
import { sources } from './sources';

// /[lang]/homeowners-insurance-pembroke-pines-fl. Facts checked 2026-12-16.
// Units 67,235; detached 30,934 (46.0%); attached 9,361 (13.9%); 50+ 9,429 (14.0%);
// owner 45,156/64,875 (69.6%); median year 1992; 1990s 24,268 (36.1%);
// age 65+ 20.0%; seasonal 653 (1.0%). CRS class 5, eff 2025-10-01.
// City flood page: maps effective 2024-07-31, low-lying neighborhoods in long rain.
// SBDD publishes a basin map that includes the Pines Boulevard corridor.
// No named 55+ community: the Census does not identify one, and none was verified here.
// Drive 46.7 mi / 59.1 min via the OSM City Hall point (Census geocoder missed the street).
const SRC = ['acsPines', 'pinesFlood', 'pinesAbout', 'sbddMaps', 'fbcHvhz', 'browardBora', 'browardFlood', 'femaCis', 'windForm', 'mitigation', 'roofAge', 'deductibles', 'claimDeadline', 'condoMaster', 'lossAssessment', 'condoInspections', 'floodsmart', 'msfh'] as const;

export const HOME_PINES: CityPage = {
  path: '/homeowners-insurance-pembroke-pines-fl',
  line: 'home',
  kind: 'city',
  area: 'pembroke-pines',
  parent: '/homeowners-insurance-broward-county-fl',
  heroImage: 'home-12',
  published: '2026-12-16',
  modified: '2026-12-16',
  areaServed: [
    { '@type': 'City', name: 'Pembroke Pines, FL' },
    { '@type': 'AdministrativeArea', name: 'Broward County, FL' },
  ],
  copy: {
    en: {
      metaTitle: 'Home Insurance in Pembroke Pines, FL | M&K Agency',
      metaDesc: 'Home insurance in Pembroke Pines: 1990s houses and townhomes, HOA versus condo, the July 2024 flood maps. Served from our Florida City office.',
      breadcrumb: 'Pembroke Pines',
      kicker: 'Home insurance · Pembroke Pines, FL',
      h1a: 'Home insurance in Pembroke Pines,',
      h1b: 'for a 1990s house and the association next to it.',
      sub: 'Most homes here are owner-occupied houses and attached homes, not beach towers. We read the policy from Florida City. There is no office in Pembroke Pines.',
      serviceType: 'Homeowners and condo insurance',
      intro: [
        { type: 'h2', text: 'A city built in one decade, owned by the people who live in it' },
        { type: 'p', text: 'Pembroke Pines had about 67,000 housing units and about 173,000 residents in the 2020–2024 Census estimates. It is the second-largest city in Broward in that release, behind Fort Lauderdale and ahead of Hollywood, Miramar and Coral Springs. About 46% of units are detached houses. About 14% are attached. About 14% are in buildings of 50 or more. The median year built is 1992. The 1990s are the largest decade, about 36% of the stock, and the 1980s are next. Of the occupied homes, about 70% are owner-occupied. About 20% of residents are 65 or older. Seasonal vacancy is about 1% of units. This is not Deerfield Beach’s condominium stock and it is not Davie’s share of mobile homes.' },
        { type: 'p', text: 'An attached home in this city may be a condominium, a townhouse with a party wall, or a fee-simple house in a homeowners association. The policy follows the legal form, not the brochure. A condominium unit needs an HO-6 next to the association’s master policy. A house in an association may still be a homeowners form, with the association’s rules sitting beside it rather than instead of it. About 45% of people age 5 and older speak Spanish at home. The Slavic-language line in the same Census table is about 220 people. That is not a large community, and this page does not invent one.' },
        { type: 'p', text: 'The city is in the High-Velocity Hurricane Zone because Broward is. Section 1620 sets design wind speeds by risk category, from 165 mph to 195 mph. The city’s flood page says the FEMA maps became effective on July 31, 2024, and that low-lying neighborhoods can flood in a long rain. The South Broward Drainage District publishes a basin map that includes the Pines Boulevard corridor. The developed edge of the city faces the conservation area. Flood here is drainage, not a beach velocity zone, until the panel says otherwise for a particular lot.' },
      ],
      checklistTitle: 'What we check on a Pembroke Pines home policy',
      checklist: [
        '**The legal form.** Condo, townhouse or a house in an association. The name on the entrance sign is not the form.',
        '**The master policy and the HO-6,** only when the unit is actually a condominium.',
        '**Loss assessment,** at least $2,000 and often more, and the difference between a covered loss and a reserve assessment.',
        '**The hurricane deductible** on a house, $500 or 2%, 5% or 10%, once per calendar year.',
        '**Wind-mitigation credits** from the OIR-B1-1802 inspection on a site-built house.',
        '**The roof.** A roof under 15 years is not, by itself, a reason to refuse a policy issued or renewed since July 1, 2022.',
        '**Flood as its own policy.** The July 31, 2024 maps, and a low street after a long rain, are not paid by the homeowners form.',
        '**Law and ordinance,** because an HVHZ repair can exceed the cost of replacing what was there.',
      ],
      body: [
        { type: 'h2', text: 'The 1990s house, and the association that is not a condo' },
        { type: 'p', text: 'On a site-built house, insurers must give credit for wind-resistant features the mitigation form documents. Hurricane deductibles apply once per calendar year. Law and ordinance coverage can pay, up to its limit, to bring a repair up to the current code. Notice of a new property claim is generally due within one year. A hurricane’s date of loss is landfall. Supplemental claims generally have 18 months. My Safe Florida Home is the state’s hardening program. It is not a promise that a grant is open when you call, and it does not replace the policy.' },
        { type: 'p', text: 'If the home is a condominium, statute 718.111(11) leaves the interior on your HO-6, and statute 627.714 sets a $2,000 floor on loss-assessment coverage for a loss the association insures. An assessment to fill reserves, or to pay for milestone repairs, is generally not that coverage. Milestone inspections and structural integrity reserve studies apply to residential condominiums of three or more habitable stories. About 14% of the city’s units are in buildings that large. The other 86% need a different conversation. Send the declarations and, if there is an association, the document that says what you actually own.' },
        { type: 'h2', text: 'July 2024 maps, and water that is not the ocean' },
        { type: 'p', text: 'The city’s own flood page says the updated FEMA maps are in effect as of July 31, 2024, and that low-lying neighborhoods can flood during a long rain. The Community Status Book, retrieved December 16, 2026, lists that map date for Pembroke Pines and a CRS class of 5, with a current effective date of October 1, 2025. The class is not a statement of what a claim pays. No homeowners policy covers flood. An NFIP policy usually takes 30 days to start unless it is tied to a closing. The caps are $250,000 for the building and $100,000 for contents. A lender, not a neighbor, decides whether the panel requires the policy. The drainage district’s basin map is a picture of where the canals run. It is not a substitute for the panel on your lot.' },
        { type: 'p', text: 'M&K Agency is family-owned, with a team of 12 and more than 5,000 clients across Florida. **Send us your policy and we’ll check your coverage.**' },
      ],
      officeTitle: 'Serving Pembroke Pines from Florida City',
      office: [
        { type: 'p', text: 'We do not have an office in Pembroke Pines. The office is at **33550 S Dixie Hwy, Suite 102, Florida City, FL 33034**. City Hall, at 601 City Center Way, is about 47 miles north. In light traffic the drive is about 59 minutes. Send the declarations, the mitigation form and any association certificate by phone, WhatsApp, text or email. A visit is by appointment.' },
        { type: 'p', text: 'Hours are Monday to Friday, 9 to 6, and Saturday by appointment. Call (305) 859-3953 or WhatsApp (971) 998-7313. During business hours an agent calls back within an hour.' },
      ],
      faqTitle: 'Home insurance in Pembroke Pines: common questions',
      faq: [
        { q: 'Is a townhome in an association a condo policy?', a: 'Only if the legal form is a condominium. An attached home here may be a condo, a townhouse or a fee-simple house in a homeowners association. About 14% of units are attached and about 14% are in buildings of 50 or more. Send the declarations and the document that says what you own.' },
        { q: 'The association assessed me for reserves. Will the policy pay?', a: 'If you own a condo unit, loss-assessment coverage can respond to certain assessments for a covered loss or, depending on the form, the association’s deductible. A reserve assessment is generally not that. The statutory floor is $2,000. A house in an association may not have that coverage at all. Send the notice.' },
        { q: 'Does the homeowners policy cover a flooded street?', a: 'No. The city says low-lying neighborhoods can flood in a long rain, and the maps in force are dated July 31, 2024. Flood is a separate policy. The city’s CRS class is 5. That class does not add flood coverage to the homeowners form.' },
        { q: 'The house is from the 1990s. Does the roof rule apply?', a: 'The roof-age statute says an insurer cannot refuse a policy issued or renewed since July 1, 2022 only because the roof is under 15 years old. A 1990s roof is older than that. Age is then an underwriting fact, and wind-mitigation credits still depend on the inspection form. Send the declarations and the roof year.' },
        { q: 'Do you have an office in the city?', a: 'No. We serve Pembroke Pines from Florida City, about 47 miles and about 59 minutes from City Hall in light traffic, by phone, WhatsApp, text and email.' },
      ],
      sources: sources('en', [...SRC]),
    },
    es: {
      metaTitle: 'Seguro de Casa en Pembroke Pines | M&K Agency',
      metaDesc: 'Seguro de casa en Pembroke Pines: casas y townhomes de los años noventa, HOA o condominio, mapas de julio de 2024. Desde Florida City.',
      breadcrumb: 'Pembroke Pines',
      kicker: 'Seguro de casa · Pembroke Pines, FL',
      h1a: 'Seguro de casa en Pembroke Pines,',
      h1b: 'para una casa de los noventa y la asociación de al lado.',
      sub: 'La mayoría de las viviendas aquí son casas y viviendas adosadas con dueño ocupante, no torres de playa. Leemos la póliza desde Florida City. No tenemos oficina en Pembroke Pines.',
      serviceType: 'Seguro de casa y condominio',
      intro: [
        { type: 'h2', text: 'Una ciudad construida en una década, habitada por sus dueños' },
        { type: 'p', text: 'Pembroke Pines tenía unas 67,000 viviendas y unos 173,000 habitantes en las estimaciones del Censo 2020–2024. Es la segunda ciudad más grande de Broward en esa publicación, detrás de Fort Lauderdale y por delante de Hollywood, Miramar y Coral Springs. Cerca del 46% de las unidades son casas separadas. Cerca del 14% son adosadas. Cerca del 14% está en edificios de 50 o más. El año mediano de construcción es 1992. Los años noventa son la década más grande, cerca del 36% del parque, y les siguen los ochenta. De las viviendas ocupadas, cerca del 70% tiene dueño ocupante. Cerca del 20% de los residentes tiene 65 años o más. La vacancia de temporada es cerca del 1% de las unidades. Esto no es el parque de condominios de Deerfield Beach ni la parte de casas móviles de Davie.' },
        { type: 'p', text: 'Una vivienda adosada en esta ciudad puede ser un condominio, un townhouse con pared medianera o una casa en propiedad plena dentro de una asociación. La póliza sigue la forma legal, no el folleto. Una unidad de condominio necesita un HO-6 junto a la póliza maestra. Una casa en una asociación puede seguir siendo un formulario de propietarios, con las reglas de la asociación al lado, no en su lugar. Cerca del 45% de las personas de 5 años o más habla español en casa. La línea de lenguas eslavas en la misma tabla del Censo es de unas 220 personas. No es una comunidad grande, y esta página no inventa una.' },
        { type: 'p', text: 'La ciudad está en la High-Velocity Hurricane Zone porque Broward lo está. La sección 1620 fija velocidades de viento de diseño por categoría de riesgo, de 165 a 195 mph. La página de inundación de la ciudad dice que los mapas de FEMA entraron en vigor el 31 de julio de 2024 y que los barrios bajos pueden inundarse en una lluvia larga. El South Broward Drainage District publica un mapa de cuencas que incluye el corredor de Pines Boulevard. El borde urbanizado de la ciudad mira al área de conservación. La inundación aquí es drenaje, no una zona costera de velocidad, hasta que el panel diga otra cosa para un lote concreto.' },
      ],
      checklistTitle: 'Lo que revisamos en una póliza de casa en Pembroke Pines',
      checklist: [
        '**La forma legal.** Condominio, townhouse o casa en una asociación. El nombre del letrero de entrada no es la forma.',
        '**La póliza maestra y el HO-6,** solo cuando la unidad es de verdad un condominio.',
        '**Evaluación por pérdida,** de al menos $2,000 y muchas veces más, y la diferencia entre una pérdida cubierta y una evaluación de reservas.',
        '**El deducible de huracán** en una casa: $500 o 2%, 5% o 10%, una vez por año calendario.',
        '**Créditos de mitigación de viento** con la inspección OIR-B1-1802 en una casa construida en el sitio.',
        '**El techo.** Un techo de menos de 15 años no es, por sí solo, motivo para rechazar una póliza emitida o renovada desde el 1 de julio de 2022.',
        '**La inundación como póliza propia.** Los mapas del 31 de julio de 2024, y una calle baja después de una lluvia larga, no los paga el formulario de casa.',
        '**Ley y ordenanza,** porque una reparación en la HVHZ puede superar el costo de reponer lo que había.',
      ],
      body: [
        { type: 'h2', text: 'La casa de los noventa, y la asociación que no es un condominio' },
        { type: 'p', text: 'En una casa construida en el sitio, la aseguradora debe dar crédito por los elementos resistentes al viento que documenta el formulario de mitigación. El deducible de huracán se aplica una vez por año calendario. La cobertura de ley y ordenanza puede pagar, hasta su límite, para que una reparación cumpla el código actual. El aviso de un reclamo nuevo de propiedad, en general, vence en un año. En un huracán la fecha de la pérdida es la llegada a tierra. Los suplementarios, en general, tienen 18 meses. My Safe Florida Home es el programa estatal de refuerzo. No promete que un subsidio esté abierto cuando usted llama, y no reemplaza la póliza.' },
        { type: 'p', text: 'Si la vivienda es un condominio, el estatuto 718.111(11) deja el interior en su HO-6, y el estatuto 627.714 fija un piso de $2,000 en la cobertura de evaluación por pérdida cuando la pérdida la asegura la asociación. Una evaluación para llenar reservas, o para pagar reparaciones de hito, en general no es esa cobertura. Las inspecciones de hito y los estudios de reservas estructurales aplican a condominios residenciales de tres pisos habitables o más. Cerca del 14% de las unidades de la ciudad está en edificios así de grandes. El otro 86% necesita otra conversación. Envíe las declaraciones y, si hay asociación, el documento que dice qué es lo que usted posee de verdad.' },
        { type: 'h2', text: 'Mapas de julio de 2024, y un agua que no es el océano' },
        { type: 'p', text: 'La propia página de inundación de la ciudad dice que los mapas actualizados de FEMA están en vigor desde el 31 de julio de 2024 y que los barrios bajos pueden inundarse en una lluvia larga. El Community Status Book, consultado el 16 de diciembre de 2026, lista esa fecha de mapa para Pembroke Pines y una clase CRS 5, con fecha vigente del 1 de octubre de 2025. La clase no dice lo que paga un reclamo. Ninguna póliza de propietarios cubre la inundación. Una póliza del NFIP normalmente tarda 30 días en empezar, salvo que esté atada a un cierre. Los topes son $250,000 para el edificio y $100,000 para el contenido. Un prestamista, no un vecino, decide si el panel exige la póliza. El mapa de cuencas del distrito de drenaje es una imagen de por dónde corren los canales. No sustituye el panel de su lote.' },
        { type: 'p', text: 'M&K Agency es una agencia familiar, con un equipo de 12 personas y más de 5,000 clientes en toda Florida. **Envíenos su póliza y la revisamos.**' },
      ],
      officeTitle: 'Pembroke Pines se atiende desde Florida City',
      office: [
        { type: 'p', text: 'No tenemos oficina en Pembroke Pines. La oficina está en **33550 S Dixie Hwy, Suite 102, Florida City, FL 33034**. El ayuntamiento, en 601 City Center Way, queda a unas 47 millas al norte. Sin tráfico pesado el viaje es de unos 59 minutos. Mande las declaraciones, el formulario de mitigación y cualquier certificado de la asociación por teléfono, WhatsApp, texto o correo. La visita es con cita.' },
        { type: 'p', text: 'El horario es de lunes a viernes, de 9 a 6, y el sábado con cita. Llame al (305) 859-3953 o por WhatsApp al (971) 998-7313. En horario de oficina un agente devuelve la llamada dentro de una hora.' },
      ],
      faqTitle: 'Seguro de casa en Pembroke Pines: preguntas frecuentes',
      faq: [
        { q: '¿Un townhome en una asociación es una póliza de condominio?', a: 'Solo si la forma legal es un condominio. Una vivienda adosada aquí puede ser un condominio, un townhouse o una casa en propiedad plena dentro de una asociación de propietarios. Cerca del 14% de las unidades son adosadas y cerca del 14% está en edificios de 50 o más. Envíe las declaraciones y el documento que dice qué posee.' },
        { q: 'La asociación me evaluó para reservas. ¿La póliza paga?', a: 'Si usted es dueño de una unidad de condominio, la cobertura de evaluación por pérdida puede responder a ciertas evaluaciones por una pérdida cubierta o, según el formulario, al deducible de la asociación. Una evaluación de reservas, en general, no es eso. El piso del estatuto es de $2,000. Una casa en una asociación puede no tener esa cobertura en absoluto. Envíe el aviso.' },
        { q: '¿La póliza de casa cubre una calle inundada?', a: 'No. La ciudad dice que los barrios bajos pueden inundarse en una lluvia larga, y los mapas en vigor tienen fecha del 31 de julio de 2024. La inundación es otra póliza. La clase CRS de la ciudad es la 5. Esa clase no agrega cobertura de inundación al formulario de casa.' },
        { q: 'La casa es de los años noventa. ¿Aplica la regla del techo?', a: 'El estatuto de edad del techo dice que la aseguradora no puede rechazar una póliza emitida o renovada desde el 1 de julio de 2022 solo porque el techo tiene menos de 15 años. Un techo de los noventa es más viejo que eso. La edad pasa a ser un dato de suscripción, y los créditos de mitigación siguen dependiendo del formulario de inspección. Envíe las declaraciones y el año del techo.' },
        { q: '¿Tienen oficina en la ciudad?', a: 'No. Atendemos Pembroke Pines desde Florida City, a unas 47 millas y unos 59 minutos del ayuntamiento sin tráfico pesado, por teléfono, WhatsApp, texto y correo.' },
      ],
      sources: sources('es', [...SRC]),
    },
    ru: {
      metaTitle: 'Страховка дома в Pembroke Pines | M&K Agency',
      metaDesc: 'Страховка дома в Pembroke Pines: дома и таунхаусы 1990-х, HOA или кондо, карты июля 2024 года. Обслуживаем из офиса во Florida City.',
      breadcrumb: 'Pembroke Pines',
      kicker: 'Страховка дома · Pembroke Pines, FL',
      h1a: 'Страховка дома в Pembroke Pines,',
      h1b: 'для дома 1990-х и ассоциации рядом с ним.',
      sub: 'Большинство жилищ здесь — дома и сблокированные дома, где живёт собственник, а не пляжные башни. Полис читаем из Florida City. Офиса в Pembroke Pines нет.',
      serviceType: 'Страхование дома и кондоминиума',
      intro: [
        { type: 'h2', text: 'Город одной декады, в котором живут собственники' },
        { type: 'p', text: 'В Pembroke Pines по оценке Census 2020–2024 около 67 000 единиц жилья и около 173 000 жителей. Это второй по величине город Broward в этом выпуске, после Fort Lauderdale и впереди Hollywood, Miramar и Coral Springs. Около 46% единиц — отдельные дома. Около 14% — сблокированные. Около 14% — в зданиях от 50 квартир. Медианный год постройки — 1992. 1990-е — самое большое десятилетие, около 36% фонда, следом 1980-е. Среди занятых жилищ около 70% занимают собственники. Около 20% жителей — 65 лет и старше. Сезонная пустота — около 1% единиц. Это не кондоминиумный фонд Deerfield Beach и не доля мобильных домов Davie.' },
        { type: 'p', text: 'Сблокированный дом в этом городе может быть кондоминиумом, таунхаусом с общей стеной или домом в полной собственности внутри ассоциации. Полис следует юридической форме, не брошюре. Единице кондоминиума нужен HO-6 рядом с мастер-полисом. Дом в ассоциации может оставаться формой домовладельца, а правила ассоциации стоят рядом, а не вместо неё. Около 45% людей от 5 лет говорят дома по-испански. Строка славянских языков в той же таблице Census — около 220 человек. Это не большое сообщество, и эта страница его не выдумывает.' },
        { type: 'p', text: 'Город в High-Velocity Hurricane Zone, потому что в ней Broward. Раздел 1620 задаёт расчётную скорость ветра по категории риска, от 165 до 195 миль в час. Городская страница о затоплении говорит, что карты FEMA вступили в силу 31 июля 2024 года и что низинные районы могут затопить в долгий дождь. South Broward Drainage District публикует карту бассейнов, которая включает коридор Pines Boulevard. Застроенный край города смотрит на природоохранную территорию. Затопление здесь — дренаж, не береговая зона скорости, пока панель не скажет иное для конкретного участка.' },
      ],
      checklistTitle: 'Что мы смотрим в полисе дома в Pembroke Pines',
      checklist: [
        '**Юридическая форма.** Кондо, таунхаус или дом в ассоциации. Название на въездной вывеске — не форма.',
        '**Мастер-полис и HO-6,** только когда единица действительно кондоминиум.',
        '**Loss assessment,** минимум $2 000 и часто больше, и разница между покрытым убытком и взносом в резерв.',
        '**Ураганная франшиза** на доме: $500 или 2%, 5% либо 10%, один раз за календарный год.',
        '**Кредиты wind mitigation** по инспекции OIR-B1-1802 на доме обычной постройки.',
        '**Крыша.** Крыша моложе 15 лет сама по себе не повод отказать в полисе, выпущенном или продлённом с 1 июля 2022 года.',
        '**Наводнение своим полисом.** Карты от 31 июля 2024 года и низкая улица после долгого дождя формой домовладельца не оплачиваются.',
        '**Law and ordinance,** потому что ремонт в HVHZ может превысить цену замены того, что было.',
      ],
      body: [
        { type: 'h2', text: 'Дом 1990-х и ассоциация, которая не кондоминиум' },
        { type: 'p', text: 'На доме обычной постройки страховая обязана дать кредит за ветроустойчивые элементы, которые фиксирует форма mitigation. Ураганная франшиза применяется один раз за календарный год. Law and ordinance может оплатить, в пределах лимита, ремонт по нынешнему коду. Уведомление о новом имущественном клейме, как правило, в течение года. У урагана дата убытка — выход на сушу. Дополнительные клеймы, как правило, имеют 18 месяцев. My Safe Florida Home — государственная программа укрепления дома. Она не обещает, что грант открыт в день звонка, и не заменяет полис.' },
        { type: 'p', text: 'Если жильё — кондоминиум, статут 718.111(11) оставляет внутренность на вашем HO-6, а статут 627.714 ставит пол $2 000 на loss assessment по убытку, который страхует ассоциация. Взнос в резервы или на ремонт по milestone, как правило, не это покрытие. Milestone inspection и SIRS относятся к жилым кондо от трёх жилых этажей. Около 14% единиц города — в таких крупных зданиях. Остальным 86% нужен другой разговор. Пришлите declarations и, если ассоциация есть, документ, который говорит, чем вы на самом деле владеете.' },
        { type: 'h2', text: 'Карты июля 2024 года и вода, которая не океан' },
        { type: 'p', text: 'Собственная страница города о затоплении говорит, что обновлённые карты FEMA действуют с 31 июля 2024 года и что низинные районы могут затопить в долгий дождь. Community Status Book на 16 декабря 2026 года указывает эту дату карты для Pembroke Pines и класс CRS 5 с текущей датой 1 октября 2025 года. Класс не говорит, что заплатит клейм. Полис домовладельца наводнение не покрывает. Полис NFIP обычно начинается через 30 дней, если он не привязан к закрытию. Потолки — $250 000 на здание и $100 000 на содержимое. Кредитор, не сосед, решает, требует ли панель полис. Карта бассейнов дренажного округа — картина того, где идут каналы. Она не заменяет панель вашего участка.' },
        { type: 'p', text: 'Что прислать по дому в Pembroke Pines. Declarations и документ, который говорит, чем вы владеете: кондоминиум, таунхаус или дом в полной собственности внутри ассоциации. Вывеска на въезде этого не решает. Около 46% единиц — отдельные дома, около 14% сблокированы, около 14% стоят в зданиях от 50 квартир. Медианный год постройки — 1992, и 1990-е — самое большое десятилетие. Если это кондо, нужен сертификат ассоциации вашего здания и HO-6 на внутренность. Взнос в резервы, как правило, не loss assessment. Если это дом, нужны год крыши и форма OIR-B1-1802, если она есть. Крыша 1990-х старше 15 лет: статут запрещает отказ только из-за крыши моложе 15 лет на полисе с 1 июля 2022 года. Более старая крыша — факт андеррайтинга, не автоматический отказ и не автоматическое покрытие.' },
        { type: 'p', text: 'Город не у океана. Городская страница пишет, что низинные районы могут затопить в долгий дождь, а карты FEMA в силе с 31 июля 2024 года. Класс CRS — 5, с 1 октября 2025 года. Класс не добавляет наводнение на полис дома. South Broward Drainage District показывает бассейны, включая коридор Pines Boulevard. Это карта каналов, не панель вашего участка. Офиса в городе нет: до мэрии на 601 City Center Way без плотного трафика около 47 миль и около 59 минут. Телефон, WhatsApp, SMS и почта. Визит во Florida City — по записи.' },
        { type: 'p', text: 'M&K Agency — семейное агентство: в команде 12 человек и больше 5 000 клиентов по всей Флориде. **Пришлите нам свой полис — мы проверим покрытие.**' },
      ],
      officeTitle: 'Pembroke Pines мы ведём из Florida City',
      office: [
        { type: 'p', text: 'Офиса в Pembroke Pines нет. Офис — **33550 S Dixie Hwy, Suite 102, Florida City, FL 33034**. Мэрия на 601 City Center Way — около 47 миль к северу. Без плотного трафика дорога занимает около 59 минут. Пришлите declarations, форму mitigation и сертификат ассоциации, если он есть: телефон, WhatsApp, SMS или почта. Визит — по записи.' },
        { type: 'p', text: 'Часы: понедельник–пятница, с 9 до 18, суббота по записи. Телефон (305) 859-3953, WhatsApp (971) 998-7313. В рабочие часы агент перезванивает в течение часа.' },
      ],
      faqTitle: 'Страховка дома в Pembroke Pines: частые вопросы',
      faq: [
        { q: 'Таунхаус в ассоциации — это полис кондо?', a: 'Только если юридическая форма — кондоминиум. Сблокированный дом здесь может быть кондо, таунхаусом или домом в полной собственности внутри ассоциации. Около 14% единиц сблокированы и около 14% стоят в зданиях от 50 квартир. Пришлите declarations и документ, который говорит, чем вы владеете.' },
        { q: 'Ассоциация выставила взнос в резервы. Полис заплатит?', a: 'Если единица — кондоминиум, loss assessment может ответить на часть взносов за покрытый убыток или, в зависимости от формы, на франшизу ассоциации. Взнос в резервы, как правило, не это. Пол по статуту — $2 000. У дома в ассоциации этого покрытия может не быть вовсе. Пришлите уведомление.' },
        { q: 'Полис дома покрывает затопленную улицу?', a: 'Нет. Город пишет, что низинные районы могут затопить в долгий дождь, а действующие карты датированы 31 июля 2024 года. Наводнение — отдельный полис. Класс CRS города — 5. Этот класс не добавляет покрытие наводнения на форму домовладельца.' },
        { q: 'Дом 1990-х. Правило о возрасте крыши действует?', a: 'Статут говорит, что страховая не может отказать в полисе, выпущенном или продлённом с 1 июля 2022 года, только потому, что крыше меньше 15 лет. Крыша 1990-х старше. Возраст тогда становится фактом андеррайтинга, а кредиты mitigation по-прежнему зависят от формы инспекции. Пришлите declarations и год крыши.' },
        { q: 'Офис в городе есть?', a: 'Нет. Pembroke Pines мы обслуживаем из Florida City, около 47 миль и около 59 минут от мэрии без плотного трафика: телефон, WhatsApp, SMS и почта.' },
      ],
      sources: sources('ru', [...SRC]),
    },
  },
};
