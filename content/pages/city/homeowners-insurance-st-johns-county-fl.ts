import type { CityPage } from './types';
import { sources } from './sources';

// /homeowners-insurance-st-johns-county-fl. Facts checked 2026-12-30.
// County median 2004; class 5. City class 4 eff. 04/01/2026. Beach class 8. Map 12/07/2018.
const SRC = ['acsStJohns', 'acsStAugustine', 'acsNocatee', 'fbcHvhz', 'femaCis', 'sjcFirm', 'windForm', 'mitigation', 'roofAge', 'deductibles', 'claimDeadline', 'floodsmart', 'nhcMatthew', 'nhcIrma', 'msfh'] as const;

export const HOME_ST_JOHNS: CityPage = {
  path: "/homeowners-insurance-st-johns-county-fl",
  line: "home",
  kind: "county",
  area: "st-johns",
  heroImage: "home-08",
  published: '2026-12-30',
  modified: '2026-12-30',
  served: [
    { name: "St. Augustine", path: "/homeowners-insurance-st-augustine-fl" },
    { name: "Ponte Vedra Beach", path: "/homeowners-insurance-st-augustine-fl" },
    { name: "St. Augustine Beach" },
    { name: "Nocatee" },
    { name: "Fruit Cove" },
    { name: "Hastings" },
  ],
  areaServed: [
    { '@type': "AdministrativeArea", name: "St. Johns County, FL" },
  ],
  copy: {
    en: {
      metaTitle: "Home Insurance in St. Johns County, FL | M&K Agency",
      metaDesc: "Home insurance in St. Johns County: 2018 flood maps, Class 5 for the county, Class 4 for St. Augustine. From Florida City.",
      breadcrumb: "St. Johns County",
      kicker: "Home & condo insurance · St. Johns County",
      h1a: "Home insurance in St. Johns County,",
      h1b: "where the county class is not the city class.",
      sub: "St. Augustine has a page that also covers Ponte Vedra. Send the declarations.",
      serviceType: "Homeowners and condo insurance",
      intro: [
        { type: 'h2', text: "A newer county, and an old city inside it" },
        { type: 'p', text: "St. Johns County has about 134,000 housing units. About 72% are detached houses. The median year built is 2004. About 58% were built in 2000 or later. About 82% of occupied homes are owner-occupied. About 9% of units were vacant for seasonal use. The City of St. Augustine is the old exception: median year 1980, and about a quarter of its units from 1939 or earlier. Nocatee’s median year is 2015. Those three medians should not be averaged into one sentence about “the county house.”" },
        { type: 'p', text: "The county is not in the High-Velocity Hurricane Zone. The status book gives unincorporated St. Johns County a map date of December 7, 2018, and CRS Class 5, class effective May 1, 2016. The City of St. Augustine uses the same map date and is Class 4, class effective April 1, 2026. St. Augustine Beach is Class 8. Ponte Vedra and Nocatee are unincorporated, so they use the county class." },
        { type: 'p', text: "We serve the county from Florida City. There is no office here. St. Augustine City Hall is about 6 hours 25 minutes away in light traffic." }
      ],
      checklistTitle: "What we check on a St. Johns County home",
      checklist: [
        "**The community.** City, beach city, and unincorporated county are three classes.",
        "**The December 7, 2018 map date.**",
        "**County Class 5, city Class 4, beach Class 8.**",
        "**Roof age** on a historic city house and on a 2015 Nocatee house.",
        "**Wind mitigation.**",
        "**The hurricane deductible.**",
        "**Flood on a separate policy.** Matthew’s water is not inside the homeowners form.",
        "**Seasonal vacancy**, especially on the beach side."
      ],
      body: [
        { type: 'h2', text: "The roof rule, and three different housing ages" },
        { type: 'p', text: "A wind-mitigation inspection records roof covering, roof deck attachment, roof-to-wall connection, roof geometry, secondary water resistance and opening protection. Florida Statute 627.0629 requires insurers to reflect the credits for what the form actually documents. These cities are outside the High-Velocity Hurricane Zone, so this is not a Miami-Dade Notice of Acceptance. Hurricane deductibles are offered at $500 or at 2%, 5% or 10% of the dwelling limit and apply once per calendar year. For policies issued or renewed since July 1, 2022, an insurer cannot refuse coverage only because the roof is under 15 years old. An older roof can still be actual cash value. Law and ordinance coverage is the part that can pay to rebuild to the current code. No homeowners policy and no HO-6 covers flood, including storm surge. An NFIP policy usually takes 30 days to start unless it is tied to a loan closing. The program caps are $250,000 for the building and $100,000 for contents. Those caps are not a rebuilding estimate. Property claims have a clock: notice of a new claim is generally due within one year, supplemental claims within 18 months. Florida Statute 718.111(11) requires a condo association to insure the building and to exclude the interior of the unit. That interior is an HO-6. Statute 627.714 requires at least $2,000 of loss-assessment coverage. Buildings of three or more habitable stories need a milestone inspection, generally at 30 years and every 10 years after, plus a structural integrity reserve study at least every 10 years." },
        { type: 'p', text: "A 1939 house in St. Augustine and a 2015 house in Nocatee can sit in the same county and still need different ordinance and roof readings. The St. Augustine page carries those city and Nocatee counts. This hub keeps the county median of 2004." },
        { type: 'h2', text: "The 2018 maps, and surge the house policy does not cover" },
        { type: 'p', text: "The county mitigation strategy says the current maps took effect December 7, 2018. Matthew put up to 4 feet of water in St. Augustine and undermined beachfront structures in Ponte Vedra Beach. Irma followed with 3 to 5 feet of inundation on this coast. Flood is a separate policy. St. Augustine Beach, Nocatee, Fruit Cove and Hastings are listed here without a page. M&K Agency is a family-owned agency with a team of 12 and more than 5,000 clients across Florida. Send us your policy and we’ll check your coverage." }
      ],
      officeTitle: "St. Johns County, served from Florida City",
      office: [
        { type: 'p', text: "We do not have an office in St. Johns County. The office is at **33550 S Dixie Hwy, Suite 102, Florida City, FL 33034**. Send the declarations and name the community. A visit is by appointment." },
        { type: 'p', text: "Hours are Monday to Friday, 9 to 6, and Saturday by appointment. Call (305) 859-3953 or WhatsApp (971) 998-7313. During business hours an agent calls back within an hour." }
      ],
      faqTitle: "Home insurance in St. Johns County: common questions",
      faq: [
        { q: "Which place has its own page?", a: "St. Augustine, and that page also covers Ponte Vedra." },
        { q: "Does the city Class 4 apply in Ponte Vedra?", a: "No. Ponte Vedra is unincorporated county, Class 5." },
        { q: "Is the county in the HVHZ?", a: "No." },
        { q: "Did Matthew’s surge belong on the homeowners policy?", a: "No. Surge is flood." },
        { q: "Can you read the file remotely?", a: "Yes. Send the declarations by WhatsApp or email." }
      ],
      sources: sources("en", [...SRC]),
    },
    es: {
      metaTitle: "Seguro de Casa en el condado St. Johns | M&K Agency",
      metaDesc: "Seguro de casa en el condado de St. Johns: mapas de 2018, clase 5 del condado y clase 4 de St. Augustine. Desde Florida City.",
      breadcrumb: "Condado St. Johns",
      kicker: "Seguro de casa y condominio · Condado St. Johns",
      h1a: "Seguro de casa en el condado de St. Johns,",
      h1b: "donde la clase del condado no es la clase de la ciudad.",
      sub: "St. Augustine tiene una página que también cubre Ponte Vedra. Envíe las declaraciones.",
      serviceType: "Seguro de vivienda y condominio",
      intro: [
        { type: 'h2', text: "Un condado más nuevo, y una ciudad vieja dentro de él" },
        { type: 'p', text: "El condado de St. Johns tiene unas 134,000 viviendas. Cerca del 72% son casas separadas. El año mediano es 2004. Cerca del 58% se construyó en 2000 o después. Cerca del 82% de las viviendas ocupadas las ocupa el dueño. Cerca del 9% estaba vacío por temporada. La ciudad de St. Augustine es la excepción vieja: año mediano 1980, y cerca de una cuarta parte de sus viviendas de 1939 o antes. El año mediano de Nocatee es 2015. Esos tres años no se deben promediar en una sola frase sobre “la casa del condado.”" },
        { type: 'p', text: "El condado no está en la High-Velocity Hurricane Zone. El libro da al condado no incorporado una fecha de mapa del 7 de diciembre de 2018 y la clase 5, efectiva desde el 1 de mayo de 2016. La ciudad de St. Augustine usa la misma fecha y es clase 4, efectiva desde el 1 de abril de 2026. St. Augustine Beach es clase 8. Ponte Vedra y Nocatee no están incorporados, así que usan la clase del condado." },
        { type: 'p', text: "Atendemos el condado desde Florida City. No hay oficina aquí. El ayuntamiento de St. Augustine queda a unas 6 horas y 25 minutos sin tráfico pesado." }
      ],
      checklistTitle: "Lo que revisamos en una casa del condado de St. Johns",
      checklist: [
        "**La comunidad.** Ciudad, ciudad de playa y condado no incorporado son tres clases.",
        "**La fecha de mapa del 7 de diciembre de 2018.**",
        "**Condado clase 5, ciudad clase 4, playa clase 8.**",
        "**Edad del techo** en una casa histórica y en una casa de Nocatee de 2015.",
        "**Mitigación de viento.**",
        "**El deducible de huracán.**",
        "**Inundación en una póliza aparte.** El agua de Matthew no está dentro de la forma de casa.",
        "**Vacancia de temporada**, sobre todo del lado de la playa."
      ],
      body: [
        { type: 'h2', text: "La regla del techo, y tres edades de vivienda distintas" },
        { type: 'p', text: "Una inspección de mitigación de viento anota la cubierta, la sujeción del deck, la conexión techo-pared, la geometría del techo, la resistencia secundaria al agua y la protección de aberturas. El Estatuto 627.0629 exige que la aseguradora refleje los créditos de lo que el formulario documenta. Estas ciudades están fuera de la High-Velocity Hurricane Zone, así que esto no es un Notice of Acceptance de Miami-Dade. El deducible de huracán se ofrece en $500 o en 2%, 5% o 10% del límite de la vivienda y aplica una vez por año calendario. En pólizas emitidas o renovadas desde el 1 de julio de 2022, la aseguradora no puede negar cobertura solo porque el techo tenga menos de 15 años. Un techo más viejo igual puede quedar en valor actual. Law and ordinance es la parte que puede pagar reconstruir según el código vigente. Ninguna póliza de casa ni un HO-6 cubre inundación, incluida la marejada. Una póliza del NFIP suele tardar 30 días en empezar, salvo que vaya atada al cierre de un préstamo. Los topes del programa son $250,000 para el edificio y $100,000 para el contenido. Esos topes no son un estimado de reconstrucción. Los reclamos de propiedad tienen plazo: el aviso de un reclamo nuevo suele vencer en un año, y los suplementarios en 18 meses. El Estatuto 718.111(11) exige que la asociación asegure el edificio y excluya el interior de la unidad. Ese interior es un HO-6. El Estatuto 627.714 exige al menos $2,000 de loss assessment. Los edificios de tres pisos habitables o más necesitan inspección de hito, en general a los 30 años y cada 10 después, y un estudio de reservas estructurales al menos cada 10 años." },
        { type: 'p', text: "Una casa de 1939 en St. Augustine y una casa de 2015 en Nocatee pueden estar en el mismo condado y aun así necesitar lecturas distintas de ordenanza y de techo. La página de St. Augustine lleva esos conteos. Este hub guarda el año mediano 2004 del condado." },
        { type: 'h2', text: "Los mapas de 2018, y una marejada que la póliza de casa no cubre" },
        { type: 'p', text: "La estrategia del condado dice que los mapas vigentes entraron en vigor el 7 de diciembre de 2018. Matthew dejó hasta 4 pies de agua en St. Augustine y socavó estructuras frente a la playa en Ponte Vedra Beach. Irma siguió con de 3 a 5 pies de inundación en esta costa. La inundación es una póliza aparte. St. Augustine Beach, Nocatee, Fruit Cove y Hastings figuran aquí sin página. M&K Agency es una agencia familiar con un equipo de 12 personas y más de 5,000 clientes en toda Florida. Envíenos su póliza y la revisamos." }
      ],
      officeTitle: "Condado St. Johns, desde Florida City",
      office: [
        { type: 'p', text: "No tenemos oficina en el condado de St. Johns. La oficina está en **33550 S Dixie Hwy, Suite 102, Florida City, FL 33034**. Envíe las declaraciones y nombre la comunidad. La visita es con cita." },
        { type: 'p', text: "Horario: lunes a viernes de 9 a 6, sábados con cita. Llame al (305) 859-3953 o escriba por WhatsApp al (971) 998-7313. Si la solicitud llega en horario de oficina, un agente devuelve la llamada en menos de una hora." }
      ],
      faqTitle: "Seguro de casa en el condado de St. Johns: preguntas",
      faq: [
        { q: "¿Qué lugar tiene su propia página?", a: "St. Augustine, y esa página también cubre Ponte Vedra." },
        { q: "¿La clase 4 de la ciudad aplica en Ponte Vedra?", a: "No. Ponte Vedra es condado no incorporado, clase 5." },
        { q: "¿El condado está en la HVHZ?", a: "No." },
        { q: "¿La marejada de Matthew correspondía a la póliza de casa?", a: "No. La marejada es inundación." },
        { q: "¿Pueden leer el expediente a distancia?", a: "Sí. Envíe las declaraciones por WhatsApp o correo." }
      ],
      sources: sources("es", [...SRC]),
    },
    ru: {
      metaTitle: "Страховка дома в St. Johns County, FL | M&K Agency",
      metaDesc: "Страховка дома в округе St. Johns: карты 2018 года, класс 5 округа и класс 4 St. Augustine. Из Florida City.",
      breadcrumb: "Округ St. Johns",
      kicker: "Страховка дома и кондо · округ St. Johns",
      h1a: "Страховка дома в округе St. Johns —",
      h1b: "класс округа не равен классу города.",
      sub: "У St. Augustine есть страница, которая покрывает и Ponte Vedra. Пришлите declarations.",
      serviceType: "Страхование жилья и кондоминиума",
      intro: [
        { type: 'h2', text: "Более новый округ и старый город внутри него" },
        { type: 'p', text: "В округе St. Johns около 134 000 единиц жилья. Около 72% — отдельные дома. Медианный год — 2004. Около 58% построено в 2000 году или позже. Около 82% занятого жилья занимают владельцы. Около 9% единиц пустовали как сезонные. Город St. Augustine — старое исключение: медианный год 1980, и около четверти жилья — 1939 года или раньше. Медианный год Nocatee — 2015. Эти три медианы нельзя усреднять в одну фразу про «дом округа»." },
        { type: 'p', text: "Округ не входит в High-Velocity Hurricane Zone. Книга даёт неинкорпорированному округу дату карты 7 декабря 2018 года и класс 5 с 1 мая 2016 года. Город St. Augustine использует ту же дату и класс 4 с 1 апреля 2026 года. St. Augustine Beach — класс 8. Ponte Vedra и Nocatee не инкорпорированы, поэтому берут класс округа." },
        { type: 'p', text: "Округ мы обслуживаем из Florida City. Офиса здесь нет. До мэрии St. Augustine около 6 часов 25 минут без плотного трафика." }
      ],
      checklistTitle: "Что мы проверяем у дома в округе St. Johns",
      checklist: [
        "**Сообщество.** Город, пляжный город и неинкорпорированный округ — три класса.",
        "**Дата карты 7 декабря 2018 года.**",
        "**Округ класс 5, город класс 4, пляж класс 8.**",
        "**Возраст крыши** у исторического дома и у дома 2015 года в Nocatee.",
        "**Wind mitigation.**",
        "**Ураганная франшиза.**",
        "**Наводнение отдельным полисом.** Вода Matthew не входит в форму дома.",
        "**Сезонная пустота**, особенно на пляжной стороне."
      ],
      body: [
        { type: 'h2', text: "Правило крыши и три разных возраста жилья" },
        { type: 'p', text: "Инспекция wind mitigation записывает покрытие крыши, крепление настила, связь крыши со стеной, форму крыши, вторичную защиту от воды и защиту проёмов. Статут 627.0629 требует, чтобы страховая отразила кредиты за то, что форма реально подтверждает. Эти города вне High-Velocity Hurricane Zone, поэтому это не Miami-Dade Notice of Acceptance. Ураганная франшиза предлагается как $500 либо 2%, 5% или 10% лимита жилища и применяется один раз за календарный год. По полисам, выданным или продлённым с 1 июля 2022 года, страховая не может отказать только потому, что крыше меньше 15 лет. Более старая крыша всё ещё может считаться по actual cash value. Law and ordinance — часть, которая может оплатить восстановление по действующему коду. Ни полис дома, ни HO-6 не покрывает наводнение, включая штормовой нагон. Полис NFIP обычно начинает действовать через 30 дней, если он не привязан к закрытию кредита. Потолки программы — $250 000 на здание и $100 000 на имущество. Это не смета восстановления. У имущественного клейма есть срок: уведомление о новом клейме обычно нужно подать в течение года, дополнительное — в течение 18 месяцев. Статут 718.111(11) требует, чтобы ассоциация страховала здание и исключала интерьер квартиры. Этот интерьер — HO-6. Статут 627.714 требует не меньше $2 000 покрытия loss assessment. Зданиям от трёх жилых этажей нужна milestone inspection, обычно в 30 лет и затем каждые 10 лет, и structural integrity reserve study не реже чем раз в 10 лет." },
        { type: 'p', text: "Дом 1939 года в St. Augustine и дом 2015 года в Nocatee могут стоять в одном округе и всё равно требовать разного чтения ordinance и крыши. Страница St. Augustine несёт эти городские и нокейские цифры. Этот хаб держит медианный 2004 год округа." },
        { type: 'h2', text: "Карты 2018 года и нагон, который полис дома не покрывает" },
        { type: 'p', text: "Стратегия округа пишет, что действующие карты вступили в силу 7 декабря 2018 года. Matthew дал до 4 футов воды в St. Augustine и подмыл дома у пляжа в Ponte Vedra Beach. Затем Irma дала затопление 3–5 футов на этом берегу. Наводнение — отдельный полис. St. Augustine Beach, Nocatee, Fruit Cove и Hastings перечислены здесь без страницы. Адрес в Ponte Vedra остаётся неинкорпорированным округом, даже когда его читают вместе со страницей St. Augustine. M&K Agency — семейное агентство: в команде 12 человек и больше 5 000 клиентов по всей Флориде. Пришлите нам свой полис — мы проверим покрытие." }
      ],
      officeTitle: "Округ St. Johns обслуживаем из Florida City",
      office: [
        { type: 'p', text: "Офиса в округе St. Johns нет. Офис — **33550 S Dixie Hwy, Suite 102, Florida City, FL 33034**. Пришлите declarations и назовите сообщество. Визит — по записи." },
        { type: 'p', text: "Часы: понедельник–пятница с 9 до 6, суббота по записи. Телефон (305) 859-3953, WhatsApp (971) 998-7313. В рабочее время агент перезванивает в течение часа." }
      ],
      faqTitle: "Страховка дома в округе St. Johns: вопросы",
      faq: [
        { q: "У какого места есть своя страница?", a: "У St. Augustine, и эта страница покрывает также Ponte Vedra." },
        { q: "Класс 4 города действует в Ponte Vedra?", a: "Нет. Ponte Vedra — неинкорпорированный округ, класс 5." },
        { q: "Округ входит в HVHZ?", a: "Нет." },
        { q: "Нагон Matthew относился к полису дома?", a: "Нет. Нагон — наводнение." },
        { q: "Можно разобрать дело удалённо?", a: "Да. Пришлите declarations в WhatsApp или на почту." }
      ],
      sources: sources("ru", [...SRC]),
    },
  },
};
