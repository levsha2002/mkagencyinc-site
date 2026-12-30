import type { CityPage } from './types';
import { sources } from './sources';

// /homeowners-insurance-orange-county-fl. Facts checked 2026-12-30.
// County units 586,805; median 1994; class 5; map 09/24/2021. Orlando class 6. Several cities still 2009 maps.
const SRC = ['acsOrange', 'acsOrlando', 'fbcHvhz', 'femaCis', 'orangeFirm', 'windForm', 'mitigation', 'roofAge', 'deductibles', 'claimDeadline', 'floodsmart', 'nhcCharley', 'nhcIan', 'nhcMilton', 'msfh'] as const;

export const HOME_ORANGE: CityPage = {
  path: "/homeowners-insurance-orange-county-fl",
  line: "home",
  kind: "county",
  area: "orange",
  heroImage: "home-01",
  published: '2026-12-30',
  modified: '2026-12-30',
  served: [
    { name: "Orlando", path: "/homeowners-insurance-orlando-fl" },
    { name: "Winter Park" },
    { name: "Apopka" },
    { name: "Ocoee" },
    { name: "Winter Garden" },
    { name: "Maitland" },
    { name: "Windermere" },
    { name: "Oakland" },
  ],
  areaServed: [
    { '@type': "AdministrativeArea", name: "Orange County, FL" },
  ],
  copy: {
    en: {
      metaTitle: "Home Insurance in Orange County, FL | M&K Agency",
      metaDesc: "Home insurance in Orange County: Orlando has its own page. 2021 maps for the county, 2009 maps in several cities. From Florida City.",
      breadcrumb: "Orange County",
      kicker: "Home & condo insurance · Orange County",
      h1a: "Home insurance in Orange County,",
      h1b: "where the map date is not the same in every city.",
      sub: "Orlando has its own page. Winter Park still shows a 2009 map date. Send the declarations.",
      serviceType: "Homeowners and condo insurance",
      intro: [
        { type: 'h2', text: "A county of houses, and cities that do not share one map date" },
        { type: 'p', text: "Orange County has about 587,000 housing units. About 54% are detached houses. About 7% are in buildings of 50 or more. Manufactured homes are about 18,000 units, about 3%. The median year built is 1994. About 43% were built before 1990, and about 40% in 2000 or later. About 57% of occupied homes are owner-occupied. About 13% of residents are 65 or older. Orlando’s own page covers the city’s 1992 median and its renter majority. This hub is the county." },
        { type: 'p', text: "The county is not in the High-Velocity Hurricane Zone. FEMA’s status book gives unincorporated Orange County a map date of September 24, 2021, and CRS Class 5, class effective May 1, 2008. Orlando uses the same map date and is Class 6. Winter Park, Maitland, Belle Isle, Eatonville and Edgewood still show September 25, 2009. A county address does not borrow Orlando’s class, and an Orlando address does not borrow the county class." },
        { type: 'p', text: "We serve the county from Florida City. Orlando City Hall is about 266 miles and about 5 hours away. There is no office in the county." }
      ],
      checklistTitle: "What we check on an Orange County home",
      checklist: [
        "**The community.** Orlando, Winter Park and unincorporated Orange County are different NFIP communities.",
        "**The map date.** September 24, 2021 for the county and Orlando. September 25, 2009 for Winter Park and several other cities.",
        "**The CRS class.** County Class 5. Orlando Class 6.",
        "**Wind mitigation** outside the HVHZ.",
        "**The hurricane deductible.**",
        "**Roof age** on a 1994 county median.",
        "**Flood on a separate policy.**",
        "**The form.** A house, a condo and a manufactured home are different contracts."
      ],
      body: [
        { type: 'h2', text: "The roof rule and the flood exclusion" },
        { type: 'p', text: "A wind-mitigation inspection records roof covering, roof deck attachment, roof-to-wall connection, roof geometry, secondary water resistance and opening protection. Florida Statute 627.0629 requires insurers to reflect the credits for what the form actually documents. These cities are outside the High-Velocity Hurricane Zone, so this is not a Miami-Dade Notice of Acceptance. Hurricane deductibles are offered at $500 or at 2%, 5% or 10% of the dwelling limit and apply once per calendar year. For policies issued or renewed since July 1, 2022, an insurer cannot refuse coverage only because the roof is under 15 years old. An older roof can still be actual cash value. Law and ordinance coverage is the part that can pay to rebuild to the current code. No homeowners policy and no HO-6 covers flood, including storm surge. An NFIP policy usually takes 30 days to start unless it is tied to a loan closing. The program caps are $250,000 for the building and $100,000 for contents. Those caps are not a rebuilding estimate. Property claims have a clock: notice of a new claim is generally due within one year, supplemental claims within 18 months. Florida Statute 718.111(11) requires a condo association to insure the building and to exclude the interior of the unit. That interior is an HO-6. Statute 627.714 requires at least $2,000 of loss-assessment coverage. Buildings of three or more habitable stories need a milestone inspection, generally at 30 years and every 10 years after, plus a structural integrity reserve study at least every 10 years." },
        { type: 'p', text: "About 18,000 manufactured homes in the county are not HO-3 files. About 44,000 units in buildings of 50 or more are HO-6 files. Orlando’s page has the city counts. This hub keeps the county counts." },
        { type: 'h2', text: "Two map dates, and rain the house policy does not cover" },
        { type: 'p', text: "Ian’s report names Orange County in the 10 to 20 inch rainfall and the Little Wekiva and Shingle Creek floods. Milton’s table lists 14.83 inches at Orlando West. Charley is the wind record. Flood stays off the homeowners form. Orlando has its own homeowners page. The other cities on this hub do not. M&K Agency is a family-owned agency with a team of 12 and more than 5,000 clients across Florida. Send us your policy and we’ll check your coverage." }
      ],
      officeTitle: "Orange County, served from Florida City",
      office: [
        { type: 'p', text: "We do not have an office in Orange County. The office is at **33550 S Dixie Hwy, Suite 102, Florida City, FL 33034**. Send the declarations and name the city. A visit is by appointment." },
        { type: 'p', text: "Hours are Monday to Friday, 9 to 6, and Saturday by appointment. Call (305) 859-3953 or WhatsApp (971) 998-7313. During business hours an agent calls back within an hour." }
      ],
      faqTitle: "Home insurance in Orange County: common questions",
      faq: [
        { q: "Which place has its own page?", a: "Orlando. The other cities are listed here without a page." },
        { q: "Does every city use the 2021 map?", a: "No. The status book still shows September 25, 2009 for Winter Park, Maitland, Belle Isle, Eatonville and Edgewood." },
        { q: "Is the county Class 6?", a: "No. Unincorporated Orange County is Class 5. Orlando is Class 6. Neither class puts flood on a homeowners policy." },
        { q: "Is the county in the HVHZ?", a: "No. Only Miami-Dade and Broward are." },
        { q: "Can you read the file remotely?", a: "Yes. Send the declarations by WhatsApp or email." }
      ],
      sources: sources("en", [...SRC]),
    },
    es: {
      metaTitle: "Seguro de Casa en el condado Orange | M&K Agency",
      metaDesc: "Seguro de casa en el condado de Orange: Orlando tiene su página. Mapas de 2021 en el condado y de 2009 en varias ciudades. Desde Florida City.",
      breadcrumb: "Condado Orange",
      kicker: "Seguro de casa y condominio · Condado Orange",
      h1a: "Seguro de casa en el condado de Orange,",
      h1b: "donde la fecha del mapa no es la misma en cada ciudad.",
      sub: "Orlando tiene su propia página. Winter Park sigue mostrando un mapa de 2009. Envíe las declaraciones.",
      serviceType: "Seguro de vivienda y condominio",
      intro: [
        { type: 'h2', text: "Un condado de casas, y ciudades que no comparten una sola fecha de mapa" },
        { type: 'p', text: "El condado de Orange tiene unas 587,000 viviendas. Cerca del 54% son casas separadas. Cerca del 7% está en edificios de 50 o más. Las casas manufacturadas son unas 18,000, cerca del 3%. El año mediano es 1994. Cerca del 43% es anterior a 1990, y cerca del 40% es de 2000 o después. Cerca del 57% de las viviendas ocupadas las ocupa el dueño. Cerca del 13% de los residentes tiene 65 años o más. La página de Orlando cubre el año mediano 1992 de la ciudad y su mayoría de inquilinos. Este hub es el condado." },
        { type: 'p', text: "El condado no está en la High-Velocity Hurricane Zone. El libro de FEMA da al condado no incorporado una fecha de mapa del 24 de septiembre de 2021 y la clase CRS 5, efectiva desde el 1 de mayo de 2008. Orlando usa la misma fecha y es clase 6. Winter Park, Maitland, Belle Isle, Eatonville y Edgewood siguen mostrando el 25 de septiembre de 2009. Una dirección del condado no toma la clase de Orlando, y una dirección de Orlando no toma la clase del condado." },
        { type: 'p', text: "Atendemos el condado desde Florida City. El ayuntamiento de Orlando queda a unas 266 millas y unas 5 horas. No hay oficina en el condado." }
      ],
      checklistTitle: "Lo que revisamos en una casa del condado de Orange",
      checklist: [
        "**La comunidad.** Orlando, Winter Park y el condado no incorporado son comunidades distintas del NFIP.",
        "**La fecha del mapa.** 24 de septiembre de 2021 para el condado y Orlando. 25 de septiembre de 2009 para Winter Park y varias otras ciudades.",
        "**La clase CRS.** Condado clase 5. Orlando clase 6.",
        "**Mitigación de viento** fuera de la HVHZ.",
        "**El deducible de huracán.**",
        "**La edad del techo** con un año mediano de 1994.",
        "**Inundación en una póliza aparte.**",
        "**La forma.** Una casa, un condominio y una casa manufacturada son contratos distintos."
      ],
      body: [
        { type: 'h2', text: "La regla del techo y la exclusión de inundación" },
        { type: 'p', text: "Una inspección de mitigación de viento anota la cubierta, la sujeción del deck, la conexión techo-pared, la geometría del techo, la resistencia secundaria al agua y la protección de aberturas. El Estatuto 627.0629 exige que la aseguradora refleje los créditos de lo que el formulario documenta. Estas ciudades están fuera de la High-Velocity Hurricane Zone, así que esto no es un Notice of Acceptance de Miami-Dade. El deducible de huracán se ofrece en $500 o en 2%, 5% o 10% del límite de la vivienda y aplica una vez por año calendario. En pólizas emitidas o renovadas desde el 1 de julio de 2022, la aseguradora no puede negar cobertura solo porque el techo tenga menos de 15 años. Un techo más viejo igual puede quedar en valor actual. Law and ordinance es la parte que puede pagar reconstruir según el código vigente. Ninguna póliza de casa ni un HO-6 cubre inundación, incluida la marejada. Una póliza del NFIP suele tardar 30 días en empezar, salvo que vaya atada al cierre de un préstamo. Los topes del programa son $250,000 para el edificio y $100,000 para el contenido. Esos topes no son un estimado de reconstrucción. Los reclamos de propiedad tienen plazo: el aviso de un reclamo nuevo suele vencer en un año, y los suplementarios en 18 meses. El Estatuto 718.111(11) exige que la asociación asegure el edificio y excluya el interior de la unidad. Ese interior es un HO-6. El Estatuto 627.714 exige al menos $2,000 de loss assessment. Los edificios de tres pisos habitables o más necesitan inspección de hito, en general a los 30 años y cada 10 después, y un estudio de reservas estructurales al menos cada 10 años." },
        { type: 'p', text: "Unas 18,000 casas manufacturadas del condado no son expedientes HO-3. Unas 44,000 unidades en edificios de 50 o más son expedientes HO-6. La página de Orlando tiene los conteos de la ciudad. Este hub guarda los del condado." },
        { type: 'h2', text: "Dos fechas de mapa, y una lluvia que la póliza de casa no cubre" },
        { type: 'p', text: "El informe de Ian nombra al condado de Orange en la lluvia de 10 a 20 pulgadas y en las inundaciones del Little Wekiva y Shingle Creek. La tabla de Milton lista 14.83 pulgadas en Orlando West. Charley es el récord de viento. La inundación sigue fuera de la forma de casa. Orlando tiene su propia página de casa. Las otras ciudades de este hub, no. M&K Agency es una agencia familiar con un equipo de 12 personas y más de 5,000 clientes en toda Florida. Envíenos su póliza y la revisamos." }
      ],
      officeTitle: "Condado Orange, desde Florida City",
      office: [
        { type: 'p', text: "No tenemos oficina en el condado de Orange. La oficina está en **33550 S Dixie Hwy, Suite 102, Florida City, FL 33034**. Envíe las declaraciones y nombre la ciudad. La visita es con cita." },
        { type: 'p', text: "Horario: lunes a viernes de 9 a 6, sábados con cita. Llame al (305) 859-3953 o escriba por WhatsApp al (971) 998-7313. Si la solicitud llega en horario de oficina, un agente devuelve la llamada en menos de una hora." }
      ],
      faqTitle: "Seguro de casa en el condado de Orange: preguntas",
      faq: [
        { q: "¿Qué lugar tiene su propia página?", a: "Orlando. Las otras ciudades figuran aquí sin página." },
        { q: "¿Cada ciudad usa el mapa de 2021?", a: "No. El libro sigue mostrando el 25 de septiembre de 2009 para Winter Park, Maitland, Belle Isle, Eatonville y Edgewood." },
        { q: "¿El condado es clase 6?", a: "No. El condado no incorporado es clase 5. Orlando es clase 6. Ninguna clase mete la inundación en la póliza de casa." },
        { q: "¿El condado está en la HVHZ?", a: "No. Solo Miami-Dade y Broward." },
        { q: "¿Pueden leer el expediente a distancia?", a: "Sí. Envíe las declaraciones por WhatsApp o correo." }
      ],
      sources: sources("es", [...SRC]),
    },
    ru: {
      metaTitle: "Страховка дома в Orange County, FL | M&K Agency",
      metaDesc: "Страховка дома в округе Orange: у Orlando своя страница. Карты 2021 года в округе и 2009 года в нескольких городах. Из Florida City.",
      breadcrumb: "Округ Orange",
      kicker: "Страховка дома и кондо · округ Orange",
      h1a: "Страховка дома в округе Orange —",
      h1b: "дата карты не одна и та же в каждом городе.",
      sub: "У Orlando своя страница. Winter Park по-прежнему показывает карту 2009 года. Пришлите declarations.",
      serviceType: "Страхование жилья и кондоминиума",
      intro: [
        { type: 'h2', text: "Округ домов и города, у которых не одна дата карты" },
        { type: 'p', text: "В округе Orange около 587 000 единиц жилья. Около 54% — отдельные дома. Около 7% — в зданиях на 50 квартир и больше. Мобильных домов около 18 000, около 3%. Медианный год — 1994. Около 43% построено до 1990 года, около 40% — в 2000 году или позже. Около 57% занятого жилья занимают владельцы. Около 13% жителей старше 65 лет. Страница Orlando покрывает медианный 1992 год города и большинство арендаторов. Этот хаб — округ." },
        { type: 'p', text: "Округ не входит в High-Velocity Hurricane Zone. Книга FEMA даёт неинкорпорированному округу дату карты 24 сентября 2021 года и CRS класс 5 с 1 мая 2008 года. Orlando использует ту же дату и класс 6. Winter Park, Maitland, Belle Isle, Eatonville и Edgewood по-прежнему показывают 25 сентября 2009 года. Адрес округа не берёт класс Orlando, а адрес Orlando не берёт класс округа." },
        { type: 'p', text: "Округ мы обслуживаем из Florida City. До мэрии Orlando около 266 миль и около 5 часов. Офиса в округе нет." }
      ],
      checklistTitle: "Что мы проверяем у дома в округе Orange",
      checklist: [
        "**Сообщество.** Orlando, Winter Park и неинкорпорированный округ — разные сообщества NFIP.",
        "**Дата карты.** 24 сентября 2021 года для округа и Orlando. 25 сентября 2009 года для Winter Park и нескольких других городов.",
        "**Класс CRS.** Округ — класс 5. Orlando — класс 6.",
        "**Wind mitigation** вне HVHZ.",
        "**Ураганная франшиза.**",
        "**Возраст крыши** при медианном 1994 годе округа.",
        "**Наводнение отдельным полисом.**",
        "**Форма.** Дом, кондо и мобильный дом — разные договоры."
      ],
      body: [
        { type: 'h2', text: "Правило крыши и исключение наводнения" },
        { type: 'p', text: "Инспекция wind mitigation записывает покрытие крыши, крепление настила, связь крыши со стеной, форму крыши, вторичную защиту от воды и защиту проёмов. Статут 627.0629 требует, чтобы страховая отразила кредиты за то, что форма реально подтверждает. Эти города вне High-Velocity Hurricane Zone, поэтому это не Miami-Dade Notice of Acceptance. Ураганная франшиза предлагается как $500 либо 2%, 5% или 10% лимита жилища и применяется один раз за календарный год. По полисам, выданным или продлённым с 1 июля 2022 года, страховая не может отказать только потому, что крыше меньше 15 лет. Более старая крыша всё ещё может считаться по actual cash value. Law and ordinance — часть, которая может оплатить восстановление по действующему коду. Ни полис дома, ни HO-6 не покрывает наводнение, включая штормовой нагон. Полис NFIP обычно начинает действовать через 30 дней, если он не привязан к закрытию кредита. Потолки программы — $250 000 на здание и $100 000 на имущество. Это не смета восстановления. У имущественного клейма есть срок: уведомление о новом клейме обычно нужно подать в течение года, дополнительное — в течение 18 месяцев. Статут 718.111(11) требует, чтобы ассоциация страховала здание и исключала интерьер квартиры. Этот интерьер — HO-6. Статут 627.714 требует не меньше $2 000 покрытия loss assessment. Зданиям от трёх жилых этажей нужна milestone inspection, обычно в 30 лет и затем каждые 10 лет, и structural integrity reserve study не реже чем раз в 10 лет." },
        { type: 'p', text: "Около 18 000 мобильных домов округа — не дела HO-3. Около 44 000 единиц в зданиях на 50 квартир и больше — дела HO-6. На странице Orlando — городские цифры. Этот хаб держит цифры округа." },
        { type: 'h2', text: "Две даты карты и дождь, который полис дома не покрывает" },
        { type: 'p', text: "Отчёт Ian называет округ Orange в дожде 10–20 дюймов и в паводках Little Wekiva и Shingle Creek. В таблице Milton у Orlando West 14,83 дюйма. Charley — ветровой рекорд. Наводнение остаётся вне формы дома. У Orlando есть своя страница дома. У других городов этого хаба — нет. Дата карты Winter Park в книге FEMA по-прежнему 25 сентября 2009 года, и её нельзя подменять датой Orlando. M&K Agency — семейное агентство: в команде 12 человек и больше 5 000 клиентов по всей Флориде. Пришлите нам свой полис — мы проверим покрытие." }
      ],
      officeTitle: "Округ Orange обслуживаем из Florida City",
      office: [
        { type: 'p', text: "Офиса в округе Orange нет. Офис — **33550 S Dixie Hwy, Suite 102, Florida City, FL 33034**. Пришлите declarations и назовите город. Визит — по записи." },
        { type: 'p', text: "Часы: понедельник–пятница с 9 до 6, суббота по записи. Телефон (305) 859-3953, WhatsApp (971) 998-7313. В рабочее время агент перезванивает в течение часа." }
      ],
      faqTitle: "Страховка дома в округе Orange: вопросы",
      faq: [
        { q: "У какого места есть своя страница?", a: "У Orlando. Другие города перечислены здесь без страницы." },
        { q: "Каждый город использует карту 2021 года?", a: "Нет. Книга по-прежнему показывает 25 сентября 2009 года для Winter Park, Maitland, Belle Isle, Eatonville и Edgewood." },
        { q: "Округ — класс 6?", a: "Нет. Неинкорпорированный округ — класс 5. Orlando — класс 6. Ни один класс не вкладывает наводнение в полис дома." },
        { q: "Округ входит в HVHZ?", a: "Нет. Только Miami-Dade и Broward." },
        { q: "Можно разобрать дело удалённо?", a: "Да. Пришлите declarations в WhatsApp или на почту." }
      ],
      sources: sources("ru", [...SRC]),
    },
  },
};
