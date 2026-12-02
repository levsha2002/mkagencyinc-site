import type { CityPage } from './types';
import { sources } from './sources';

// /[lang]/homeowners-insurance-duval-county-fl. Facts checked 2026-12-02.
// ACS: units 454,740; detached 59.0%; 50+ 30,779 (6.8%); mobile 16,148 (3.6%);
// median 1986; pre-1990 55.6%; since 2000 31.8%; owner 58.2%; seasonal 4,183 (0.9%); age 65+ 15.3%.
// FEMA CIS: Jacksonville map 11/02/2018, class 6 eff. 05/01/2010.
// Atlantic Beach class 5 eff. 10/01/2026; Jacksonville Beach class 6 eff. 05/01/2013;
// Neptune Beach class 6 eff. 10/01/2024; Baldwin NSFHA, no class.
// Not HVHZ. No CRS percent. OSRM only to Jacksonville City Hall, 376.5 mi / 418.9 min.
const SRC = ['acsDuval', 'acsJacksonville', 'fbcHvhz', 'femaCis', 'windForm', 'mitigation', 'roofAge', 'deductibles', 'claimDeadline', 'condoMaster', 'lossAssessment', 'condoInspections', 'floodsmart', 'nwsIrmaJax', 'fdepMatthew', 'msfh'] as const;

export const HOME_DUVAL: CityPage = {
  path: '/homeowners-insurance-duval-county-fl',
  line: 'home',
  kind: 'county',
  area: 'duval',
  heroImage: 'home-03',
  published: '2026-12-02',
  modified: '2026-12-02',
  served: [
    { name: 'Jacksonville', path: '/homeowners-insurance-jacksonville-fl' },
    { name: 'Jacksonville Beach' },
    { name: 'Atlantic Beach' },
    { name: 'Neptune Beach' },
    { name: 'Baldwin' },
  ],
  areaServed: [
    { '@type': 'AdministrativeArea', name: 'Duval County, FL' },
  ],
  copy: {
    en: {
      metaTitle: 'Home Insurance in Duval County, FL | M&K Agency',
      metaDesc: 'Home insurance in Duval County: 2018 flood maps, a different CRS class in each beach city. Not the HVHZ. Reviewed remotely from Florida City.',
      breadcrumb: 'Duval County',
      kicker: 'Home & condo insurance · Duval County',
      h1a: 'Home insurance in Duval County,',
      h1b: 'where the beach cities are not the city’s flood class.',
      sub: 'Jacksonville has its own page. The beaches and Baldwin do not. One county, five flood communities. Send the declarations. English, Spanish or Russian.',
      serviceType: 'Homeowners and condo insurance',
      intro: [
        { type: 'h2', text: 'The housing count is mostly the city. The flood class is not.' },
        { type: 'p', text: 'The 2020–2024 Census estimates count about 455,000 housing units in Duval County and about 1.02 million residents. About 59% of units are detached houses. About 7%, roughly 31,000 units, are in buildings of 50 or more. Manufactured homes are about 16,000 units, roughly 4%. The median year built is 1986. About 56% of units were built before 1990, and about 32% were built in 2000 or later. Of the occupied homes, about 58% are owner-occupied. About 4,200 units, under 1%, were vacant for seasonal use. About 15% of residents are 65 or older. The city of Jacksonville is most of that stock. Jacksonville Beach, Atlantic Beach, Neptune Beach and Baldwin are the rest, and they are separate flood communities. A beach condo is not a west-side house, and Baldwin is not either of them.' },
        { type: 'p', text: 'Duval County is not in the High-Velocity Hurricane Zone. Section 1620 limits that zone to Miami-Dade and Broward. We do not print one design wind speed for the river and the Atlantic. FEMA’s status book gives the City of Jacksonville a map date of November 2, 2018 and CRS Class 6, class effective May 1, 2010. The three beach cities share that map date and not that class date. Atlantic Beach is Class 5, class effective October 1, 2026. Jacksonville Beach is Class 6, class effective May 1, 2013. Neptune Beach is Class 6, class effective October 1, 2024. Baldwin is marked with no special flood hazard area and no class. A Jacksonville address uses the city’s class. A beach address does not.' },
        { type: 'p', text: 'We serve the county from Florida City. There is no office here. The only drive we computed is to Jacksonville City Hall: about 377 miles and about 7 hours in light traffic. We have not published a separate time for the beaches or Baldwin.' },
      ],
      checklistTitle: 'What we check on a Duval County home or condo',
      checklist: [
        '**The form.** A detached house is usually an HO-3. A beach or downtown unit in a tower is an HO-6. A manufactured home is a third file.',
        '**The NFIP community on the address.** Jacksonville is Class 6 effective May 1, 2010. Atlantic Beach is Class 5 effective October 1, 2026. The beach cities are not the city’s class.',
        '**The November 2, 2018 map date** for the four mapped communities, and the panel. Baldwin has no special flood hazard area on the status book.',
        '**Wind mitigation on form OIR-B1-1802.** Outside the HVHZ, credits follow the form.',
        '**The hurricane deductible**, $500 or 2%, 5% or 10% of the dwelling limit, once per calendar year.',
        '**Roof age** on a median-year-1986 county, knowing the beaches are not the same stock as the west side.',
        '**On a condo, the master policy’s exclusions**, the HO-6 and loss assessment above the $2,000 floor.',
        '**Flood on a separate policy.** The 2017 river record and the 2016 beach damage are not inside a homeowners form, and they are not the same place.',
      ],
      body: [
        { type: 'h2', text: 'The roof rule and the tower rule both show up, in different parts of the county' },
        { type: 'p', text: 'A wind-mitigation inspection records the roof and the openings. Florida Statute 627.0629 requires insurers to reflect the credits the form documents. This is not a Miami-Dade Notice of Acceptance. My Safe Florida Home is a separate grant program. A grant is not automatic, and this page does not promise one. Hurricane deductibles are offered at $500 or at 2%, 5% or 10% of the dwelling limit, once per calendar year. For policies issued or renewed since July 1, 2022, an insurer cannot refuse coverage only because the roof is under 15 years old. An older roof can still be actual cash value. With a county median of 1986 and about 56% of units built before 1990, read the roof on the declarations of the house in front of you, not a county average. About 31,000 units are in buildings of 50 or more. Statute 718.111(11) excludes the unit interior from the master policy. That interior is an HO-6. Statute 627.714 sets a $2,000 floor for loss assessment. A reserve or milestone bill is generally not that claim. Buildings of three or more habitable stories need a milestone inspection, generally at 30 years, and a structural integrity reserve study at least every 10 years. About 16,000 manufactured homes are neither contract.' },
        { type: 'h2', text: 'Five communities. One of them has no mapped hazard area.' },
        { type: 'p', text: 'No homeowners policy and no HO-6 covers flood, including storm surge and river water. The class rates the community’s floodplain program. It is not a coverage limit, and we do not print a percentage next to it. Jacksonville’s November 2, 2018 map is not Atlantic Beach’s class. Baldwin’s lack of a special flood hazard area on the status book is not a promise that a particular lot never takes water, and it is not a reason to skip the panel. Hurricane Irma’s Main Street Bridge crest, 5.57 feet NAVD88 on September 11, 2017, is the downtown river record the National Weather Service in Jacksonville states, above the 1964 Dora mark of 4.12 feet on the same datum. The state’s 2016 beach assessment is a different place: more than 300 feet of the Jacksonville Beach pier, and about 205,000 cubic yards off the Duval shore project. We do not assign either figure to Baldwin. An NFIP policy usually takes 30 days to start unless it is tied to a closing. The program caps are $250,000 for the building and $100,000 for contents. Those caps are not a rebuilding estimate. Notice of a new property claim is generally due within one year, and a supplemental claim within 18 months. M&K Agency is family-owned, with a team of 12 and more than 5,000 clients across Florida. **Send us your policy and we’ll check your coverage.**' },
      ],
      officeTitle: 'Duval County, served from Florida City',
      office: [
        { type: 'p', text: 'We do not have an office in the county. The office is at **33550 S Dixie Hwy, Suite 102, Florida City, FL 33034**. Jacksonville City Hall is about 377 miles and about 7 hours in light traffic. Clients send the declarations, the wind-mitigation form and, for a condo, the association certificate by WhatsApp, text or email. Name the city. A visit is by appointment.' },
        { type: 'p', text: 'Hours are Monday to Friday, 9 to 6, and Saturday by appointment. Call (305) 859-3953 or WhatsApp (971) 998-7313. During business hours an agent calls back within an hour.' },
      ],
      faqTitle: 'Home insurance in Duval County: common questions',
      faq: [
        { q: 'Is Duval County in the High-Velocity Hurricane Zone?', a: 'No. Only Miami-Dade and Broward are. We do not quote one design wind speed for the river and the beach. Being outside the zone did not stop the 2017 river record or the 2016 beach damage.' },
        { q: 'Which CRS class applies?', a: 'It depends on the community. Jacksonville is Class 6 effective May 1, 2010. Atlantic Beach is Class 5 effective October 1, 2026. Jacksonville Beach is Class 6 effective May 1, 2013. Neptune Beach is Class 6 effective October 1, 2024. Baldwin has no class and no special flood hazard area on the status book. The map date for the four mapped communities is November 2, 2018. None of the classes puts flood on a homeowners policy.' },
        { q: 'Which places have their own page?', a: 'Jacksonville has a homeowners page and a car page. Jacksonville Beach, Atlantic Beach, Neptune Beach and Baldwin are listed here without a page. The address still decides the community and the form.' },
        { q: 'Does the association policy cover a condo interior?', a: 'No. The interior belongs on an HO-6. Loss-assessment coverage starts at $2,000. A reserve or milestone bill is generally not that claim. A detached house and a manufactured home are different contracts. About 31,000 county units are in buildings of 50 or more, and about 16,000 are manufactured homes.' },
        { q: 'Can you read the file without a drive to Florida City?', a: 'Yes. Jacksonville City Hall is about 377 miles and about 7 hours away. We have not published a separate drive time for the beaches or Baldwin. Send the declarations by WhatsApp or email and name the city. We do not promise a placement until we have read the file.' },
      ],
      sources: sources('en', [...SRC]),
    },
    es: {
      metaTitle: 'Seguro de Casa en el condado Duval | M&K Agency',
      metaDesc: 'Seguro de casa en el condado de Duval: mapas de 2018 y una clase CRS distinta en cada ciudad de playa. Fuera de la HVHZ. Revisión desde Florida City.',
      breadcrumb: 'Condado Duval',
      kicker: 'Seguro de casa y condominio · condado de Duval',
      h1a: 'Seguro de casa en el condado de Duval,',
      h1b: 'donde las ciudades de la playa no tienen la clase de inundación de la ciudad.',
      sub: 'Jacksonville tiene su propia página. Las playas y Baldwin, no. Un condado, cinco comunidades de inundación. Envíe las declaraciones. En español, inglés o ruso.',
      serviceType: 'Seguro de vivienda y condominio',
      intro: [
        { type: 'h2', text: 'El conteo de viviendas es sobre todo la ciudad. La clase de inundación, no.' },
        { type: 'p', text: 'Las estimaciones del Censo de 2020–2024 cuentan unas 455,000 viviendas en el condado de Duval y unos 1.02 millones de residentes. Cerca del 59% son casas separadas. Cerca del 7%, unas 31,000 unidades, están en edificios de 50 o más. Las casas manufacturadas son unas 16,000 unidades, cerca del 4%. El año mediano es 1986. Cerca del 56% es anterior a 1990, y cerca del 32% se construyó en 2000 o después. De las viviendas ocupadas, cerca del 58% las ocupa el dueño. Unas 4,200 unidades, menos del 1%, estaban vacías por uso de temporada. Cerca del 15% de los residentes tiene 65 años o más. La ciudad de Jacksonville es la mayor parte de ese inventario. Jacksonville Beach, Atlantic Beach, Neptune Beach y Baldwin son el resto, y son comunidades de inundación distintas. Un condominio de playa no es una casa del oeste, y Baldwin no es ninguno de los dos.' },
        { type: 'p', text: 'El condado de Duval no está en la High-Velocity Hurricane Zone. La sección 1620 limita esa zona a Miami-Dade y Broward. No imprimimos una sola velocidad de viento de diseño para el río y el Atlántico. El libro de FEMA da a la ciudad de Jacksonville una fecha de mapa del 2 de noviembre de 2018 y la clase CRS 6, efectiva desde el 1 de mayo de 2010. Las tres ciudades de playa comparten esa fecha de mapa y no esa fecha de clase. Atlantic Beach es clase 5, efectiva desde el 1 de octubre de 2026. Jacksonville Beach es clase 6, efectiva desde el 1 de mayo de 2013. Neptune Beach es clase 6, efectiva desde el 1 de octubre de 2024. Baldwin figura sin zona especial de riesgo y sin clase. Una dirección de Jacksonville usa la clase de la ciudad. Una dirección de playa, no.' },
        { type: 'p', text: 'Atendemos el condado desde Florida City. No hay oficina aquí. El único trayecto que calculamos es hasta el ayuntamiento de Jacksonville: unas 377 millas y unas 7 horas sin tráfico pesado. No publicamos un tiempo distinto para las playas o Baldwin.' },
      ],
      checklistTitle: 'Lo que revisamos en una casa o un condominio del condado de Duval',
      checklist: [
        '**La forma.** Una casa separada suele ser un HO-3. Una unidad de playa o del centro en una torre es un HO-6. Una casa manufacturada es un tercer expediente.',
        '**La comunidad del NFIP de la dirección.** Jacksonville es clase 6 desde el 1 de mayo de 2010. Atlantic Beach es clase 5 desde el 1 de octubre de 2026. Las ciudades de playa no son la clase de la ciudad.',
        '**La fecha de mapa del 2 de noviembre de 2018** para las cuatro comunidades con mapa, y el panel. Baldwin no tiene zona especial de riesgo en el libro.',
        '**Mitigación de viento en el formulario OIR-B1-1802.** Fuera de la HVHZ, los créditos siguen el formulario.',
        '**El deducible de huracán**, $500 o 2%, 5% o 10% del límite de la vivienda, una vez por año calendario.',
        '**La edad del techo** en un condado de año mediano 1986, sabiendo que las playas no son el mismo inventario que el lado oeste.',
        '**En un condominio, las exclusiones de la póliza maestra**, el HO-6 y el loss assessment por encima del piso de $2,000.',
        '**Inundación en una póliza aparte.** El récord del río de 2017 y el daño de playa de 2016 no están dentro de una forma de casa, y no son el mismo lugar.',
      ],
      body: [
        { type: 'h2', text: 'La regla del techo y la de la torre aparecen, en partes distintas del condado' },
        { type: 'p', text: 'Una inspección de mitigación de viento anota el techo y las aberturas. El estatuto 627.0629 exige que la aseguradora refleje los créditos que documenta el formulario. Esto no es un Notice of Acceptance de Miami-Dade. My Safe Florida Home es un programa de subsidios aparte. Un subsidio no es automático, y esta página no promete uno. Los deducibles de huracán se ofrecen en $500 o en 2%, 5% o 10% del límite de la vivienda, una vez por año calendario. En pólizas emitidas o renovadas desde el 1 de julio de 2022, una aseguradora no puede rechazar la cobertura solo porque el techo tiene menos de 15 años. Un techo más viejo igual puede ser valor real. Con una mediana del condado de 1986 y cerca del 56% de las unidades anteriores a 1990, lea el techo en las declaraciones de la casa que tiene delante, no un promedio del condado. Unas 31,000 unidades están en edificios de 50 o más. El estatuto 718.111(11) excluye el interior de la unidad de la póliza maestra. Ese interior es un HO-6. El estatuto 627.714 fija un piso de $2,000 para el loss assessment. Una factura de reservas o de hito en general no es ese reclamo. Los edificios de tres pisos habitables o más necesitan una inspección de hito, en general a los 30 años, y un estudio de reservas estructurales al menos cada 10 años. Unas 16,000 casas manufacturadas no son ninguno de los dos contratos.' },
        { type: 'h2', text: 'Cinco comunidades. Una de ellas no tiene zona de riesgo mapeada.' },
        { type: 'p', text: 'Ninguna póliza de casa y ningún HO-6 cubren inundación, incluida la marejada y el agua del río. La clase califica el programa de llanura de inundación de la comunidad. No es un límite de cobertura, y no imprimimos un porcentaje junto a ella. El mapa del 2 de noviembre de 2018 de Jacksonville no es la clase de Atlantic Beach. Que Baldwin no tenga zona especial de riesgo en el libro no es una promesa de que un lote concreto nunca tome agua, y no es una razón para saltarse el panel. La cresta del puente Main Street en Irma, 5.57 pies NAVD88 el 11 de septiembre de 2017, es el récord del río en el centro que da el Servicio Meteorológico Nacional en Jacksonville, por encima de la marca de Dora de 1964, de 4.12 pies en el mismo datum. La evaluación estatal de playas de 2016 es otro lugar: más de 300 pies del muelle de Jacksonville Beach y unas 205,000 yardas cúbicas del proyecto de costa de Duval. No asignamos ninguna de las dos cifras a Baldwin. Una póliza del NFIP normalmente tarda 30 días en empezar, salvo que esté atada a un cierre. Los topes son $250,000 para el edificio y $100,000 para el contenido. No son un estimado de reconstrucción. El aviso de un reclamo nuevo en general vence en un año, y uno suplementario en 18 meses. M&K Agency es una agencia familiar, con un equipo de 12 personas y más de 5,000 clientes en toda Florida. **Envíenos su póliza y la revisamos.**' },
      ],
      officeTitle: 'Condado de Duval, desde Florida City',
      office: [
        { type: 'p', text: 'No tenemos oficina en el condado. La oficina está en **33550 S Dixie Hwy, Suite 102, Florida City, FL 33034**. El ayuntamiento de Jacksonville queda a unas 377 millas y unas 7 horas sin tráfico pesado. Los clientes envían las declaraciones, el formulario de mitigación de viento y, si es un condominio, el certificado de la asociación por WhatsApp, texto o correo. Nombre la ciudad. La visita es con cita.' },
        { type: 'p', text: 'Horario: lunes a viernes de 9 a 6, sábados con cita. Llame al (305) 859-3953 o escriba por WhatsApp al (971) 998-7313. En horario de oficina un agente devuelve la llamada en menos de una hora.' },
      ],
      faqTitle: 'Seguro de casa en el condado de Duval: preguntas',
      faq: [
        { q: '¿El condado de Duval está en la High-Velocity Hurricane Zone?', a: 'No. Solo Miami-Dade y Broward lo están. No citamos una sola velocidad de viento de diseño para el río y la playa. Estar fuera de la zona no detuvo el récord del río en 2017 ni el daño de playa de 2016.' },
        { q: '¿Qué clase CRS aplica?', a: 'Depende de la comunidad. Jacksonville es clase 6 desde el 1 de mayo de 2010. Atlantic Beach es clase 5 desde el 1 de octubre de 2026. Jacksonville Beach es clase 6 desde el 1 de mayo de 2013. Neptune Beach es clase 6 desde el 1 de octubre de 2024. Baldwin no tiene clase ni zona especial de riesgo en el libro. La fecha de mapa de las cuatro comunidades con mapa es el 2 de noviembre de 2018. Ninguna clase mete la inundación en la póliza de casa.' },
        { q: '¿Qué lugares tienen su propia página?', a: 'Jacksonville tiene una página de casa y una de auto. Jacksonville Beach, Atlantic Beach, Neptune Beach y Baldwin figuran aquí sin página. La dirección igual decide la comunidad y la forma.' },
        { q: '¿La póliza de la asociación cubre el interior de un condominio?', a: 'No. El interior va en un HO-6. El loss assessment empieza en $2,000. Una factura de reservas o de hito en general no es ese reclamo. Una casa separada y una casa manufacturada son otros contratos. Unas 31,000 unidades del condado están en edificios de 50 o más, y unas 16,000 son casas manufacturadas.' },
        { q: '¿Pueden leer el expediente sin que yo maneje hasta Florida City?', a: 'Sí. El ayuntamiento de Jacksonville queda a unas 377 millas y unas 7 horas. No publicamos un tiempo distinto para las playas o Baldwin. Envíe las declaraciones por WhatsApp o por correo y nombre la ciudad. No prometemos colocar una póliza hasta leer el expediente.' },
      ],
      sources: sources('es', [...SRC]),
    },
    ru: {
      metaTitle: 'Страховка дома округа Duval, FL | M&K Agency',
      metaDesc: 'Страховка дома в округе Duval: карты 2018 года и свой класс CRS в каждом пляжном городе. Вне HVHZ. Проверка удалённо из Florida City.',
      breadcrumb: 'Округ Duval',
      kicker: 'Страховка дома и кондо · округ Duval',
      h1a: 'Страховка дома в округе Duval —',
      h1b: 'пляжные города — не класс затопления города.',
      sub: 'У Jacksonville есть своя страница. У пляжей и у Baldwin — нет. Один округ, пять сообществ по наводнению. Пришлите declarations. По-русски, по-английски или по-испански.',
      serviceType: 'Страхование дома и кондоминиума',
      intro: [
        { type: 'h2', text: 'Счёт жилья — в основном город. Класс затопления — нет.' },
        { type: 'p', text: 'По оценке Census за 2020–2024 годы в округе Duval около 455 000 единиц жилья и около 1,02 миллиона жителей. Около 59% — отдельные дома. Около 7%, примерно 31 000 единиц, — в зданиях на 50 квартир и больше. Мобильных домов около 16 000, примерно 4%. Медианный год — 1986. Около 56% построено до 1990 года и около 32% — в 2000 году или позже. Среди занятого жилья около 58% живут владельцы. Около 4 200 единиц, меньше 1%, пустовали как сезонные. Около 15% жителей старше 65 лет. Город Jacksonville — большая часть этого фонда. Jacksonville Beach, Atlantic Beach, Neptune Beach и Baldwin — остальное, и это отдельные сообщества по наводнению. Пляжное кондо — не дом на западе, и Baldwin — ни то ни другое.' },
        { type: 'p', text: 'Округ Duval не входит в High-Velocity Hurricane Zone. Раздел 1620 ограничивает эту зону округами Miami-Dade и Broward. Одну расчётную скорость ветра для реки и Атлантики мы не печатаем. Книга FEMA даёт городу Jacksonville дату карты 2 ноября 2018 года и CRS класс 6 с 1 мая 2010 года. Три пляжных города делят эту дату карты и не делят дату класса. Atlantic Beach — класс 5 с 1 октября 2026 года. Jacksonville Beach — класс 6 с 1 мая 2013 года. Neptune Beach — класс 6 с 1 октября 2024 года. У Baldwin нет особой зоны затопления и нет класса. Адрес в Jacksonville берёт класс города. Адрес на пляже — нет.' },
        { type: 'p', text: 'Округ мы обслуживаем из Florida City. Офиса здесь нет. Единственный посчитанный путь — до мэрии Jacksonville: около 377 миль и около 7 часов без плотного трафика. Отдельное время для пляжей и Baldwin мы не публикуем.' },
      ],
      checklistTitle: 'Что мы проверяем в доме или кондо округа Duval',
      checklist: [
        '**Форма.** Отдельный дом — обычно HO-3. Квартира в башне на пляже или в центре — HO-6. Мобильный дом — третье дело.',
        '**Сообщество NFIP по адресу.** Jacksonville — класс 6 с 1 мая 2010 года. Atlantic Beach — класс 5 с 1 октября 2026 года. Пляжные города — не класс города.',
        '**Дата карты 2 ноября 2018 года** для четырёх сообществ с картой и панель. У Baldwin в книге нет особой зоны затопления.',
        '**Wind mitigation по форме OIR-B1-1802.** Вне HVHZ кредиты идут по форме.',
        '**Ураганная франшиза**, $500 или 2%, 5% или 10% от лимита здания, один раз за календарный год.',
        '**Возраст крыши** при медианном годе округа 1986, помня, что пляжи — не тот же фонд, что западная сторона.',
        '**В кондо — исключения мастер-полиса**, HO-6 и loss assessment выше порога $2 000.',
        '**Наводнение отдельным полисом.** Рекорд реки 2017 года и ущерб пляжу 2016 года не сидят внутри формы дома и это не одно место.',
      ],
      body: [
        { type: 'h2', text: 'Правило крыши и правило башни встречаются в разных частях округа' },
        { type: 'p', text: 'Инспекция wind mitigation фиксирует крышу и проёмы. Статут 627.0629 требует, чтобы страховая отразила кредиты, которые документирует форма. Это не Notice of Acceptance округа Miami-Dade. My Safe Florida Home — отдельная программа грантов. Грант не автоматический, и эта страница его не обещает. Ураганную франшизу предлагают как $500 или как 2%, 5% или 10% от лимита здания, один раз за календарный год. Для полисов с 1 июля 2022 года страховая не может отказать только потому, что крыше меньше 15 лет. Более старую крышу всё равно могут считать по actual cash value. При медианном годе округа 1986 и около 56% единиц старше 1990 года читайте крышу в declarations того дома, который перед вами, а не окружную среднюю. Около 31 000 единиц — в зданиях на 50 квартир и больше. Статут 718.111(11) исключает интерьер квартиры из мастер-полиса. Этот интерьер — HO-6. Статут 627.714 ставит порог $2 000 для loss assessment. Счёт на резервы или на milestone, как правило, не этот клейм. Зданиям от трёх жилых этажей нужна milestone inspection, как правило в 30 лет, и SIRS не реже чем раз в 10 лет. Около 16 000 мобильных домов — ни тот ни другой договор.' },
        { type: 'h2', text: 'Пять сообществ. У одного нет нанесённой зоны риска.' },
        { type: 'p', text: 'Ни полис дома, ни HO-6 не покрывают наводнение, включая нагон и речную воду. Класс оценивает программу сообщества по пойме. Это не лимит покрытия, и процент рядом с ним мы не печатаем. Карта Jacksonville от 2 ноября 2018 года — не класс Atlantic Beach. То, что у Baldwin в книге нет особой зоны, не обещание, что конкретный участок никогда не берёт воду, и не повод пропустить панель. Гребень моста Main Street при Irma, 5,57 фута NAVD88 11 сентября 2017 года, — рекорд реки в центре, который даёт Национальная служба погоды в Jacksonville, выше отметки Dora 1964 года в 4,12 фута на том же datum. Оценка пляжей штата за 2016 год — другое место: больше 300 футов пирса Jacksonville Beach и около 205 000 кубических ярдов с берегового проекта Duval. Ни одну из цифр мы не назначаем Baldwin. Полис NFIP обычно начинает действовать через 30 дней, если он не привязан к закрытию. Потолки — $250 000 на здание и $100 000 на имущество. Это не смета. Извещение о новом клейме, как правило, в течение года, дополнительный — в течение 18 месяцев. M&K Agency — семейное агентство: в команде 12 человек и больше 5 000 клиентов по всей Флориде. **Пришлите нам свой полис — мы проверим покрытие.**' },
        { type: 'p', text: 'Пять сообществ не складываются в одну запись. Город Jacksonville — большая часть фонда и большая часть славянской строки, но Jacksonville Beach, Atlantic Beach и Neptune Beach делят дату карты 2 ноября 2018 года и не делят дату класса. У Baldwin в книге нет особой зоны и нет класса. Рекорд реки у моста Main Street — центр. Ущерб пирсу и потеря песка в оценке 2016 года — пляж. Ни то ни другое мы не назначаем Baldwin. Когда присылаете declarations, назовите город: от него зависят и форма, и сообщество NFIP.' },
      ],
      officeTitle: 'Округ Duval обслуживаем из Florida City',
      office: [
        { type: 'p', text: 'Офиса в округе нет. Офис — **33550 S Dixie Hwy, Suite 102, Florida City, FL 33034**. До мэрии Jacksonville около 377 миль и около 7 часов без плотного трафика. Клиенты присылают declarations, форму wind mitigation и, для кондо, сертификат ассоциации в WhatsApp, по SMS или почте. Назовите город. Визит — по записи.' },
        { type: 'p', text: 'Часы: понедельник–пятница с 9 до 6, суббота по записи. Телефон (305) 859-3953, WhatsApp (971) 998-7313. В рабочее время агент перезванивает в течение часа.' },
      ],
      faqTitle: 'Страховка дома в округе Duval: вопросы',
      faq: [
        { q: 'Округ Duval входит в High-Velocity Hurricane Zone?', a: 'Нет. Туда входят только Miami-Dade и Broward. Одну расчётную скорость ветра для реки и пляжа мы не называем. То, что округ вне зоны, не отменило рекорд реки в 2017 году и ущерб пляжу в 2016-м.' },
        { q: 'Какой класс CRS действует?', a: 'Зависит от сообщества. Jacksonville — класс 6 с 1 мая 2010 года. Atlantic Beach — класс 5 с 1 октября 2026 года. Jacksonville Beach — класс 6 с 1 мая 2013 года. Neptune Beach — класс 6 с 1 октября 2024 года. У Baldwin нет класса и нет особой зоны в книге. Дата карты четырёх сообществ с картой — 2 ноября 2018 года. Ни один класс не вкладывает наводнение в полис дома.' },
        { q: 'У каких мест есть своя страница?', a: 'У Jacksonville есть страница дома и страница авто. Jacksonville Beach, Atlantic Beach, Neptune Beach и Baldwin перечислены здесь без страницы. Адрес всё равно решает сообщество и форму.' },
        { q: 'Мастер-полис покрывает интерьер кондо?', a: 'Нет. Интерьер относится к HO-6. Loss assessment начинается с $2 000. Счёт на резервы или на milestone, как правило, не этот клейм. Отдельный дом и мобильный дом — другие договоры. Около 31 000 единиц округа — в зданиях на 50 квартир и больше, и около 16 000 — мобильные дома.' },
        { q: 'Можно прислать дело и не ехать во Florida City?', a: 'Да. До мэрии Jacksonville около 377 миль и около 7 часов. Отдельное время для пляжей и Baldwin мы не публикуем. Пришлите declarations в WhatsApp или на почту и назовите город. Полис мы не обещаем, пока не прочитаем дело.' },
      ],
      sources: sources('ru', [...SRC]),
    },
  },
};
