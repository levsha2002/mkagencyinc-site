import type { NewsEdition, NewsSource } from '../types';

// Edition for Wednesday, Dec. 23, 2026 (ET). Facts checked against linked sources.
// Items also logged in /workspace/articles/news_log.md.
// No private insurer is named.

const NWS_AFD: NewsSource = {
  name: 'National Weather Service Miami',
  date: '2026-12-23',
  url: 'https://forecast.weather.gov/product.php?site=MFL&issuedby=MFL&product=AFD&format=txt&version=1&glossary=0',
  title: 'Area Forecast Discussion, NWS Miami, 6:38 a.m. EST Wed Dec. 23, 2026',
};

const NWS_CFW: NewsSource = {
  name: 'National Weather Service Miami',
  date: '2026-12-23',
  url: 'https://forecast.weather.gov/product.php?site=MFL&issuedby=MFL&product=CFW&format=txt&version=1&glossary=0',
  title: 'Coastal Hazard Message, NWS Miami, 12:25 a.m. EST Wed Dec. 23, 2026',
};

const KEYS_TRAFFIC: NewsSource = {
  name: 'Keys Weekly / Florida Keys Free Press',
  date: '2026-12-22',
  url: 'https://www.keysnews.com/flkeysfreepress/news/county/holiday-traffic-could-cause-delays-on-us-1-in-florida-keys/article_d7fd4e1c-c8e3-4285-b7b3-b6a20cc02efa.html',
  title: 'Holiday traffic could cause delays on US 1 in Florida Keys, Dec. 22, 2026',
};

const SPECTRUM_FHP: NewsSource = {
  name: 'Spectrum News 13',
  date: '2026-12-23',
  url: 'https://mynews13.com/fl/orlando/news/2026/12/23/more-than-64-million-floridians-expected-to-drive-for-the-holidays',
  title: 'More than 6.4 million Floridians expected to hit the roads for the holidays, Dec. 23, 2026',
};

const WEATHER = [NWS_AFD, NWS_CFW];
const KEYS = [KEYS_TRAFFIC];
const FHP = [SPECTRUM_FHP];

export const edition: NewsEdition = {
  slug: '2026-12-23-christmas-front-keys-holiday-traffic-fhp-holiday-driving',
  datePublished: '2026-12-23',
  translations: {
    en: {
      title:
        'Florida insurance news, Dec. 23, 2026: breezy days and a Christmas Eve front with rain and gusty winds; Keys holiday traffic on U.S. 1; FHP warns of holiday hit-and-runs and impaired driving',
      metaTitle: 'Insurance News Dec. 23, 2026: Holiday Travel | M&K',
      description:
        'NWS Miami expects a breezy week and a Christmas Eve front, the Keys sheriff warns of holiday traffic on U.S. 1, and FHP flags holiday hit-and-runs.',
      ogAlt:
        'A cold front with a rain cloud and wind lines moving toward a palm tree, a line of cars on a coastal highway with a bridge, and a parked car beside a shopping bag with a caution sign',
      intro:
        'Three items for South Florida homeowners, drivers and small businesses this Wednesday, as the holiday travel rush begins. Each one is summarized in our own words, with a link to the original source.',
      items: [
        {
          headline: 'Update: breezy, very warm days, then a cold front Thursday night brings rain, gusty winds and a cooler Christmas Day',
          summary:
            'In its forecast discussion issued at **6:38 a.m. Wednesday**, the National Weather Service in Miami said today should be a relative lull, with only shallow, isolated showers possible and little to no impact. Highs are expected in the mid to upper 80s today and Thursday, with overnight lows in the 70s. The next cold front is expected to arrive late Thursday into Thursday night, bringing widespread showers and embedded storms likely after sunset, and forecasters say localized flooding will be possible as it moves through; the days ahead will also be breezier than average, with frequent gusts of **25 to 35 mph**. The front should pass by Friday morning, leaving Christmas Day gusty with highs likely only in the mid to upper 60s in Southeast Florida, and a high rip current risk remains in effect for Atlantic beaches in Palm Beach, Broward and Miami-Dade through Thursday evening.',
          why:
            'Bring in or tie down outdoor decorations, furniture and anything else the wind can move before Thursday night, avoid driving through standing water during the frontal rain, and stay out of the ocean while the rip current risk is high. Standard home and renters policies do not cover flood damage from rising water. See [flood insurance](/en/flood-insurance-homestead-fl) and [car insurance in Miami-Dade County](/en/car-insurance-miami-dade-county-fl).',
          sources: WEATHER,
        },
        {
          headline: 'Monroe County sheriff warns of holiday traffic backups on U.S. 1 in the Florida Keys through New Year’s Day',
          summary:
            'Keys Weekly reported on **Dec. 22** that the Monroe County Sheriff’s Office expects holiday traffic backups on U.S. 1 in several parts of the Florida Keys, including Key Largo, Islamorada and Big Pine Key. Southbound delays often occur on the 18-Mile Stretch and County Road 905 near mile marker 106, construction on Card Sound Road could also affect traffic, Islamorada drivers should plan for backups between mile markers 80 and 90, and in the Lower Keys traffic can back up from a Big Pine Key traffic light to Bahia Honda Key. Sheriff Rick Ramsay said backups are likely from the start of Christmas through New Year’s Day, with the Florida Highway Patrol and the Florida Fish and Wildlife Conservation Commission also patrolling, and the office urged anyone who plans to drink to designate a driver or use a taxi or ride-sharing service.',
          why:
            'If you are driving to or through the Keys for the holidays, allow extra time, keep a safe following distance in stop-and-go traffic, and plan a sober ride home from any celebration. See [holiday driving in Florida](/en/blog/thanksgiving-holiday-driving-florida) and [rental car insurance for Florida holidays](/en/blog/rental-car-insurance-florida-holidays).',
          sources: KEYS,
        },
        {
          headline: 'Holiday travel rush: Florida Highway Patrol says hit-and-run crashes rise in shopping areas and parking lots',
          summary:
            'Spectrum News reported on **Dec. 23** that more than **6.4 million** Floridians are expected to drive more than 50 miles from home this holiday season, with congestion expected on major highways including I-95 and the Florida Turnpike; today is expected to be one of the busiest travel days, with the worst traffic between 11 a.m. and 8 p.m. The Florida Highway Patrol said it is increasing its presence on the roads and listed hit-and-run crashes, impaired driving and speeding as concerns this time of year, noting that hit-and-run crashes tend to increase in busy shopping areas and parking lots during the holidays. Troopers are also working with other agencies on DUI saturation operations, and FHP asks anyone who sees an aggressive driver or suspects an impaired driver to call 911 or dial *FHP (*347).',
          why:
            'Before you leave a store or restaurant parking lot, walk around your car and check for new damage; if someone hits your parked car and leaves, note the time and look for witnesses or cameras, and report it to police and your insurer. See [hit-and-run accidents and insurance in Florida](/en/blog/hit-and-run-car-accident-insurance-florida) and [uninsured motorist coverage in Florida](/en/blog/uninsured-motorist-coverage-florida).',
          sources: FHP,
        },
      ],
      extra: [
        {
          type: 'callout',
          title: 'Dates to remember',
          text: '**Wednesday–Friday, Dec. 23–25, and Dec. 31–Jan. 1:** Citizens offices closed for the holidays; claims can be reported through myPolicy or the 24/7 claims line, and regular business hours resume Monday, Jan. 4. **Through Thursday evening, Dec. 24:** high rip current risk for Atlantic beaches in Palm Beach, Broward and Miami-Dade. **Thursday night, Dec. 24:** cold front expected, with rain and gusty winds. **Friday, Dec. 25 (Christmas Day):** cooler and gusty, with highs in the 60s in Southeast Florida. **Dec. 30:** Citizens’ 2027 depopulation packets. **Dec. 31, 2026:** 2026 Florida Building Code, Ninth Edition, takes effect. **Jan. 1, 2027:** Citizens’ flood-insurance requirement applies to all wind policies at renewal. **Through Jan. 1, 2027:** holiday traffic backups likely on U.S. 1 in the Keys. **Jan. 4, 2027:** A1A in Hollywood’s North Beach closes to through traffic. **Jan. 7, 2027:** Citizens board reviews recommended 2027 rates. **March 19, 2027:** next authorization deadline for the national flood program.',
        },
      ],
      extraSources: [NWS_AFD],
    },
    es: {
      title:
        'Noticias de seguros en Florida, 23 de diciembre de 2026: días ventosos y un frente en Nochebuena con lluvia y ráfagas; tráfico navideño en la U.S. 1 de los Cayos; la Patrulla de Carreteras advierte sobre choques con fuga y conductores ebrios',
      metaTitle: 'Noticias 23 dic. 2026: viajes de fiestas | M&K',
      description:
        'El Servicio Meteorológico prevé un frente en Nochebuena, el sheriff de Monroe alerta del tráfico en los Cayos y la FHP advierte de choques con fuga.',
      ogAlt:
        'Un frente frío con una nube de lluvia y líneas de viento avanzando hacia una palmera, una fila de autos en una carretera costera con un puente, y un auto estacionado junto a una bolsa de compras con una señal de precaución',
      intro:
        'Tres noticias para propietarios de vivienda, conductores y pequeños negocios del sur de Florida este miércoles, cuando comienza la temporada alta de viajes navideños. Cada una está resumida con nuestras propias palabras y enlaza a la fuente original.',
      items: [
        {
          headline: 'Actualización: días ventosos y muy calurosos; un frente frío el jueves por la noche traerá lluvia, ráfagas y una Navidad más fresca',
          summary:
            'En su análisis del pronóstico emitido a las **6:38 a.m. del miércoles**, el Servicio Nacional de Meteorología en Miami indicó que hoy habrá una pausa relativa, con posibilidad solo de chubascos aislados y débiles y un impacto mínimo o nulo. Se esperan máximas entre 85 y 89 grados hoy y mañana, con mínimas nocturnas en los 70. El próximo frente frío llegaría entre el final del jueves y la noche del jueves, con lluvias generalizadas y tormentas incrustadas probablemente después de la puesta del sol, y los pronosticadores advierten que podría haber inundaciones localizadas a su paso; además, los próximos días serán más ventosos de lo normal, con ráfagas frecuentes de **25 a 35 mph**. El frente debería pasar durante la mañana del viernes, dejando el día de Navidad ventoso y con máximas que probablemente solo lleguen a entre 65 y 69 grados en el sureste de Florida, y sigue vigente un alto riesgo de corrientes de resaca en las playas atlánticas de Palm Beach, Broward y Miami-Dade hasta la noche del jueves.',
          why:
            'Antes del jueves por la noche, guarde o sujete las decoraciones, los muebles de exterior y cualquier objeto que el viento pueda mover, no maneje por calles inundadas durante las lluvias del frente y no se bañe en el mar mientras el riesgo de corrientes de resaca sea alto. Las pólizas estándar de vivienda y de inquilinos no cubren los daños por inundación. Vea [seguro contra inundaciones](/es/flood-insurance-homestead-fl) y [seguro de auto en el condado de Miami-Dade](/es/car-insurance-miami-dade-county-fl).',
          sources: WEATHER,
        },
        {
          headline: 'El sheriff de Monroe advierte sobre congestionamientos navideños en la U.S. 1 de los Cayos de Florida hasta el Día de Año Nuevo',
          summary:
            'Keys Weekly informó el **22 de diciembre** que la Oficina del Sheriff del Condado de Monroe prevé congestionamientos por el tráfico navideño en la U.S. 1 en varias zonas de los Cayos, entre ellas Key Largo, Islamorada y Big Pine Key. Las demoras hacia el sur suelen darse en el tramo de 18 millas y en la County Road 905 cerca de la milla 106, las obras en Card Sound Road también podrían afectar el tráfico, en Islamorada se esperan retenciones entre las millas 80 y 90, y en los Cayos Bajos el tráfico puede acumularse desde un semáforo de Big Pine Key hasta Bahia Honda Key. El sheriff Rick Ramsay dijo que es probable que haya congestionamientos desde el comienzo de la Navidad hasta el Día de Año Nuevo, con patrullajes también de la Patrulla de Carreteras de Florida y de la Comisión de Conservación de Pesca y Vida Silvestre, y la oficina pidió a quien piense beber que designe un conductor o use un taxi o un servicio de transporte compartido.',
          why:
            'Si va a viajar a los Cayos o a cruzarlos durante las fiestas, salga con tiempo, mantenga una distancia segura en el tráfico lento y organice un regreso seguro a casa después de cualquier celebración. Vea [conducir en días festivos en Florida](/es/blog/thanksgiving-holiday-driving-florida) y [seguro de auto rentado en las fiestas en Florida](/es/blog/rental-car-insurance-florida-holidays).',
          sources: KEYS,
        },
        {
          headline: 'Temporada de viajes navideños: la Patrulla de Carreteras dice que aumentan los choques con fuga en zonas comerciales y estacionamientos',
          summary:
            'Spectrum News informó el **23 de diciembre** que se espera que más de **6,4 millones** de floridanos recorran más de 50 millas desde su casa durante esta temporada festiva, con congestión en autopistas principales como la I-95 y el Florida Turnpike; hoy se perfila como uno de los días de más viajes, con el tráfico más pesado entre las 11 a.m. y las 8 p.m. La Patrulla de Carreteras de Florida (FHP) dijo que aumentará su presencia en las vías y mencionó los choques con fuga, la conducción bajo los efectos del alcohol o las drogas y el exceso de velocidad como preocupaciones de esta época del año, y señaló que los choques con fuga suelen aumentar durante las fiestas en zonas comerciales concurridas y estacionamientos. Los agentes también realizan operativos intensivos contra conductores ebrios junto con otras agencias, y la FHP pide a quien vea a un conductor agresivo o sospeche que alguien maneja ebrio que llame al 911 o marque *FHP (*347).',
          why:
            'Antes de salir del estacionamiento de una tienda o un restaurante, dé una vuelta alrededor de su auto y revise si tiene daños nuevos; si alguien golpea su auto estacionado y se va, anote la hora, busque testigos o cámaras y repórtelo a la policía y a su aseguradora. Vea [accidentes con fuga y el seguro en Florida](/es/blog/hit-and-run-car-accident-insurance-florida) y [cobertura de motorista sin seguro en Florida](/es/blog/uninsured-motorist-coverage-florida).',
          sources: FHP,
        },
      ],
      extra: [
        {
          type: 'callout',
          title: 'Fechas para recordar',
          text: '**Miércoles a viernes, 23–25 de diciembre, y 31 de diciembre–1 de enero:** oficinas de Citizens cerradas por las fiestas; los reclamos pueden reportarse por myPolicy o la línea de reclamos 24/7, y el horario normal se reanuda el lunes 4 de enero. **Hasta la noche del jueves 24 de diciembre:** alto riesgo de corrientes de resaca en las playas atlánticas de Palm Beach, Broward y Miami-Dade. **Noche del jueves 24 de diciembre:** se espera un frente frío con lluvia y ráfagas. **Viernes 25 de diciembre (Navidad):** más fresco y ventoso, con máximas en los 60 en el sureste de Florida. **30 de diciembre:** paquetes de despoblación de Citizens para 2027. **31 de diciembre de 2026:** entra en vigor el Código de Construcción de Florida 2026, novena edición. **1 de enero de 2027:** el requisito de seguro contra inundaciones de Citizens se aplica a todas las pólizas con cobertura de viento al renovarse. **Hasta el 1 de enero de 2027:** probables congestionamientos navideños en la U.S. 1 de los Cayos. **4 de enero de 2027:** la A1A en North Beach, Hollywood, cierra al tráfico de paso. **7 de enero de 2027:** la junta de Citizens revisa las tarifas recomendadas para 2027. **19 de marzo de 2027:** próximo vencimiento de la autorización del programa nacional de seguro contra inundaciones.',
        },
      ],
      extraSources: [NWS_AFD],
    },
    ru: {
      title:
        'Новости страхования во Флориде, 23 декабря 2026: ветреные дни и фронт в сочельник с дождём и порывами ветра; праздничные пробки на U.S. 1 во Флорида-Кис; дорожный патруль предупреждает о ДТП со скрытием и пьяных водителях',
      metaTitle: 'Новости 23 дек. 2026: праздничные поездки | M&K',
      description:
        'Синоптики ждут фронт в сочельник, шериф округа Монро предупреждает о праздничных пробках во Флорида-Кис, а FHP — о ДТП со скрытием.',
      ogAlt:
        'Холодный фронт с дождевой тучей и линиями ветра, движущийся к пальме, вереница машин на прибрежной трассе с мостом и припаркованная машина рядом с пакетом покупок и предупреждающим знаком',
      intro:
        'Три новости для владельцев жилья, водителей и малого бизнеса Южной Флориды в эту среду, когда начинается праздничный поток поездок. Каждая изложена нашими словами, со ссылкой на первоисточник.',
      items: [
        {
          headline: 'Обновление: ветреные и очень тёплые дни, затем холодный фронт в ночь на пятницу принесёт дожди, порывистый ветер и прохладное Рождество',
          summary:
            'В обзоре прогноза, выпущенном в **6:38 утра в среду**, Национальная метеослужба в Майами сообщила, что сегодня ожидается относительное затишье: возможны лишь слабые отдельные ливни, а последствия будут минимальными или нулевыми. Сегодня и в четверг максимальная температура ожидается около 85–89 °F, ночью — в районе 70 °F. Следующий холодный фронт должен подойти поздно вечером в четверг или ночью, с повсеместными ливнями и встроенными грозами, скорее всего после захода солнца; синоптики допускают локальные подтопления при его прохождении. Кроме того, ближайшие дни будут ветренее обычного, с частыми порывами **25–35 миль в час**. Фронт должен пройти к утру пятницы, и Рождество будет ветреным, с максимумами, вероятно, лишь около 65–69 °F на юго-востоке Флориды; на атлантических пляжах Палм-Бич, Броуарда и Майами-Дейд до вечера четверга сохраняется высокий риск отбойных течений.',
          why:
            'До вечера четверга уберите или закрепите уличные украшения, мебель и всё, что может унести ветер, не проезжайте по затопленным улицам во время дождей при прохождении фронта и не купайтесь в океане, пока сохраняется высокий риск отбойных течений. Стандартные полисы для владельцев жилья и арендаторов не покрывают ущерб от затопления. См. [страхование от наводнений](/ru/flood-insurance-homestead-fl) и [автострахование в округе Майами-Дейд](/ru/car-insurance-miami-dade-county-fl).',
          sources: WEATHER,
        },
        {
          headline: 'Шериф округа Монро предупреждает о праздничных пробках на U.S. 1 во Флорида-Кис до Нового года',
          summary:
            'Издание Keys Weekly сообщило **22 декабря**, что офис шерифа округа Монро ожидает праздничных заторов на U.S. 1 в нескольких частях Флорида-Кис, в том числе в Ки-Ларго, Исламораде и на Биг-Пайн-Ки. Задержки в южном направлении часто возникают на 18-мильном участке и на County Road 905 возле 106-й мили; дорожные работы на Card Sound Road тоже могут повлиять на движение, в Исламораде стоит готовиться к пробкам между 80-й и 90-й милями, а в Нижних Флорида-Кис поток может растянуться от светофора на Биг-Пайн-Ки до Баия-Хонда-Ки. Шериф Рик Рэмси сказал, что пробки вероятны с начала рождественских праздников до Нового года, патрулировать будут также Дорожный патруль Флориды и Комиссия по охране рыбных ресурсов и дикой природы, а офис шерифа призвал тех, кто собирается выпить, заранее выбрать трезвого водителя или воспользоваться такси или сервисом заказа поездок.',
          why:
            'Если вы едете во Флорида-Кис или проезжаете через них на праздники, выезжайте с запасом времени, держите безопасную дистанцию в медленном потоке и заранее продумайте, как трезвым добраться домой после любого застолья. См. [вождение в праздничные дни во Флориде](/ru/blog/thanksgiving-holiday-driving-florida) и [страхование арендованного автомобиля на праздники во Флориде](/ru/blog/rental-car-insurance-florida-holidays).',
          sources: KEYS,
        },
        {
          headline: 'Праздничные поездки: Дорожный патруль Флориды сообщает, что ДТП со скрытием учащаются у магазинов и на парковках',
          summary:
            'Spectrum News сообщил **23 декабря**, что в этот праздничный сезон более **6,4 миллиона** жителей Флориды, как ожидается, проедут на машине больше 50 миль от дома, и на основных магистралях, включая I-95 и Florida Turnpike, ожидаются заторы; сегодняшний день должен стать одним из самых загруженных, а хуже всего движение будет с 11 утра до 8 вечера. Дорожный патруль Флориды (FHP) заявил, что усилит присутствие на дорогах, и назвал ДТП со скрытием с места происшествия, вождение в нетрезвом виде и превышение скорости главными проблемами этого времени года, отметив, что в праздники такие ДТП чаще происходят в оживлённых торговых зонах и на парковках. Патрульные также вместе с другими службами проводят рейды против нетрезвых водителей, а FHP просит всех, кто видит агрессивного водителя или подозревает, что водитель пьян, звонить 911 или набирать *FHP (*347).',
          why:
            'Прежде чем выехать с парковки у магазина или ресторана, обойдите машину и проверьте, нет ли новых повреждений; если вашу припаркованную машину задели и уехали, запишите время, поищите свидетелей или камеры и сообщите в полицию и своей страховой компании. См. [ДТП со скрытием и страхование во Флориде](/ru/blog/hit-and-run-car-accident-insurance-florida) и [покрытие на случай незастрахованного водителя во Флориде](/ru/blog/uninsured-motorist-coverage-florida).',
          sources: FHP,
        },
      ],
      extra: [
        {
          type: 'callout',
          title: 'Даты, которые стоит запомнить',
          text: '**Среда–пятница, 23–25 декабря, и 31 декабря – 1 января:** офисы Citizens закрыты на праздники; о страховом случае можно сообщить через myPolicy или по круглосуточной линии, обычный режим работы возобновится в понедельник, 4 января. **До вечера четверга, 24 декабря:** высокий риск отбойных течений на атлантических пляжах Палм-Бич, Броуарда и Майами-Дейд. **Ночь с четверга, 24 декабря:** ожидается холодный фронт с дождём и порывистым ветром. **Пятница, 25 декабря (Рождество):** прохладнее и ветрено, максимумы около 60–69 °F на юго-востоке Флориды. **30 декабря:** пакеты депопуляции Citizens на 2027 год. **31 декабря 2026 года:** вступает в силу Строительный кодекс Флориды 2026 года, девятая редакция. **1 января 2027 года:** требование Citizens о полисе от наводнений распространяется на все полисы с покрытием от ветра при продлении. **До 1 января 2027 года:** вероятны праздничные пробки на U.S. 1 во Флорида-Кис. **4 января 2027 года:** A1A в Норт-Бич в Голливуде закрывается для сквозного движения. **7 января 2027 года:** совет Citizens обсуждает рекомендуемые тарифы на 2027 год. **19 марта 2027 года:** следующий срок авторизации национальной программы страхования от наводнений.',
        },
      ],
      extraSources: [NWS_AFD],
    },
  },
};
