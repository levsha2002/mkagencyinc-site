import type { NewsEdition, NewsSource } from '../types';

// Edition for Tuesday, Dec. 22, 2026 (ET). Facts checked against linked sources.
// Items also logged in /workspace/articles/news_log.md.
// No private insurer is named.

const NWS_AFD: NewsSource = {
  name: 'National Weather Service Miami',
  date: '2026-12-22',
  url: 'https://forecast.weather.gov/product.php?site=MFL&issuedby=MFL&product=AFD&format=txt&version=1&glossary=0',
  title: 'Area Forecast Discussion, NWS Miami, 6:48 a.m. EST Tue Dec. 22, 2026',
};

const NWS_CFW: NewsSource = {
  name: 'National Weather Service Miami',
  date: '2026-12-22',
  url: 'https://forecast.weather.gov/product.php?site=MFL&issuedby=MFL&product=CFW&format=txt&version=1&glossary=0',
  title: 'Coastal Hazard Message, NWS Miami, 1:06 a.m. EST Tue Dec. 22, 2026',
};

const CBS_A1A: NewsSource = {
  name: 'CBS News Miami',
  date: '2026-12-21',
  url: 'https://www.cbsnews.com/miami/news/hollywood-a1a-closure-north-beach-fdot-flooding-king-tides-pump-seawall-sheridan-dania-beach-boulevard/',
  title: "FDOT to close Hollywood's North Beach A1A stretch for nearly a year for flood-mitigation project, Dec. 21, 2026",
};

const CITIZENS_PIF: NewsSource = {
  name: 'Citizens Property Insurance Corporation',
  date: '2026-12-18',
  url: 'https://www.citizensfla.com/news',
  title: 'Citizens news page, Current Policies in Force as of December 18, 2026',
};

const CITIZENS_DEC9: NewsSource = {
  name: 'Citizens Property Insurance Corporation',
  date: '2026-12-09',
  url: 'https://www.citizensfla.com/-/20261209-reforms-a-success.-citizens-at-lowest-policy-count-ever',
  title: 'Reforms a Success. Citizens at Lowest Policy Count Ever, Dec. 9, 2026',
};

const WEATHER = [NWS_AFD, NWS_CFW];
const A1A = [CBS_A1A];
const PIF = [CITIZENS_PIF, CITIZENS_DEC9];

export const edition: NewsEdition = {
  slug: '2026-12-22-christmas-week-weather-hollywood-a1a-closure-citizens-policy-count',
  datePublished: '2026-12-22',
  translations: {
    en: {
      title:
        'Florida insurance news, Dec. 22, 2026: showers today and a Christmas Eve cold front; A1A in Hollywood closes Jan. 4 for flood work; Citizens policy count falls to 187,025',
      metaTitle: 'Insurance News Dec. 22, 2026: Christmas Weather | M&K',
      description:
        'NWS Miami tracks showers today and a Christmas Eve front, A1A in Hollywood closes Jan. 4 for flood work, and Citizens reports 187,025 policies.',
      ogAlt:
        'A rain cloud over a sunny coastal scene with a thermometer, a road closed sign beside a seawall and pump, and a stack of policy folders',
      intro:
        'Three items for South Florida homeowners, drivers and small businesses this Tuesday. Each one is summarized in our own words, with a link to the original source.',
      items: [
        {
          headline: 'Showers today, near-record warmth midweek, then a cold front around Christmas Eve',
          summary:
            'In its forecast discussion issued at **6:48 a.m. Tuesday**, the National Weather Service in Miami said shower chances increase today, with a minor chance of isolated urban flooding along the east coast; it expects no more than about **0.5 to 1 inch** of rain there, though some guidance shows heavier pockets. Wednesday looks quieter, with a few weak showers and highs in the low to mid 80s, and the warming trend is expected to reach record warmth by **Christmas Eve**. The next cold front is expected Thursday night, with widespread showers and about **0.5 to 1.5 inches** of rain for most of South Florida through Friday morning; the office puts the chance of strong storms or heavy rain as very low and notes that the Weather Prediction Center currently shows no flood risk for South Florida. Behind the front, cooler, drier air and breezy northeasterly winds arrive for Christmas Day and the weekend, and a high rip current risk is in effect for Atlantic beaches in Palm Beach, Broward and Miami-Dade through Thursday morning.',
          why:
            'Secure outdoor decorations and furniture before the front, avoid driving through standing water, and keep holiday beachgoers out of the ocean while the rip current risk is high. Standard home and renters policies do not cover flood damage from rising water. See [flood insurance](/en/flood-insurance-homestead-fl) and [car insurance in Miami-Dade County](/en/car-insurance-miami-dade-county-fl).',
          sources: WEATHER,
        },
        {
          headline: 'A1A in Hollywood’s North Beach closes to through traffic from Jan. 4 for flood-control work',
          summary:
            'CBS News Miami reported on **Dec. 21** that the Florida Department of Transportation will close State Road A1A from Sheridan Street to Dania Beach Boulevard in Hollywood’s North Beach area starting **Jan. 4, 2027**, until late 2027. Only people who live in the area will be allowed access, and other drivers will detour to the mainland and come back around. The work includes installing a pump and raising the seawall, in a stretch where residents say king tides still flood the roadway from the Intracoastal. A Hollywood city commissioner described the nearly yearlong closure as a “necessary evil” that residents have asked for in the form of better infrastructure and reduced flooding.',
          why:
            'If you live, work or run a business on or near North Beach A1A, plan alternate routes from early January and check how customers and deliveries will reach you; properties exposed to tidal flooding should also confirm whether flood damage is covered, since it usually takes a separate flood policy. See [king tides and flood insurance](/en/blog/king-tides-flood-insurance-miami-dade) and [car insurance in Hollywood](/en/car-insurance-hollywood-fl).',
          sources: A1A,
        },
        {
          headline: 'Update: Citizens lists 187,025 policies in force as of Dec. 18, down from 195,254 a week earlier',
          summary:
            'The Citizens Property Insurance news page now shows **187,025** policies in force as of **Dec. 18, 2026**. The same page listed 195,254 policies as of Dec. 11 when we checked it for earlier editions, a drop of about 8,200 in one week. Citizens does not give a reason for the change next to the figure, so we are reporting only the numbers. For context, Citizens said in a Dec. 9 release that it insures roughly 195,000 policies, down from a peak of about 1.4 million in 2023.',
          why:
            'If your Citizens policy was moved to another company in a recent depopulation round, read the notice carefully, compare coverage, deductibles and exclusions with your agent, and give your mortgage servicer the new declarations page if your premium is paid through escrow. See [Citizens takeout offers](/en/blog/citizens-takeout-offer) and [Citizens property insurance and a local agent](/en/blog/citizens-property-insurance-local-agent).',
          sources: PIF,
        },
      ],
      extra: [
        {
          type: 'callout',
          title: 'Dates to remember',
          text: '**Tuesday, Dec. 22:** last day to choose a HealthCare.gov plan for Jan. 1, 2027 coverage. **Wednesday–Friday, Dec. 23–25, and Dec. 31–Jan. 1:** Citizens offices closed for the holidays; claims can be reported through myPolicy or the 24/7 claims line, and regular business hours resume Monday, Jan. 4. **Thursday night, Dec. 24:** next cold front expected, with cooler, breezy weather for Christmas Day. **Dec. 30:** Citizens’ 2027 depopulation packets. **Dec. 31, 2026:** 2026 Florida Building Code, Ninth Edition, takes effect. **Jan. 1, 2027:** Citizens’ flood-insurance requirement applies to all wind policies at renewal. **Jan. 4, 2027:** A1A in Hollywood’s North Beach closes to through traffic. **Jan. 7, 2027:** Citizens board reviews recommended 2027 rates. **March 19, 2027:** next authorization deadline for the national flood program.',
        },
      ],
      extraSources: [NWS_AFD],
    },
    es: {
      title:
        'Noticias de seguros en Florida, 22 de diciembre de 2026: lluvias hoy y un frente frío en Nochebuena; la A1A en Hollywood cerrará el 4 de enero por obras contra inundaciones; Citizens baja a 187.025 pólizas',
      metaTitle: 'Noticias 22 dic. 2026: clima de Navidad | M&K',
      description:
        'El Servicio Meteorológico prevé lluvias hoy y un frente en Nochebuena, la A1A en Hollywood cierra el 4 de enero y Citizens reporta 187.025 pólizas.',
      ogAlt:
        'Una nube de lluvia sobre un paisaje costero soleado con un termómetro, una señal de carretera cerrada junto a un malecón y una bomba, y una pila de carpetas de pólizas',
      intro:
        'Tres noticias para propietarios de vivienda, conductores y pequeños negocios del sur de Florida este martes. Cada una está resumida con nuestras propias palabras y enlaza a la fuente original.',
      items: [
        {
          headline: 'Lluvias hoy, calor casi récord a mitad de semana y un frente frío hacia Nochebuena',
          summary:
            'En su análisis del pronóstico emitido a las **6:48 a.m. del martes**, el Servicio Nacional de Meteorología en Miami indicó que hoy aumentan las probabilidades de lluvia, con un riesgo menor de inundaciones urbanas aisladas en la costa este; espera no más de **0,5 a 1 pulgada** de lluvia allí, aunque algunos modelos muestran focos más fuertes. El miércoles se ve más tranquilo, con algunos chubascos débiles y máximas entre 80 y 84 grados, y se espera que la tendencia de calor alcance niveles récord para la **Nochebuena**. El próximo frente frío llegaría el jueves por la noche, con lluvias generalizadas y alrededor de **0,5 a 1,5 pulgadas** en la mayor parte del sur de Florida hasta la mañana del viernes; la oficina considera muy baja la probabilidad de tormentas fuertes o lluvias intensas y señala que el Centro de Predicción Meteorológica no muestra actualmente riesgo de inundación para el sur de Florida. Detrás del frente llegará aire más fresco y seco, con vientos del noreste, para el día de Navidad y el fin de semana, y hay un alto riesgo de corrientes de resaca en las playas atlánticas de Palm Beach, Broward y Miami-Dade hasta la mañana del jueves.',
          why:
            'Asegure las decoraciones y los muebles de exterior antes del frente, no maneje por calles con agua acumulada y evite bañarse en el mar mientras el riesgo de corrientes de resaca sea alto. Las pólizas estándar de vivienda y de inquilinos no cubren los daños por inundación. Vea [seguro contra inundaciones](/es/flood-insurance-homestead-fl) y [seguro de auto en el condado de Miami-Dade](/es/car-insurance-miami-dade-county-fl).',
          sources: WEATHER,
        },
        {
          headline: 'La A1A en North Beach, Hollywood, cerrará al tráfico de paso desde el 4 de enero por obras contra inundaciones',
          summary:
            'CBS News Miami informó el **21 de diciembre** que el Departamento de Transporte de Florida cerrará la carretera estatal A1A entre Sheridan Street y Dania Beach Boulevard, en la zona de North Beach de Hollywood, a partir del **4 de enero de 2027** y hasta finales de 2027. Solo podrán entrar los residentes de la zona; los demás conductores tendrán que desviarse hacia tierra firme y regresar por otro lado. Los trabajos incluyen instalar una bomba y elevar el malecón, en un tramo donde, según los vecinos, las mareas vivas todavía inundan la vía con agua de la Intracoastal. Una comisionada de la ciudad de Hollywood calificó el cierre, de casi un año, como un “mal necesario”, y dijo que los residentes han pedido mejor infraestructura y menos inundaciones.',
          why:
            'Si vive, trabaja o tiene un negocio en la A1A de North Beach o cerca de ella, planifique rutas alternativas desde principios de enero y revise cómo llegarán sus clientes y entregas; si su propiedad está expuesta a inundaciones por mareas, confirme también si ese daño está cubierto, porque normalmente requiere una póliza de inundación aparte. Vea [mareas vivas y seguro contra inundaciones](/es/blog/king-tides-flood-insurance-miami-dade) y [seguro de auto en Hollywood](/es/car-insurance-hollywood-fl).',
          sources: A1A,
        },
        {
          headline: 'Actualización: Citizens registra 187.025 pólizas vigentes al 18 de diciembre, frente a 195.254 una semana antes',
          summary:
            'La página de noticias de Citizens Property Insurance ahora muestra **187.025** pólizas vigentes al **18 de diciembre de 2026**. Esa misma página indicaba 195.254 pólizas al 11 de diciembre cuando la revisamos para ediciones anteriores, es decir, unas 8.200 menos en una semana. Citizens no explica el cambio junto a la cifra, así que nos limitamos a informar los números. Como referencia, Citizens dijo en un comunicado del 9 de diciembre que asegura unas 195.000 pólizas, frente a un máximo de alrededor de 1,4 millones en 2023.',
          why:
            'Si su póliza de Citizens pasó a otra compañía en una ronda reciente de despopulación, lea el aviso con atención, compare con su agente la cobertura, los deducibles y las exclusiones, y entregue a su banco hipotecario la nueva página de declaraciones si la prima se paga mediante una cuenta de depósito en garantía (escrow). Vea [ofertas de takeout de Citizens](/es/blog/citizens-takeout-offer) y [seguro de propiedad de Citizens y un agente local](/es/blog/citizens-property-insurance-local-agent).',
          sources: PIF,
        },
      ],
      extra: [
        {
          type: 'callout',
          title: 'Fechas para recordar',
          text: '**Martes, 22 de diciembre:** último día para elegir un plan de HealthCare.gov con cobertura desde el 1 de enero de 2027. **Miércoles a viernes, 23–25 de diciembre, y 31 de diciembre–1 de enero:** oficinas de Citizens cerradas por las fiestas; los reclamos se pueden reportar por myPolicy o por la línea de reclamos 24/7, y el horario normal se reanuda el lunes 4 de enero. **Noche del jueves, 24 de diciembre:** se espera el próximo frente frío, con tiempo más fresco y ventoso para el día de Navidad. **30 de diciembre:** paquetes de despopulación de Citizens para 2027. **31 de diciembre de 2026:** entra en vigor el Código de Construcción de Florida 2026, novena edición. **1 de enero de 2027:** el requisito de seguro contra inundaciones de Citizens se aplica a todas las pólizas con cobertura de viento al renovar. **4 de enero de 2027:** la A1A en North Beach, Hollywood, cierra al tráfico de paso. **7 de enero de 2027:** la junta de Citizens revisa las tarifas recomendadas para 2027. **19 de marzo de 2027:** próximo plazo de autorización del programa nacional de seguros contra inundaciones.',
        },
      ],
      extraSources: [NWS_AFD],
    },
    ru: {
      title:
        'Новости страхования во Флориде, 22 декабря 2026 года: дожди сегодня и холодный фронт в сочельник; A1A в Голливуде закрывают с 4 января ради защиты от затоплений; число полисов Citizens снизилось до 187 025',
      metaTitle: 'Новости 22 дек. 2026: погода на Рождество | M&K',
      description:
        'Метеослужба ожидает дожди сегодня и фронт в сочельник, A1A в Голливуде закрывают с 4 января, у Citizens 187 025 полисов.',
      ogAlt:
        'Дождевая туча над солнечным побережьем с термометром, знак «дорога закрыта» рядом с волноотбойной стеной и насосом и стопка папок с полисами',
      intro:
        'Три новости для владельцев жилья, водителей и малого бизнеса Южной Флориды в этот вторник. Каждая изложена своими словами, со ссылкой на первоисточник.',
      items: [
        {
          headline: 'Дожди сегодня, почти рекордная жара в середине недели, затем холодный фронт к сочельнику',
          summary:
            'В прогнозной сводке, выпущенной в **6:48 утра во вторник**, Национальная метеослужба в Майами сообщила, что сегодня вероятность дождей возрастает, при этом есть небольшая вероятность локальных подтоплений улиц на восточном побережье; там ожидается не более **0,5–1 дюйма** осадков, хотя некоторые модели показывают отдельные очаги сильнее. Среда выглядит спокойнее: возможны несколько слабых ливней, днём от 80 до 84 градусов, а потепление, как ожидается, достигнет рекордных значений к **сочельнику**. Следующий холодный фронт ожидается в ночь на пятницу, с повсеместными дождями и примерно **0,5–1,5 дюйма** осадков на большей части Южной Флориды до утра пятницы; метеослужба оценивает вероятность сильных гроз или ливней как очень низкую и отмечает, что Центр прогнозирования погоды сейчас не указывает риска наводнений для Южной Флориды. За фронтом на Рождество и выходные придёт более прохладный и сухой воздух с порывистым северо-восточным ветром, а на атлантических пляжах округов Палм-Бич, Броуард и Майами-Дейд до утра четверга действует предупреждение о высоком риске отбойных течений.',
          why:
            'Перед фронтом закрепите уличные украшения и мебель, не проезжайте через стоячую воду и не пускайте гостей купаться в океане, пока сохраняется высокий риск отбойных течений. Стандартные полисы жилья и арендаторов не покрывают ущерб от затопления. См. [страхование от наводнений](/ru/flood-insurance-homestead-fl) и [автострахование в округе Майами-Дейд](/ru/car-insurance-miami-dade-county-fl).',
          sources: WEATHER,
        },
        {
          headline: 'A1A в районе Норт-Бич в Голливуде закроют для сквозного движения с 4 января ради защиты от затоплений',
          summary:
            'CBS News Miami сообщил **21 декабря**, что Департамент транспорта Флориды закроет участок дороги штата A1A от Шеридан-стрит до Даниа-Бич-бульвар в районе Норт-Бич в Голливуде начиная с **4 января 2027 года** и до конца 2027 года. Проезд будет разрешён только местным жителям, остальным водителям придётся объезжать по материковой части и возвращаться обратно. Работы включают установку насоса и повышение волноотбойной стены на участке, где, по словам жителей, приливы в сизигию до сих пор затапливают дорогу водой из Intracoastal. Член городского совета Голливуда назвала закрытие почти на год «необходимым злом» и сказала, что жители просили лучшую инфраструктуру и меньше затоплений.',
          why:
            'Если вы живёте, работаете или ведёте бизнес на A1A в Норт-Бич или рядом, с начала января продумайте объездные маршруты и проверьте, как к вам будут добираться клиенты и доставка; если ваша недвижимость подвержена приливным затоплениям, уточните, покрыт ли такой ущерб, ведь для этого обычно нужен отдельный полис от наводнения. См. [приливы в сизигию и страхование от наводнений](/ru/blog/king-tides-flood-insurance-miami-dade) и [автострахование в Голливуде](/ru/car-insurance-hollywood-fl).',
          sources: A1A,
        },
        {
          headline: 'Обновление: Citizens указывает 187 025 действующих полисов на 18 декабря — на неделю раньше было 195 254',
          summary:
            'На странице новостей Citizens Property Insurance теперь указано **187 025** действующих полисов по состоянию на **18 декабря 2026 года**. Когда мы проверяли эту же страницу для прошлых выпусков, там было указано 195 254 полиса на 11 декабря, то есть примерно на 8 200 меньше за неделю. Рядом с цифрой Citizens не объясняет причину изменения, поэтому мы сообщаем только сами числа. Для сравнения: в пресс-релизе от 9 декабря Citizens сообщила, что страхует около 195 000 полисов, тогда как на пике в 2023 году их было около 1,4 миллиона.',
          why:
            'Если ваш полис Citizens перешёл к другой компании в ходе недавнего раунда депопуляции, внимательно прочитайте уведомление, сравните с агентом покрытие, франшизы и исключения и передайте ипотечному обслуживающему банку новую страницу деклараций, если взнос оплачивается через эскроу. См. [предложения о переводе полиса Citizens](/ru/blog/citizens-takeout-offer) и [страхование имущества Citizens и местный агент](/ru/blog/citizens-property-insurance-local-agent).',
          sources: PIF,
        },
      ],
      extra: [
        {
          type: 'callout',
          title: 'Даты, которые стоит запомнить',
          text: '**Вторник, 22 декабря:** последний день, чтобы выбрать план на HealthCare.gov с покрытием с 1 января 2027 года. **Среда–пятница, 23–25 декабря, и 31 декабря – 1 января:** офисы Citizens закрыты на праздники; о страховом случае можно сообщить через myPolicy или по круглосуточной линии, обычный режим работы возобновится в понедельник, 4 января. **Ночь с четверга, 24 декабря:** ожидается следующий холодный фронт, на Рождество будет прохладнее и ветрено. **30 декабря:** пакеты депопуляции Citizens на 2027 год. **31 декабря 2026 года:** вступает в силу Строительный кодекс Флориды 2026 года, девятая редакция. **1 января 2027 года:** требование Citizens о полисе от наводнений распространяется на все полисы с покрытием от ветра при продлении. **4 января 2027 года:** A1A в Норт-Бич в Голливуде закрывается для сквозного движения. **7 января 2027 года:** совет Citizens обсуждает рекомендуемые тарифы на 2027 год. **19 марта 2027 года:** следующий срок авторизации национальной программы страхования от наводнений.',
        },
      ],
      extraSources: [NWS_AFD],
    },
  },
};
