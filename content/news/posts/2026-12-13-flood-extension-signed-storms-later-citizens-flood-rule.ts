import type { NewsEdition, NewsSource } from '../types';

// Edition for Sunday, Dec. 13, 2026 (ET). Facts checked against linked sources.
// Items also logged in /workspace/articles/news_log.md.

const WH_HR1520: NewsSource = {
  name: 'The White House',
  date: '2026-12-12',
  url: 'https://www.whitehouse.gov/briefings-statements/2026/12/congressional-bill-h-r-1520-signed-into-law/',
  title: 'Congressional Bill H.R. 1520 Signed into Law',
};

const TMR_NFIP: NewsSource = {
  name: 'The Mortgage Reports',
  date: '2026-12-12',
  url: 'https://themortgagereports.com/138486/nfip-flood-insurance-lapse-december-2026',
  title: 'Federal Flood Insurance Extended to March 19, 2027 (updated Dec. 12, 2026)',
};

const FEMA_REAUTH: NewsSource = {
  name: 'FEMA',
  date: '2026-09-28',
  url: 'https://www.fema.gov/flood-insurance/rules-legislation/congressional-reauthorization',
  title: 'Congressional Reauthorization for the National Flood Insurance Program',
};

const NWS_AFD: NewsSource = {
  name: 'National Weather Service Miami',
  date: '2026-12-13',
  url: 'https://forecast.weather.gov/product.php?site=MFL&issuedby=MFL&product=AFD&format=txt&version=1&glossary=0',
  title: 'Area Forecast Discussion, NWS Miami, 6:27 a.m. EST Sun Dec. 13, 2026',
};

const SPC_DAY1: NewsSource = {
  name: 'NOAA Storm Prediction Center',
  date: '2026-12-13',
  url: 'https://www.spc.noaa.gov/products/outlook/day1otlk.html',
  title: 'Day 1 Convective Outlook, issued 6:35 a.m. CST Dec. 13, 2026',
};

const SPC_DAY2: NewsSource = {
  name: 'NOAA Storm Prediction Center',
  date: '2026-12-13',
  url: 'https://www.spc.noaa.gov/products/outlook/day2otlk.html',
  title: 'Day 2 Convective Outlook, issued 12:15 a.m. CST Dec. 13, 2026 (valid Monday, Dec. 14)',
};

const HERALD_FLOOD: NewsSource = {
  name: 'Miami Herald (Herald/Times Tallahassee Bureau)',
  date: '2026-12-12',
  url: 'https://www.miamiherald.com/news/politics-government/state-politics/article318489567.html',
  title: 'Citizens flood insurance mandate kicks in next year for 62,000 Florida homeowners',
};

const CITIZENS_FLOOD: NewsSource = {
  name: 'Citizens Property Insurance Corporation',
  date: '2026-12-13',
  url: 'https://www.citizensfla.com/flood',
  title: 'Flood: Citizens’ Flood Insurance Requirements (page checked Dec. 13, 2026)',
};

const NFIP = [WH_HR1520, TMR_NFIP, FEMA_REAUTH];
const WEATHER = [NWS_AFD, SPC_DAY1, SPC_DAY2];
const FLOODRULE = [HERALD_FLOOD, CITIZENS_FLOOD];

export const edition: NewsEdition = {
  slug: '2026-12-13-flood-extension-signed-storms-later-citizens-flood-rule',
  datePublished: '2026-12-13',
  translations: {
    en: {
      title:
        'Florida insurance news, Dec. 13, 2026: the flood insurance extension is signed into law; the storm line now looks likeliest Monday night into Tuesday; 62,000 Citizens customers still need flood coverage',
      metaTitle: 'Insurance News Dec. 13, 2026: Flood Extension Signed | M&K',
      description:
        'The NFIP extension to March 19 is now law, forecasters push the main storm line to Monday night and Tuesday, and about 62,000 Citizens customers still need flood coverage.',
      ogAlt:
        'A domed government building with a signed document and a pen next to a house with a dashed water line, a storm cloud with lightning over a palm tree and a clock, and a mobile home beside a shield with water waves',
      intro:
        'Three updates for South Florida homeowners, drivers and small businesses this Sunday. Each one is summarized in our own words, with a link to the original source.',
      items: [
        {
          headline: 'Update: the flood insurance extension is now law, and the NFIP runs through March 19, 2027',
          summary:
            'The White House says the President signed H.R. 1520 on **Saturday, Dec. 12**, the stopgap Congress finished on Friday night. The law funds most federal agencies through **March 19, 2027**, and because the National Flood Insurance Program’s deadline is tied to that funding law, the NFIP’s authority to sell and renew policies now runs to the same date. The signature came the day after the 11:59 p.m. Dec. 11 deadline, and as of Sunday morning FEMA’s reauthorization page had not yet been updated from its September text.',
          why: 'NFIP policies can be bought and renewed as usual again. If you bought or renewed a flood policy, or closed on a home, on Dec. 11 or 12, ask your agent to confirm the policy’s effective date. Remember that a new flood policy usually has a 30-day waiting period, and that the next deadline is March 19. See [the NFIP deadline explained](/en/blog/nfip-reauthorization-deadline-december-2026) and [flood insurance](/en/flood-insurance-homestead-fl).',
          sources: NFIP,
        },
        {
          headline: 'Update: storms arrive later than expected, and the strongest line now looks likeliest late Monday night into Tuesday',
          summary:
            'In its Sunday morning discussion, the National Weather Service in Miami said forecast models have trended **slower**. A few strong to severe storms could still form late this afternoon and tonight, mainly around Lake Okeechobee, while Monday looks warm (mid to upper 80s) with more dry time. The main threat now looks like a line of storms moving from northwest to southeast **late Monday night through Tuesday**, with possible damaging gusts up to 60 mph, small hail, an isolated tornado and heavy downpours that could cause localized flooding, especially in the eastern half of the region, which is still saturated from November. NOAA’s Storm Prediction Center has a **Level 2 of 5 (slight) risk** for parts of northern and central Florida today and for parts of Florida on Monday. Along the coast, a high risk of rip currents covers the Atlantic beaches from Palm Beach to Miami-Dade through Tuesday morning, a High Surf Advisory covers Palm Beach and Broward beaches from 1 p.m. today to 1 p.m. Monday, and a Gale Warning is posted for Atlantic waters off Palm Beach County tonight into Monday.',
          why: 'The slower timing gives you Monday to get ready: clear gutters and storm drains, bring in patio items, park away from streets that flood easily and never drive through standing water. Homeowners and renters policies exclude flood, which needs a separate policy, and flood damage to a car is generally covered only if you carry comprehensive; boat owners should double their lines and check bilge pumps. See [flood insurance](/en/flood-insurance-homestead-fl), [car insurance in Miami-Dade](/en/car-insurance-miami-dade-county-fl) and [boat insurance](/en/boat-insurance-florida).',
          sources: WEATHER,
        },
        {
          headline: 'Update: about 62,000 Citizens policyholders still need flood coverage to keep their policies in 2027',
          summary:
            'Citing Citizens data, the Herald/Times Tallahassee Bureau reported Dec. 12 that about **62,000** Citizens policyholders will not be renewed next year unless they add flood insurance, and that roughly **32,000** of them are mobile home owners. Under the 2022 state law, the final step takes effect **Jan. 1, 2027**: Citizens says new and renewing personal residential policies with wind coverage must carry flood insurance regardless of home value or flood zone, while condo unit-owner, tenant contents and wind-excluded policies are exempt. Each policyholder must show proof at their 2027 renewal, and the flood limit must match the Citizens dwelling limit or the most the NFIP offers (up to $250,000 for a home in the regular program). Policyholder advocates are asking lawmakers for more exemptions, but the article reports little sign that the Legislature will act.',
          why: 'If you are insured with Citizens and have no flood policy, start well before your renewal date: a new NFIP policy usually takes 30 days to begin, and Citizens asks for flood declarations (or an application with proof of payment) plus its signed flood affirmation form. Mobile home owners should check their renewal notice first. See [flood insurance](/en/flood-insurance-homestead-fl) and [homeowners insurance in Miami-Dade](/en/homeowners-insurance-miami-dade-county-fl).',
          sources: FLOODRULE,
        },
      ],
      extra: [
        {
          type: 'callout',
          title: 'Dates to remember',
          text: '**Sunday, Dec. 13, late afternoon and night:** a few strong storms possible, mainly near Lake Okeechobee. **Monday, Dec. 14:** G20 road closures, including the Florida’s Turnpike shutdowns (check FL511). **Late Monday night to Tuesday, Dec. 15:** the main line of storms and heavy rain. **Wednesday, Dec. 16:** cooler and drier. **Jan. 1, 2027:** Citizens’ flood requirement reaches all wind policies at renewal. **Jan. 7, 2027:** Citizens board meets on 2027 rate recommendations. **March 19, 2027:** next NFIP deadline.',
        },
      ],
    },
    es: {
      title:
        'Noticias de seguros en Florida, 13 de diciembre de 2026: la extensión del seguro de inundación ya es ley; la línea de tormentas se espera ahora entre la noche del lunes y el martes; 62,000 clientes de Citizens aún necesitan seguro de inundación',
      metaTitle: 'Noticias 13 dic. 2026: firmada la extensión del NFIP | M&K',
      description:
        'La extensión del NFIP hasta el 19 de marzo ya es ley, la línea de tormentas se retrasa a la noche del lunes y el martes, y unos 62,000 clientes de Citizens aún necesitan seguro de inundación.',
      ogAlt:
        'Un edificio de gobierno con cúpula junto a un documento firmado con una pluma y una casa con una línea de agua punteada, una nube de tormenta con un rayo sobre una palmera y un reloj, y una casa móvil junto a un escudo con olas',
      intro:
        'Tres actualizaciones para propietarios, conductores y pequeños negocios del sur de Florida este domingo. Cada una está resumida con nuestras propias palabras y enlaza a la fuente original.',
      items: [
        {
          headline: 'Actualización: la extensión del seguro de inundación ya es ley y el NFIP sigue vigente hasta el 19 de marzo de 2027',
          summary:
            'La Casa Blanca informa que el Presidente firmó la ley H.R. 1520 el **sábado 12 de diciembre**, la medida provisional que el Congreso terminó de aprobar el viernes por la noche. La ley financia a la mayoría de las agencias federales hasta el **19 de marzo de 2027** y, como el plazo del Programa Nacional de Seguro contra Inundaciones (NFIP) depende de esa misma ley, la autoridad del NFIP para vender y renovar pólizas se extiende hasta esa fecha. La firma llegó al día siguiente del plazo de las 11:59 p.m. del 11 de diciembre, y el domingo por la mañana la página de reautorización de FEMA todavía mostraba su texto de septiembre.',
          why: 'Las pólizas del NFIP se pueden comprar y renovar de nuevo con normalidad. Si compró o renovó una póliza de inundación, o cerró la compra de una casa, el 11 o el 12 de diciembre, pida a su agente que confirme la fecha de vigencia de la póliza. Recuerde que una póliza de inundación nueva suele tener un período de espera de 30 días y que el próximo plazo es el 19 de marzo. Vea [el plazo del NFIP explicado](/es/blog/nfip-reauthorization-deadline-december-2026) y [seguro de inundación](/es/flood-insurance-homestead-fl).',
          sources: NFIP,
        },
        {
          headline: 'Actualización: las tormentas llegan más tarde de lo previsto y la línea más fuerte se espera ahora entre la noche del lunes y el martes',
          summary:
            'En su discusión del domingo por la mañana, el Servicio Nacional de Meteorología en Miami indicó que los modelos se han vuelto **más lentos**. Algunas tormentas fuertes o severas aún podrían formarse esta tarde y esta noche, sobre todo alrededor del lago Okeechobee, mientras que el lunes se espera cálido (entre 85 y 89 °F) y con más horas secas. La amenaza principal sería ahora una línea de tormentas que avanzaría de noroeste a sureste **desde la noche del lunes y durante el martes**, con posibles ráfagas dañinas de hasta 60 mph, granizo pequeño, algún tornado aislado y aguaceros que podrían causar inundaciones locales, sobre todo en la mitad este de la región, que sigue saturada desde noviembre. El Centro de Predicción de Tormentas de NOAA mantiene un **riesgo nivel 2 de 5 (leve)** para partes del norte y centro de Florida hoy y para partes de Florida el lunes. En la costa, hay riesgo alto de corrientes de resaca en las playas del Atlántico desde Palm Beach hasta Miami-Dade hasta el martes por la mañana, un aviso de oleaje alto para las playas de Palm Beach y Broward desde la 1 p.m. de hoy hasta la 1 p.m. del lunes, y una advertencia de vendaval para las aguas del Atlántico frente a Palm Beach desde esta noche hasta el lunes.',
          why: 'El retraso le da el lunes para prepararse: limpie canaletas y desagües, guarde los muebles del patio, estacione lejos de calles que se inundan con facilidad y nunca maneje por agua acumulada. Las pólizas de propietarios e inquilinos excluyen las inundaciones, que requieren una póliza aparte, y los daños por inundación a un auto normalmente solo están cubiertos si tiene cobertura amplia (comprehensive); si tiene un bote, duplique las amarras y revise las bombas de achique. Vea [seguro de inundación](/es/flood-insurance-homestead-fl), [seguro de auto en Miami-Dade](/es/car-insurance-miami-dade-county-fl) y [seguro de bote](/es/boat-insurance-florida).',
          sources: WEATHER,
        },
        {
          headline: 'Actualización: unos 62,000 asegurados de Citizens aún necesitan seguro de inundación para conservar su póliza en 2027',
          summary:
            'Con datos de Citizens, la oficina Herald/Times en Tallahassee informó el 12 de diciembre que unos **62,000** asegurados de Citizens no serán renovados el próximo año si no agregan un seguro de inundación, y que cerca de **32,000** de ellos son dueños de casas móviles. Según la ley estatal de 2022, el último paso entra en vigor el **1 de enero de 2027**: Citizens indica que las pólizas residenciales personales nuevas y renovadas con cobertura de viento deben tener seguro de inundación sin importar el valor de la vivienda ni la zona de inundación, mientras que las pólizas de dueños de unidades de condominio, de contenido para inquilinos y las que excluyen el viento están exentas. Cada asegurado debe presentar la prueba en su renovación de 2027, y el límite de inundación debe igualar el límite de vivienda de Citizens o el máximo que ofrece el NFIP (hasta $250,000 para una vivienda en el programa regular). Defensores de los asegurados piden a los legisladores más excepciones, pero el artículo indica que hay pocas señales de que la Legislatura vaya a actuar.',
          why: 'Si está asegurado con Citizens y no tiene póliza de inundación, empiece mucho antes de su fecha de renovación: una póliza nueva del NFIP suele tardar 30 días en entrar en vigor, y Citizens pide la página de declaraciones de inundación (o una solicitud con comprobante de pago) junto con su formulario firmado de declaración sobre el seguro de inundación. Si tiene una casa móvil, revise primero su aviso de renovación. Vea [seguro de inundación](/es/flood-insurance-homestead-fl) y [seguro de vivienda en Miami-Dade](/es/homeowners-insurance-miami-dade-county-fl).',
          sources: FLOODRULE,
        },
      ],
      extra: [
        {
          type: 'callout',
          title: 'Fechas para recordar',
          text: '**Domingo 13 de diciembre, por la tarde y la noche:** posibles tormentas fuertes aisladas, sobre todo cerca del lago Okeechobee. **Lunes 14 de diciembre:** cierres de vías por el G20, incluidos los cierres del Florida’s Turnpike (consulte FL511). **De la noche del lunes al martes 15 de diciembre:** la línea principal de tormentas y lluvias intensas. **Miércoles 16 de diciembre:** más fresco y seco. **1 de enero de 2027:** el requisito de inundación de Citizens alcanza a todas las pólizas con viento al renovar. **7 de enero de 2027:** la junta de Citizens se reúne sobre las tarifas recomendadas para 2027. **19 de marzo de 2027:** próximo plazo del NFIP.',
        },
      ],
    },
    ru: {
      title:
        'Страховые новости Флориды, 13 декабря 2026 года: продление страхования от наводнений подписано; основная линия гроз теперь ожидается в ночь на вторник и во вторник; 62 000 клиентам Citizens всё ещё нужен полис от наводнений',
      metaTitle: 'Новости 13.12.2026: продление NFIP подписано | M&K',
      description:
        'Продление NFIP до 19 марта стало законом, основная линия гроз сместилась на ночь на вторник и вторник, а около 62 000 клиентам Citizens всё ещё нужен полис от наводнений.',
      ogAlt:
        'Правительственное здание с куполом рядом с подписанным документом и ручкой и домом с пунктирной линией воды, грозовая туча с молнией над пальмой и часами, а также мобильный дом рядом со щитом с волнами',
      intro:
        'Три обновления для домовладельцев, водителей и малого бизнеса Южной Флориды в это воскресенье. Каждая новость пересказана своими словами со ссылкой на первоисточник.',
      items: [
        {
          headline: 'Обновление: продление страхования от наводнений стало законом, NFIP действует до 19 марта 2027 года',
          summary:
            'Белый дом сообщает, что Президент подписал закон H.R. 1520 в **субботу, 12 декабря**: это временный закон о финансировании, который Конгресс окончательно одобрил в пятницу вечером. Он финансирует большинство федеральных ведомств до **19 марта 2027 года**, и поскольку срок Национальной программы страхования от наводнений (NFIP) привязан к этому же закону, право NFIP продавать и продлевать полисы теперь действует до той же даты. Подпись появилась на следующий день после срока 11:59 вечера 11 декабря, а в воскресенье утром страница FEMA о продлении программы всё ещё показывала сентябрьский текст.',
          why: 'Полисы NFIP снова можно оформлять и продлевать в обычном порядке. Если вы оформили или продлили полис от наводнений либо закрыли сделку по покупке дома 11 или 12 декабря, попросите агента подтвердить дату начала действия полиса. Помните, что у нового полиса от наводнений обычно 30-дневный период ожидания, а следующий срок — 19 марта. См. [о сроке NFIP](/ru/blog/nfip-reauthorization-deadline-december-2026) и [страхование от наводнений](/ru/flood-insurance-homestead-fl).',
          sources: NFIP,
        },
        {
          headline: 'Обновление: грозы придут позже, чем ожидалось; самая сильная линия теперь вероятнее всего в ночь на вторник и во вторник',
          summary:
            'В утреннем воскресном обзоре Национальная метеослужба в Майами отметила, что прогнозные модели сдвинулись **на более позднее время**. Отдельные сильные грозы всё ещё возможны сегодня ближе к вечеру и ночью, в основном у озера Окичоби, а понедельник ожидается тёплым (около 85–89 °F, то есть 29–32 °C) и в основном сухим. Главная угроза теперь — линия гроз, которая пройдёт с северо-запада на юго-восток **с поздней ночи понедельника и весь вторник**: возможны порывы ветра до 60 миль в час, мелкий град, отдельный торнадо и ливни, способные вызвать локальные подтопления, особенно в восточной половине региона, где земля всё ещё насыщена водой после ноября. Центр прогнозирования штормов NOAA держит **уровень риска 2 из 5 (слабый)** для части северной и центральной Флориды сегодня и для части Флориды в понедельник. На побережье до утра вторника действует высокий риск обратных течений на атлантических пляжах от Палм-Бич до Майами-Дейд, с 13:00 сегодня до 13:00 понедельника — предупреждение о высоком прибое для пляжей Палм-Бич и Бровард, а с сегодняшнего вечера до понедельника — штормовое предупреждение для атлантических вод у округа Палм-Бич.',
          why: 'Смещение сроков даёт вам понедельник на подготовку: прочистите водостоки и ливнёвки, уберите мебель с патио, паркуйтесь подальше от улиц, которые легко затапливает, и никогда не въезжайте в стоячую воду. Полисы домовладельцев и арендаторов не покрывают наводнения — для этого нужен отдельный полис, а ущерб автомобилю от воды обычно покрывается, только если у вас есть комплексное страхование (comprehensive); владельцам лодок стоит удвоить швартовы и проверить трюмные насосы. См. [страхование от наводнений](/ru/flood-insurance-homestead-fl), [автостраховка в Майами-Дейд](/ru/car-insurance-miami-dade-county-fl) и [страхование лодок](/ru/boat-insurance-florida).',
          sources: WEATHER,
        },
        {
          headline: 'Обновление: около 62 000 клиентов Citizens всё ещё должны оформить полис от наводнений, чтобы сохранить страховку в 2027 году',
          summary:
            'Ссылаясь на данные Citizens, бюро Herald/Times в Таллахасси сообщило 12 декабря, что около **62 000** клиентов Citizens не получат продление в следующем году, если не добавят страхование от наводнений, и примерно **32 000** из них — владельцы мобильных домов. По закону штата 2022 года последний этап вступает в силу **1 января 2027 года**: как указывает Citizens, новые и продлеваемые жилые полисы с покрытием от ветра должны сопровождаться полисом от наводнений независимо от стоимости дома и зоны затопления, а полисы владельцев квартир в кондоминиумах, полисы на имущество арендаторов и полисы без покрытия от ветра освобождены. Подтверждение нужно предоставить при продлении в 2027 году, а лимит по наводнению должен быть не ниже лимита на жильё в полисе Citizens или максимального лимита NFIP (до $250 000 на дом в основной программе). Защитники прав страхователей просят законодателей о новых исключениях, но, по данным статьи, признаков того, что Легислатура этим займётся, мало.',
          why: 'Если вы застрахованы в Citizens и у вас нет полиса от наводнений, займитесь этим задолго до даты продления: новый полис NFIP обычно начинает действовать через 30 дней, а Citizens требует декларационную страницу полиса от наводнений (или заявление с подтверждением оплаты) и подписанную форму-подтверждение о страховании от наводнений. Владельцам мобильных домов стоит в первую очередь проверить уведомление о продлении. См. [страхование от наводнений](/ru/flood-insurance-homestead-fl) и [страхование дома в Майами-Дейд](/ru/homeowners-insurance-miami-dade-county-fl).',
          sources: FLOODRULE,
        },
      ],
      extra: [
        {
          type: 'callout',
          title: 'Даты, которые стоит запомнить',
          text: '**Воскресенье, 13 декабря, вечер и ночь:** возможны отдельные сильные грозы, в основном у озера Окичоби. **Понедельник, 14 декабря:** перекрытия дорог из-за G20, включая закрытие Florida’s Turnpike (проверяйте FL511). **С поздней ночи понедельника до вторника, 15 декабря:** основная линия гроз и сильные ливни. **Среда, 16 декабря:** прохладнее и суше. **1 января 2027 года:** требование Citizens о полисе от наводнений распространяется на все полисы с покрытием от ветра при продлении. **7 января 2027 года:** совет Citizens обсуждает рекомендуемые тарифы на 2027 год. **19 марта 2027 года:** следующий срок NFIP.',
        },
      ],
    },
  },
};
