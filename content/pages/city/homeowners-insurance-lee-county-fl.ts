import type { CityPage } from './types';
import { sources } from './sources';

// /homeowners-insurance-lee-county-fl. Facts checked 2026-12-30.
// County median 1997; seasonal 18%; class 5 eff. 10/01/2007. Cape Coral class 5 eff. 05/01/2010. Map 11/17/2022.
const SRC = ['acsLee', 'acsCapeCoral', 'fbcHvhz', 'femaCis', 'capeFlood', 'windForm', 'mitigation', 'roofAge', 'deductibles', 'claimDeadline', 'floodsmart', 'nhcIan', 'msfh'] as const;

export const HOME_LEE: CityPage = {
  path: "/homeowners-insurance-lee-county-fl",
  line: "home",
  kind: "county",
  area: "lee",
  heroImage: "home-09",
  published: '2026-12-30',
  modified: '2026-12-30',
  served: [
    { name: "Cape Coral", path: "/homeowners-insurance-cape-coral-fl" },
    { name: "Fort Myers" },
    { name: "Bonita Springs" },
    { name: "Sanibel" },
    { name: "Fort Myers Beach" },
    { name: "Estero" },
  ],
  areaServed: [
    { '@type': "AdministrativeArea", name: "Lee County, FL" },
  ],
  copy: {
    en: {
      metaTitle: "Home Insurance in Lee County, FL | M&K Agency",
      metaDesc: "Home insurance in Lee County: Cape Coral has its own page. 2022 flood maps and Class 5. Ian surge. From Florida City.",
      breadcrumb: "Lee County",
      kicker: "Home & condo insurance · Lee County",
      h1a: "Home insurance in Lee County,",
      h1b: "where Ian’s surge depth changed from one city to the next.",
      sub: "Cape Coral has its own page. Send the declarations. English, Spanish or Russian.",
      serviceType: "Homeowners and condo insurance",
      intro: [
        { type: 'h2', text: "A county with a large seasonal share, and a house city on the canals" },
        { type: 'p', text: "Lee County has about 441,000 housing units. About 55% are detached houses. About 9% are manufactured homes. The median year built is 1997. About 45% were built in 2000 or later. About 74% of occupied homes are owner-occupied. About 18% of units were vacant for seasonal use. About 29% of residents are 65 or older. Cape Coral’s own page covers the city’s 79% detached-house share and its 2000 median. This hub keeps the county figures." },
        { type: 'p', text: "The county is not in the High-Velocity Hurricane Zone. The status book gives unincorporated Lee County and Cape Coral the same map date, November 17, 2022, and both are CRS Class 5. The class dates differ: the county class is effective October 1, 2007, and Cape Coral’s is effective May 1, 2010. A Cape Coral address uses the city’s class." },
        { type: 'p', text: "We serve the county from Florida City. Cape Coral City Hall is about 183 miles and about 3 hours 30 minutes away. There is no office in the county." }
      ],
      checklistTitle: "What we check on a Lee County home",
      checklist: [
        "**The community.** Cape Coral is not unincorporated Lee County, even when the class number matches.",
        "**The November 17, 2022 map date.**",
        "**Class 5**, with the class date that belongs to that community.",
        "**Wind mitigation.**",
        "**The hurricane deductible.**",
        "**Roof age** on a 1997 county median.",
        "**Flood on a separate policy.** Ian’s ranges differ by city.",
        "**Seasonal vacancy.** About 18% of county units were seasonal."
      ],
      body: [
        { type: 'h2', text: "The roof rule and the seasonal share" },
        { type: 'p', text: "A wind-mitigation inspection records roof covering, roof deck attachment, roof-to-wall connection, roof geometry, secondary water resistance and opening protection. Florida Statute 627.0629 requires insurers to reflect the credits for what the form actually documents. These cities are outside the High-Velocity Hurricane Zone, so this is not a Miami-Dade Notice of Acceptance. Hurricane deductibles are offered at $500 or at 2%, 5% or 10% of the dwelling limit and apply once per calendar year. For policies issued or renewed since July 1, 2022, an insurer cannot refuse coverage only because the roof is under 15 years old. An older roof can still be actual cash value. Law and ordinance coverage is the part that can pay to rebuild to the current code. No homeowners policy and no HO-6 covers flood, including storm surge. An NFIP policy usually takes 30 days to start unless it is tied to a loan closing. The program caps are $250,000 for the building and $100,000 for contents. Those caps are not a rebuilding estimate. Property claims have a clock: notice of a new claim is generally due within one year, supplemental claims within 18 months. Florida Statute 718.111(11) requires a condo association to insure the building and to exclude the interior of the unit. That interior is an HO-6. Statute 627.714 requires at least $2,000 of loss-assessment coverage. Buildings of three or more habitable stories need a milestone inspection, generally at 30 years and every 10 years after, plus a structural integrity reserve study at least every 10 years." },
        { type: 'p', text: "About 40,000 manufactured homes in the county are not HO-3 files. Cape Coral itself has very few manufactured homes. The county figure should not be copied onto a Cape Coral address. The Cape Coral page uses the city count." },
        { type: 'h2', text: "The 2022 maps, and surge the house policy does not cover" },
        { type: 'p', text: "Cape Coral’s flood page says the Lee County maps became effective November 17, 2022. Ian’s inundation was 6 to 9 feet in Cape Coral, 5 to 8 feet in Fort Myers, and 10 to 15 feet on Fort Myers Beach. Those are flood facts. They are not homeowners-policy facts. Fort Myers, Bonita Springs, Sanibel, Fort Myers Beach and Estero are listed here without a page. M&K Agency is a family-owned agency with a team of 12 and more than 5,000 clients across Florida. Send us your policy and we’ll check your coverage." }
      ],
      officeTitle: "Lee County, served from Florida City",
      office: [
        { type: 'p', text: "We do not have an office in Lee County. The office is at **33550 S Dixie Hwy, Suite 102, Florida City, FL 33034**. Send the declarations and name the city. A visit is by appointment." },
        { type: 'p', text: "Hours are Monday to Friday, 9 to 6, and Saturday by appointment. Call (305) 859-3953 or WhatsApp (971) 998-7313. During business hours an agent calls back within an hour." }
      ],
      faqTitle: "Home insurance in Lee County: common questions",
      faq: [
        { q: "Which place has its own page?", a: "Cape Coral." },
        { q: "Is the county map date the same as Cape Coral’s?", a: "Yes. Both show November 17, 2022. The class dates are not the same." },
        { q: "Is the county in the HVHZ?", a: "No." },
        { q: "Did Ian’s surge belong on the homeowners policy?", a: "No. Surge is flood." },
        { q: "Can you read the file remotely?", a: "Yes. Send the declarations by WhatsApp or email." }
      ],
      sources: sources("en", [...SRC]),
    },
    es: {
      metaTitle: "Seguro de Casa en el condado Lee, FL | M&K Agency",
      metaDesc: "Seguro de casa en el condado de Lee: Cape Coral tiene su página. Mapas de 2022 y clase 5. Marejada de Ian. Desde Florida City.",
      breadcrumb: "Condado Lee",
      kicker: "Seguro de casa y condominio · Condado Lee",
      h1a: "Seguro de casa en el condado de Lee,",
      h1b: "donde la profundidad de Ian cambió de una ciudad a otra.",
      sub: "Cape Coral tiene su propia página. Envíe las declaraciones. En español, inglés o ruso.",
      serviceType: "Seguro de vivienda y condominio",
      intro: [
        { type: 'h2', text: "Un condado con una parte grande de temporada, y una ciudad de casas sobre los canales" },
        { type: 'p', text: "El condado de Lee tiene unas 441,000 viviendas. Cerca del 55% son casas separadas. Cerca del 9% son casas manufacturadas. El año mediano es 1997. Cerca del 45% se construyó en 2000 o después. Cerca del 74% de las viviendas ocupadas las ocupa el dueño. Cerca del 18% estaba vacío por uso de temporada. Cerca del 29% de los residentes tiene 65 años o más. La página de Cape Coral cubre el 79% de casas separadas de la ciudad y su año mediano 2000. Este hub guarda las cifras del condado." },
        { type: 'p', text: "El condado no está en la High-Velocity Hurricane Zone. El libro da al condado no incorporado y a Cape Coral la misma fecha de mapa, el 17 de noviembre de 2022, y ambos son clase CRS 5. Las fechas de clase difieren: la del condado es efectiva desde el 1 de octubre de 2007, y la de Cape Coral desde el 1 de mayo de 2010. Una dirección de Cape Coral usa la clase de la ciudad." },
        { type: 'p', text: "Atendemos el condado desde Florida City. El ayuntamiento de Cape Coral queda a unas 183 millas y unas 3 horas y 30 minutos. No hay oficina en el condado." }
      ],
      checklistTitle: "Lo que revisamos en una casa del condado de Lee",
      checklist: [
        "**La comunidad.** Cape Coral no es el condado no incorporado, aunque el número de clase coincida.",
        "**La fecha de mapa del 17 de noviembre de 2022.**",
        "**Clase 5**, con la fecha de clase de esa comunidad.",
        "**Mitigación de viento.**",
        "**El deducible de huracán.**",
        "**La edad del techo** con un año mediano de 1997.",
        "**Inundación en una póliza aparte.** Los rangos de Ian cambian por ciudad.",
        "**Vacancia de temporada.** Cerca del 18% de las viviendas del condado era de temporada."
      ],
      body: [
        { type: 'h2', text: "La regla del techo y la parte de temporada" },
        { type: 'p', text: "Una inspección de mitigación de viento anota la cubierta, la sujeción del deck, la conexión techo-pared, la geometría del techo, la resistencia secundaria al agua y la protección de aberturas. El Estatuto 627.0629 exige que la aseguradora refleje los créditos de lo que el formulario documenta. Estas ciudades están fuera de la High-Velocity Hurricane Zone, así que esto no es un Notice of Acceptance de Miami-Dade. El deducible de huracán se ofrece en $500 o en 2%, 5% o 10% del límite de la vivienda y aplica una vez por año calendario. En pólizas emitidas o renovadas desde el 1 de julio de 2022, la aseguradora no puede negar cobertura solo porque el techo tenga menos de 15 años. Un techo más viejo igual puede quedar en valor actual. Law and ordinance es la parte que puede pagar reconstruir según el código vigente. Ninguna póliza de casa ni un HO-6 cubre inundación, incluida la marejada. Una póliza del NFIP suele tardar 30 días en empezar, salvo que vaya atada al cierre de un préstamo. Los topes del programa son $250,000 para el edificio y $100,000 para el contenido. Esos topes no son un estimado de reconstrucción. Los reclamos de propiedad tienen plazo: el aviso de un reclamo nuevo suele vencer en un año, y los suplementarios en 18 meses. El Estatuto 718.111(11) exige que la asociación asegure el edificio y excluya el interior de la unidad. Ese interior es un HO-6. El Estatuto 627.714 exige al menos $2,000 de loss assessment. Los edificios de tres pisos habitables o más necesitan inspección de hito, en general a los 30 años y cada 10 después, y un estudio de reservas estructurales al menos cada 10 años." },
        { type: 'p', text: "Unas 40,000 casas manufacturadas del condado no son expedientes HO-3. Cape Coral mismo tiene muy pocas casas manufacturadas. La cifra del condado no se debe copiar a una dirección de Cape Coral. La página de Cape Coral usa el conteo de la ciudad." },
        { type: 'h2', text: "Los mapas de 2022, y una marejada que la póliza de casa no cubre" },
        { type: 'p', text: "La página de inundación de Cape Coral dice que los mapas del condado de Lee entraron en vigor el 17 de noviembre de 2022. La inundación de Ian fue de 6 a 9 pies en Cape Coral, de 5 a 8 pies en Fort Myers, y de 10 a 15 pies en Fort Myers Beach. Son hechos de inundación. No son hechos de la póliza de casa. Fort Myers, Bonita Springs, Sanibel, Fort Myers Beach y Estero figuran aquí sin página. M&K Agency es una agencia familiar con un equipo de 12 personas y más de 5,000 clientes en toda Florida. Envíenos su póliza y la revisamos." }
      ],
      officeTitle: "Condado Lee, desde Florida City",
      office: [
        { type: 'p', text: "No tenemos oficina en el condado de Lee. La oficina está en **33550 S Dixie Hwy, Suite 102, Florida City, FL 33034**. Envíe las declaraciones y nombre la ciudad. La visita es con cita." },
        { type: 'p', text: "Horario: lunes a viernes de 9 a 6, sábados con cita. Llame al (305) 859-3953 o escriba por WhatsApp al (971) 998-7313. Si la solicitud llega en horario de oficina, un agente devuelve la llamada en menos de una hora." }
      ],
      faqTitle: "Seguro de casa en el condado de Lee: preguntas",
      faq: [
        { q: "¿Qué lugar tiene su propia página?", a: "Cape Coral." },
        { q: "¿La fecha de mapa del condado es la misma que la de Cape Coral?", a: "Sí. Ambos muestran el 17 de noviembre de 2022. Las fechas de clase no son las mismas." },
        { q: "¿El condado está en la HVHZ?", a: "No." },
        { q: "¿La marejada de Ian correspondía a la póliza de casa?", a: "No. La marejada es inundación." },
        { q: "¿Pueden leer el expediente a distancia?", a: "Sí. Envíe las declaraciones por WhatsApp o correo." }
      ],
      sources: sources("es", [...SRC]),
    },
    ru: {
      metaTitle: "Страховка дома в Lee County, FL | M&K Agency",
      metaDesc: "Страховка дома в округе Lee: у Cape Coral своя страница. Карты 2022 года и класс 5. Нагон Ian. Из Florida City.",
      breadcrumb: "Округ Lee",
      kicker: "Страховка дома и кондо · округ Lee",
      h1a: "Страховка дома в округе Lee —",
      h1b: "глубина нагона Ian менялась от города к городу.",
      sub: "У Cape Coral своя страница. Пришлите declarations. По-русски, по-английски или по-испански.",
      serviceType: "Страхование жилья и кондоминиума",
      intro: [
        { type: 'h2', text: "Округ с большой сезонной долей и город домов на каналах" },
        { type: 'p', text: "В округе Lee около 441 000 единиц жилья. Около 55% — отдельные дома. Около 9% — мобильные дома. Медианный год — 1997. Около 45% построено в 2000 году или позже. Около 74% занятого жилья занимают владельцы. Около 18% единиц пустовали как сезонные. Около 29% жителей старше 65 лет. Страница Cape Coral покрывает 79% отдельных домов города и медианный 2000 год. Этот хаб держит цифры округа." },
        { type: 'p', text: "Округ не входит в High-Velocity Hurricane Zone. Книга даёт неинкорпорированному округу и Cape Coral одну дату карты, 17 ноября 2022 года, и оба — CRS класс 5. Даты класса разные: класс округа с 1 октября 2007 года, класс Cape Coral с 1 мая 2010 года. Адрес в Cape Coral берёт класс города." },
        { type: 'p', text: "Округ мы обслуживаем из Florida City. До мэрии Cape Coral около 183 миль и около 3 часов 30 минут. Офиса в округе нет." }
      ],
      checklistTitle: "Что мы проверяем у дома в округе Lee",
      checklist: [
        "**Сообщество.** Cape Coral — не неинкорпорированный округ, даже если номер класса совпадает.",
        "**Дата карты 17 ноября 2022 года.**",
        "**Класс 5** с датой класса этого сообщества.",
        "**Wind mitigation.**",
        "**Ураганная франшиза.**",
        "**Возраст крыши** при медианном 1997 годе округа.",
        "**Наводнение отдельным полисом.** Диапазоны Ian различаются по городам.",
        "**Сезонная пустота.** Около 18% единиц округа были сезонными."
      ],
      body: [
        { type: 'h2', text: "Правило крыши и сезонная доля" },
        { type: 'p', text: "Инспекция wind mitigation записывает покрытие крыши, крепление настила, связь крыши со стеной, форму крыши, вторичную защиту от воды и защиту проёмов. Статут 627.0629 требует, чтобы страховая отразила кредиты за то, что форма реально подтверждает. Эти города вне High-Velocity Hurricane Zone, поэтому это не Miami-Dade Notice of Acceptance. Ураганная франшиза предлагается как $500 либо 2%, 5% или 10% лимита жилища и применяется один раз за календарный год. По полисам, выданным или продлённым с 1 июля 2022 года, страховая не может отказать только потому, что крыше меньше 15 лет. Более старая крыша всё ещё может считаться по actual cash value. Law and ordinance — часть, которая может оплатить восстановление по действующему коду. Ни полис дома, ни HO-6 не покрывает наводнение, включая штормовой нагон. Полис NFIP обычно начинает действовать через 30 дней, если он не привязан к закрытию кредита. Потолки программы — $250 000 на здание и $100 000 на имущество. Это не смета восстановления. У имущественного клейма есть срок: уведомление о новом клейме обычно нужно подать в течение года, дополнительное — в течение 18 месяцев. Статут 718.111(11) требует, чтобы ассоциация страховала здание и исключала интерьер квартиры. Этот интерьер — HO-6. Статут 627.714 требует не меньше $2 000 покрытия loss assessment. Зданиям от трёх жилых этажей нужна milestone inspection, обычно в 30 лет и затем каждые 10 лет, и structural integrity reserve study не реже чем раз в 10 лет." },
        { type: 'p', text: "Около 40 000 мобильных домов округа — не дела HO-3. В самом Cape Coral мобильных домов очень мало. Цифру округа нельзя копировать на адрес в Cape Coral. Страница Cape Coral использует городской счёт. Около 18% единиц округа пустовали как сезонные, поэтому дом, который часть года стоит пустым, — отдельный вопрос полиса, а не деталь адреса." },
        { type: 'h2', text: "Карты 2022 года и нагон, который полис дома не покрывает" },
        { type: 'p', text: "Страница Cape Coral пишет, что карты округа Lee вступили в силу 17 ноября 2022 года. Затопление Ian было 6–9 футов в Cape Coral, 5–8 футов в Fort Myers и 10–15 футов на Fort Myers Beach. Это факты наводнения. Это не факты полиса дома. Fort Myers, Bonita Springs, Sanibel, Fort Myers Beach и Estero перечислены здесь без страницы. M&K Agency — семейное агентство: в команде 12 человек и больше 5 000 клиентов по всей Флориде. Пришлите нам свой полис — мы проверим покрытие." }
      ],
      officeTitle: "Округ Lee обслуживаем из Florida City",
      office: [
        { type: 'p', text: "Офиса в округе Lee нет. Офис — **33550 S Dixie Hwy, Suite 102, Florida City, FL 33034**. Пришлите declarations и назовите город. Визит — по записи." },
        { type: 'p', text: "Часы: понедельник–пятница с 9 до 6, суббота по записи. Телефон (305) 859-3953, WhatsApp (971) 998-7313. В рабочее время агент перезванивает в течение часа." }
      ],
      faqTitle: "Страховка дома в округе Lee: вопросы",
      faq: [
        { q: "У какого места есть своя страница?", a: "У Cape Coral." },
        { q: "Дата карты округа та же, что у Cape Coral?", a: "Да. Оба показывают 17 ноября 2022 года. Даты класса не совпадают." },
        { q: "Округ входит в HVHZ?", a: "Нет." },
        { q: "Нагон Ian относился к полису дома?", a: "Нет. Нагон — наводнение." },
        { q: "Можно разобрать дело удалённо?", a: "Да. Пришлите declarations в WhatsApp или на почту." }
      ],
      sources: sources("ru", [...SRC]),
    },
  },
};
