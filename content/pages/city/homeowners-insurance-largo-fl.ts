import type { CityPage } from './types';
import { sources } from './sources';

// /homeowners-insurance-largo-fl. Facts checked 2026-12-30.
// ACS: units 46,806; detached 29.5%; mobile 12,198 (26.1%); 50+ 4,628 (9.9%); median 1978; pre-1990 76.3%.
// FEMA: FIRM 08/24/2021, CRS class 5 eff. 10/01/2026. City page agrees. Unincorporated Pinellas class 2 is not this address.
// Distinct from St. Petersburg (mobile ~2%) and Clearwater (mobile ~5%). Not HVHZ.
const SRC = ['acsLargo', 'fbcHvhz', 'femaCis', 'largoFlood', 'largoPlan', 'windForm', 'mitigation', 'roofAge', 'deductibles', 'claimDeadline', 'condoMaster', 'lossAssessment', 'floodsmart', 'nhcHelenePinellas', 'nhcMiltonNorth', 'msfh'] as const;

export const HOME_LARGO: CityPage = {
  path: "/homeowners-insurance-largo-fl",
  line: "home",
  kind: "city",
  area: "largo",
  parent: "/homeowners-insurance-pinellas-county-fl",
  heroImage: "home-04",
  published: '2026-12-30',
  modified: '2026-12-30',
  areaServed: [
    { '@type': "City", name: "Largo, FL" },
    { '@type': "AdministrativeArea", name: "Pinellas County, FL" },
  ],
  copy: {
    en: {
      metaTitle: "Home Insurance in Largo, FL | M&K Agency",
      metaDesc: "Home insurance in Largo: 1978 median year, manufactured homes, 2021 flood maps, CRS Class 5. Not the HVHZ. From Florida City.",
      breadcrumb: "Largo",
      kicker: "Home & condo insurance · Largo, FL",
      h1a: "Home insurance in Largo,",
      h1b: "where about one unit in four is a manufactured home.",
      sub: "Older than Cape Coral, different from the St. Petersburg and Clearwater pages, and about 5 hours 40 minutes from our office. Send the declarations.",
      serviceType: "Homeowners and condo insurance",
      intro: [
        { type: 'h2', text: "Fewer detached houses, and a manufactured-home share the beach pages do not have" },
        { type: 'p', text: "The 2020–2024 Census estimates count about 46,800 housing units in Largo and about 82,600 residents. About 30% of units are detached houses and about 7% are attached. About 10% are in buildings of 50 or more. Manufactured homes are about 12,200 units, about 26%. That share is the fact that separates Largo from the St. Petersburg page, where manufactured homes are about 2%, and from the Clearwater page, where they are about 5%. The median year built is 1978. About 76% of units were built before 1990. About 13% were built in 2000 or later. Of occupied homes, about 62% are owner-occupied. About 11% of units were vacant for seasonal use. About 28% of residents are 65 or older. A 1970s house, a manufactured home, and a unit in a larger building are three contracts." },
        { type: 'p', text: "Largo is not in the High-Velocity Hurricane Zone. FEMA’s status book gives the city a map date of August 24, 2021, and CRS Class 5, class effective October 1, 2026. The city’s flood page says the same class and the same class date. Unincorporated Pinellas is Class 2. A Largo address uses the city’s class. It does not borrow Class 2. The comprehensive plan says more than 4,000 properties sit in flood hazard zones, and that the shoreline is more than 3.5 miles, from Tampa Bay toward the Gulf. The city’s GIS lists mobile home parks. We do not reprint that list, and we do not treat every manufactured home as a 55-plus park." },
        { type: 'p', text: "We serve the city from Florida City. City Hall, 440 West Bay Drive, is about 300 miles and about 5 hours 40 minutes away in light traffic." }
      ],
      checklistTitle: "What we check on a Largo home, condo or manufactured home",
      checklist: [
        "**The form.** A detached house is usually an HO-3. A manufactured home is not an HO-3. A condo is an HO-6. About 26% of Largo’s units are manufactured homes.",
        "**The city’s CRS class.** Largo is Class 5, class effective October 1, 2026. Unincorporated Pinellas is Class 2. A Largo address uses Class 5.",
        "**The August 24, 2021 flood-map date**, and the panel for the lot.",
        "**Wind mitigation**, where the form applies. A manufactured home has its own wind questions.",
        "**The hurricane deductible** on a homeowners form.",
        "**Roof age** on a median-year-1978 house. About 76% of units were built before 1990.",
        "**Flood on a separate policy.** Helene’s neighboring gauges are not a depth for a Largo lot. The city still has bay and Gulf shoreline.",
        "**Age of the resident is not the form.** About 28% of residents are 65 or older. That does not make every policy a 55-plus contract."
      ],
      body: [
        { type: 'h2', text: "A 1978 median year, and a form that is often not an HO-3" },
        { type: 'p', text: "A wind-mitigation inspection records roof covering, roof deck attachment, roof-to-wall connection, roof geometry, secondary water resistance and opening protection. Florida Statute 627.0629 requires insurers to reflect the credits for what the form actually documents. These cities are outside the High-Velocity Hurricane Zone, so this is not a Miami-Dade Notice of Acceptance. Hurricane deductibles are offered at $500 or at 2%, 5% or 10% of the dwelling limit and apply once per calendar year. For policies issued or renewed since July 1, 2022, an insurer cannot refuse coverage only because the roof is under 15 years old. An older roof can still be actual cash value. Law and ordinance coverage is the part that can pay to rebuild to the current code. No homeowners policy and no HO-6 covers flood, including storm surge. An NFIP policy usually takes 30 days to start unless it is tied to a loan closing. The program caps are $250,000 for the building and $100,000 for contents. Those caps are not a rebuilding estimate. Property claims have a clock: notice of a new claim is generally due within one year, supplemental claims within 18 months. Florida Statute 718.111(11) requires a condo association to insure the building and to exclude the interior of the unit. That interior is an HO-6. Statute 627.714 requires at least $2,000 of loss-assessment coverage. Buildings of three or more habitable stories need a milestone inspection, generally at 30 years and every 10 years after, plus a structural integrity reserve study at least every 10 years." },
        { type: 'p', text: "About 12,200 manufactured homes are the Largo fact. A manufactured home is generally written on a manufactured-home form, not on the HO-3 used for a site-built house. Tie-downs, the age of the home, and whether the owner also owns the lot change the file. We do not promise that every park can be placed. The city’s comprehensive plan treats mobile and manufactured home communities as part of the housing stock and sets evacuation rules that include all mobile homes. That is a city safety rule. It is not an insurance form." },
        { type: 'h2', text: "The 2021 map, Class 5, and flood the house policy does not cover" },
        { type: 'p', text: "FEMA’s status book lists August 24, 2021 as Largo’s map date and Class 5, effective October 1, 2026. The city’s own flood page states Class 5 and that same class date. We do not print a percentage next to the class. Helene’s Clearwater Beach and St. Petersburg gauge readings are neighboring facts, already used on those city pages. They are not repeated here as a Largo depth. Milton’s rainfall table lists 16.88 inches at Largo McKay Creek. Rain that enters through a wind-created opening can be a homeowners claim. Water that rises from the bay, a creek or a street is flood. M&K Agency is a family-owned agency with a team of 12 and more than 5,000 clients across Florida. Send us your policy and we’ll check your coverage." }
      ],
      officeTitle: "Largo, served from Florida City",
      office: [
        { type: 'p', text: "We do not have an office in Largo. The office is at **33550 S Dixie Hwy, Suite 102, Florida City, FL 33034**. City Hall is about 300 miles and about 5 hours 40 minutes in light traffic. Send the declarations, and for a manufactured home the year and the tie-down information, by WhatsApp, text or email. A visit is by appointment." },
        { type: 'p', text: "Hours are Monday to Friday, 9 to 6, and Saturday by appointment. Call (305) 859-3953 or WhatsApp (971) 998-7313. During business hours an agent calls back within an hour." }
      ],
      faqTitle: "Home insurance in Largo: common questions",
      faq: [
        { q: "Is a manufactured home insured like a house?", a: "Usually not on the same form. About 26% of Largo’s housing units are manufactured homes. Send the year of the home and whether you own the lot. We do not promise a placement." },
        { q: "Which CRS class applies in Largo?", a: "Class 5, effective October 1, 2026, on FEMA’s status book and on the city’s flood page. The map date is August 24, 2021. Class 2 is unincorporated Pinellas, not a Largo address." },
        { q: "Is this the St. Petersburg homeowners page?", a: "No. St. Petersburg’s median year is older and its manufactured-home share is much smaller. Largo’s page is about the 1978 median and the manufactured-home share." },
        { q: "Did Helene’s beach gauges set the flood depth for Largo?", a: "No. Those gauges are in other cities. Largo has its own shoreline and its own flood panel." },
        { q: "Can you read the file remotely?", a: "Yes. Send the declarations by WhatsApp or email. We do not have an office in Largo." }
      ],
      sources: sources("en", [...SRC]),
    },
    es: {
      metaTitle: "Seguro de Casa en Largo, FL | M&K Agency",
      metaDesc: "Seguro de casa en Largo: año mediano 1978, casas manufacturadas, mapas de 2021 y CRS clase 5. Fuera de la HVHZ. Desde Florida City.",
      breadcrumb: "Largo",
      kicker: "Seguro de casa y condominio · Largo, FL",
      h1a: "Seguro de casa en Largo,",
      h1b: "donde cerca de una de cada cuatro viviendas es una casa manufacturada.",
      sub: "Más vieja que Cape Coral, distinta de las páginas de St. Petersburg y Clearwater, y a unas 5 horas y 40 minutos de nuestra oficina. Envíe las declaraciones.",
      serviceType: "Seguro de vivienda y condominio",
      intro: [
        { type: 'h2', text: "Menos casas separadas, y una parte de casas manufacturadas que las páginas de playa no tienen" },
        { type: 'p', text: "Las estimaciones del Censo de 2020–2024 cuentan unas 46,800 viviendas en Largo y unos 82,600 residentes. Cerca del 30% son casas separadas y cerca del 7% son adosadas. Cerca del 10% está en edificios de 50 o más. Las casas manufacturadas son unas 12,200 unidades, cerca del 26%. Esa parte es el hecho que separa a Largo de la página de St. Petersburg, donde las casas manufacturadas son cerca del 2%, y de la página de Clearwater, donde son cerca del 5%. El año mediano es 1978. Cerca del 76% es anterior a 1990. Cerca del 13% se construyó en 2000 o después. De las viviendas ocupadas, cerca del 62% las ocupa el dueño. Cerca del 11% estaba vacío por uso de temporada. Cerca del 28% de los residentes tiene 65 años o más. Una casa de los años 70, una casa manufacturada y una unidad en un edificio grande son tres contratos." },
        { type: 'p', text: "Largo no está en la High-Velocity Hurricane Zone. El libro de FEMA da a la ciudad una fecha de mapa del 24 de agosto de 2021 y la clase CRS 5, efectiva desde el 1 de octubre de 2026. La página de inundación de la ciudad dice la misma clase y la misma fecha. Pinellas no incorporado es clase 2. Una dirección de Largo usa la clase de la ciudad. No toma la clase 2. El plan integral dice que más de 4,000 propiedades están en zonas de riesgo de inundación, y que la costa supera 3.5 millas, de Tampa Bay hacia el Golfo. El GIS de la ciudad lista parques de casas móviles. No reimprimimos esa lista, y no tratamos cada casa manufacturada como un parque 55+." },
        { type: 'p', text: "Atendemos la ciudad desde Florida City. El ayuntamiento, 440 West Bay Drive, queda a unas 300 millas y unas 5 horas y 40 minutos sin tráfico pesado." }
      ],
      checklistTitle: "Lo que revisamos en una casa, un condominio o una casa manufacturada de Largo",
      checklist: [
        "**La forma.** Una casa separada suele ser un HO-3. Una casa manufacturada no es un HO-3. Un condominio es un HO-6. Cerca del 26% de las viviendas de Largo son casas manufacturadas.",
        "**La clase CRS de la ciudad.** Largo es clase 5, efectiva desde el 1 de octubre de 2026. Pinellas no incorporado es clase 2.",
        "**La fecha de mapa del 24 de agosto de 2021**, y el panel del lote.",
        "**Mitigación de viento**, donde el formulario aplica. Una casa manufacturada tiene sus propias preguntas de viento.",
        "**El deducible de huracán** en una forma de casa.",
        "**La edad del techo** en una casa de año mediano 1978. Cerca del 76% es anterior a 1990.",
        "**Inundación en una póliza aparte.** Los medidores vecinos de Helene no son una profundidad para un lote de Largo.",
        "**La edad del residente no es la forma.** Cerca del 28% tiene 65 años o más. Eso no convierte cada póliza en un contrato 55+."
      ],
      body: [
        { type: 'h2', text: "Un año mediano de 1978, y una forma que a menudo no es un HO-3" },
        { type: 'p', text: "Una inspección de mitigación de viento anota la cubierta, la sujeción del deck, la conexión techo-pared, la geometría del techo, la resistencia secundaria al agua y la protección de aberturas. El Estatuto 627.0629 exige que la aseguradora refleje los créditos de lo que el formulario documenta. Estas ciudades están fuera de la High-Velocity Hurricane Zone, así que esto no es un Notice of Acceptance de Miami-Dade. El deducible de huracán se ofrece en $500 o en 2%, 5% o 10% del límite de la vivienda y aplica una vez por año calendario. En pólizas emitidas o renovadas desde el 1 de julio de 2022, la aseguradora no puede negar cobertura solo porque el techo tenga menos de 15 años. Un techo más viejo igual puede quedar en valor actual. Law and ordinance es la parte que puede pagar reconstruir según el código vigente. Ninguna póliza de casa ni un HO-6 cubre inundación, incluida la marejada. Una póliza del NFIP suele tardar 30 días en empezar, salvo que vaya atada al cierre de un préstamo. Los topes del programa son $250,000 para el edificio y $100,000 para el contenido. Esos topes no son un estimado de reconstrucción. Los reclamos de propiedad tienen plazo: el aviso de un reclamo nuevo suele vencer en un año, y los suplementarios en 18 meses. El Estatuto 718.111(11) exige que la asociación asegure el edificio y excluya el interior de la unidad. Ese interior es un HO-6. El Estatuto 627.714 exige al menos $2,000 de loss assessment. Los edificios de tres pisos habitables o más necesitan inspección de hito, en general a los 30 años y cada 10 después, y un estudio de reservas estructurales al menos cada 10 años." },
        { type: 'p', text: "Unas 12,200 casas manufacturadas son el hecho de Largo. Una casa manufacturada por lo general se escribe en una forma de casa manufacturada, no en el HO-3 de una casa construida en el sitio. Los anclajes, la edad de la casa y si el dueño también es dueño del lote cambian el expediente. No prometemos que cada parque se pueda colocar. El plan integral trata las comunidades de casas móviles y manufacturadas como parte del parque de vivienda y fija reglas de evacuación que incluyen todas las casas móviles. Eso es una regla de seguridad de la ciudad. No es una forma de seguro." },
        { type: 'h2', text: "El mapa de 2021, la clase 5, y una inundación que la póliza de casa no cubre" },
        { type: 'p', text: "El libro de FEMA lista el 24 de agosto de 2021 como fecha de mapa de Largo y la clase 5, efectiva desde el 1 de octubre de 2026. La página de inundación de la ciudad dice la clase 5 y esa misma fecha. No imprimimos un porcentaje junto a la clase. Las lecturas de Helene en Clearwater Beach y en St. Petersburg son hechos vecinos, ya usados en esas páginas. Aquí no se repiten como profundidad de Largo. La tabla de lluvia de Milton lista 16.88 pulgadas en Largo McKay Creek. La lluvia que entra por una abertura abierta por el viento puede ser un reclamo de casa. El agua que sube de la bahía, de un arroyo o de una calle es inundación. M&K Agency es una agencia familiar con un equipo de 12 personas y más de 5,000 clientes en toda Florida. Envíenos su póliza y la revisamos." }
      ],
      officeTitle: "Largo, desde Florida City",
      office: [
        { type: 'p', text: "No tenemos oficina en Largo. La oficina está en **33550 S Dixie Hwy, Suite 102, Florida City, FL 33034**. El ayuntamiento queda a unas 300 millas y unas 5 horas y 40 minutos sin tráfico pesado. Envíe las declaraciones y, si es casa manufacturada, el año y la información de anclaje, por WhatsApp, texto o correo. La visita es con cita." },
        { type: 'p', text: "Horario: lunes a viernes de 9 a 6, sábados con cita. Llame al (305) 859-3953 o escriba por WhatsApp al (971) 998-7313. Si la solicitud llega en horario de oficina, un agente devuelve la llamada en menos de una hora." }
      ],
      faqTitle: "Seguro de casa en Largo: preguntas",
      faq: [
        { q: "¿Una casa manufacturada se asegura como una casa?", a: "Por lo general no con la misma forma. Cerca del 26% de las viviendas de Largo son casas manufacturadas. Envíe el año de la casa y si usted es dueño del lote. No prometemos una colocación." },
        { q: "¿Qué clase CRS aplica en Largo?", a: "Clase 5, efectiva desde el 1 de octubre de 2026, en el libro de FEMA y en la página de inundación de la ciudad. La fecha de mapa es el 24 de agosto de 2021. La clase 2 es Pinellas no incorporado, no una dirección de Largo." },
        { q: "¿Es la página de casa de St. Petersburg?", a: "No. El año mediano de St. Petersburg es más viejo y su parte de casas manufacturadas es mucho menor. La página de Largo trata el año mediano 1978 y la parte de casas manufacturadas." },
        { q: "¿Los medidores de playa de Helene fijaron la profundidad de Largo?", a: "No. Esos medidores están en otras ciudades. Largo tiene su propia costa y su propio panel." },
        { q: "¿Pueden leer el expediente a distancia?", a: "Sí. Envíe las declaraciones por WhatsApp o correo. No tenemos oficina en Largo." }
      ],
      sources: sources("es", [...SRC]),
    },
    ru: {
      metaTitle: "Страховка дома в Largo, FL | M&K Agency",
      metaDesc: "Страховка дома в Largo: медианный 1978 год, мобильные дома, карты 2021 года, CRS класс 5. Вне HVHZ. Из Florida City.",
      breadcrumb: "Largo",
      kicker: "Страховка дома и кондо · Largo, FL",
      h1a: "Страховка дома в Largo —",
      h1b: "примерно каждая четвёртая единица жилья — мобильный дом.",
      sub: "Старше Cape Coral, не страница St. Petersburg и не страница Clearwater, и около 5 часов 40 минут от нашего офиса. Пришлите declarations.",
      serviceType: "Страхование жилья и кондоминиума",
      intro: [
        { type: 'h2', text: "Меньше отдельных домов и доля мобильных домов, которой нет на пляжных страницах" },
        { type: 'p', text: "По оценке Census за 2020–2024 годы в Largo около 46 800 единиц жилья и около 82 600 жителей. Около 30% — отдельные дома, около 7% — таунхаусы. Около 10% — в зданиях на 50 квартир и больше. Мобильных домов около 12 200, около 26%. Эта доля отделяет Largo от страницы St. Petersburg, где мобильных домов около 2%, и от страницы Clearwater, где их около 5%. Медианный год — 1978. Около 76% построено до 1990 года. Около 13% — в 2000 году или позже. Среди занятого жилья около 62% живут владельцы. Около 11% единиц пустовали как сезонные. Около 28% жителей старше 65 лет. Дом 1970-х, мобильный дом и квартира в крупном здании — три договора." },
        { type: 'p', text: "Largo не входит в High-Velocity Hurricane Zone. Книга FEMA даёт городу дату карты 24 августа 2021 года и CRS класс 5 с 1 октября 2026 года. Страница города называет тот же класс и ту же дату. Неинкорпорированный Pinellas — класс 2. Адрес в Largo берёт класс города. Класс 2 он не заимствует. Комплексный план пишет, что больше 4 000 участков стоят в зонах риска затопления, а берег длиннее 3,5 мили, от Tampa Bay в сторону залива. GIS города перечисляет парки мобильных домов. Этот список мы не перепечатываем и не считаем каждый мобильный дом парком 55+." },
        { type: 'p', text: "Город мы обслуживаем из Florida City. До мэрии, 440 West Bay Drive, без плотного трафика около 300 миль и около 5 часов 40 минут." }
      ],
      checklistTitle: "Что мы проверяем у дома, кондо или мобильного дома в Largo",
      checklist: [
        "**Форма.** Отдельный дом обычно HO-3. Мобильный дом — не HO-3. Кондо — HO-6. Около 26% жилья Largo — мобильные дома.",
        "**Класс CRS города.** Largo — класс 5 с 1 октября 2026 года. Неинкорпорированный Pinellas — класс 2.",
        "**Дата карты 24 августа 2021 года** и панель участка.",
        "**Wind mitigation**, где форма применима. У мобильного дома свои вопросы по ветру.",
        "**Ураганная франшиза** на форме дома.",
        "**Возраст крыши** у дома медианного 1978 года. Около 76% построено до 1990 года.",
        "**Наводнение отдельным полисом.** Соседние датчики Helene — не глубина для участка в Largo.",
        "**Возраст жителя — не форма.** Около 28% старше 65 лет. Это не делает каждый полис договором 55+."
      ],
      body: [
        { type: 'h2', text: "Медианный 1978 год и форма, которая часто не HO-3" },
        { type: 'p', text: "Инспекция wind mitigation записывает покрытие крыши, крепление настила, связь крыши со стеной, форму крыши, вторичную защиту от воды и защиту проёмов. Статут 627.0629 требует, чтобы страховая отразила кредиты за то, что форма реально подтверждает. Эти города вне High-Velocity Hurricane Zone, поэтому это не Miami-Dade Notice of Acceptance. Ураганная франшиза предлагается как $500 либо 2%, 5% или 10% лимита жилища и применяется один раз за календарный год. По полисам, выданным или продлённым с 1 июля 2022 года, страховая не может отказать только потому, что крыше меньше 15 лет. Более старая крыша всё ещё может считаться по actual cash value. Law and ordinance — часть, которая может оплатить восстановление по действующему коду. Ни полис дома, ни HO-6 не покрывает наводнение, включая штормовой нагон. Полис NFIP обычно начинает действовать через 30 дней, если он не привязан к закрытию кредита. Потолки программы — $250 000 на здание и $100 000 на имущество. Это не смета восстановления. У имущественного клейма есть срок: уведомление о новом клейме обычно нужно подать в течение года, дополнительное — в течение 18 месяцев. Статут 718.111(11) требует, чтобы ассоциация страховала здание и исключала интерьер квартиры. Этот интерьер — HO-6. Статут 627.714 требует не меньше $2 000 покрытия loss assessment. Зданиям от трёх жилых этажей нужна milestone inspection, обычно в 30 лет и затем каждые 10 лет, и structural integrity reserve study не реже чем раз в 10 лет." },
        { type: 'p', text: "Около 12 200 мобильных домов — факт Largo. Мобильный дом обычно пишут на форме мобильного дома, а не на HO-3 для дома на фундаменте. Крепления, возраст дома и то, владеет ли хозяин участком, меняют дело. Мы не обещаем, что каждый парк можно разместить. Комплексный план считает сообщества мобильных домов частью жилого фонда и задаёт правила эвакуации, которые включают все мобильные дома. Это правило безопасности города. Это не страховая форма." },
        { type: 'h2', text: "Карта 2021 года, класс 5 и наводнение, которое полис дома не покрывает" },
        { type: 'p', text: "Книга FEMA указывает 24 августа 2021 года как дату карты Largo и класс 5 с 1 октября 2026 года. Страница города называет класс 5 и ту же дату. Процент рядом с классом мы не печатаем. Показания Helene на Clearwater Beach и в St. Petersburg — соседние факты, уже использованные на тех страницах. Здесь они не повторяются как глубина Largo. В таблице осадков Milton у Largo McKay Creek 16,88 дюйма. Дождь через проём, открытый ветром, может быть клеймом по полису дома. Вода из залива, ручья или с улицы — наводнение. M&K Agency — семейное агентство: в команде 12 человек и больше 5 000 клиентов по всей Флориде. Пришлите нам свой полис — мы проверим покрытие." }
      ],
      officeTitle: "Largo обслуживаем из Florida City",
      office: [
        { type: 'p', text: "Офиса в Largo нет. Офис — **33550 S Dixie Hwy, Suite 102, Florida City, FL 33034**. До мэрии без плотного трафика около 300 миль и около 5 часов 40 минут. Пришлите declarations и, для мобильного дома, год и сведения о креплениях в WhatsApp, по SMS или почте. Визит — по записи." },
        { type: 'p', text: "Часы: понедельник–пятница с 9 до 6, суббота по записи. Телефон (305) 859-3953, WhatsApp (971) 998-7313. В рабочее время агент перезванивает в течение часа." }
      ],
      faqTitle: "Страховка дома в Largo: вопросы",
      faq: [
        { q: "Мобильный дом страхуют как обычный дом?", a: "Обычно не на той же форме. Около 26% жилья Largo — мобильные дома. Пришлите год дома и скажите, владеете ли вы участком. Размещение мы не обещаем." },
        { q: "Какой класс CRS действует в Largo?", a: "Класс 5 с 1 октября 2026 года, по книге FEMA и по странице города. Дата карты — 24 августа 2021 года. Класс 2 — неинкорпорированный Pinellas, не адрес в Largo." },
        { q: "Это страница дома St. Petersburg?", a: "Нет. У St. Petersburg медианный год старше, а доля мобильных домов намного меньше. Страница Largo — про медианный 1978 год и долю мобильных домов." },
        { q: "Датчики Helene на пляже задали глубину для Largo?", a: "Нет. Эти датчики в других городах. У Largo свой берег и своя панель." },
        { q: "Можно разобрать дело удалённо?", a: "Да. Пришлите declarations в WhatsApp или на почту. Офиса в Largo нет." }
      ],
      sources: sources("ru", [...SRC]),
    },
  },
};
