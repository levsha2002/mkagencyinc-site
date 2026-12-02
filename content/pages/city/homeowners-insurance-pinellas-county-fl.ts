import type { CityPage } from './types';
import { sources } from './sources';

// /[lang]/homeowners-insurance-pinellas-county-fl. Facts checked 2026-12-02.
// ACS: units 520,107; detached 48.0%; 50+ 57,369 (11.0%); mobile 46,813 (9.0%);
// median 1977; pre-1990 78.3%; since 2000 12.5%; owner 69.5%; seasonal 47,815 (9.2%); age 65+ 26.4%.
// FEMA: unincorporated Pinellas map 08/24/2021, class 2 eff. 04/01/2024.
// St. Petersburg class 5 eff. 10/01/2016. Clearwater class 5 eff. 04/01/2025.
// Largo class 5 eff. 10/01/2026. Seminole: no class. St. Pete Beach class 6 eff. 05/01/2016.
// A city address is not class 2. Clearwater Beach is inside Clearwater.
// Not HVHZ. No CRS percent. Helene sensors are the barrier side. Milton 1–2 ft in the bay.
// OSRM: St. Petersburg 285.7 mi / 316.3 min; Clearwater 303.7 mi / 344.7 min.
const SRC = ['acsPinellas', 'fbcHvhz', 'femaCis', 'windForm', 'mitigation', 'roofAge', 'deductibles', 'claimDeadline', 'condoMaster', 'lossAssessment', 'condoInspections', 'floodsmart', 'nhcHelenePinellas', 'nhcMiltonNorth', 'msfh'] as const;

export const HOME_PINELLAS: CityPage = {
  path: '/homeowners-insurance-pinellas-county-fl',
  line: 'home',
  kind: 'county',
  area: 'pinellas',
  heroImage: 'home-09',
  published: '2026-12-02',
  modified: '2026-12-02',
  served: [
    { name: 'St. Petersburg', path: '/homeowners-insurance-st-petersburg-fl' },
    { name: 'Clearwater', path: '/homeowners-insurance-clearwater-fl' },
    { name: 'Largo' },
    { name: 'Pinellas Park' },
    { name: 'Dunedin' },
    { name: 'Tarpon Springs' },
    { name: 'Seminole' },
    { name: 'Palm Harbor' },
    { name: 'St. Pete Beach' },
    { name: 'Treasure Island' },
    { name: 'Madeira Beach' },
  ],
  areaServed: [
    { '@type': 'AdministrativeArea', name: 'Pinellas County, FL' },
  ],
  copy: {
    en: {
      metaTitle: 'Home Insurance in Pinellas County, FL | M&K Agency',
      metaDesc: 'Home insurance in Pinellas County: 1977 median year, CRS class by city, 2021 flood maps. Not the HVHZ. Reviewed from Florida City.',
      breadcrumb: 'Pinellas County',
      kicker: 'Home & condo insurance · Pinellas County',
      h1a: 'Home insurance in Pinellas County,',
      h1b: 'where Class 2 is the unincorporated county, not your city.',
      sub: 'St. Petersburg and Clearwater have their own pages. The barrier islands and the inland cities do not. An older county, a large mobile-home count, and two long drives. Send the declarations. English, Spanish or Russian.',
      serviceType: 'Homeowners and condo insurance',
      intro: [
        { type: 'h2', text: 'Older than it looks from the beach towers' },
        { type: 'p', text: 'The 2020–2024 Census estimates count about 520,000 housing units in Pinellas County and about 963,000 residents. About 48% of units are detached houses. About 11%, roughly 57,000 units, are in buildings of 50 or more. Manufactured homes are about 47,000 units, roughly 9%, a much larger share than in either St. Petersburg or Clearwater alone. The median year built is 1977. About 78% of units were built before 1990. About 13% were built in 2000 or later. Of the occupied homes, about 70% are owner-occupied. About 48,000 units, roughly 9%, were vacant for seasonal use. About 26% of residents are 65 or older. A 1970s house in Largo, a manufactured home, a beach condo and a St. Petersburg tower are four files. St. Pete Beach, Treasure Island and Madeira Beach are not the city of St. Petersburg. Clearwater Beach is inside Clearwater.' },
        { type: 'p', text: 'Pinellas County is not in the High-Velocity Hurricane Zone. Section 1620 limits that zone to Miami-Dade and Broward. We do not print one design wind speed for the barrier islands and the interior. FEMA’s status book lists August 24, 2021 as the map date across these communities. Unincorporated Pinellas is CRS Class 2, class effective April 1, 2024. St. Petersburg is Class 5, class effective October 1, 2016. Clearwater is Class 5, class effective April 1, 2025. Largo is Class 5, class effective October 1, 2026. Seminole has no class on the book. St. Pete Beach is Class 6, class effective May 1, 2016. A city address uses that city’s class. It does not borrow Class 2.' },
        { type: 'p', text: 'We serve the county from Florida City. There is no office here. St. Petersburg City Hall is about 286 miles and about 5 hours 15 minutes in light traffic. Clearwater City Hall is about 304 miles and about 5 hours 45 minutes. We have not published a separate time for the other cities.' },
      ],
      checklistTitle: 'What we check on a Pinellas County home or condo',
      checklist: [
        '**The form.** A detached house is usually an HO-3. A tower unit is an HO-6. About 47,000 manufactured homes are a third contract.',
        '**The city’s class, not Class 2,** unless the address is actually in unincorporated Pinellas. St. Petersburg and Clearwater are both Class 5, with different class dates.',
        '**The August 24, 2021 map date**, and the panel. St. Pete Beach is not St. Petersburg. Clearwater Beach is inside Clearwater, and the panel can still differ from a mainland lot.',
        '**Wind mitigation on form OIR-B1-1802.**',
        '**The hurricane deductible**, $500 or 2%, 5% or 10%, once per calendar year.',
        '**Roof age** on a median year of 1977 and on a stock that is about 78% pre-1990.',
        '**On a condo, the master exclusions, the HO-6, and loss assessment above $2,000.** Age past 30 years is not proof the milestone inspection is done.',
        '**Flood on a separate policy.** Helene’s barrier-island sensors are not a depth for Largo.',
      ],
      body: [
        { type: 'h2', text: 'Three contracts in one county' },
        { type: 'p', text: 'A wind-mitigation inspection records the roof and the openings. Statute 627.0629 requires the credits the form documents. This is not a Miami-Dade Notice of Acceptance. My Safe Florida Home grants are not automatic. Hurricane deductibles are $500 or 2%, 5% or 10% of the dwelling limit, once per calendar year. Since July 1, 2022, an insurer cannot refuse coverage only because a roof is under 15 years old. An older roof can still be actual cash value. With a median year of 1977 and about 78% of units built before 1990, the old-roof question is ordinary. About 57,000 units are in buildings of 50 or more. Statute 718.111(11) excludes the unit interior from the master policy. That interior is an HO-6. Loss-assessment coverage has a $2,000 floor. A reserve or milestone bill is generally not that claim. Buildings of three or more habitable stories need a milestone inspection, generally at 30 years, and a structural integrity reserve study at least every 10 years. About 47,000 manufactured homes are not that statute and not an HO-3 assumption. Read the declarations of the building in front of you.' },
        { type: 'h2', text: 'Class 2 is a real rating. It is not the rating of St. Petersburg or Clearwater.' },
        { type: 'p', text: 'No homeowners policy and no HO-6 covers flood, including storm surge. The class rates the floodplain program. It is not a coverage limit, and we do not print a percentage beside it. Unincorporated Pinellas at Class 2 is a different community from a city at Class 5 or Class 6, even when the map date is the same August 24, 2021. Seminole’s lack of a class is not the same as Class 2. Hurricane Helene, on the night of September 26, 2024, put 5 to 7 feet of inundation above ground from the Anclote River to Longboat Key and inside Tampa Bay, on the hurricane center’s analysis. Barrier-island sensors measured 7.23 feet at Fred Howard Park, 6.75 feet at Clearwater Beach and 7.26 feet at Madeira Beach, above mean higher high water. The Clearwater Beach gauge shows 6.67 feet of inundation, and the St. Petersburg gauge shows 6.31. Those are not a depth for every inland lot. Milton, two weeks later, is about 1 to 2 feet in the bay, not a second Helene. An NFIP policy usually takes 30 days to start unless it is tied to a closing. The caps are $250,000 for the building and $100,000 for contents. Notice of a new claim is generally due within one year, and a supplemental claim within 18 months. M&K Agency is family-owned, with a team of 12 and more than 5,000 clients across Florida. **Send us your policy and we’ll check your coverage.**' },
      ],
      officeTitle: 'Pinellas County, served from Florida City',
      office: [
        { type: 'p', text: 'We do not have an office in the county. The office is at **33550 S Dixie Hwy, Suite 102, Florida City, FL 33034**. The two drives we computed are about 286 miles and about 5 hours 15 minutes to St. Petersburg City Hall, and about 304 miles and about 5 hours 45 minutes to Clearwater City Hall. Send the declarations, the wind-mitigation form and, for a condo, the association certificate by WhatsApp, text or email. Name the city. A visit is by appointment.' },
        { type: 'p', text: 'Hours are Monday to Friday, 9 to 6, and Saturday by appointment. Call (305) 859-3953 or WhatsApp (971) 998-7313. During business hours an agent calls back within an hour.' },
      ],
      faqTitle: 'Home insurance in Pinellas County: common questions',
      faq: [
        { q: 'Is Pinellas County in the High-Velocity Hurricane Zone?', a: 'No. Only Miami-Dade and Broward are. We do not quote one design wind speed for a barrier island and an inland lot. Being outside the zone did not stop the 2024 readings on the barrier side.' },
        { q: 'Does Class 2 apply to my address?', a: 'Only if the address is in unincorporated Pinellas. That class is effective April 1, 2024. St. Petersburg is Class 5 effective October 1, 2016. Clearwater is Class 5 effective April 1, 2025. Largo is Class 5 effective October 1, 2026. St. Pete Beach is Class 6 effective May 1, 2016. Seminole has no class on the status book. The map date is August 24, 2021. None of the classes puts flood on a homeowners policy.' },
        { q: 'Which places have their own page?', a: 'St. Petersburg and Clearwater each have a homeowners page and a car page. Largo, Pinellas Park, Dunedin, Tarpon Springs, Seminole, Palm Harbor, St. Pete Beach, Treasure Island and Madeira Beach are listed here without a page. The address still decides the community and the form.' },
        { q: 'I bought a condo on a barrier island from abroad. What do you need?', a: 'The contract, the association certificate and the city. St. Pete Beach is not St. Petersburg. Clearwater Beach is inside Clearwater. Buying from abroad does not move flood onto the HO-6 and does not prove a milestone inspection is done. Send the file by WhatsApp or email. We do not promise a placement until we have read it.' },
        { q: 'Can you read the file without a drive to Florida City?', a: 'Yes. The two drives we publish are about 5 hours 15 minutes to St. Petersburg and about 5 hours 45 minutes to Clearwater, in light traffic. Send the declarations and name the city. We do not have an office in the county.' },
      ],
      sources: sources('en', [...SRC]),
    },
    es: {
      metaTitle: 'Seguro de Casa en el condado Pinellas | M&K Agency',
      metaDesc: 'Seguro de casa en el condado de Pinellas: año mediano 1977, clase CRS según la ciudad y mapas de 2021. Fuera de la HVHZ. Desde Florida City.',
      breadcrumb: 'Condado Pinellas',
      kicker: 'Seguro de casa y condominio · condado de Pinellas',
      h1a: 'Seguro de casa en el condado de Pinellas,',
      h1b: 'donde la clase 2 es el condado no incorporado, no su ciudad.',
      sub: 'St. Petersburg y Clearwater tienen su propia página. Las islas barrera y las ciudades del interior, no. Un condado más viejo, muchas casas manufacturadas y dos viajes largos. Envíe las declaraciones. En español, inglés o ruso.',
      serviceType: 'Seguro de vivienda y condominio',
      intro: [
        { type: 'h2', text: 'Más viejo de lo que parecen las torres de la playa' },
        { type: 'p', text: 'Las estimaciones del Censo de 2020–2024 cuentan unas 520,000 viviendas en el condado de Pinellas y unos 963,000 residentes. Cerca del 48% son casas separadas. Cerca del 11%, unas 57,000 unidades, están en edificios de 50 o más. Las casas manufacturadas son unas 47,000 unidades, cerca del 9%, una parte mucho mayor que en St. Petersburg o en Clearwater por separado. El año mediano es 1977. Cerca del 78% es anterior a 1990. Cerca del 13% se construyó en 2000 o después. De las viviendas ocupadas, cerca del 70% las ocupa el dueño. Unas 48,000 unidades, cerca del 9%, estaban vacías por uso de temporada. Cerca del 26% de los residentes tiene 65 años o más. Una casa de los años 70 en Largo, una casa manufacturada, un condominio de playa y una torre de St. Petersburg son cuatro expedientes. St. Pete Beach, Treasure Island y Madeira Beach no son la ciudad de St. Petersburg. Clearwater Beach está dentro de Clearwater.' },
        { type: 'p', text: 'El condado de Pinellas no está en la High-Velocity Hurricane Zone. La sección 1620 limita esa zona a Miami-Dade y Broward. No imprimimos una sola velocidad de viento de diseño para las islas barrera y el interior. El libro de FEMA lista el 24 de agosto de 2021 como fecha de mapa de estas comunidades. Pinellas no incorporado es CRS clase 2, efectiva desde el 1 de abril de 2024. St. Petersburg es clase 5, efectiva desde el 1 de octubre de 2016. Clearwater es clase 5, efectiva desde el 1 de abril de 2025. Largo es clase 5, efectiva desde el 1 de octubre de 2026. Seminole no tiene clase en el libro. St. Pete Beach es clase 6, efectiva desde el 1 de mayo de 2016. Una dirección de ciudad usa la clase de esa ciudad. No toma la clase 2.' },
        { type: 'p', text: 'Atendemos el condado desde Florida City. No hay oficina aquí. El ayuntamiento de St. Petersburg queda a unas 286 millas y unas 5 horas y 15 minutos sin tráfico pesado. El de Clearwater queda a unas 304 millas y unas 5 horas y 45 minutos. No publicamos un tiempo distinto para las otras ciudades.' },
      ],
      checklistTitle: 'Lo que revisamos en una casa o un condominio del condado de Pinellas',
      checklist: [
        '**La forma.** Una casa separada suele ser un HO-3. Una unidad en una torre es un HO-6. Unas 47,000 casas manufacturadas son un tercer contrato.',
        '**La clase de la ciudad, no la clase 2,** salvo que la dirección esté de verdad en Pinellas no incorporado. St. Petersburg y Clearwater son clase 5, con fechas de clase distintas.',
        '**La fecha de mapa del 24 de agosto de 2021**, y el panel. St. Pete Beach no es St. Petersburg. Clearwater Beach está dentro de Clearwater, y el panel igual puede diferir de un lote del continente.',
        '**Mitigación de viento en el formulario OIR-B1-1802.**',
        '**El deducible de huracán**, $500 o 2%, 5% o 10%, una vez por año calendario.',
        '**La edad del techo** con un año mediano de 1977 y un inventario que es cerca del 78% anterior a 1990.',
        '**En un condominio, las exclusiones de la póliza maestra, el HO-6 y el loss assessment por encima de $2,000.** Pasar de 30 años no prueba que la inspección de hito esté hecha.',
        '**Inundación en una póliza aparte.** Los sensores de Helene en las islas barrera no son una profundidad para Largo.',
      ],
      body: [
        { type: 'h2', text: 'Tres contratos en un condado' },
        { type: 'p', text: 'Una inspección de mitigación anota el techo y las aberturas. El estatuto 627.0629 exige los créditos que documenta el formulario. Esto no es un Notice of Acceptance de Miami-Dade. Los subsidios de My Safe Florida Home no son automáticos. Los deducibles de huracán son $500 o 2%, 5% o 10% del límite de la vivienda, una vez por año calendario. Desde el 1 de julio de 2022, una aseguradora no puede rechazar la cobertura solo porque el techo tiene menos de 15 años. Un techo más viejo igual puede ser valor real. Con un año mediano de 1977 y cerca del 78% de las unidades anteriores a 1990, la pregunta del techo viejo es ordinaria. Unas 57,000 unidades están en edificios de 50 o más. El estatuto 718.111(11) excluye el interior de la unidad de la póliza maestra. Ese interior es un HO-6. El loss assessment tiene un piso de $2,000. Una factura de reservas o de hito en general no es ese reclamo. Los edificios de tres pisos habitables o más necesitan una inspección de hito, en general a los 30 años, y un estudio de reservas estructurales al menos cada 10 años. Unas 47,000 casas manufacturadas no son ese estatuto ni la suposición de un HO-3. Lea las declaraciones del edificio que tiene delante.' },
        { type: 'h2', text: 'La clase 2 es una calificación real. No es la de St. Petersburg ni la de Clearwater.' },
        { type: 'p', text: 'Ninguna póliza de casa y ningún HO-6 cubren inundación, incluida la marejada. La clase califica el programa de llanura de inundación. No es un límite de cobertura, y no imprimimos un porcentaje junto a ella. Pinellas no incorporado en clase 2 es otra comunidad que una ciudad en clase 5 o clase 6, aunque la fecha del mapa sea la misma, el 24 de agosto de 2021. Que Seminole no tenga clase no es lo mismo que la clase 2. El huracán Helene, en la noche del 26 de septiembre de 2024, puso de 5 a 7 pies de inundación sobre el terreno desde el río Anclote hasta Longboat Key y dentro de Tampa Bay, en el análisis del centro de huracanes. Sensores de isla barrera midieron 7.23 pies en Fred Howard Park, 6.75 pies en Clearwater Beach y 7.26 pies en Madeira Beach, por encima de la pleamar media más alta. El medidor de Clearwater Beach muestra 6.67 pies de inundación, y el de St. Petersburg muestra 6.31. No son una profundidad para cada lote interior. Milton, dos semanas después, es cerca de 1 a 2 pies en la bahía, no un segundo Helene. Una póliza del NFIP normalmente tarda 30 días en empezar, salvo que esté atada a un cierre. Los topes son $250,000 para el edificio y $100,000 para el contenido. El aviso de un reclamo nuevo en general vence en un año, y uno suplementario en 18 meses. M&K Agency es una agencia familiar, con un equipo de 12 personas y más de 5,000 clientes en toda Florida. **Envíenos su póliza y la revisamos.**' },
      ],
      officeTitle: 'Condado de Pinellas, desde Florida City',
      office: [
        { type: 'p', text: 'No tenemos oficina en el condado. La oficina está en **33550 S Dixie Hwy, Suite 102, Florida City, FL 33034**. Los dos trayectos que calculamos son unas 286 millas y unas 5 horas y 15 minutos hasta el ayuntamiento de St. Petersburg, y unas 304 millas y unas 5 horas y 45 minutos hasta el de Clearwater. Envíe las declaraciones, el formulario de mitigación y, si es un condominio, el certificado de la asociación por WhatsApp, texto o correo. Nombre la ciudad. La visita es con cita.' },
        { type: 'p', text: 'Horario: lunes a viernes de 9 a 6, sábados con cita. Llame al (305) 859-3953 o escriba por WhatsApp al (971) 998-7313. En horario de oficina un agente devuelve la llamada en menos de una hora.' },
      ],
      faqTitle: 'Seguro de casa en el condado de Pinellas: preguntas',
      faq: [
        { q: '¿El condado de Pinellas está en la High-Velocity Hurricane Zone?', a: 'No. Solo Miami-Dade y Broward lo están. No citamos una sola velocidad de viento de diseño para una isla barrera y un lote interior. Estar fuera de la zona no detuvo las lecturas de 2024 del lado barrera.' },
        { q: '¿La clase 2 aplica a mi dirección?', a: 'Solo si la dirección está en Pinellas no incorporado. Esa clase es efectiva desde el 1 de abril de 2024. St. Petersburg es clase 5 desde el 1 de octubre de 2016. Clearwater es clase 5 desde el 1 de abril de 2025. Largo es clase 5 desde el 1 de octubre de 2026. St. Pete Beach es clase 6 desde el 1 de mayo de 2016. Seminole no tiene clase en el libro. La fecha del mapa es el 24 de agosto de 2021. Ninguna clase mete la inundación en la póliza de casa.' },
        { q: '¿Qué lugares tienen su propia página?', a: 'St. Petersburg y Clearwater tienen cada uno una página de casa y una de auto. Largo, Pinellas Park, Dunedin, Tarpon Springs, Seminole, Palm Harbor, St. Pete Beach, Treasure Island y Madeira Beach figuran aquí sin página. La dirección igual decide la comunidad y la forma.' },
        { q: 'Compré un condominio en una isla barrera desde el extranjero. ¿Qué necesitan?', a: 'El contrato, el certificado de la asociación y la ciudad. St. Pete Beach no es St. Petersburg. Clearwater Beach está dentro de Clearwater. Comprar desde el extranjero no mete la inundación en el HO-6 y no prueba que la inspección de hito esté hecha. Envíe el expediente por WhatsApp o por correo. No prometemos colocar una póliza hasta leerlo.' },
        { q: '¿Pueden leer el expediente sin que yo maneje hasta Florida City?', a: 'Sí. Los dos trayectos que publicamos son unas 5 horas y 15 minutos hasta St. Petersburg y unas 5 horas y 45 minutos hasta Clearwater, sin tráfico pesado. Envíe las declaraciones y nombre la ciudad. No tenemos oficina en el condado.' },
      ],
      sources: sources('es', [...SRC]),
    },
    ru: {
      metaTitle: 'Страховка дома округа Pinellas, FL | M&K Agency',
      metaDesc: 'Страховка дома в округе Pinellas: медианный год 1977, класс CRS по городу, карты 2021 года. Вне HVHZ. Проверка из Florida City.',
      breadcrumb: 'Округ Pinellas',
      kicker: 'Страховка дома и кондо · округ Pinellas',
      h1a: 'Страховка дома в округе Pinellas —',
      h1b: 'класс 2 — это неинкорпорированный округ, не ваш город.',
      sub: 'У St. Petersburg и Clearwater есть свои страницы. У барьерных островов и внутренних городов — нет. Округ старше, много мобильных домов и два долгих пути. Пришлите declarations. По-русски, по-английски или по-испански.',
      serviceType: 'Страхование дома и кондоминиума',
      intro: [
        { type: 'h2', text: 'Старше, чем кажется по пляжным башням' },
        { type: 'p', text: 'По оценке Census за 2020–2024 годы в округе Pinellas около 520 000 единиц жилья и около 963 000 жителей. Около 48% — отдельные дома. Около 11%, примерно 57 000 единиц, — в зданиях на 50 квартир и больше. Мобильных домов около 47 000, примерно 9%, — доля заметно больше, чем в одном только St. Petersburg или Clearwater. Медианный год — 1977. Около 78% построено до 1990 года. Около 13% — в 2000 году или позже. Среди занятого жилья около 70% живут владельцы. Около 48 000 единиц, примерно 9%, пустовали как сезонные. Около 26% жителей старше 65 лет. Дом 1970-х в Largo, мобильный дом, пляжное кондо и башня в St. Petersburg — четыре дела. St. Pete Beach, Treasure Island и Madeira Beach — не город St. Petersburg. Clearwater Beach внутри Clearwater.' },
        { type: 'p', text: 'Округ Pinellas не входит в High-Velocity Hurricane Zone. Раздел 1620 ограничивает эту зону округами Miami-Dade и Broward. Одну расчётную скорость ветра для барьерных островов и внутренней части мы не печатаем. Книга FEMA указывает 24 августа 2021 года как дату карты этих сообществ. Неинкорпорированный Pinellas — CRS класс 2 с 1 апреля 2024 года. St. Petersburg — класс 5 с 1 октября 2016 года. Clearwater — класс 5 с 1 апреля 2025 года. Largo — класс 5 с 1 октября 2026 года. У Seminole класса в книге нет. St. Pete Beach — класс 6 с 1 мая 2016 года. Адрес в городе берёт класс этого города. Класс 2 он не заимствует.' },
        { type: 'p', text: 'Округ мы обслуживаем из Florida City. Офиса здесь нет. До мэрии St. Petersburg около 286 миль и около 5 часов 15 минут без плотного трафика. До мэрии Clearwater около 304 миль и около 5 часов 45 минут. Отдельное время для других городов мы не публикуем.' },
      ],
      checklistTitle: 'Что мы проверяем в доме или кондо округа Pinellas',
      checklist: [
        '**Форма.** Отдельный дом — обычно HO-3. Квартира в башне — HO-6. Около 47 000 мобильных домов — третий договор.',
        '**Класс города, не класс 2,** если адрес не в неинкорпорированном Pinellas. St. Petersburg и Clearwater оба класс 5, с разными датами класса.',
        '**Дата карты 24 августа 2021 года** и панель. St. Pete Beach — не St. Petersburg. Clearwater Beach внутри Clearwater, и панель всё равно может отличаться от материкового участка.',
        '**Wind mitigation по форме OIR-B1-1802.**',
        '**Ураганная франшиза**, $500 или 2%, 5% или 10%, один раз за календарный год.',
        '**Возраст крыши** при медианном годе 1977 и фонде, который примерно на 78% старше 1990 года.',
        '**В кондо — исключения мастер-полиса, HO-6 и loss assessment выше $2 000.** Возраст больше 30 лет не доказывает, что milestone inspection сделана.',
        '**Наводнение отдельным полисом.** Датчики Helene на барьерных островах — не глубина для Largo.',
      ],
      body: [
        { type: 'h2', text: 'Три договора в одном округе' },
        { type: 'p', text: 'Инспекция wind mitigation фиксирует крышу и проёмы. Статут 627.0629 требует кредиты, которые документирует форма. Это не Notice of Acceptance округа Miami-Dade. Гранты My Safe Florida Home не автоматические. Ураганная франшиза — $500 или 2%, 5% или 10% от лимита здания, один раз за календарный год. С 1 июля 2022 года страховая не может отказать только потому, что крыше меньше 15 лет. Более старую крышу всё равно могут считать по actual cash value. При медианном годе 1977 и около 78% единиц старше 1990 года вопрос старой крыши обычен. Около 57 000 единиц — в зданиях на 50 квартир и больше. Статут 718.111(11) исключает интерьер квартиры из мастер-полиса. Этот интерьер — HO-6. У loss assessment порог $2 000. Счёт на резервы или на milestone, как правило, не этот клейм. Зданиям от трёх жилых этажей нужна milestone inspection, как правило в 30 лет, и SIRS не реже чем раз в 10 лет. Около 47 000 мобильных домов — не этот статут и не предположение HO-3. Читайте declarations того здания, которое перед вами.' },
        { type: 'h2', text: 'Класс 2 — настоящая оценка. Это не оценка St. Petersburg и не оценка Clearwater.' },
        { type: 'p', text: 'Ни полис дома, ни HO-6 не покрывают наводнение, включая штормовой нагон. Класс оценивает программу по пойме. Это не лимит покрытия, и процент рядом с ним мы не печатаем. Неинкорпорированный Pinellas в классе 2 — другое сообщество, чем город в классе 5 или 6, даже если дата карты одна и та же, 24 августа 2021 года. Отсутствие класса у Seminole — не то же самое, что класс 2. Ураган Helene в ночь на 26 сентября 2024 года дал затопление 5–7 футов над землёй от реки Anclote до Longboat Key и внутри Tampa Bay, по анализу центра ураганов. Датчики барьерных островов показали 7,23 фута в Fred Howard Park, 6,75 фута на Clearwater Beach и 7,26 фута на Madeira Beach выше средней высшей полной воды. Датчик Clearwater Beach показывает 6,67 фута затопления, датчик St. Petersburg — 6,31. Это не глубина для каждого внутреннего участка. Milton через две недели — около 1–2 футов в заливе, не второй Helene. Полис NFIP обычно начинает действовать через 30 дней, если он не привязан к закрытию. Потолки — $250 000 на здание и $100 000 на имущество. Извещение о новом клейме, как правило, в течение года, дополнительный — в течение 18 месяцев. M&K Agency — семейное агентство: в команде 12 человек и больше 5 000 клиентов по всей Флориде. **Пришлите нам свой полис — мы проверим покрытие.**' },
        { type: 'p', text: 'Класс 2 легко перепутать с классом города, потому что дата карты одна — 24 августа 2021 года. Класс 2 — неинкорпорированный округ с 1 апреля 2024 года. St. Petersburg и Clearwater оба класс 5, но даты класса разные. Largo — класс 5 с 1 октября 2026 года. St. Pete Beach — класс 6 и другой город. У Seminole класса в книге нет. Около 47 000 мобильных домов — не HO-3 и не HO-6. Датчики Helene на барьерной стороне не являются глубиной для Largo или Pinellas Park. Пришлите declarations и назовите город, включая остров, если квартира там.' },
      ],
      officeTitle: 'Округ Pinellas обслуживаем из Florida City',
      office: [
        { type: 'p', text: 'Офиса в округе нет. Офис — **33550 S Dixie Hwy, Suite 102, Florida City, FL 33034**. Два посчитанных пути — около 286 миль и около 5 часов 15 минут до мэрии St. Petersburg и около 304 миль и около 5 часов 45 минут до мэрии Clearwater. Пришлите declarations, форму wind mitigation и, для кондо, сертификат ассоциации в WhatsApp, по SMS или почте. Назовите город. Визит — по записи.' },
        { type: 'p', text: 'Часы: понедельник–пятница с 9 до 6, суббота по записи. Телефон (305) 859-3953, WhatsApp (971) 998-7313. В рабочее время агент перезванивает в течение часа.' },
      ],
      faqTitle: 'Страховка дома в округе Pinellas: вопросы',
      faq: [
        { q: 'Округ Pinellas входит в High-Velocity Hurricane Zone?', a: 'Нет. Туда входят только Miami-Dade и Broward. Одну расчётную скорость ветра для барьерного острова и внутреннего участка мы не называем. То, что округ вне зоны, не отменило показания 2024 года на барьерной стороне.' },
        { q: 'Класс 2 относится к моему адресу?', a: 'Только если адрес в неинкорпорированном Pinellas. Этот класс действует с 1 апреля 2024 года. St. Petersburg — класс 5 с 1 октября 2016 года. Clearwater — класс 5 с 1 апреля 2025 года. Largo — класс 5 с 1 октября 2026 года. St. Pete Beach — класс 6 с 1 мая 2016 года. У Seminole класса в книге нет. Дата карты — 24 августа 2021 года. Ни один класс не вкладывает наводнение в полис дома.' },
        { q: 'У каких мест есть своя страница?', a: 'У St. Petersburg и Clearwater есть страница дома и страница авто. Largo, Pinellas Park, Dunedin, Tarpon Springs, Seminole, Palm Harbor, St. Pete Beach, Treasure Island и Madeira Beach перечислены здесь без страницы. Адрес всё равно решает сообщество и форму.' },
        { q: 'Я купил кондо на барьерном острове из-за границы. Что нужно?', a: 'Договор, сертификат ассоциации и город. St. Pete Beach — не St. Petersburg. Clearwater Beach внутри Clearwater. Покупка из-за границы не переносит наводнение в HO-6 и не доказывает, что milestone inspection сделана. Пришлите дело в WhatsApp или на почту. Полис мы не обещаем, пока не прочитаем дело.' },
        { q: 'Можно прочитать дело и не ехать во Florida City?', a: 'Да. Два пути, которые мы публикуем, — около 5 часов 15 минут до St. Petersburg и около 5 часов 45 минут до Clearwater без плотного трафика. Пришлите declarations и назовите город. Офиса в округе нет.' },
      ],
      sources: sources('ru', [...SRC]),
    },
  },
};
