import type { CityPage } from './types';
import { sources } from './sources';

// /[lang]/homeowners-insurance-flagler-county-fl. Facts checked 2026-12-02.
// ACS: units 60,934; detached 79.6%; 50+ 2,328 (3.8%); mobile 2,191 (3.6%);
// median 2002; pre-1990 24.5%; since 2000 58.2%; owner 83.0%; seasonal 5,067 (8.3%); age 65+ 31.3%.
// FEMA: Palm Coast map 06/06/2018, class 4 eff. 05/01/2017, plus 1986 panel note.
// Unincorporated Flagler class 6 eff. 10/01/2016, same map date.
// Flagler Beach class 6 eff. 05/01/2012, listed under Volusia and Flagler.
// Bunnell, Beverly Beach, Marineland: map 06/06/2018, no CRS class in the book.
// Not HVHZ. No CRS percent. OSRM only to Palm Coast City Hall, 311.5 mi / 347.8 min.
const SRC = ['acsFlagler', 'acsPalmCoast', 'fbcHvhz', 'femaCis', 'palmCoastAbout', 'palmCoastCharter', 'windForm', 'mitigation', 'roofAge', 'deductibles', 'claimDeadline', 'condoMaster', 'lossAssessment', 'condoInspections', 'floodsmart', 'fdepMatthew', 'fdepIan', 'nhcIanEast', 'msfh'] as const;

export const HOME_FLAGLER: CityPage = {
  path: '/homeowners-insurance-flagler-county-fl',
  line: 'home',
  kind: 'county',
  area: 'flagler',
  heroImage: 'home-05',
  published: '2026-12-02',
  modified: '2026-12-02',
  served: [
    { name: 'Palm Coast', path: '/homeowners-insurance-palm-coast-fl' },
    { name: 'Bunnell' },
    { name: 'Flagler Beach' },
    { name: 'Beverly Beach' },
    { name: 'Marineland' },
  ],
  areaServed: [
    { '@type': 'AdministrativeArea', name: 'Flagler County, FL' },
  ],
  copy: {
    en: {
      metaTitle: 'Home Insurance in Flagler County, FL | M&K Agency',
      metaDesc: 'Home insurance in Flagler County: mostly houses, a 2018 map, and a different CRS class in Palm Coast. Not the HVHZ. Reviewed from Florida City.',
      breadcrumb: 'Flagler County',
      kicker: 'Home & condo insurance · Flagler County',
      h1a: 'Home insurance in Flagler County,',
      h1b: 'where Palm Coast’s class is not the county’s class.',
      sub: 'Palm Coast has its own page. Bunnell and the shore towns do not. A canal lot and the Atlantic front are not the same panel. Send the declarations. English, Spanish or Russian.',
      serviceType: 'Homeowners and condo insurance',
      intro: [
        { type: 'h2', text: 'A house county, with one city holding most of the roofs' },
        { type: 'p', text: 'The 2020–2024 Census estimates count about 61,000 housing units in Flagler County and about 127,000 residents. About 80% of units are detached houses. About 4%, roughly 2,300 units, are in buildings of 50 or more. Manufactured homes are about 2,200 units, roughly 4%. The median year built is 2002. About 25% of units were built before 1990, and about 58% were built in 2000 or later. Of the occupied homes, about 83% are owner-occupied. About 5,100 units, roughly 8%, were vacant for seasonal use. About 31% of residents are 65 or older. Palm Coast, created effective December 31, 1999, is most of that stock and has its own page. Bunnell, Flagler Beach, Beverly Beach and Marineland do not. The city describes about 70 miles of saltwater and freshwater canals. That mileage is not one flood zone, and it is not Flagler Beach.' },
        { type: 'p', text: 'Flagler County is not in the High-Velocity Hurricane Zone. Section 1620 limits that zone to Miami-Dade and Broward. We do not print one design wind speed for a canal lot and an oceanfront lot. FEMA’s status book lists June 6, 2018 as the map date for Palm Coast, unincorporated Flagler, Bunnell, Beverly Beach, Marineland and Flagler Beach. Palm Coast is CRS Class 4, class effective May 1, 2017, and the book carries a note that some panels still point to Flagler County maps dated February 5, 1986. Unincorporated Flagler is Class 6, class effective October 1, 2016. Flagler Beach, listed under both Flagler and Volusia, is Class 6, class effective May 1, 2012. Bunnell, Beverly Beach and Marineland have no class on that book. A Palm Coast address is not the county’s class.' },
        { type: 'p', text: 'We serve the county from Florida City. There is no office here. The only drive we computed is to Palm Coast City Hall, 160 Lake Avenue: about 312 miles and about 5 hours 50 minutes in light traffic.' },
      ],
      checklistTitle: 'What we check on a Flagler County home',
      checklist: [
        '**The form.** About 80% of units are detached houses, usually an HO-3. An HO-6 is the file for the roughly 2,300 units in buildings of 50 or more.',
        '**The community.** Palm Coast is Class 4 effective May 1, 2017. Unincorporated Flagler is Class 6 effective October 1, 2016. Flagler Beach is Class 6 effective May 1, 2012.',
        '**The June 6, 2018 map date, and the 1986-panel note** on the Palm Coast row, before anyone treats every lot as the newer map.',
        '**Wind mitigation on form OIR-B1-1802.** Outside the HVHZ, credits follow the form.',
        '**The hurricane deductible**, $500 or 2%, 5% or 10%, once per calendar year.',
        '**Roof age** on a median year of 2002. A large share of roofs is now past 15 years. The pre-1990 share is about 25%, not zero.',
        '**A canal lot is not the Atlantic front.** Beach erosion in the county reports is not a depth for Bunnell.',
        '**Flood on a separate policy.**',
      ],
      body: [
        { type: 'h2', text: 'A 2002 median is not a new roof in 2026' },
        { type: 'p', text: 'A wind-mitigation inspection records the roof and the openings. Statute 627.0629 requires the credits the form documents. This is not a Miami-Dade Notice of Acceptance. My Safe Florida Home grants are not automatic, and this page does not promise one. Hurricane deductibles are $500 or 2%, 5% or 10% of the dwelling limit, once per calendar year. Since July 1, 2022, an insurer cannot refuse coverage only because a roof is under 15 years old. An older roof can still be actual cash value. With a median year of 2002 and about 58% of units built in 2000 or later, many roofs have crossed that 15-year line. About 25% were built before 1990. Read the declarations of the house, not the county median alone. About 2,300 units are in buildings of 50 or more. Where there is an association, statute 718.111(11) excludes the unit interior. That interior is an HO-6. Loss-assessment coverage has a $2,000 floor. A reserve or milestone bill is generally not that claim. Most files in this county will be houses. A house has no master policy.' },
        { type: 'h2', text: 'The oceanfront reports do not agree on one water number, and they are not Bunnell' },
        { type: 'p', text: 'No homeowners policy and no HO-6 covers flood. The class is not a coverage limit, and we do not print a percentage beside it. The 1986 panel note on the Palm Coast row is easy to miss if a reader stops at June 6, 2018. Hurricane Matthew, on October 6 and 7, 2016, is the state’s hardest recorded hit on this stretch since Dora in 1964, with a dune breach at Washington Oaks and major structural damage generally on the Atlantic front. Hurricane Ian in 2022 is the second erosion. The National Hurricane Center describes 3 to 5 feet of inundation above ground from Volusia to the Georgia line and says inland and Intracoastal flooding in Flagler was largely rainfall, with extensive beach erosion from waves. The state’s later report describes moderate to major dune erosion along the county shore, including the Palm Coast ocean frontage it lists. We do not set those water ranges side by side. An interior canal lot, or a house in Bunnell, is not that beach. An NFIP policy usually takes 30 days to start unless it is tied to a closing. The caps are $250,000 for the building and $100,000 for contents. Notice of a new claim is generally due within one year, and a supplemental claim within 18 months. M&K Agency is family-owned, with a team of 12 and more than 5,000 clients across Florida. **Send us your policy and we’ll check your coverage.**' },
      ],
      officeTitle: 'Flagler County, served from Florida City',
      office: [
        { type: 'p', text: 'We do not have an office in the county. The office is at **33550 S Dixie Hwy, Suite 102, Florida City, FL 33034**. Palm Coast City Hall is about 312 miles and about 5 hours 50 minutes in light traffic. We have not published a separate time for Bunnell or Flagler Beach. Send the declarations and the wind-mitigation form by WhatsApp, text or email. Name the city. A visit is by appointment.' },
        { type: 'p', text: 'Hours are Monday to Friday, 9 to 6, and Saturday by appointment. Call (305) 859-3953 or WhatsApp (971) 998-7313. During business hours an agent calls back within an hour.' },
      ],
      faqTitle: 'Home insurance in Flagler County: common questions',
      faq: [
        { q: 'Is Flagler County in the High-Velocity Hurricane Zone?', a: 'No. Only Miami-Dade and Broward are. We do not quote one design wind speed for a canal lot and the oceanfront. Being outside the zone did not stop the beach erosion recorded in 2016 and 2022.' },
        { q: 'Which CRS class applies?', a: 'Palm Coast is Class 4 effective May 1, 2017. Unincorporated Flagler County is Class 6 effective October 1, 2016. Flagler Beach is Class 6 effective May 1, 2012, and FEMA lists it under both Flagler and Volusia. Bunnell, Beverly Beach and Marineland have no class on the status book. The shared map date is June 6, 2018, and the Palm Coast row also points some panels to February 5, 1986. A Palm Coast address uses the city’s class. The class does not put flood on a homeowners policy.' },
        { q: 'Which places have their own page?', a: 'Palm Coast has a homeowners page and a car page. Bunnell, Flagler Beach, Beverly Beach and Marineland are listed here without a page. The address still decides the community.' },
        { q: 'Does a canal mean the house policy covers flood?', a: 'No. The city of Palm Coast describes about 70 miles of canals. That is not one zone, and it is not Flagler Beach. Flood is a separate policy. An NFIP policy usually takes 30 days to start unless it is tied to a closing.' },
        { q: 'Can you read the file from Florida City?', a: 'Yes. Palm Coast City Hall is about 312 miles and about 5 hours 50 minutes away. Send the declarations by WhatsApp or email and name the city. We do not promise a placement until we have read the file.' },
      ],
      sources: sources('en', [...SRC]),
    },
    es: {
      metaTitle: 'Seguro de Casa en el condado Flagler | M&K Agency',
      metaDesc: 'Seguro de casa en el condado de Flagler: sobre todo casas, mapa de 2018 y otra clase CRS en Palm Coast. Fuera de la HVHZ. Revisión desde Florida City.',
      breadcrumb: 'Condado Flagler',
      kicker: 'Seguro de casa y condominio · condado de Flagler',
      h1a: 'Seguro de casa en el condado de Flagler,',
      h1b: 'donde la clase de Palm Coast no es la clase del condado.',
      sub: 'Palm Coast tiene su propia página. Bunnell y los pueblos de la costa, no. Un lote de canal y el frente atlántico no son el mismo panel. Envíe las declaraciones. En español, inglés o ruso.',
      serviceType: 'Seguro de vivienda y condominio',
      intro: [
        { type: 'h2', text: 'Un condado de casas, con una ciudad que concentra la mayoría de los techos' },
        { type: 'p', text: 'Las estimaciones del Censo de 2020–2024 cuentan unas 61,000 viviendas en el condado de Flagler y unos 127,000 residentes. Cerca del 80% son casas separadas. Cerca del 4%, unas 2,300 unidades, están en edificios de 50 o más. Las casas manufacturadas son unas 2,200 unidades, cerca del 4%. El año mediano es 2002. Cerca del 25% es anterior a 1990, y cerca del 58% se construyó en 2000 o después. De las viviendas ocupadas, cerca del 83% las ocupa el dueño. Unas 5,100 unidades, cerca del 8%, estaban vacías por uso de temporada. Cerca del 31% de los residentes tiene 65 años o más. Palm Coast, creada con efecto el 31 de diciembre de 1999, es la mayor parte de ese inventario y tiene su propia página. Bunnell, Flagler Beach, Beverly Beach y Marineland no. La ciudad describe unas 70 millas de canales. Ese kilometraje no es una sola zona de inundación, y no es Flagler Beach.' },
        { type: 'p', text: 'El condado de Flagler no está en la High-Velocity Hurricane Zone. La sección 1620 limita esa zona a Miami-Dade y Broward. No imprimimos una sola velocidad de viento de diseño para un lote de canal y un lote frente al mar. El libro de FEMA lista el 6 de junio de 2018 como fecha de mapa de Palm Coast, del condado no incorporado, de Bunnell, Beverly Beach, Marineland y Flagler Beach. Palm Coast es CRS clase 4, efectiva desde el 1 de mayo de 2017, y el libro trae una nota: algunos paneles siguen remitiendo a mapas del condado del 5 de febrero de 1986. El condado no incorporado es clase 6, efectiva desde el 1 de octubre de 2016. Flagler Beach, listada en Flagler y en Volusia, es clase 6, efectiva desde el 1 de mayo de 2012. Bunnell, Beverly Beach y Marineland no tienen clase en ese libro. Una dirección de Palm Coast no es la clase del condado.' },
        { type: 'p', text: 'Atendemos el condado desde Florida City. No hay oficina aquí. El único trayecto que calculamos es hasta el ayuntamiento de Palm Coast, 160 Lake Avenue: unas 312 millas y unas 5 horas y 50 minutos sin tráfico pesado.' },
      ],
      checklistTitle: 'Lo que revisamos en una casa del condado de Flagler',
      checklist: [
        '**La forma.** Cerca del 80% de las unidades son casas separadas, en general un HO-3. Un HO-6 es el expediente de las cerca de 2,300 unidades en edificios de 50 o más.',
        '**La comunidad.** Palm Coast es clase 4 desde el 1 de mayo de 2017. El condado no incorporado es clase 6 desde el 1 de octubre de 2016. Flagler Beach es clase 6 desde el 1 de mayo de 2012.',
        '**La fecha de mapa del 6 de junio de 2018 y la nota de paneles de 1986** en la fila de Palm Coast.',
        '**Mitigación de viento en el formulario OIR-B1-1802.** Fuera de la HVHZ, los créditos siguen el formulario.',
        '**El deducible de huracán**, $500 o 2%, 5% o 10%, una vez por año calendario.',
        '**La edad del techo** con un año mediano de 2002. Una parte grande de techos ya pasó los 15 años. La parte anterior a 1990 es cerca del 25%, no cero.',
        '**Un lote de canal no es el frente atlántico.** La erosión de los informes del condado no es una profundidad para Bunnell.',
        '**Inundación en una póliza aparte.**',
      ],
      body: [
        { type: 'h2', text: 'Una mediana de 2002 no es un techo nuevo en 2026' },
        { type: 'p', text: 'Una inspección de mitigación anota el techo y las aberturas. El estatuto 627.0629 exige los créditos que documenta el formulario. Esto no es un Notice of Acceptance de Miami-Dade. Los subsidios de My Safe Florida Home no son automáticos, y esta página no promete uno. Los deducibles de huracán son $500 o 2%, 5% o 10% del límite de la vivienda, una vez por año calendario. Desde el 1 de julio de 2022, una aseguradora no puede rechazar la cobertura solo porque el techo tiene menos de 15 años. Un techo más viejo igual puede ser valor real. Con un año mediano de 2002 y cerca del 58% de las unidades de 2000 o después, muchos techos ya cruzaron esa línea de 15 años. Cerca del 25% es anterior a 1990. Lea las declaraciones de la casa, no solo la mediana del condado. Unas 2,300 unidades están en edificios de 50 o más. Donde hay asociación, el estatuto 718.111(11) excluye el interior. Ese interior es un HO-6. El loss assessment tiene un piso de $2,000. Una factura de reservas o de hito en general no es ese reclamo. La mayoría de los expedientes de este condado serán casas. Una casa no tiene póliza maestra.' },
        { type: 'h2', text: 'Los informes del frente al mar no coinciden en un número de agua, y no son Bunnell' },
        { type: 'p', text: 'Ninguna póliza de casa y ningún HO-6 cubren inundación. La clase no es un límite de cobertura, y no imprimimos un porcentaje junto a ella. La nota de paneles de 1986 en la fila de Palm Coast es fácil de saltar si el lector se detiene en el 6 de junio de 2018. El huracán Matthew, el 6 y el 7 de octubre de 2016, es el golpe más fuerte que el estado registra en este tramo desde Dora en 1964, con una rotura de duna en Washington Oaks y el daño estructural mayor en general en el frente atlántico. El huracán Ian en 2022 es la segunda erosión. El Centro Nacional de Huracanes describe de 3 a 5 pies de inundación sobre el terreno desde Volusia hasta la línea de Georgia y dice que la inundación interior y del Intracoastal en Flagler vino en gran parte de la lluvia, con erosión extensa de playa por olas. El informe posterior del estado describe erosión moderada a mayor de dunas en la costa del condado, incluido el frente oceánico de Palm Coast que lista. No ponemos esos rangos de agua uno al lado del otro. Un lote de canal interior, o una casa en Bunnell, no es esa playa. Una póliza del NFIP normalmente tarda 30 días en empezar, salvo que esté atada a un cierre. Los topes son $250,000 para el edificio y $100,000 para el contenido. El aviso de un reclamo nuevo en general vence en un año, y uno suplementario en 18 meses. M&K Agency es una agencia familiar, con un equipo de 12 personas y más de 5,000 clientes en toda Florida. **Envíenos su póliza y la revisamos.**' },
      ],
      officeTitle: 'Condado de Flagler, desde Florida City',
      office: [
        { type: 'p', text: 'No tenemos oficina en el condado. La oficina está en **33550 S Dixie Hwy, Suite 102, Florida City, FL 33034**. El ayuntamiento de Palm Coast queda a unas 312 millas y unas 5 horas y 50 minutos sin tráfico pesado. No publicamos un tiempo distinto para Bunnell o Flagler Beach. Envíe las declaraciones y el formulario de mitigación por WhatsApp, texto o correo. Nombre la ciudad. La visita es con cita.' },
        { type: 'p', text: 'Horario: lunes a viernes de 9 a 6, sábados con cita. Llame al (305) 859-3953 o escriba por WhatsApp al (971) 998-7313. En horario de oficina un agente devuelve la llamada en menos de una hora.' },
      ],
      faqTitle: 'Seguro de casa en el condado de Flagler: preguntas',
      faq: [
        { q: '¿El condado de Flagler está en la High-Velocity Hurricane Zone?', a: 'No. Solo Miami-Dade y Broward lo están. No citamos una sola velocidad de viento de diseño para un lote de canal y el frente al mar. Estar fuera de la zona no detuvo la erosión de playa registrada en 2016 y en 2022.' },
        { q: '¿Qué clase CRS aplica?', a: 'Palm Coast es clase 4 desde el 1 de mayo de 2017. El condado de Flagler no incorporado es clase 6 desde el 1 de octubre de 2016. Flagler Beach es clase 6 desde el 1 de mayo de 2012, y FEMA la lista en Flagler y en Volusia. Bunnell, Beverly Beach y Marineland no tienen clase en el libro. La fecha de mapa compartida es el 6 de junio de 2018, y la fila de Palm Coast también devuelve algunos paneles al 5 de febrero de 1986. Una dirección de Palm Coast usa la clase de la ciudad. La clase no mete la inundación en la póliza de casa.' },
        { q: '¿Qué lugares tienen su propia página?', a: 'Palm Coast tiene una página de casa y una de auto. Bunnell, Flagler Beach, Beverly Beach y Marineland figuran aquí sin página. La dirección igual decide la comunidad.' },
        { q: '¿Un canal quiere decir que la póliza de casa cubre inundación?', a: 'No. La ciudad de Palm Coast describe unas 70 millas de canales. Eso no es una sola zona, y no es Flagler Beach. La inundación es una póliza aparte. Una póliza del NFIP normalmente tarda 30 días en empezar, salvo que esté atada a un cierre.' },
        { q: '¿Pueden leer el expediente desde Florida City?', a: 'Sí. El ayuntamiento de Palm Coast queda a unas 312 millas y unas 5 horas y 50 minutos. Envíe las declaraciones por WhatsApp o por correo y nombre la ciudad. No prometemos colocar una póliza hasta leer el expediente.' },
      ],
      sources: sources('es', [...SRC]),
    },
    ru: {
      metaTitle: 'Страховка дома округа Flagler, FL | M&K Agency',
      metaDesc: 'Страховка дома в округе Flagler: в основном дома, карта 2018 года и другой класс CRS в Palm Coast. Вне HVHZ. Проверка из Florida City.',
      breadcrumb: 'Округ Flagler',
      kicker: 'Страховка дома и кондо · округ Flagler',
      h1a: 'Страховка дома в округе Flagler —',
      h1b: 'класс Palm Coast — не класс округа.',
      sub: 'У Palm Coast есть своя страница. У Bunnell и береговых городов — нет. Участок у канала и атлантический фронт — не одна панель. Пришлите declarations. По-русски, по-английски или по-испански.',
      serviceType: 'Страхование дома и кондоминиума',
      intro: [
        { type: 'h2', text: 'Округ домов, в котором один город держит большинство крыш' },
        { type: 'p', text: 'По оценке Census за 2020–2024 годы в округе Flagler около 61 000 единиц жилья и около 127 000 жителей. Около 80% — отдельные дома. Около 4%, примерно 2 300 единиц, — в зданиях на 50 квартир и больше. Мобильных домов около 2 200, примерно 4%. Медианный год — 2002. Около 25% построено до 1990 года и около 58% — в 2000 году или позже. Среди занятого жилья около 83% живут владельцы. Около 5 100 единиц, примерно 8%, пустовали как сезонные. Около 31% жителей старше 65 лет. Palm Coast, созданный с 31 декабря 1999 года, — большая часть этого фонда, и у него есть своя страница. У Bunnell, Flagler Beach, Beverly Beach и Marineland — нет. Город описывает около 70 миль каналов. Этот километраж — не одна зона затопления и не Flagler Beach.' },
        { type: 'p', text: 'Округ Flagler не входит в High-Velocity Hurricane Zone. Раздел 1620 ограничивает эту зону округами Miami-Dade и Broward. Одну расчётную скорость ветра для участка у канала и участка у океана мы не печатаем. Книга FEMA указывает 6 июня 2018 года как дату карты Palm Coast, неинкорпорированного округа, Bunnell, Beverly Beach, Marineland и Flagler Beach. Palm Coast — CRS класс 4 с 1 мая 2017 года, и в книге есть примечание: часть панелей по-прежнему отсылает к картам округа от 5 февраля 1986 года. Неинкорпорированный округ — класс 6 с 1 октября 2016 года. Flagler Beach, указанный и в Flagler, и в Volusia, — класс 6 с 1 мая 2012 года. У Bunnell, Beverly Beach и Marineland класса в этой книге нет. Адрес в Palm Coast — не класс округа.' },
        { type: 'p', text: 'Округ мы обслуживаем из Florida City. Офиса здесь нет. Единственный посчитанный путь — до мэрии Palm Coast, 160 Lake Avenue: около 312 миль и около 5 часов 50 минут без плотного трафика.' },
      ],
      checklistTitle: 'Что мы проверяем в доме округа Flagler',
      checklist: [
        '**Форма.** Около 80% единиц — отдельные дома, обычно HO-3. HO-6 — дело примерно 2 300 единиц в зданиях на 50 квартир и больше.',
        '**Сообщество.** Palm Coast — класс 4 с 1 мая 2017 года. Неинкорпорированный округ — класс 6 с 1 октября 2016 года. Flagler Beach — класс 6 с 1 мая 2012 года.',
        '**Дата карты 6 июня 2018 года и примечание о панелях 1986 года** в строке Palm Coast.',
        '**Wind mitigation по форме OIR-B1-1802.** Вне HVHZ кредиты идут по форме.',
        '**Ураганная франшиза**, $500 или 2%, 5% или 10%, один раз за календарный год.',
        '**Возраст крыши** при медианном годе 2002. Большая доля крыш уже старше 15 лет. Доля старше 1990 года — около 25%, не ноль.',
        '**Участок у канала — не атлантический фронт.** Размыв в отчётах округа — не глубина для Bunnell.',
        '**Наводнение отдельным полисом.**',
      ],
      body: [
        { type: 'h2', text: 'Медианный год 2002 — это не новая крыша в 2026-м' },
        { type: 'p', text: 'Инспекция wind mitigation фиксирует крышу и проёмы. Статут 627.0629 требует кредиты, которые документирует форма. Это не Notice of Acceptance округа Miami-Dade. Гранты My Safe Florida Home не автоматические, и эта страница их не обещает. Ураганная франшиза — $500 или 2%, 5% или 10% от лимита здания, один раз за календарный год. С 1 июля 2022 года страховая не может отказать только потому, что крыше меньше 15 лет. Более старую крышу всё равно могут считать по actual cash value. При медианном годе 2002 и около 58% единиц с 2000 года или позже многие крыши уже перешли черту 15 лет. Около 25% старше 1990 года. Читайте declarations дома, а не только медианный год округа. Около 2 300 единиц — в зданиях на 50 квартир и больше. Где есть ассоциация, статут 718.111(11) исключает интерьер. Этот интерьер — HO-6. У loss assessment порог $2 000. Счёт на резервы или на milestone, как правило, не этот клейм. Большинство дел в этом округе — дома. У дома мастер-полиса нет.' },
        { type: 'h2', text: 'Отчёты об океанском фронте не сходятся в одном числе воды, и это не Bunnell' },
        { type: 'p', text: 'Ни полис дома, ни HO-6 не покрывают наводнение. Класс — не лимит покрытия, и процент рядом с ним мы не печатаем. Примечание о панелях 1986 года в строке Palm Coast легко пропустить, если остановиться на 6 июня 2018 года. Ураган Matthew 6 и 7 октября 2016 года — самый сильный удар, который штат записывает на этом отрезке со времён Dora в 1964 году, с прорывом дюны в Washington Oaks и крупным ущербом конструкциям в целом на атлантическом фронте. Ураган Ian в 2022 году — второй размыв. Национальный центр ураганов описывает затопление 3–5 футов над землёй от Volusia до границы с Джорджией и пишет, что внутреннее затопление и затопление Intracoastal в Flagler в основном пришло от дождя, с обширным размывом пляжа от волн. Поздний отчёт штата описывает умеренный и сильный размыв дюн вдоль берега округа, включая океанский фронт Palm Coast. Эти диапазоны воды мы не ставим рядом. Внутренний участок у канала или дом в Bunnell — не этот пляж. Полис NFIP обычно начинает действовать через 30 дней, если он не привязан к закрытию. Потолки — $250 000 на здание и $100 000 на имущество. Извещение о новом клейме, как правило, в течение года, дополнительный — в течение 18 месяцев. M&K Agency — семейное агентство: в команде 12 человек и больше 5 000 клиентов по всей Флориде. **Пришлите нам свой полис — мы проверим покрытие.**' },
        { type: 'p', text: 'Класс и панель читаются по адресу, а не по названию округа. Palm Coast — класс 4 с 1 мая 2017 года, и в той же строке книги часть панелей всё ещё отсылает к картам 5 февраля 1986 года. Неинкорпорированный округ — класс 6 с другой датой класса. Flagler Beach — класс 6 и сразу два округа в книге FEMA. У Bunnell, Beverly Beach и Marineland класса нет. Медианный год 2002 не делает крышу новой: большая доля фонда уже старше 15 лет, а около четверти домов старше 1990 года. Пришлите declarations и назовите город.' },
      ],
      officeTitle: 'Округ Flagler обслуживаем из Florida City',
      office: [
        { type: 'p', text: 'Офиса в округе нет. Офис — **33550 S Dixie Hwy, Suite 102, Florida City, FL 33034**. До мэрии Palm Coast около 312 миль и около 5 часов 50 минут без плотного трафика. Отдельное время для Bunnell или Flagler Beach мы не публикуем. Пришлите declarations и форму wind mitigation в WhatsApp, по SMS или почте. Назовите город. Визит — по записи.' },
        { type: 'p', text: 'Часы: понедельник–пятница с 9 до 6, суббота по записи. Телефон (305) 859-3953, WhatsApp (971) 998-7313. В рабочее время агент перезванивает в течение часа.' },
      ],
      faqTitle: 'Страховка дома в округе Flagler: вопросы',
      faq: [
        { q: 'Округ Flagler входит в High-Velocity Hurricane Zone?', a: 'Нет. Туда входят только Miami-Dade и Broward. Одну расчётную скорость ветра для участка у канала и океанского фронта мы не называем. То, что округ вне зоны, не отменило размыв пляжа, записанный в 2016 и в 2022 году.' },
        { q: 'Какой класс CRS действует?', a: 'Palm Coast — класс 4 с 1 мая 2017 года. Неинкорпорированный округ Flagler — класс 6 с 1 октября 2016 года. Flagler Beach — класс 6 с 1 мая 2012 года, и FEMA указывает его и в Flagler, и в Volusia. У Bunnell, Beverly Beach и Marineland класса в книге нет. Общая дата карты — 6 июня 2018 года, а строка Palm Coast ещё возвращает часть панелей к 5 февраля 1986 года. Адрес в Palm Coast берёт класс города. Класс не вкладывает наводнение в полис дома.' },
        { q: 'У каких мест есть своя страница?', a: 'У Palm Coast есть страница дома и страница авто. Bunnell, Flagler Beach, Beverly Beach и Marineland перечислены здесь без страницы. Адрес всё равно решает сообщество.' },
        { q: 'Канал значит, что полис дома покрывает наводнение?', a: 'Нет. Город Palm Coast описывает около 70 миль каналов. Это не одна зона и не Flagler Beach. Наводнение — отдельный полис. Полис NFIP обычно начинает действовать через 30 дней, если он не привязан к закрытию.' },
        { q: 'Можно прочитать дело из Florida City?', a: 'Да. До мэрии Palm Coast около 312 миль и около 5 часов 50 минут. Пришлите declarations в WhatsApp или на почту и назовите город. Полис мы не обещаем, пока не прочитаем дело.' },
      ],
      sources: sources('ru', [...SRC]),
    },
  },
};
