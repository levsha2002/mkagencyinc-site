import type { CityPage } from './types';
import { sources } from './sources';

// /homeowners-insurance-st-augustine-fl. Facts checked 2026-12-30.
// City units 8,715; median 1980; pre-1970 43.6%; 1939-or-earlier 2,181.
// Nocatee ACS pop 27,442; 2020 census 22,503; median year 2015.
// FEMA: city FIRM 12/07/2018, class 4 eff. 04/01/2026. County class 5 eff. 05/01/2016. Beach class 8.
// LMS still said class 5 for the city; status book is the current class. Not HVHZ.
const SRC = ['acsStAugustine', 'acsNocatee', 'acsPalmValley', 'acsSawgrass', 'fbcHvhz', 'femaCis', 'sjcFirm', 'windForm', 'mitigation', 'roofAge', 'deductibles', 'claimDeadline', 'floodsmart', 'nhcMatthew', 'nhcIrma', 'sjcNoreaster', 'msfh'] as const;

export const HOME_ST_AUGUSTINE: CityPage = {
  path: "/homeowners-insurance-st-augustine-fl",
  line: "home",
  kind: "city",
  area: "st-augustine",
  parent: "/homeowners-insurance-st-johns-county-fl",
  heroImage: "home-07",
  published: '2026-12-30',
  modified: '2026-12-30',
  areaServed: [
    { '@type': "City", name: "St. Augustine, FL" },
    { '@type': "Place", name: "Ponte Vedra Beach, FL" },
    { '@type': "AdministrativeArea", name: "St. Johns County, FL" },
  ],
  copy: {
    en: {
      metaTitle: "Home Insurance in St. Augustine, FL | M&K Agency",
      metaDesc: "Home insurance for St. Augustine and Ponte Vedra: 2018 flood maps, historic houses, Matthew surge. Not the HVHZ. From Florida City.",
      breadcrumb: "St. Augustine",
      kicker: "Home & condo insurance · St. Augustine and Ponte Vedra",
      h1a: "Home insurance for St. Augustine and Ponte Vedra,",
      h1b: "where a 1939 house and a new Nocatee house are not the same file.",
      sub: "One page for the historic city and the unincorporated beach. Send the declarations. English, Spanish or Russian.",
      serviceType: "Homeowners and condo insurance",
      intro: [
        { type: 'h2', text: "An old city, and a beach the Census does not draw as a city" },
        { type: 'p', text: "This page covers St. Augustine and Ponte Vedra, and the slug is the city’s name because Ponte Vedra Beach is not incorporated. The City of St. Augustine has about 8,700 housing units. About 56% are detached houses. About 2% are in buildings of 50 or more. The median year built is 1980. About 44% of units were built before 1970, and about 2,200 units, roughly 25%, were built in 1939 or earlier. Of occupied homes, about 63% are owner-occupied. About 15% of units were vacant for seasonal use. About 27% of residents are 65 or older. A pre-1940 house near the bayfront is a different file from a 2015 house in Nocatee." },
        { type: 'p', text: "Nocatee is a census-designated place in St. Johns County, not a city. The 2020 Census counted 22,503 residents. The 2020–2024 estimate is about 27,400. About 99% of Nocatee’s housing units were built in 2000 or later, and the median year is 2015. About 85% are detached houses, and about 82% of occupied homes are owner-occupied. Palm Valley, about 19,800 people, and Sawgrass, about 4,900, are the census places that cover part of the Ponte Vedra Beach area. Sawgrass is older: median year 1986, and about 27% of its units were vacant for seasonal use. Those figures are not a Ponte Vedra city total, because no such total exists." },
        { type: 'p', text: "St. Augustine is not in the High-Velocity Hurricane Zone. FEMA’s status book gives the City of St. Augustine a map date of December 7, 2018, and CRS Class 4, class effective April 1, 2026. Unincorporated St. Johns County, which includes Ponte Vedra and Nocatee, uses the same map date and is Class 5, class effective May 1, 2016. St. Augustine Beach is Class 8, class effective May 1, 2008. A Ponte Vedra address uses the county class. It does not borrow the city’s Class 4. We serve both places from Florida City. City Hall is about 340 miles and about 6 hours 25 minutes away." }
      ],
      checklistTitle: "What we check on a St. Augustine or Ponte Vedra home",
      checklist: [
        "**The form and the community.** A city house is the City of St. Augustine. A Ponte Vedra house is unincorporated St. Johns County. St. Augustine Beach is a third community.",
        "**The December 7, 2018 map date**, and the panel for the lot. The city’s class is 4, effective April 1, 2026. The county class is 5.",
        "**Roof age and law and ordinance** on a city housing stock where about a quarter of units date from 1939 or earlier.",
        "**Wind mitigation on form OIR-B1-1802.** Outside the HVHZ, credits follow the form.",
        "**The hurricane deductible**, once per calendar year.",
        "**Flood on a separate policy.** Matthew’s bayfront water is not inside a homeowners form.",
        "**A newer Nocatee house** still needs the roof, the openings and the flood zone read. A 2015 median year is not a flood exclusion.",
        "**Seasonal vacancy** in the historic city and in Sawgrass. A house left empty has its own policy questions."
      ],
      body: [
        { type: 'h2', text: "Old houses, new subdivisions, and the same flood exclusion" },
        { type: 'p', text: "A wind-mitigation inspection records roof covering, roof deck attachment, roof-to-wall connection, roof geometry, secondary water resistance and opening protection. Florida Statute 627.0629 requires insurers to reflect the credits for what the form actually documents. These cities are outside the High-Velocity Hurricane Zone, so this is not a Miami-Dade Notice of Acceptance. Hurricane deductibles are offered at $500 or at 2%, 5% or 10% of the dwelling limit and apply once per calendar year. For policies issued or renewed since July 1, 2022, an insurer cannot refuse coverage only because the roof is under 15 years old. An older roof can still be actual cash value. Law and ordinance coverage is the part that can pay to rebuild to the current code. No homeowners policy and no HO-6 covers flood, including storm surge. An NFIP policy usually takes 30 days to start unless it is tied to a loan closing. The program caps are $250,000 for the building and $100,000 for contents. Those caps are not a rebuilding estimate. Property claims have a clock: notice of a new claim is generally due within one year, supplemental claims within 18 months. Florida Statute 718.111(11) requires a condo association to insure the building and to exclude the interior of the unit. That interior is an HO-6. Statute 627.714 requires at least $2,000 of loss-assessment coverage. Buildings of three or more habitable stories need a milestone inspection, generally at 30 years and every 10 years after, plus a structural integrity reserve study at least every 10 years." },
        { type: 'p', text: "The city’s older stock is the reason law and ordinance belongs on the declarations. A house from 1939 or earlier is not rebuilt to a 1939 code after a covered loss if the ordinance limit is missing. Nocatee’s stock is the opposite problem: almost all of it is recent, and the file is still a Florida homeowners file, with a hurricane deductible and a separate flood policy. We do not treat a new roof as proof that the lot is outside a flood zone." },
        { type: 'h2', text: "December 2018 maps, and water Matthew already put on the bayfront" },
        { type: 'p', text: "The county’s mitigation strategy says the current flood maps took effect on December 7, 2018, and it points to the county flood-zone viewer. The status book agrees on that map date for the city, the county and St. Augustine Beach. The class rates the flood program. It does not add flood to the house policy, and we do not print a percentage next to the class. Hurricane Matthew put up to 4 feet of water above ground in the city of St. Augustine, especially near the bayfront and the San Sebastian River, and it undermined beachfront structures in Ponte Vedra Beach. Irma later produced 3 to 5 feet of inundation along this northeast coast. The October 2026 county warning about northeast winds and high tides is a reminder that flood here is not only a named hurricane. M&K Agency is a family-owned agency with a team of 12 and more than 5,000 clients across Florida. Send us your policy and we’ll check your coverage." }
      ],
      officeTitle: "St. Augustine and Ponte Vedra, served from Florida City",
      office: [
        { type: 'p', text: "We do not have an office in St. Augustine or Ponte Vedra. The office is at **33550 S Dixie Hwy, Suite 102, Florida City, FL 33034**. City Hall is about 340 miles and about 6 hours 25 minutes in light traffic. Send the declarations, the wind-mitigation form and the community name by WhatsApp, text or email. A visit is by appointment." },
        { type: 'p', text: "Hours are Monday to Friday, 9 to 6, and Saturday by appointment. Call (305) 859-3953 or WhatsApp (971) 998-7313. During business hours an agent calls back within an hour." }
      ],
      faqTitle: "Home insurance for St. Augustine and Ponte Vedra: common questions",
      faq: [
        { q: "Does the city’s Class 4 apply in Ponte Vedra?", a: "No. Ponte Vedra is unincorporated St. Johns County, Class 5, class effective May 1, 2016. The city is Class 4, class effective April 1, 2026. Both use the December 7, 2018 map date. Neither class puts flood on a homeowners policy." },
        { q: "Is a house from before 1940 uninsurable?", a: "Not for that reason alone. Roof age, the ordinance limit and the flood zone still have to be read. About 2,200 of the city’s units were built in 1939 or earlier." },
        { q: "Is Nocatee part of this page?", a: "Nocatee is in St. Johns County and is not the City of St. Augustine. A Nocatee address uses the county flood community. This page describes Nocatee so a new subdivision is not treated as a historic-city house." },
        { q: "Did Matthew’s water belong on the homeowners policy?", a: "No. Flood, including storm surge, is a separate policy. Matthew’s report puts up to 4 feet of water in the city, especially near the bayfront." },
        { q: "Can you read the file remotely?", a: "Yes. Send the declarations by WhatsApp or email. We do not have an office in the city, and we do not promise a placement until we have read the file." }
      ],
      sources: sources("en", [...SRC]),
    },
    es: {
      metaTitle: "Seguro de Casa en St. Augustine, FL | M&K Agency",
      metaDesc: "Seguro de casa para St. Augustine y Ponte Vedra: mapas de 2018, casas históricas y marejada de Matthew. Fuera de la HVHZ. Desde Florida City.",
      breadcrumb: "St. Augustine",
      kicker: "Seguro de casa y condominio · St. Augustine y Ponte Vedra",
      h1a: "Seguro de casa para St. Augustine y Ponte Vedra,",
      h1b: "donde una casa de 1939 y una casa nueva de Nocatee no son el mismo expediente.",
      sub: "Una página para la ciudad histórica y la playa no incorporada. Envíe las declaraciones. En español, inglés o ruso.",
      serviceType: "Seguro de vivienda y condominio",
      intro: [
        { type: 'h2', text: "Una ciudad vieja, y una playa que el Censo no dibuja como ciudad" },
        { type: 'p', text: "Esta página cubre St. Augustine y Ponte Vedra, y el slug es el nombre de la ciudad porque Ponte Vedra Beach no está incorporada. La ciudad de St. Augustine tiene unas 8,700 viviendas. Cerca del 56% son casas separadas. Cerca del 2% está en edificios de 50 o más. El año mediano es 1980. Cerca del 44% es anterior a 1970, y unas 2,200 unidades, cerca del 25%, se construyeron en 1939 o antes. De las viviendas ocupadas, cerca del 63% las ocupa el dueño. Cerca del 15% estaba vacío por uso de temporada. Cerca del 27% de los residentes tiene 65 años o más. Una casa de antes de 1940 cerca de la bahía es un expediente distinto de una casa de 2015 en Nocatee." },
        { type: 'p', text: "Nocatee es un lugar censal del condado de St. Johns, no una ciudad. El Censo de 2020 contó 22,503 residentes. La estimación 2020–2024 es de unas 27,400. Cerca del 99% de las viviendas de Nocatee se construyó en 2000 o después, y el año mediano es 2015. Cerca del 85% son casas separadas, y cerca del 82% de las ocupadas las ocupa el dueño. Palm Valley, unas 19,800 personas, y Sawgrass, unas 4,900, son los lugares censales que cubren parte del área de Ponte Vedra Beach. Sawgrass es más viejo: año mediano 1986, y cerca del 27% de sus unidades estaba vacío por temporada. Esas cifras no son un total de ciudad de Ponte Vedra, porque ese total no existe." },
        { type: 'p', text: "St. Augustine no está en la High-Velocity Hurricane Zone. El libro de FEMA da a la ciudad una fecha de mapa del 7 de diciembre de 2018 y la clase CRS 4, efectiva desde el 1 de abril de 2026. El condado de St. Johns no incorporado, que incluye Ponte Vedra y Nocatee, usa la misma fecha de mapa y es clase 5, efectiva desde el 1 de mayo de 2016. St. Augustine Beach es clase 8, efectiva desde el 1 de mayo de 2008. Una dirección de Ponte Vedra usa la clase del condado. No toma la clase 4 de la ciudad. Atendemos ambos lugares desde Florida City. El ayuntamiento queda a unas 340 millas y unas 6 horas y 25 minutos." }
      ],
      checklistTitle: "Lo que revisamos en una casa de St. Augustine o Ponte Vedra",
      checklist: [
        "**La forma y la comunidad.** Una casa de la ciudad es la ciudad de St. Augustine. Una casa de Ponte Vedra es el condado no incorporado. St. Augustine Beach es una tercera comunidad.",
        "**La fecha de mapa del 7 de diciembre de 2018**, y el panel del lote. La clase de la ciudad es 4, efectiva desde el 1 de abril de 2026. La clase del condado es 5.",
        "**Edad del techo y law and ordinance** en una ciudad donde cerca de una cuarta parte de las viviendas es de 1939 o antes.",
        "**Mitigación de viento en el formulario OIR-B1-1802.**",
        "**El deducible de huracán**, una vez por año calendario.",
        "**Inundación en una póliza aparte.** El agua de Matthew en el frente de la bahía no está dentro de la forma de casa.",
        "**Una casa nueva de Nocatee** igual necesita leer el techo, las aberturas y la zona de inundación.",
        "**Vacancia de temporada** en la ciudad histórica y en Sawgrass."
      ],
      body: [
        { type: 'h2', text: "Casas viejas, urbanizaciones nuevas y la misma exclusión de inundación" },
        { type: 'p', text: "Una inspección de mitigación de viento anota la cubierta, la sujeción del deck, la conexión techo-pared, la geometría del techo, la resistencia secundaria al agua y la protección de aberturas. El Estatuto 627.0629 exige que la aseguradora refleje los créditos de lo que el formulario documenta. Estas ciudades están fuera de la High-Velocity Hurricane Zone, así que esto no es un Notice of Acceptance de Miami-Dade. El deducible de huracán se ofrece en $500 o en 2%, 5% o 10% del límite de la vivienda y aplica una vez por año calendario. En pólizas emitidas o renovadas desde el 1 de julio de 2022, la aseguradora no puede negar cobertura solo porque el techo tenga menos de 15 años. Un techo más viejo igual puede quedar en valor actual. Law and ordinance es la parte que puede pagar reconstruir según el código vigente. Ninguna póliza de casa ni un HO-6 cubre inundación, incluida la marejada. Una póliza del NFIP suele tardar 30 días en empezar, salvo que vaya atada al cierre de un préstamo. Los topes del programa son $250,000 para el edificio y $100,000 para el contenido. Esos topes no son un estimado de reconstrucción. Los reclamos de propiedad tienen plazo: el aviso de un reclamo nuevo suele vencer en un año, y los suplementarios en 18 meses. El Estatuto 718.111(11) exige que la asociación asegure el edificio y excluya el interior de la unidad. Ese interior es un HO-6. El Estatuto 627.714 exige al menos $2,000 de loss assessment. Los edificios de tres pisos habitables o más necesitan inspección de hito, en general a los 30 años y cada 10 después, y un estudio de reservas estructurales al menos cada 10 años." },
        { type: 'p', text: "El parque viejo de la ciudad es la razón de que law and ordinance esté en las declaraciones. Una casa de 1939 o antes no se reconstruye con un código de 1939 después de una pérdida cubierta si falta el límite de ordenanza. El parque de Nocatee es el problema contrario: casi todo es reciente, y el expediente sigue siendo un expediente de casa en Florida, con deducible de huracán y una póliza de inundación aparte. Un techo nuevo no prueba que el lote esté fuera de una zona de inundación." },
        { type: 'h2', text: "Mapas de diciembre de 2018, y el agua que Matthew ya puso en la bahía" },
        { type: 'p', text: "La estrategia de mitigación del condado dice que los mapas vigentes entraron en vigor el 7 de diciembre de 2018, y señala el visor de zonas del condado. El libro de FEMA coincide en esa fecha para la ciudad, el condado y St. Augustine Beach. La clase califica el programa. No mete la inundación en la póliza de casa, y no imprimimos un porcentaje junto a la clase. El huracán Matthew dejó hasta 4 pies de agua sobre el terreno en la ciudad de St. Augustine, sobre todo cerca del frente de la bahía y del río San Sebastian, y socavó estructuras frente a la playa en Ponte Vedra Beach. Irma después produjo de 3 a 5 pies de inundación en esta costa noreste. El aviso del condado de octubre de 2026, por vientos del noreste y mareas altas, recuerda que aquí la inundación no es solo un huracán con nombre. M&K Agency es una agencia familiar con un equipo de 12 personas y más de 5,000 clientes en toda Florida. Envíenos su póliza y la revisamos." }
      ],
      officeTitle: "St. Augustine y Ponte Vedra, desde Florida City",
      office: [
        { type: 'p', text: "No tenemos oficina en St. Augustine ni en Ponte Vedra. La oficina está en **33550 S Dixie Hwy, Suite 102, Florida City, FL 33034**. El ayuntamiento queda a unas 340 millas y unas 6 horas y 25 minutos sin tráfico pesado. Envíe las declaraciones, el formulario de mitigación y el nombre de la comunidad por WhatsApp, texto o correo. La visita es con cita." },
        { type: 'p', text: "Horario: lunes a viernes de 9 a 6, sábados con cita. Llame al (305) 859-3953 o escriba por WhatsApp al (971) 998-7313. Si la solicitud llega en horario de oficina, un agente devuelve la llamada en menos de una hora." }
      ],
      faqTitle: "Seguro de casa en St. Augustine y Ponte Vedra: preguntas",
      faq: [
        { q: "¿La clase 4 de la ciudad aplica en Ponte Vedra?", a: "No. Ponte Vedra es el condado de St. Johns no incorporado, clase 5, efectiva desde el 1 de mayo de 2016. La ciudad es clase 4, efectiva desde el 1 de abril de 2026. Ambos usan la fecha de mapa del 7 de diciembre de 2018. Ninguna clase mete la inundación en la póliza de casa." },
        { q: "¿Una casa de antes de 1940 no se puede asegurar?", a: "No solo por esa razón. Igual hay que leer la edad del techo, el límite de ordenanza y la zona de inundación. Unas 2,200 viviendas de la ciudad se construyeron en 1939 o antes." },
        { q: "¿Nocatee entra en esta página?", a: "Nocatee está en el condado de St. Johns y no es la ciudad de St. Augustine. Una dirección de Nocatee usa la comunidad de inundación del condado. Esta página describe Nocatee para que una urbanización nueva no se trate como una casa de la ciudad histórica." },
        { q: "¿El agua de Matthew correspondía a la póliza de casa?", a: "No. La inundación, incluida la marejada, es una póliza aparte. El informe de Matthew pone hasta 4 pies de agua en la ciudad, sobre todo cerca del frente de la bahía." },
        { q: "¿Pueden leer el expediente a distancia?", a: "Sí. Envíe las declaraciones por WhatsApp o correo. No tenemos oficina en la ciudad, y no prometemos una colocación hasta leer el expediente." }
      ],
      sources: sources("es", [...SRC]),
    },
    ru: {
      metaTitle: "Страховка дома в St. Augustine, FL | M&K Agency",
      metaDesc: "Страховка дома для St. Augustine и Ponte Vedra: карты 2018 года, старые дома и нагон Matthew. Вне HVHZ. Из Florida City.",
      breadcrumb: "St. Augustine",
      kicker: "Страховка дома и кондо · St. Augustine и Ponte Vedra",
      h1a: "Страховка дома для St. Augustine и Ponte Vedra —",
      h1b: "дом 1939 года и новый дом в Nocatee — разные дела.",
      sub: "Одна страница для исторического города и неинкорпорированного пляжа. Пришлите declarations. По-русски, по-английски или по-испански.",
      serviceType: "Страхование жилья и кондоминиума",
      intro: [
        { type: 'h2', text: "Старый город и пляж, который Census не рисует как город" },
        { type: 'p', text: "Эта страница покрывает St. Augustine и Ponte Vedra, и slug — имя города, потому что Ponte Vedra Beach не инкорпорирован. В городе St. Augustine около 8 700 единиц жилья. Около 56% — отдельные дома. Около 2% — в зданиях на 50 квартир и больше. Медианный год — 1980. Около 44% построено до 1970 года, и около 2 200 единиц, примерно 25%, — в 1939 году или раньше. Среди занятого жилья около 63% живут владельцы. Около 15% единиц пустовали как сезонные. Около 27% жителей старше 65 лет. Дом до 1940 года у бухты — другое дело, чем дом 2015 года в Nocatee." },
        { type: 'p', text: "Nocatee — переписной пункт округа St. Johns, не город. Перепись 2020 года насчитала 22 503 жителя. Оценка 2020–2024 годов — около 27 400. Около 99% жилья Nocatee построено в 2000 году или позже, медианный год — 2015. Около 85% — отдельные дома, и около 82% занятого жилья занимают владельцы. Palm Valley, около 19 800 человек, и Sawgrass, около 4 900, — переписные пункты, которые покрывают часть района Ponte Vedra Beach. Sawgrass старше: медианный год 1986, и около 27% единиц пустовали как сезонные. Это не городской итог Ponte Vedra: такого итога нет." },
        { type: 'p', text: "St. Augustine не входит в High-Velocity Hurricane Zone. Книга FEMA даёт городу дату карты 7 декабря 2018 года и CRS класс 4 с 1 апреля 2026 года. Неинкорпорированный округ St. Johns, включая Ponte Vedra и Nocatee, использует ту же дату карты и класс 5 с 1 мая 2016 года. St. Augustine Beach — класс 8 с 1 мая 2008 года. Адрес в Ponte Vedra берёт класс округа. Класс 4 города он не заимствует. Оба места мы обслуживаем из Florida City. До мэрии около 340 миль и около 6 часов 25 минут." }
      ],
      checklistTitle: "Что мы проверяем у дома в St. Augustine или Ponte Vedra",
      checklist: [
        "**Форма и сообщество.** Дом в городе — город St. Augustine. Дом в Ponte Vedra — неинкорпорированный округ. St. Augustine Beach — третье сообщество.",
        "**Дата карты 7 декабря 2018 года** и панель участка. Класс города — 4 с 1 апреля 2026 года. Класс округа — 5.",
        "**Возраст крыши и law and ordinance** там, где около четверти жилья города — 1939 года или раньше.",
        "**Wind mitigation по форме OIR-B1-1802.**",
        "**Ураганная франшиза**, один раз за календарный год.",
        "**Наводнение отдельным полисом.** Вода Matthew у бухты не входит в форму дома.",
        "**Новый дом в Nocatee** всё равно требует прочитать крышу, проёмы и зону затопления.",
        "**Сезонная пустота** в историческом городе и в Sawgrass."
      ],
      body: [
        { type: 'h2', text: "Старые дома, новые районы и то же исключение наводнения" },
        { type: 'p', text: "Инспекция wind mitigation записывает покрытие крыши, крепление настила, связь крыши со стеной, форму крыши, вторичную защиту от воды и защиту проёмов. Статут 627.0629 требует, чтобы страховая отразила кредиты за то, что форма реально подтверждает. Эти города вне High-Velocity Hurricane Zone, поэтому это не Miami-Dade Notice of Acceptance. Ураганная франшиза предлагается как $500 либо 2%, 5% или 10% лимита жилища и применяется один раз за календарный год. По полисам, выданным или продлённым с 1 июля 2022 года, страховая не может отказать только потому, что крыше меньше 15 лет. Более старая крыша всё ещё может считаться по actual cash value. Law and ordinance — часть, которая может оплатить восстановление по действующему коду. Ни полис дома, ни HO-6 не покрывает наводнение, включая штормовой нагон. Полис NFIP обычно начинает действовать через 30 дней, если он не привязан к закрытию кредита. Потолки программы — $250 000 на здание и $100 000 на имущество. Это не смета восстановления. У имущественного клейма есть срок: уведомление о новом клейме обычно нужно подать в течение года, дополнительное — в течение 18 месяцев. Статут 718.111(11) требует, чтобы ассоциация страховала здание и исключала интерьер квартиры. Этот интерьер — HO-6. Статут 627.714 требует не меньше $2 000 покрытия loss assessment. Зданиям от трёх жилых этажей нужна milestone inspection, обычно в 30 лет и затем каждые 10 лет, и structural integrity reserve study не реже чем раз в 10 лет." },
        { type: 'p', text: "Старый фонд города — причина, по которой law and ordinance должен быть в declarations. Дом 1939 года или раньше после покрытого убытка не восстанавливают по коду 1939 года, если лимита ordinance нет. Фонд Nocatee — обратная задача: почти всё новое, а дело всё равно флоридское: ураганная франшиза и отдельный полис от наводнения. Новая крыша не доказывает, что участок вне зоны затопления." },
        { type: 'h2', text: "Карты декабря 2018 года и вода, которую Matthew уже поставил у бухты" },
        { type: 'p', text: "Стратегия округа пишет, что действующие карты наводнения вступили в силу 7 декабря 2018 года, и указывает просмотр зон округа. Книга FEMA совпадает с этой датой для города, округа и St. Augustine Beach. Класс оценивает программу. Он не добавляет наводнение в полис дома, и процент рядом с классом мы не печатаем. Ураган Matthew дал до 4 футов воды над землёй в городе St. Augustine, особенно у набережной и реки San Sebastian, и подмыл дома у пляжа в Ponte Vedra Beach. Позже Irma дала затопление 3–5 футов на этом северо-восточном берегу. Предупреждение округа в октябре 2026 года о северо-восточном ветре и высокой воде напоминает, что наводнение здесь бывает и без именованного урагана. M&K Agency — семейное агентство: в команде 12 человек и больше 5 000 клиентов по всей Флориде. Пришлите нам свой полис — мы проверим покрытие." }
      ],
      officeTitle: "St. Augustine и Ponte Vedra обслуживаем из Florida City",
      office: [
        { type: 'p', text: "Офиса в St. Augustine и Ponte Vedra нет. Офис — **33550 S Dixie Hwy, Suite 102, Florida City, FL 33034**. До мэрии без плотного трафика около 340 миль и около 6 часов 25 минут. Пришлите declarations, форму wind mitigation и имя сообщества в WhatsApp, по SMS или почте. Визит — по записи." },
        { type: 'p', text: "Часы: понедельник–пятница с 9 до 6, суббота по записи. Телефон (305) 859-3953, WhatsApp (971) 998-7313. В рабочее время агент перезванивает в течение часа." }
      ],
      faqTitle: "Страховка дома в St. Augustine и Ponte Vedra: вопросы",
      faq: [
        { q: "Класс 4 города действует в Ponte Vedra?", a: "Нет. Ponte Vedra — неинкорпорированный округ St. Johns, класс 5 с 1 мая 2016 года. Город — класс 4 с 1 апреля 2026 года. У обоих дата карты 7 декабря 2018 года. Ни один класс не вкладывает наводнение в полис дома." },
        { q: "Дом до 1940 года нельзя застраховать?", a: "Не только по этой причине. Всё равно нужно прочитать возраст крыши, лимит ordinance и зону затопления. Около 2 200 единиц города построены в 1939 году или раньше." },
        { q: "Nocatee входит в эту страницу?", a: "Nocatee в округе St. Johns и это не город St. Augustine. Адрес в Nocatee берёт сообщество округа. Страница описывает Nocatee, чтобы новый район не считали домом исторического города." },
        { q: "Вода Matthew относилась к полису дома?", a: "Нет. Наводнение, включая нагон, — отдельный полис. Отчёт Matthew даёт до 4 футов воды в городе, особенно у набережной." },
        { q: "Можно разобрать дело удалённо?", a: "Да. Пришлите declarations в WhatsApp или на почту. Офиса в городе нет, и размещение мы не обещаем, пока не прочитаем дело." }
      ],
      sources: sources("ru", [...SRC]),
    },
  },
};
