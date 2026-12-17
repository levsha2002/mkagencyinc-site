import type { NewsEdition, NewsSource } from '../types';

// Edition for Thursday, Dec. 17, 2026 (ET). Facts checked against linked sources.
// Items also logged in /workspace/articles/news_log.md.

const CPC_DISC: NewsSource = {
  name: 'NOAA Climate Prediction Center',
  date: '2026-12-17',
  url: 'https://www.cpc.ncep.noaa.gov/products/predictions/90day/fxus05.html',
  title: 'Prognostic Discussion for Long-Lead Seasonal Outlooks, 8:30 a.m. EST Thu Dec. 17, 2026',
};

const CPC_MAP: NewsSource = {
  name: 'NOAA Climate Prediction Center',
  date: '2026-12-17',
  url: 'https://www.cpc.ncep.noaa.gov/products/predictions/long_range/seasonal.php?lead=1',
  title: 'Seasonal Outlook maps, January–March 2027 (issued Dec. 17, 2026)',
};

const NWS_AFD: NewsSource = {
  name: 'National Weather Service Miami',
  date: '2026-12-17',
  url: 'https://forecast.weather.gov/product.php?site=MFL&issuedby=MFL&product=AFD&format=txt&version=1&glossary=0',
  title: 'Area Forecast Discussion, NWS Miami, 6:51 a.m. EST Thu Dec. 17, 2026',
};

const CMS_ALERT: NewsSource = {
  name: 'Centers for Medicare & Medicaid Services (HealthCare.gov)',
  date: '2026-12-15',
  url: 'https://content.govdelivery.com/accounts/USCMSHIM/bulletins/4367295',
  title: 'ALERT: Extension to Enroll Consumers in 2027 Coverage',
};

const HC_DATES: NewsSource = {
  name: 'HealthCare.gov',
  date: '2026-12-17',
  url: 'https://www.healthcare.gov/quick-guide/dates-and-deadlines/',
  title: 'Dates and deadlines for 2027 health insurance (page checked Dec. 17, 2026)',
};

const OUTLOOK = [CPC_DISC, CPC_MAP];
const WEATHER = [NWS_AFD];
const HEALTH = [CMS_ALERT, HC_DATES];

export const edition: NewsEdition = {
  slug: '2026-12-17-wet-winter-outlook-heavy-rain-today-health-coverage-dates',
  datePublished: '2026-12-17',
  translations: {
    en: {
      title:
        'Florida insurance news, Dec. 17, 2026: NOAA expects a wetter-than-normal winter for Florida; heavy rain today and rough surf through Friday; federal health enrollment dates confirmed',
      metaTitle: 'Insurance News Dec. 17, 2026: Wet Winter Outlook, Rain | M&K',
      description:
        'NOAA’s new outlook favors a wet January–March for Florida, heavy rain hits South Florida today, and CMS confirms the Dec. 22 and Jan. 31 health enrollment dates.',
      ogAlt:
        'A dark rain cloud over a house with a dashed water line and a calendar with three highlighted winter months, a beach with a red flag and waves, and a calendar page next to a document with a green medical cross',
      intro:
        'Three items for South Florida homeowners, drivers and small businesses this Thursday. Each one is summarized in our own words, with a link to the original source.',
      items: [
        {
          headline: 'NOAA’s new seasonal outlook: a wetter-than-normal January to March is very likely for Florida',
          summary:
            'NOAA’s Climate Prediction Center released its new long-range outlook this morning, and it leans heavily wet for Florida. With what forecasters describe as a **very strong El Niño** still in place (NOAA puts the chance it stays strong or very strong through March at more than 80%), the outlook says above-normal rain is very likely along the eastern Gulf Coast and most of the Atlantic Coast for **January–March 2027**; on the map, the Florida peninsula, including South Florida, falls in the **80% to 90%** probability band for above-normal precipitation. The wetter lean continues into spring with lower odds, and the next update is due **Jan. 21, 2027**. These are probabilities for the season as a whole, not a forecast of any particular storm.',
          why:
            'A rainy winter means more chances for flooded streets, yards and garages, and standard homeowners and renters policies do not cover rising floodwater. A new flood policy through the national program generally has a 30-day waiting period, and that program is authorized through March 19, 2027, so if you have been putting it off, now is the time to ask; also check your roof, gutters and drains before the season. See [flood insurance](/en/flood-insurance-homestead-fl) and [water backup vs. flood](/en/blog/water-backup-vs-flood-insurance-florida).',
          sources: OUTLOOK,
        },
        {
          headline: 'Update: 1 to 2 inches of rain today, locally 2 to 4 inches near the coast, and dangerous rip currents through Friday',
          summary:
            'Rain and isolated thunderstorms are expected across South Florida **through late this afternoon**. In its 6:51 a.m. discussion, the National Weather Service in Miami said a broad area of South Florida could pick up **1 to 2 inches**, with isolated to scattered spots getting **2 to 4 inches**, mostly along the east coast, where there is a low chance of flooding; rain should shift offshore tonight, with only on-and-off showers along the east coast on Friday. The **high rip current risk** for the Palm Beach, Broward and Miami-Dade beaches now runs **through Friday evening**, and a small craft advisory covers Atlantic waters until 7 p.m. Friday. The weekend looks dry and cooler, with Saturday night the coldest (mid 40s inland, mid 50s on the coast), and 80s are expected to return by the middle of next week.',
          why:
            'Avoid driving through standing water today; flood damage to a car is generally covered only if you carry comprehensive. Stay out of the surf where red flags fly, and keep checking boat lines and bilge pumps while the advisory is up. See [car insurance in Miami-Dade](/en/car-insurance-miami-dade-county-fl) and [boat insurance](/en/boat-insurance-florida).',
          sources: WEATHER,
        },
        {
          headline: 'Update: CMS confirms both health enrollment dates, Dec. 22 for Jan. 1 coverage and Jan. 31 for Feb. 1, and an automatic re-enrollment rule',
          summary:
            'A Dec. 15 alert from the Centers for Medicare & Medicaid Services to agents and brokers spells out the new HealthCare.gov dates: choose and enroll in a plan by **Dec. 22** (the system cutoff is 5 a.m. Eastern on Dec. 23) for coverage starting **Jan. 1, 2027**, or by **Jan. 31** (cutoff 5 a.m. Eastern on Feb. 1) for coverage starting **Feb. 1, 2027**. The same alert says people with 2026 marketplace coverage who do not actively pick a plan by Dec. 22 will be **automatically re-enrolled** with coverage starting Jan. 1. HealthCare.gov’s dates page still shows the older Jan. 15 timeline lower down, but its banner now says open enrollment ends Jan. 31, and coverage starts only after the first premium is paid.',
          why:
            'If you are self-employed, a 1099 worker or a small-business owner on a marketplace plan, do not just let it roll over: plans, doctor networks and deductibles can change from year to year, so log in and make an active choice by Dec. 22. Drivers: Florida’s required PIP pays only up to $10,000 for crash injuries, so health coverage still matters after an accident. See [Florida minimum car insurance](/en/blog/florida-minimum-car-insurance-requirements).',
          sources: HEALTH,
        },
      ],
      extra: [
        {
          type: 'callout',
          title: 'Dates to remember',
          text: '**Thursday, Dec. 17:** rain and isolated storms through late afternoon. **Friday, Dec. 18:** high rip current risk through the evening; small craft advisory until 7 p.m. **Saturday night, Dec. 19:** coldest night of the week. **Tuesday, Dec. 22:** last day to pick a HealthCare.gov plan for Jan. 1 coverage. **Dec. 30:** Citizens’ first 2027 policy-transfer packets. **Jan. 1, 2027:** Citizens’ flood insurance requirement applies to all wind policies at renewal. **Jan. 7, 2027:** Citizens board reviews recommended 2027 rates. **Jan. 21, 2027:** NOAA’s next seasonal outlook. **Jan. 31, 2027:** HealthCare.gov open enrollment ends (coverage from Feb. 1). **March 19, 2027:** next deadline for the national flood program.',
        },
      ],
    },
    es: {
      title:
        'Noticias de seguros en Florida, 17 de diciembre de 2026: NOAA prevé un invierno más lluvioso de lo normal en Florida; lluvia fuerte hoy y mar peligroso hasta el viernes; confirmadas las fechas de inscripción en seguro médico',
      metaTitle: 'Noticias 17 dic. 2026: invierno lluvioso y lluvia hoy | M&K',
      description:
        'NOAA prevé un enero-marzo lluvioso en Florida, hoy llueve fuerte en el sur de Florida y CMS confirma las fechas del 22 de diciembre y el 31 de enero.',
      ogAlt:
        'Una nube oscura de lluvia sobre una casa con una línea de agua punteada y un calendario con tres meses de invierno resaltados, una playa con bandera roja y olas, y una hoja de calendario junto a un documento con una cruz médica verde',
      intro:
        'Tres noticias para propietarios de vivienda, conductores y pequeños negocios del sur de Florida este jueves. Cada una está resumida con nuestras propias palabras y enlaza a la fuente original.',
      items: [
        {
          headline: 'Nuevo pronóstico estacional de NOAA: es muy probable un enero a marzo más lluvioso de lo normal en Florida',
          summary:
            'El Centro de Predicción Climática de NOAA publicó esta mañana su nuevo pronóstico de largo plazo, y para Florida apunta claramente a lluvia. Con lo que los pronosticadores describen como un **El Niño muy fuerte** todavía activo (NOAA calcula en más de un 80% la probabilidad de que siga siendo fuerte o muy fuerte hasta marzo), el pronóstico indica que es muy probable que llueva más de lo normal en la costa este del Golfo y en la mayor parte de la costa atlántica entre **enero y marzo de 2027**; en el mapa, la península de Florida, incluido el sur de Florida, está en la franja de **80% a 90%** de probabilidad de precipitación por encima de lo normal. La tendencia húmeda continúa en primavera con menor probabilidad, y la próxima actualización sale el **21 de enero de 2027**. Son probabilidades para toda la temporada, no el pronóstico de una tormenta en particular.',
          why:
            'Un invierno lluvioso trae más ocasiones de calles, patios y garajes inundados, y las pólizas estándar de vivienda y de inquilinos no cubren el agua de inundación que sube. Una póliza nueva del programa nacional de seguro contra inundaciones suele tener un período de espera de 30 días, y ese programa está autorizado hasta el 19 de marzo de 2027; si lo ha ido posponiendo, este es el momento de preguntar. Revise también el techo, las canaletas y los desagües antes de la temporada. Vea [seguro contra inundaciones](/es/flood-insurance-homestead-fl) y [reflujo de agua vs. inundación](/es/blog/water-backup-vs-flood-insurance-florida).',
          sources: OUTLOOK,
        },
        {
          headline: 'Actualización: de 1 a 2 pulgadas de lluvia hoy, hasta 2 a 4 pulgadas en puntos de la costa, y corrientes de resaca peligrosas hasta el viernes',
          summary:
            'Se esperan lluvia y tormentas aisladas en el sur de Florida **hasta el final de la tarde**. En su discusión de las 6:51 a.m., el Servicio Nacional de Meteorología en Miami indicó que una amplia zona del sur de Florida podría recibir de **1 a 2 pulgadas**, y puntos aislados o dispersos de **2 a 4 pulgadas**, sobre todo en la costa este, donde hay una baja probabilidad de inundaciones; esta noche la lluvia se iría mar adentro, y el viernes solo habría chubascos intermitentes en la costa este. El **riesgo alto de corrientes de resaca** en las playas de Palm Beach, Broward y Miami-Dade ahora se extiende **hasta el viernes por la noche**, y hay un aviso para embarcaciones pequeñas en aguas del Atlántico hasta las 7 p.m. del viernes. El fin de semana se ve seco y más fresco, con la noche del sábado como la más fría (mediados de los 40 °F tierra adentro y de los 50 °F en la costa), y se esperan de nuevo temperaturas de 80 °F a mediados de la próxima semana.',
          why:
            'Hoy no maneje por agua estancada: los daños por inundación a un auto normalmente se cubren solo si tiene cobertura amplia (comprehensive). No se meta al mar donde ondee la bandera roja y siga revisando las amarras y las bombas de achique de su bote mientras dure el aviso. Vea [seguro de auto en Miami-Dade](/es/car-insurance-miami-dade-county-fl) y [seguro de botes](/es/boat-insurance-florida).',
          sources: WEATHER,
        },
        {
          headline: 'Actualización: CMS confirma las dos fechas de inscripción, el 22 de diciembre para cobertura desde el 1 de enero y el 31 de enero para el 1 de febrero, y una regla de reinscripción automática',
          summary:
            'Un aviso del 15 de diciembre de los Centros de Servicios de Medicare y Medicaid (CMS) a agentes y corredores detalla las nuevas fechas de HealthCare.gov: hay que elegir e inscribirse en un plan a más tardar el **22 de diciembre** (el sistema cierra a las 5 a.m., hora del Este, del 23 de diciembre) para tener cobertura desde el **1 de enero de 2027**, o a más tardar el **31 de enero** (cierre a las 5 a.m., hora del Este, del 1 de febrero) para cobertura desde el **1 de febrero de 2027**. El mismo aviso dice que quienes tienen cobertura del mercado en 2026 y no eligen activamente un plan antes del 22 de diciembre serán **reinscritos automáticamente** con cobertura desde el 1 de enero. La página de fechas de HealthCare.gov todavía muestra más abajo el calendario anterior con el 15 de enero, pero su aviso superior ya dice que la inscripción abierta termina el 31 de enero, y la cobertura empieza solo después de pagar la primera prima.',
          why:
            'Si trabaja por cuenta propia, cobra con 1099 o tiene un pequeño negocio y usa un plan del mercado, no deje que se renueve solo: los planes, las redes de médicos y los deducibles pueden cambiar de un año a otro, así que entre y elija activamente antes del 22 de diciembre. Conductores: el PIP obligatorio en Florida paga solo hasta $10,000 por lesiones en un choque, así que el seguro médico sigue importando después de un accidente. Vea [seguro de auto mínimo en Florida](/es/blog/florida-minimum-car-insurance-requirements).',
          sources: HEALTH,
        },
      ],
      extra: [
        {
          type: 'callout',
          title: 'Fechas para recordar',
          text: '**Jueves 17 de diciembre:** lluvia y tormentas aisladas hasta el final de la tarde. **Viernes 18 de diciembre:** riesgo alto de corrientes de resaca hasta la noche; aviso para embarcaciones pequeñas hasta las 7 p.m. **Noche del sábado 19 de diciembre:** la noche más fría de la semana. **Martes 22 de diciembre:** último día para elegir un plan de HealthCare.gov con cobertura desde el 1 de enero. **30 de diciembre:** primeros paquetes de Citizens para la transferencia de pólizas de 2027. **1 de enero de 2027:** el requisito de seguro contra inundaciones de Citizens se aplica a todas las pólizas con cobertura de viento al renovar. **7 de enero de 2027:** la junta de Citizens revisa las tarifas recomendadas para 2027. **21 de enero de 2027:** próximo pronóstico estacional de NOAA. **31 de enero de 2027:** termina la inscripción abierta de HealthCare.gov (cobertura desde el 1 de febrero). **19 de marzo de 2027:** próximo plazo del programa nacional de seguro contra inundaciones.',
        },
      ],
    },
    ru: {
      title:
        'Страховые новости Флориды, 17 декабря 2026 года: NOAA ждёт во Флориде более дождливую зиму, чем обычно; сегодня сильный дождь, опасное море до пятницы; подтверждены сроки записи на медстраховку',
      metaTitle: 'Новости 17.12.2026: дождливая зима и ливень сегодня | M&K',
      description:
        'NOAA прогнозирует дождливые январь–март во Флориде, сегодня на юге Флориды сильный дождь, а CMS подтвердил сроки записи 22 декабря и 31 января.',
      ogAlt:
        'Тёмная дождевая туча над домом с пунктирной линией воды и календарь с тремя выделенными зимними месяцами, пляж с красным флагом и волнами, а также листок календаря рядом с документом с зелёным медицинским крестом',
      intro:
        'Три новости для владельцев домов, водителей и малого бизнеса на юге Флориды в этот четверг. Каждая пересказана своими словами со ссылкой на первоисточник.',
      items: [
        {
          headline: 'Новый сезонный прогноз NOAA: январь–март во Флориде, скорее всего, будут дождливее обычного',
          summary:
            'Центр климатических прогнозов NOAA сегодня утром опубликовал новый долгосрочный прогноз, и для Флориды он явно указывает на дожди. На фоне, как пишут синоптики, **очень сильного Эль-Ниньо** (по оценке NOAA, вероятность того, что он останется сильным или очень сильным до марта, превышает 80%) осадков выше нормы в **январе–марте 2027 года** очень вероятно ждать на восточном побережье Мексиканского залива и на большей части Атлантического побережья; на карте весь полуостров Флорида, включая юг штата, попадает в зону вероятности **80–90%** для осадков выше нормы. Весной тенденция к дождям сохраняется, хотя и с меньшей вероятностью, а следующее обновление выйдет **21 января 2027 года**. Это вероятности для сезона в целом, а не прогноз какой-то конкретной бури.',
          why:
            'Дождливая зима означает больше шансов на затопленные улицы, дворы и гаражи, а обычные полисы на дом и для арендаторов не покрывают поднявшуюся паводковую воду. У нового полиса от наводнений по национальной программе обычно есть период ожидания 30 дней, а сама программа продлена до 19 марта 2027 года, так что если вы откладывали этот вопрос, сейчас самое время его задать. Заодно проверьте крышу, водостоки и дренаж до начала сезона. См. [страхование от наводнений](/ru/flood-insurance-homestead-fl) и [обратный подпор канализации и наводнение](/ru/blog/water-backup-vs-flood-insurance-florida).',
          sources: OUTLOOK,
        },
        {
          headline: 'Обновление: сегодня 1–2 дюйма дождя, местами у побережья 2–4 дюйма, а опасные обратные течения — до пятницы',
          summary:
            'Дождь с отдельными грозами на юге Флориды, по прогнозу, продлится **до конца дня**. В обзоре за 6:51 утра Национальная метеослужба в Майами написала, что на большей части юга Флориды может выпасть **1–2 дюйма**, а в отдельных местах — **2–4 дюйма**, в основном на восточном побережье, где есть небольшая вероятность подтоплений; ночью дождь должен уйти в море, а в пятницу на восточном побережье ожидаются лишь кратковременные ливни. **Высокий риск обратных течений** на пляжах Палм-Бич, Брауарда и Майами-Дейда теперь действует **до вечера пятницы**, а предупреждение для малых судов в Атлантике — до 19:00 пятницы. Выходные обещают быть сухими и прохладными, самая холодная ночь — с субботы на воскресенье (около 45 °F в глубине полуострова и около 55 °F на побережье), а к середине следующей недели дневная температура снова поднимется выше 80 °F.',
          why:
            'Сегодня не въезжайте в стоячую воду: ущерб машине от наводнения обычно покрывается, только если у вас есть каско (comprehensive). Не заходите в море там, где висит красный флаг, и, пока действует предупреждение, продолжайте проверять швартовы и трюмные помпы лодки. См. [автострахование в Майами-Дейде](/ru/car-insurance-miami-dade-county-fl) и [страхование лодок](/ru/boat-insurance-florida).',
          sources: WEATHER,
        },
        {
          headline: 'Обновление: CMS подтвердил оба срока записи — 22 декабря для покрытия с 1 января и 31 января для покрытия с 1 февраля, а также правило автоматического продления',
          summary:
            'В уведомлении Центров услуг Medicare и Medicaid (CMS) для агентов и брокеров от 15 декабря новые сроки HealthCare.gov расписаны подробно: выбрать план и записаться нужно до **22 декабря** (система закрывается в 5:00 утра по восточному времени 23 декабря), чтобы покрытие началось **1 января 2027 года**, или до **31 января** (закрытие в 5:00 утра по восточному времени 1 февраля) для покрытия с **1 февраля 2027 года**. В том же уведомлении сказано, что тех, у кого есть покрытие через биржу в 2026 году и кто не выберет план сам до 22 декабря, **автоматически перезапишут** с покрытием с 1 января. На странице сроков HealthCare.gov ниже по-прежнему указан старый график с 15 января, но баннер вверху уже сообщает, что открытая запись заканчивается 31 января, а покрытие начинается только после оплаты первого взноса.',
          why:
            'Если вы работаете на себя, получаете доход по 1099 или владеете малым бизнесом и пользуетесь планом с биржи, не полагайтесь на автоматическое продление: планы, сети врачей и франшизы могут меняться из года в год, поэтому зайдите в аккаунт и сделайте выбор сами до 22 декабря. Водителям: обязательный во Флориде PIP покрывает травмы при аварии только до $10,000, так что медицинская страховка важна и после ДТП. См. [минимальная автостраховка во Флориде](/ru/blog/florida-minimum-car-insurance-requirements).',
          sources: HEALTH,
        },
      ],
      extra: [
        {
          type: 'callout',
          title: 'Даты, которые стоит запомнить',
          text: '**Четверг, 17 декабря:** дождь и отдельные грозы до конца дня. **Пятница, 18 декабря:** высокий риск обратных течений до вечера; предупреждение для малых судов до 19:00. **Ночь на воскресенье, 19–20 декабря:** самая холодная ночь недели. **Вторник, 22 декабря:** последний день, чтобы выбрать план на HealthCare.gov с покрытием с 1 января. **30 декабря:** первые пакеты Citizens о передаче полисов на 2027 год. **1 января 2027 года:** требование Citizens о полисе от наводнений распространяется на все полисы с покрытием от ветра при продлении. **7 января 2027 года:** совет Citizens обсуждает рекомендуемые тарифы на 2027 год. **21 января 2027 года:** следующий сезонный прогноз NOAA. **31 января 2027 года:** заканчивается открытая запись на HealthCare.gov (покрытие с 1 февраля). **19 марта 2027 года:** следующий срок национальной программы страхования от наводнений.',
        },
      ],
    },
  },
};
