import type { NewsEdition, NewsSource } from '../types';

// Edition for Saturday, Dec. 5, 2026 (ET). Facts checked against linked sources.
// Items also logged in /workspace/articles/news_log.md.

const MSFH_HOME: NewsSource = {
  name: 'My Safe Florida Home (homepage notice, checked Dec. 5)',
  date: '2026-12-05',
  url: 'https://mysafeflhome.com/',
  title: 'My Safe Florida Home: the new Portal is now live',
};

const MSFH_FAQ: NewsSource = {
  name: 'My Safe Florida Home',
  date: '2026-11-06',
  url: 'https://support.mysafeflhome.com/en/support/solutions/articles/156000390446-msfh-program-modernization-faqs',
  title: 'MSFH Program Modernization FAQs',
};

const FDOT_G20: NewsSource = {
  name: 'Florida’s Turnpike (FDOT)',
  date: '2026-12-03',
  url: 'https://floridasturnpike.com/g20/',
  title: 'G20 Summit Traffic Impacts: South Florida Travel Advisory, Dec. 11–16, 2026',
};

const MD_MEMO: NewsSource = {
  name: 'Miami-Dade County, Office of the Mayor',
  date: '2026-12-03',
  url: 'https://documents.miamidade.gov/mayor/memos/2026-12-04-G20-Summit-County-Operations-Telework-Guidance.pdf',
  title: 'G20 Summit – County Operations and Telework Guidance',
};

const NBC6_G20: NewsSource = {
  name: 'NBC 6 South Florida',
  date: '2026-12-04',
  url: 'https://www.nbcmiami.com/g20-miami/these-are-the-disruptions-to-expect-across-miami-dade-county-during-g20-summit/3896264/',
  title: 'G20 summit disruptions across Miami-Dade County: What to expect',
};

const NWS_RER_MIA: NewsSource = {
  name: 'National Weather Service Miami (record event reports)',
  date: '2026-12-05',
  url: 'https://forecast.weather.gov/product.php?site=MFL&product=RER&issuedby=MIA',
  title: 'Record Event Report: record high minimum temperature set at Miami (Dec. 4)',
};

const NWS_RER_FLL: NewsSource = {
  name: 'National Weather Service Miami (record event reports)',
  date: '2026-12-05',
  url: 'https://forecast.weather.gov/product.php?site=MFL&product=RER&issuedby=FLL',
  title: 'Record Event Report: record high minimum temperature set at Fort Lauderdale',
};

const NWS_AFD: NewsSource = {
  name: 'National Weather Service Miami',
  date: '2026-12-05',
  url: 'https://forecast.weather.gov/product.php?site=MFL&issuedby=MFL&product=AFD&format=txt&version=1&glossary=0',
  title: 'Area Forecast Discussion, NWS Miami, 6:19 a.m. EST Sat Dec. 5, 2026',
};

const PUNCHBOWL: NewsSource = {
  name: 'Punchbowl News',
  date: '2026-12-04',
  url: 'https://punchbowl.news/article/washington/house-senate-funding-collision-course/',
  title: 'The House-Senate funding collision course',
};

const WEX: NewsSource = {
  name: 'Washington Examiner',
  date: '2026-12-04',
  url: 'https://www.washingtonexaminer.com/news/senate/4822444/congress-megabill-government-funding-ndaa-farm-bill-shutdown-deadline/',
  title: 'Senate GOP eyes year-end megabill despite House shutdown fears',
};

const FEMA_REAUTH: NewsSource = {
  name: 'FEMA',
  date: '2026-09-28',
  url: 'https://www.fema.gov/flood-insurance/rules-legislation/congressional-reauthorization',
  title: 'Congressional Reauthorization for the National Flood Insurance Program',
};

const MSFH = [MSFH_HOME, MSFH_FAQ];
const G20 = [FDOT_G20, MD_MEMO, NBC6_G20];
const HEAT = [NWS_RER_MIA, NWS_RER_FLL, NWS_AFD];
const NFIP = [PUNCHBOWL, WEX, FEMA_REAUTH];

export const edition: NewsEdition = {
  slug: '2026-12-05-safe-home-portal-live-g20-turnpike-closures-record-warm-nights-funding-talks',
  datePublished: '2026-12-05',
  translations: {
    en: {
      title:
        'Florida insurance news, Dec. 5, 2026: the new My Safe Florida Home portal is live; G20 closures on the Turnpike on Dec. 14; record-warm December nights; House and Senate split over the bill that would carry flood insurance past Dec. 11',
      metaTitle: 'Insurance News Dec. 5, 2026: Safe Home Portal, G20 Closures | M&K',
      description:
        'The My Safe Florida Home portal reopens, G20 summit road closures on Florida’s Turnpike, record-warm nights in South Florida, and the Dec. 11 flood insurance deadline.',
      ogAlt:
        'A house with storm shutters next to a laptop showing a green check mark, a highway with an orange road barrier and a detour arrow, a sun over a thermometer and an air conditioner, and a calendar page next to a house with a dashed water line',
      intro:
        'Four updates for South Florida homeowners, drivers and small-business owners this Saturday. Each item is summarized in our own words, with a link to the original source.',
      items: [
        {
          headline:
            'Update: the new My Safe Florida Home portal is live, so homeowners can apply again and current applicants need to activate a new account',
          summary:
            'The state’s My Safe Florida Home program, which offers home hurricane-mitigation inspections and grants, now says on its homepage that its **new applicant portal is live**. The old portal had been offline since Nov. 10 while the program moved to a new system, and no new applications could be taken during that time. If you already had an application, the program says to look for an email with instructions to activate your account in the new portal; its earlier FAQ says your place, case status and completed steps carry over. New applicants can register through the portal’s “Apply Now” button, and the program has posted a step-by-step registration guide.',
          why: 'If you were waiting to apply, now is the time, and get to the site by typing mysafeflhome.com yourself rather than clicking a link in an unexpected text. Once you have a wind mitigation inspection report, send us a copy so we can check that your home insurance reflects your home’s storm features. See [My Safe Florida Home in 2026](/en/blog/my-safe-florida-home-2026) and [wind mitigation inspections](/en/blog/wind-mitigation-inspection-florida).',
          sources: MSFH,
        },
        {
          headline:
            'New: the G20 summit will close about 70 miles of Florida’s Turnpike on Monday, Dec. 14, and Miami-Dade is urging remote work on Dec. 14–15',
          summary:
            'For the G20 Leaders’ Summit in Doral, a National Special Security Event, the Florida Department of Transportation says the **northbound Turnpike** is scheduled to close from State Road 836 to Southern Boulevard in Palm Beach County from about **3 to 7 p.m. on Dec. 14**, and the **southbound** lanes from about **9 p.m. Dec. 14 to 1 a.m. Dec. 15**, with traffic impacts possible from Dec. 11 to 16 and times subject to change. In a Dec. 3 memo, Mayor Daniella Levine Cava asked county departments to let employees work remotely on Dec. 14–15 where their duties allow. NBC 6 reported that the county is also pausing construction work in county-maintained road rights-of-way on those two days; Metrorail and Metromover keep regular service, while Metrobus routes in Doral and Miami Beach may see detours.',
          why: 'If you run deliveries, service calls or a work crew, plan routes and appointments for Dec. 14–15 now, allow extra time and fill up before you go; FDOT asks commercial drivers to review routes and follow posted truck restrictions. If employees use their own cars for business errands, ask us whether your business needs hired and non-owned auto coverage. See [car insurance in Miami-Dade County](/en/car-insurance-miami-dade-county-fl) and [commercial insurance](/en/commercial-insurance-florida-city).',
          sources: G20,
        },
        {
          headline:
            'New: Miami and Fort Lauderdale set record-warm December nights, and the heat continues through next week',
          summary:
            'Miami’s low on Friday, Dec. 4, was **79°F**, the warmest on record for that date, breaking the 78°F mark set in **1902**, the National Weather Service reported. Fort Lauderdale set record-warm lows on both Dec. 3 (78°F) and Dec. 4 (79°F), and Naples set record highs of 88°F and 89°F on those days. The Weather Service expects heat-index values in the mid to upper 90s this weekend, a moderate heat risk across much of South Florida with little relief at night, highs in the mid 80s and lows in the mid 70s through Thursday, and only small rain chances. A cold front could bring stronger north winds, a better chance of rain and near-normal temperatures around Friday and Saturday, Dec. 11–12.',
          why: 'Your air conditioner is working overtime: have it serviced and keep the condensate drain line clear, because most homeowners policies don’t pay for wear and tear or mechanical breakdown, and a clogged line can leak into ceilings and floors. Outdoor crews need water, shade and rest breaks, and drivers should watch for patchy fog in inland areas at dawn. Questions about your coverage? See [homeowners insurance in Miami-Dade County](/en/homeowners-insurance-miami-dade-county-fl) or [get a quote or review](/en/quote).',
          sources: HEAT,
        },
        {
          headline:
            'Update: six days before the Dec. 11 flood insurance deadline, Senate leaders want a large year-end package while House leaders want a simple funding bill',
          summary:
            'Senate leaders are preparing a package that would fund the government into March and also carry the annual defense bill, a farm bill and other items, with a plain stopgap bill as the backup, Punchbowl News reported Friday. Senate Majority Leader John Thune has said text would need to be out this weekend to pass before funding runs out after **Friday, Dec. 11**. The Washington Examiner reported that House appropriations leaders from both parties want to keep the funding bill separate so it doesn’t collapse, and Speaker Mike Johnson said the House is “at the mercy of the Senate right now.” As of Saturday morning we had not found released bill text, and nothing has passed; FEMA says that if the National Flood Insurance Program lapses, valid claims on existing policies are still paid, but it stops selling and renewing policies until Congress acts.',
          why: 'If you are closing on a home in a flood zone or your NFIP flood policy renews soon, finish the application and payment before Dec. 11 instead of waiting on Congress. A new flood policy usually takes effect after a 30-day wait. See [flood insurance](/en/flood-insurance-homestead-fl) and [the Citizens flood insurance requirement](/en/blog/citizens-flood-insurance-requirement-2027).',
          sources: NFIP,
        },
      ],
      extra: [
        {
          type: 'callout',
          title: 'Dates to remember',
          text: '**Fri, Dec. 11, 11:59 p.m.:** current NFIP authority and federal funding run out unless Congress acts. **Mon, Dec. 14:** Turnpike closures between State Road 836 and Southern Boulevard (northbound about 3–7 p.m., southbound about 9 p.m.–1 a.m.); check FL511 before every trip. **Dec. 11–12:** the next cold front could bring rain, stronger winds and rough seas, so boat owners should keep an eye on the marine forecast.',
        },
      ],
    },
    es: {
      title:
        'Noticias de seguros en Florida, 5 de diciembre de 2026: ya funciona el nuevo portal de My Safe Florida Home; cierres del Turnpike por el G20 el 14 de diciembre; noches de diciembre con calor récord; la Cámara y el Senado, divididos sobre la ley que mantendría el seguro de inundación después del 11 de diciembre',
      metaTitle: 'Noticias 5 dic. 2026: portal Safe Home, cierres del G20 | M&K',
      description:
        'Reabre el portal de My Safe Florida Home, cierres del Turnpike por la cumbre del G20, noches con calor récord en el sur de Florida y el plazo del 11 de diciembre del seguro de inundación.',
      ogAlt:
        'Una casa con contraventanas junto a una computadora portátil con una marca verde, una autopista con una barrera naranja y una flecha de desvío, un sol sobre un termómetro y un aire acondicionado, y una hoja de calendario junto a una casa con una línea de agua punteada',
      intro:
        'Cuatro novedades para propietarios de vivienda, conductores y dueños de pequeños negocios del sur de Florida este sábado. Resumimos cada noticia con nuestras propias palabras y enlazamos la fuente original.',
      items: [
        {
          headline:
            'Actualización: ya funciona el nuevo portal de My Safe Florida Home; se puede volver a solicitar y quienes ya tenían solicitud deben activar una cuenta nueva',
          summary:
            'El programa estatal My Safe Florida Home, que ofrece inspecciones de mitigación contra huracanes y subvenciones para mejorar la vivienda, indica ahora en su página principal que su **nuevo portal para solicitantes ya está activo**. El portal anterior estaba fuera de servicio desde el 10 de noviembre por el cambio a un sistema nuevo, y durante ese tiempo no se aceptaban solicitudes nuevas. Si usted ya tenía una solicitud, el programa le pide revisar su correo electrónico, donde recibirá instrucciones para activar su cuenta en el nuevo portal; según sus preguntas frecuentes, conserva su lugar, el estado de su caso y los pasos ya completados. Los nuevos solicitantes pueden registrarse con el botón “Apply Now” del portal, y el programa publicó una guía de registro paso a paso.',
          why: 'Si estaba esperando para solicitar, este es el momento; entre escribiendo usted mismo mysafeflhome.com en lugar de abrir un enlace de un mensaje inesperado. Cuando tenga el informe de inspección de mitigación de viento, envíenos una copia para revisar que su seguro de vivienda refleje las protecciones de su casa contra tormentas. Más información: [My Safe Florida Home en 2026](/es/blog/my-safe-florida-home-2026) y [inspección de mitigación de viento](/es/blog/wind-mitigation-inspection-florida).',
          sources: MSFH,
        },
        {
          headline:
            'Nuevo: la cumbre del G20 cerrará unas 70 millas del Turnpike el lunes 14 de diciembre, y Miami-Dade pide trabajar desde casa el 14 y 15 de diciembre',
          summary:
            'Por la Cumbre de Líderes del G20 en Doral, un evento especial de seguridad nacional, el Departamento de Transporte de Florida (FDOT) informa que el **Turnpike en dirección norte** cerrará entre la carretera estatal 836 y Southern Boulevard, en Palm Beach, aproximadamente de **3 a 7 p.m. el 14 de diciembre**, y los carriles en **dirección sur** aproximadamente de **9 p.m. del 14 a 1 a.m. del 15 de diciembre**; puede haber afectaciones del 11 al 16 de diciembre y los horarios pueden cambiar. En un memorando del 3 de diciembre, la alcaldesa Daniella Levine Cava pidió a los departamentos del condado que permitan el trabajo remoto el 14 y 15 de diciembre cuando las funciones lo permitan. Según NBC 6, el condado también suspenderá esos dos días las obras en las vías de mantenimiento del condado; Metrorail y Metromover mantienen su servicio normal y las rutas de Metrobus en Doral y Miami Beach pueden tener desvíos.',
          why: 'Si hace entregas, visitas de servicio o tiene una cuadrilla de trabajo, planifique ya las rutas y citas del 14 y 15 de diciembre, salga con tiempo y con el tanque lleno; el FDOT pide a los conductores comerciales revisar sus rutas y respetar las restricciones para camiones. Si sus empleados usan su propio auto para diligencias del negocio, pregúntenos si su empresa necesita cobertura de autos contratados y no propios (hired and non-owned). Más información: [seguro de auto en el condado de Miami-Dade](/es/car-insurance-miami-dade-county-fl) y [seguros comerciales](/es/commercial-insurance-florida-city).',
          sources: G20,
        },
        {
          headline:
            'Nuevo: Miami y Fort Lauderdale registran noches de diciembre con calor récord, y el calor sigue la próxima semana',
          summary:
            'La temperatura mínima de Miami el viernes 4 de diciembre fue de **79 °F**, la más alta registrada para esa fecha, por encima del récord de 78 °F que se mantenía desde **1902**, informó el Servicio Nacional de Meteorología. Fort Lauderdale marcó mínimas récord tanto el 3 de diciembre (78 °F) como el 4 (79 °F), y Naples tuvo máximas récord de 88 °F y 89 °F esos mismos días. El Servicio Meteorológico prevé este fin de semana una sensación térmica de entre 95 y 99 °F, riesgo moderado por calor en gran parte del sur de Florida con poco alivio por la noche, máximas de unos 85 °F y mínimas de unos 75 °F hasta el jueves, y pocas probabilidades de lluvia. Un frente frío podría traer vientos más fuertes del norte, más probabilidad de lluvia y temperaturas normales alrededor del viernes 11 y sábado 12 de diciembre.',
          why: 'Su aire acondicionado está trabajando de más: hágale mantenimiento y mantenga limpia la línea de drenaje de condensación, porque la mayoría de las pólizas de vivienda no pagan el desgaste ni las averías mecánicas, y una línea tapada puede filtrar agua a techos y pisos. Las cuadrillas que trabajan al aire libre necesitan agua, sombra y descansos, y los conductores deben tener cuidado con la neblina en zonas del interior al amanecer. ¿Dudas sobre su cobertura? Vea [seguro de vivienda en el condado de Miami-Dade](/es/homeowners-insurance-miami-dade-county-fl) o [pida una cotización o revisión](/es/quote).',
          sources: HEAT,
        },
        {
          headline:
            'Actualización: a seis días del plazo del 11 de diciembre para el seguro de inundación, los líderes del Senado quieren un gran paquete de fin de año y los líderes de la Cámara prefieren una ley de fondos sencilla',
          summary:
            'Los líderes del Senado preparan un paquete que financiaría al gobierno hasta marzo e incluiría además la ley anual de defensa, una ley agrícola y otros temas, con una prórroga simple como plan de respaldo, informó Punchbowl News el viernes. El líder de la mayoría del Senado, John Thune, ha dicho que el texto tendría que publicarse este fin de semana para aprobarlo antes de que se acaben los fondos, después del **viernes 11 de diciembre**. El Washington Examiner informó que los líderes de asignaciones de la Cámara de ambos partidos quieren mantener la ley de fondos por separado para que no fracase, y el presidente de la Cámara, Mike Johnson, dijo que la Cámara está “a merced del Senado” en este momento. Hasta el sábado por la mañana no encontramos un texto publicado y no se ha aprobado nada; FEMA explica que si el Programa Nacional de Seguro contra Inundaciones (NFIP) caduca, los reclamos válidos de pólizas vigentes se siguen pagando, pero deja de vender y renovar pólizas hasta que el Congreso actúe.',
          why: 'Si va a cerrar la compra de una casa en zona inundable o su póliza de inundación del NFIP se renueva pronto, complete la solicitud y el pago antes del 11 de diciembre en vez de esperar al Congreso. Una póliza de inundación nueva normalmente entra en vigor tras un período de espera de 30 días. Más información: [seguro de inundación](/es/flood-insurance-homestead-fl) y [el requisito de seguro de inundación de Citizens](/es/blog/citizens-flood-insurance-requirement-2027).',
          sources: NFIP,
        },
      ],
      extra: [
        {
          type: 'callout',
          title: 'Fechas para recordar',
          text: '**Viernes 11 de diciembre, 11:59 p.m.:** vencen la autorización actual del NFIP y los fondos federales si el Congreso no actúa. **Lunes 14 de diciembre:** cierres del Turnpike entre la carretera estatal 836 y Southern Boulevard (dirección norte aprox. de 3 a 7 p.m., dirección sur aprox. de 9 p.m. a 1 a.m.); consulte FL511 antes de cada viaje. **11 y 12 de diciembre:** el próximo frente frío podría traer lluvia, vientos más fuertes y mar agitado; si tiene bote, siga el pronóstico marítimo.',
        },
      ],
    },
    ru: {
      title:
        'Страховые новости Флориды, 5 декабря 2026: заработал новый портал My Safe Florida Home; перекрытие Turnpike из-за G20 14 декабря; рекордно тёплые декабрьские ночи; Палата и Сенат расходятся по закону, который продлит страхование от наводнений после 11 декабря',
      metaTitle: 'Новости 5 дек. 2026: портал Safe Home, перекрытия G20 | M&K',
      description:
        'Портал My Safe Florida Home снова открыт, перекрытия Florida’s Turnpike из-за саммита G20, рекордно тёплые ночи в Южной Флориде и срок 11 декабря для страхования от наводнений.',
      ogAlt:
        'Дом со штормовыми ставнями рядом с ноутбуком с зелёной галочкой, шоссе с оранжевым барьером и стрелкой объезда, солнце над термометром и кондиционером, и листок календаря рядом с домом с пунктирной линией воды',
      intro:
        'Четыре новости для владельцев домов, водителей и владельцев малого бизнеса в Южной Флориде в эту субботу. Каждую мы пересказываем своими словами и даём ссылку на первоисточник.',
      items: [
        {
          headline:
            'Обновление: новый портал My Safe Florida Home заработал — снова можно подавать заявки, а тем, кто уже подавал, нужно активировать новый аккаунт',
          summary:
            'Государственная программа My Safe Florida Home, которая проводит инспекции защиты дома от ураганов и выдаёт гранты на укрепление, сообщает на главной странице, что **новый портал для заявителей уже работает**. Старый портал был закрыт с 10 ноября на время перехода на новую систему, и новые заявки в этот период не принимались. Если у вас уже была заявка, программа просит проверить электронную почту: туда придут инструкции по активации аккаунта в новом портале; по её же разъяснениям (FAQ), ваша очередь, статус дела и пройденные этапы сохраняются. Новые заявители регистрируются через кнопку «Apply Now» на портале; программа также опубликовала пошаговую инструкцию по регистрации.',
          why: 'Если вы ждали, чтобы подать заявку, — пора. Заходите на сайт, набрав mysafeflhome.com вручную, а не по ссылке из неожиданного сообщения. Когда получите отчёт о ветровой инспекции (wind mitigation), пришлите нам копию — проверим, что ваша страховка дома учитывает его защиту от штормов. Подробнее: [My Safe Florida Home в 2026 году](/ru/blog/my-safe-florida-home-2026) и [инспекция wind mitigation](/ru/blog/wind-mitigation-inspection-florida).',
          sources: MSFH,
        },
        {
          headline:
            'Новое: из-за саммита G20 в понедельник, 14 декабря, перекроют около 70 миль Florida’s Turnpike, а Майами-Дейд призывает 14–15 декабря работать из дома',
          summary:
            'На время саммита лидеров G20 в Дорале, который проходит как мероприятие особой национальной безопасности, Министерство транспорта Флориды (FDOT) планирует закрыть **Turnpike в северном направлении** от трассы SR 836 до Southern Boulevard в округе Палм-Бич примерно **с 15:00 до 19:00 14 декабря**, а в **южном направлении** — примерно **с 21:00 14 декабря до 1:00 15 декабря**; затруднения возможны с 11 по 16 декабря, а время может меняться. В меморандуме от 3 декабря мэр Даниэлла Левин Кава попросила департаменты округа перевести сотрудников на удалённую работу 14–15 декабря, где это позволяют обязанности. По данным NBC 6, в эти два дня округ также приостанавливает работы на дорогах, которые он обслуживает; Metrorail и Metromover работают как обычно, а автобусы Metrobus в Дорале и Майами-Бич могут ехать в объезд.',
          why: 'Если у вас доставки, выезды к клиентам или бригада на объектах, спланируйте маршруты и встречи на 14–15 декабря уже сейчас, закладывайте больше времени и заправляйтесь заранее; FDOT просит коммерческих водителей проверить маршруты и соблюдать ограничения для грузовиков. Если сотрудники ездят по делам бизнеса на личных машинах, спросите нас, нужно ли вашей компании покрытие hired and non-owned auto. Подробнее: [автострахование в округе Майами-Дейд](/ru/car-insurance-miami-dade-county-fl) и [страхование бизнеса](/ru/commercial-insurance-florida-city).',
          sources: G20,
        },
        {
          headline:
            'Новое: в Майами и Форт-Лодердейле — рекордно тёплые декабрьские ночи, а жара продержится и на следующей неделе',
          summary:
            'Минимальная температура в Майами в пятницу, 4 декабря, составила **79 °F (около 26 °C)** — самая высокая за всю историю наблюдений для этой даты; прежний рекорд, 78 °F, держался с **1902 года**, сообщила Национальная метеослужба. В Форт-Лодердейле рекордно тёплые ночи были и 3 декабря (78 °F), и 4 декабря (79 °F), а в Нейплсе в эти дни установлены рекорды дневной жары — 88 и 89 °F. На выходных метеослужба ожидает ощущаемую температуру до 95–99 °F (35–37 °C), умеренный риск перегрева на большей части Южной Флориды почти без облегчения ночью, а до четверга — около 85 °F днём и 75 °F ночью при небольшой вероятности дождя. Холодный фронт может принести усиление северного ветра, дожди и нормальные для сезона температуры примерно в пятницу и субботу, 11–12 декабря.',
          why: 'Кондиционер работает на пределе: сделайте обслуживание и следите, чтобы дренажная трубка конденсата не забивалась. Большинство полисов на дом не оплачивают износ и механические поломки, а забитая трубка может залить потолок и пол. Бригадам на улице нужны вода, тень и перерывы, а водителям стоит быть осторожнее с туманом во внутренних районах на рассвете. Вопросы о покрытии? Смотрите [страхование дома в округе Майами-Дейд](/ru/homeowners-insurance-miami-dade-county-fl) или [расчёт или проверка полиса](/ru/quote).',
          sources: HEAT,
        },
        {
          headline:
            'Обновление: за шесть дней до срока 11 декабря для страхования от наводнений руководство Сената хочет большой годовой пакет, а руководство Палаты — простой закон о финансировании',
          summary:
            'Руководство Сената готовит пакет, который профинансирует правительство до марта и заодно включит ежегодный оборонный закон, сельскохозяйственный закон и другие пункты, а запасным вариантом остаётся простой временный закон, сообщил в пятницу Punchbowl News. Лидер большинства в Сенате Джон Тьюн говорил, что текст нужно опубликовать в эти выходные, чтобы успеть принять его до окончания финансирования после **пятницы, 11 декабря**. Washington Examiner пишет, что руководители комитета по ассигнованиям Палаты от обеих партий хотят оставить закон о финансировании отдельным, чтобы он не провалился, а спикер Майк Джонсон сказал, что Палата сейчас «зависит от Сената». На утро субботы опубликованного текста мы не нашли, ничего не принято; FEMA поясняет, что если полномочия Национальной программы страхования от наводнений (NFIP) истекут, обоснованные претензии по действующим полисам будут оплачиваться, но продажа и продление полисов остановятся до решения Конгресса.',
          why: 'Если вы закрываете сделку по дому в зоне затопления или ваш полис NFIP скоро продлевается, оформите заявку и оплату до 11 декабря, не дожидаясь Конгресса. Новый полис от наводнения обычно вступает в силу после 30-дневного ожидания. Подробнее: [страхование от наводнений](/ru/flood-insurance-homestead-fl) и [требование Citizens о страховке от наводнений](/ru/blog/citizens-flood-insurance-requirement-2027).',
          sources: NFIP,
        },
      ],
      extra: [
        {
          type: 'callout',
          title: 'Важные даты',
          text: '**Пятница, 11 декабря, 23:59:** истекают текущие полномочия NFIP и федеральное финансирование, если Конгресс ничего не примет. **Понедельник, 14 декабря:** перекрытие Turnpike между SR 836 и Southern Boulevard (на север примерно с 15:00 до 19:00, на юг примерно с 21:00 до 1:00); перед каждой поездкой проверяйте FL511. **11–12 декабря:** следующий холодный фронт может принести дождь, сильный ветер и волнение на море — владельцам лодок стоит следить за морским прогнозом.',
        },
      ],
    },
  },
};
