import type { NewsEdition, NewsSource } from '../types';

// Edition for Thursday, Dec. 10, 2026 (ET). Facts checked against linked sources.
// Items also logged in /workspace/articles/news_log.md.

const ROLL_CALL: NewsSource = {
  name: 'Roll Call',
  date: '2026-12-10',
  url: 'https://www.rollcall.com/2026/12/10/shutdown-risk-ebbs-as-senate-turns-to-house-passed-funding-bill/',
  title: 'Shutdown risk ebbs as Senate turns to House-passed funding bill',
};

const HOUSE_TEXT: NewsSource = {
  name: 'U.S. House Committee on Appropriations',
  date: '2026-12-08',
  url: 'https://appropriations.house.gov/sites/evo-subsites/republicans-appropriations.house.gov/files/evo-media-document/bill-text-further-continuing-appropriations-legislative-branch-military-construction-and-veterans-affairs-and-extensions-act-2027.pdf',
  title: 'Bill text: Further Continuing Appropriations, Legislative Branch, Military Construction and Veterans Affairs, and Extensions Act, 2027 (sec. 101)',
};

const FEMA_REAUTH: NewsSource = {
  name: 'FEMA',
  date: '2026-09-28',
  url: 'https://www.fema.gov/flood-insurance/rules-legislation/congressional-reauthorization',
  title: 'Congressional Reauthorization for the National Flood Insurance Program',
};

const CITIZENS_PR: NewsSource = {
  name: 'Citizens Property Insurance Corporation',
  date: '2026-12-09',
  url: 'https://www.citizensfla.com/-/20261209-reforms-a-success.-citizens-at-lowest-policy-count-ever',
  title: 'Reforms a Success. Citizens at Lowest Policy Count Ever',
};

const IJ_CITIZENS: NewsSource = {
  name: 'Insurance Journal',
  date: '2026-12-10',
  url: 'https://www.insurancejournal.com/news/southeast/2026/12/10/895207.htm',
};

const NWS_AFD: NewsSource = {
  name: 'National Weather Service Miami',
  date: '2026-12-10',
  url: 'https://forecast.weather.gov/product.php?site=MFL&issuedby=MFL&product=AFD&format=txt&version=1&glossary=0',
  title: 'Area Forecast Discussion, NWS Miami, 5:41 a.m. EST Thu Dec. 10, 2026',
};

const CPC_ENSO: NewsSource = {
  name: 'NOAA Climate Prediction Center',
  date: '2026-12-10',
  url: 'https://www.cpc.ncep.noaa.gov/products/analysis_monitoring/enso_advisory/ensodisc.shtml',
  title: 'ENSO Diagnostic Discussion (El Niño Advisory), Dec. 10, 2026',
};

const CPC_OUTLOOK: NewsSource = {
  name: 'NOAA Climate Prediction Center',
  date: '2026-11-19',
  url: 'https://www.cpc.ncep.noaa.gov/products/predictions/long_range/fxus05.html',
  title: 'Prognostic Discussion for Long-Lead Seasonal Outlooks (Dec.–Feb. 2026–27)',
};

const NFIP = [ROLL_CALL, HOUSE_TEXT, FEMA_REAUTH];
const CITIZENS = [CITIZENS_PR, IJ_CITIZENS];
const WEATHER = [NWS_AFD];
const ENSO = [CPC_ENSO, CPC_OUTLOOK];

export const edition: NewsEdition = {
  slug: '2026-12-10-house-passes-flood-extension-citizens-interim-ceo-storms-el-nino',
  datePublished: '2026-12-10',
  translations: {
    en: {
      title:
        'Florida insurance news, Dec. 10, 2026: House passes a stopgap that would carry flood insurance to March 19; Citizens names an interim CEO; a front today and possible strong storms next week; El Niño near its peak',
      metaTitle: 'Insurance News Dec. 10, 2026: Flood Stopgap, Citizens CEO | M&K',
      description:
        'The House passes a stopgap that would extend the NFIP, Citizens names an interim CEO, a cold front today with possible strong storms Monday–Tuesday, and NOAA’s El Niño update.',
      ogAlt:
        'A domed government building with a calendar and a house with a dashed water line, an office building with a document and a seal, a dark storm cloud with lightning over a palm tree, and an ocean wave with a thermometer',
      intro:
        'Four items for South Florida homeowners, drivers and small businesses this Thursday. Each one is summarized in our own words, with a link to the original source.',
      items: [
        {
          headline: 'Update: House passes a stopgap that would carry flood insurance to March 19; Senate vote may not come until Friday',
          summary:
            'The House voted **344–74** on Wednesday, Dec. 9, for a bill that keeps most of the federal government funded through **March 19, 2027**. Section 101 of the House text moves the end date of the September stopgap law to March 19, and the National Flood Insurance Program’s authority is tied to that same date, so the program would be extended too once the bill becomes law. In the Senate, a broader year-end package failed a procedural vote 45–50 on Wednesday, and Majority Leader John Thune then set up action on the House bill; Roll Call reports that a key vote could come Friday and that final passage could slip into the weekend unless all senators agree to speed things up. FEMA’s page still lists the deadline as **11:59 p.m. on Friday, Dec. 11**.',
          why: 'A short lapse over the weekend is possible even if the bill passes, so do not wait: if you are closing on a home that needs an NFIP policy, or your NFIP policy is up for renewal, finish the application and payment before Friday night. FEMA says it can still pay valid claims during a lapse, but it stops selling and renewing policies. See [the NFIP and the Dec. 11 date](/en/blog/nfip-reauthorization-deadline-december-2026) and [flood insurance](/en/flood-insurance-homestead-fl).',
          sources: NFIP,
        },
        {
          headline: 'Citizens names Jeremy Pope interim CEO; the board takes up 2027 rate recommendations on Jan. 7',
          summary:
            'At its Dec. 9 meeting, Citizens Property Insurance Corp.’s Board of Governors appointed Chief Administrative Officer **Jeremy Pope** as interim president, CEO and executive director, starting when Tim Cerio leaves on **Jan. 8, 2027**; a permanent successor must be confirmed by the Florida Senate. Citizens says it now insures roughly **195,000** policies, its lowest count ever, and that policyholders should see no change in coverage, claims handling or customer service during the transition. The board is scheduled to meet on **Jan. 7, 2027**, to adopt 2027 rate recommendations, which the Office of Insurance Regulation must also review. Insurance Journal reports the board also approved, without discussion, the change to its plan of operation for commercial clearinghouses, which now goes to the Financial Services Commission.',
          why: 'If you have a Citizens policy, nothing changes today: keep paying on time and report claims as usual. Watch for the board’s rate recommendations in January, and if you own a commercial property insured with Citizens, read any private-market offer you receive carefully. See [homeowners insurance in Miami-Dade](/en/homeowners-insurance-miami-dade-county-fl) and [commercial insurance](/en/commercial-insurance-florida-city).',
          sources: CITIZENS,
        },
        {
          headline: 'Update: cold front this afternoon, a chilly Saturday morning, then possible strong storms and local flooding Monday–Tuesday',
          summary:
            'The National Weather Service in Miami expects a cold front to cross South Florida late this afternoon into the evening with scattered showers, followed by gusty northwest winds through Friday afternoon and hazardous conditions on local waters tonight and Friday. Friday highs should only reach the mid to upper 60s in most areas, and the coldest morning is Saturday, with lows in the mid to upper 40s near Lake Okeechobee and in the 50s elsewhere. Forecasters then see a more active pattern: showers and storms on Sunday and a chance of **strong to isolated severe storms on Monday and Tuesday (Dec. 14–15)**, though timing is still uncertain. They also flag heavy rain with repeated downpours, noting that some areas, especially the east coast metro, are still saturated from November and could see localized flooding.',
          why: 'Before Sunday, clear gutters and yard drains, tie down or bring in patio furniture, and know where you can park away from streets that flood; boat owners should check lines before tonight’s winds. Standard home and renters policies exclude flood, and flood damage to a car is generally covered only under comprehensive. See [flood insurance](/en/flood-insurance-homestead-fl) and [car insurance in Miami-Dade](/en/car-insurance-miami-dade-county-fl).',
          sources: WEATHER,
        },
        {
          headline: 'Update: NOAA says a strong to very strong El Niño should last through winter and peak in the next month or two',
          summary:
            'In its monthly update on Thursday, Dec. 10, NOAA’s Climate Prediction Center kept its El Niño Advisory and said a strong-to-very strong El Niño is likely through January–March 2027 (a chance above 81%), before weakening in the spring. The key Niño-3.4 index stood at +2.3°C in November, and the center expects the event to peak within the next month or two; the odds of a historic event (+2.5°C or more) have dropped to about 1 in 4. CPC’s seasonal outlook issued Nov. 19 already gave Florida a greater than 70% chance of above-normal rainfall for December through February. The next update is due Jan. 14, 2027.',
          why: 'A wetter winter means more chances for roof leaks, overflowing drains and street flooding. Check your roof and gutters now, and remember that home policies exclude flood while water backup from drains is usually a separate option. See [water backup vs. flood insurance](/en/blog/water-backup-vs-flood-insurance-florida) and [homeowners insurance in Miami-Dade](/en/homeowners-insurance-miami-dade-county-fl).',
          sources: ENSO,
        },
      ],
      extra: [
        {
          type: 'callout',
          title: 'Dates to remember',
          text: '**Thursday, Dec. 10:** cold front late afternoon and evening; windy tonight. **Friday, Dec. 11, 11:59 p.m.:** NFIP authority runs out unless a new law is signed. **Saturday, Dec. 12:** coldest morning. **Monday–Tuesday, Dec. 14–15:** possible strong storms and heavy rain, plus G20 road closures (check FL511). **Jan. 7, 2027:** Citizens board meeting on 2027 rates. **Jan. 8, 2027:** Citizens’ interim CEO takes over.',
        },
      ],
    },
    es: {
      title:
        'Noticias de seguros en Florida, 10 de diciembre de 2026: la Cámara aprueba una prórroga que llevaría el seguro de inundación hasta el 19 de marzo; Citizens nombra un CEO interino; frente frío hoy y posibles tormentas fuertes la próxima semana; El Niño cerca de su máximo',
      metaTitle: 'Noticias 10 dic. 2026: prórroga del NFIP, CEO de Citizens | M&K',
      description:
        'La Cámara aprueba una prórroga que extendería el NFIP, Citizens nombra un CEO interino, frente frío hoy con posibles tormentas fuertes lunes y martes, y la actualización de El Niño.',
      ogAlt:
        'Un edificio de gobierno con cúpula junto a un calendario y una casa con una línea de agua punteada, un edificio de oficinas con un documento y un sello, una nube de tormenta con rayo sobre una palmera y una ola con un termómetro',
      intro:
        'Cuatro noticias de este jueves para propietarios de vivienda, conductores y pequeños negocios del sur de Florida. Cada una está resumida con nuestras propias palabras y enlazada a la fuente original.',
      items: [
        {
          headline: 'Actualización: la Cámara aprueba una prórroga que llevaría el seguro de inundación hasta el 19 de marzo; el voto del Senado podría esperar al viernes',
          summary:
            'La Cámara de Representantes aprobó el miércoles 9 de diciembre, por **344 votos contra 74**, un proyecto que mantiene financiada la mayor parte del gobierno federal hasta el **19 de marzo de 2027**. La sección 101 del texto traslada a esa fecha el vencimiento de la ley provisional de septiembre, y la autoridad del Programa Nacional de Seguro contra Inundaciones (NFIP) está ligada a esa misma fecha, así que el programa también quedaría prorrogado cuando el proyecto se convierta en ley. En el Senado, un paquete más amplio de fin de año no superó una votación de procedimiento (45 a 50) el miércoles, y el líder de la mayoría, John Thune, preparó entonces el trámite del proyecto de la Cámara; según Roll Call, una votación clave podría llegar el viernes y la aprobación final podría pasar al fin de semana si no hay acuerdo unánime para acelerarla. La página de FEMA sigue indicando como plazo las **11:59 p.m. del viernes 11 de diciembre**.',
          why: 'Aunque el proyecto se apruebe, puede haber una breve interrupción durante el fin de semana, así que no espere: si va a cerrar la compra de una casa que necesita una póliza del NFIP, o si su póliza del NFIP está por renovarse, complete la solicitud y el pago antes del viernes por la noche. FEMA dice que durante una interrupción puede seguir pagando reclamos válidos, pero deja de vender y renovar pólizas. Vea [el NFIP y la fecha del 11 de diciembre](/es/blog/nfip-reauthorization-deadline-december-2026) y [seguro de inundación](/es/flood-insurance-homestead-fl).',
          sources: NFIP,
        },
        {
          headline: 'Citizens nombra a Jeremy Pope CEO interino; la junta verá las recomendaciones de tarifas para 2027 el 7 de enero',
          summary:
            'En su reunión del 9 de diciembre, la Junta de Gobernadores de Citizens Property Insurance Corp. nombró a su director administrativo, **Jeremy Pope**, presidente, CEO y director ejecutivo interino a partir de la salida de Tim Cerio el **8 de enero de 2027**; el sucesor permanente debe ser confirmado por el Senado de Florida. Citizens dice que hoy asegura unas **195.000** pólizas, su cifra más baja de la historia, y que los asegurados no deberían notar cambios en la cobertura, la atención de reclamos ni el servicio al cliente durante la transición. La junta tiene previsto reunirse el **7 de enero de 2027** para adoptar las recomendaciones de tarifas para 2027, que también debe revisar la Oficina de Regulación de Seguros (OIR). Según Insurance Journal, la junta además aprobó sin debate el cambio a su plan de operación para los centros de intercambio (clearinghouses) comerciales, que ahora pasa a la Comisión de Servicios Financieros.',
          why: 'Si tiene una póliza de Citizens, hoy no cambia nada: siga pagando a tiempo y reporte sus reclamos como siempre. Esté atento a las recomendaciones de tarifas de enero y, si tiene una propiedad comercial asegurada con Citizens, lea con cuidado cualquier oferta del mercado privado que reciba. Vea [seguro de vivienda en Miami-Dade](/es/homeowners-insurance-miami-dade-county-fl) y [seguro comercial](/es/commercial-insurance-florida-city).',
          sources: CITIZENS,
        },
        {
          headline: 'Actualización: frente frío esta tarde, sábado por la mañana fresco y posibles tormentas fuertes con inundaciones locales el lunes y martes',
          summary:
            'El Servicio Nacional de Meteorología en Miami espera que un frente frío cruce el sur de Florida desde la tarde hasta la noche de hoy con chubascos dispersos, seguido de vientos racheados del noroeste hasta el viernes por la tarde y condiciones peligrosas en aguas locales esta noche y el viernes. Las máximas del viernes apenas llegarían a los 65–69 °F en casi toda la región, y la mañana más fría será la del sábado, con mínimas de 45 a 49 °F cerca del lago Okeechobee y en los 50 °F en el resto. Después, los meteorólogos prevén un patrón más activo: chubascos y tormentas el domingo y la posibilidad de **tormentas fuertes, alguna severa aislada, el lunes y martes (14 y 15 de diciembre)**, aunque el momento exacto sigue siendo incierto. También advierten de lluvias intensas y repetidas sobre las mismas zonas, y señalan que algunas áreas, sobre todo el área metropolitana de la costa este, siguen saturadas desde noviembre y podrían tener inundaciones localizadas.',
          why: 'Antes del domingo, limpie canaletas y desagües del patio, amarre o guarde los muebles de exterior y piense dónde puede estacionar lejos de calles que se inundan; si tiene bote, revise las amarras antes del viento de esta noche. Las pólizas de vivienda y de inquilino excluyen la inundación, y el daño por agua a un auto por lo general solo lo cubre la cobertura integral (comprehensive). Vea [seguro de inundación](/es/flood-insurance-homestead-fl) y [seguro de auto en Miami-Dade](/es/car-insurance-miami-dade-county-fl).',
          sources: WEATHER,
        },
        {
          headline: 'Actualización: NOAA prevé que un El Niño fuerte o muy fuerte dure todo el invierno y alcance su máximo en uno o dos meses',
          summary:
            'En su actualización mensual del jueves 10 de diciembre, el Centro de Predicción Climática (CPC) de NOAA mantuvo su aviso de El Niño y dijo que es probable un El Niño de fuerte a muy fuerte hasta enero–marzo de 2027 (con una probabilidad superior al 81%), antes de debilitarse en la primavera. El índice clave Niño-3.4 se ubicó en +2,3 °C en noviembre, y el centro espera que el fenómeno alcance su máximo en el próximo mes o dos; la probabilidad de un evento histórico (+2,5 °C o más) bajó a cerca de 1 en 4. La perspectiva estacional del CPC publicada el 19 de noviembre ya daba a Florida más de un 70% de probabilidad de lluvias por encima de lo normal entre diciembre y febrero. La próxima actualización será el 14 de enero de 2027.',
          why: 'Un invierno más lluvioso significa más riesgo de goteras, desagües desbordados y calles inundadas. Revise ahora el techo y las canaletas, y recuerde que las pólizas de vivienda excluyen la inundación, mientras que el retroceso de agua por desagües suele ser una cobertura opcional aparte. Vea [retroceso de agua vs. seguro de inundación](/es/blog/water-backup-vs-flood-insurance-florida) y [seguro de vivienda en Miami-Dade](/es/homeowners-insurance-miami-dade-county-fl).',
          sources: ENSO,
        },
      ],
      extra: [
        {
          type: 'callout',
          title: 'Fechas para recordar',
          text: '**Jueves 10 de diciembre:** frente frío al final de la tarde y por la noche; viento esta noche. **Viernes 11 de diciembre, 11:59 p.m.:** vence la autoridad del NFIP si no se firma una nueva ley. **Sábado 12 de diciembre:** la mañana más fría. **Lunes 14 y martes 15:** posibles tormentas fuertes y lluvias intensas, además de cierres por el G20 (consulte FL511). **7 de enero de 2027:** reunión de la junta de Citizens sobre tarifas 2027. **8 de enero de 2027:** asume el CEO interino de Citizens.',
        },
      ],
    },
    ru: {
      title:
        'Страховые новости Флориды, 10 декабря 2026 года: Палата представителей приняла временный закон, который продлил бы страхование от наводнений до 19 марта; у Citizens временный CEO; сегодня холодный фронт, на следующей неделе возможны сильные грозы; Эль-Ниньо близок к пику',
      metaTitle: 'Новости 10 дек. 2026: продление NFIP, новый CEO Citizens | M&K',
      description:
        'Палата представителей приняла временный закон с продлением NFIP, Citizens назначила временного CEO, сегодня холодный фронт, в понедельник–вторник возможны сильные грозы, обновление по Эль-Ниньо.',
      ogAlt:
        'Здание с куполом рядом с календарём и домом с пунктирной линией воды, офисное здание с документом и печатью, грозовая туча с молнией над пальмой, морская волна с термометром',
      intro:
        'Четыре новости этого четверга для владельцев жилья, водителей и малого бизнеса Южной Флориды. Каждая пересказана своими словами, со ссылкой на первоисточник.',
      items: [
        {
          headline: 'Обновление: Палата представителей приняла временный закон, который продлил бы страхование от наводнений до 19 марта; Сенат может проголосовать только в пятницу',
          summary:
            'В среду, 9 декабря, Палата представителей **344 голосами против 74** приняла законопроект, который сохраняет финансирование большей части федерального правительства до **19 марта 2027 года**. Раздел 101 переносит на эту дату срок окончания сентябрьского временного закона, а полномочия Национальной программы страхования от наводнений (NFIP) привязаны к той же дате, поэтому после вступления закона в силу программа тоже будет продлена. В Сенате более широкий итоговый пакет в среду не прошёл процедурное голосование (45 против 50), после чего лидер большинства Джон Тьюн запустил процедуру по законопроекту Палаты; по данным Roll Call, ключевое голосование может пройти в пятницу, а окончательное принятие — затянуться на выходные, если все сенаторы не согласятся ускорить процесс. На странице FEMA крайним сроком по-прежнему указано **23:59 пятницы, 11 декабря**.',
          why: 'Даже если закон примут, на выходных возможен короткий перерыв в работе программы, поэтому не откладывайте: если вы покупаете дом, для которого нужен полис NFIP, или ваш полис NFIP скоро продлевается, завершите заявку и оплату до вечера пятницы. По словам FEMA, во время перерыва обоснованные претензии по-прежнему оплачиваются, но продажа и продление полисов останавливаются. Подробнее — [NFIP и срок 11 декабря](/ru/blog/nfip-reauthorization-deadline-december-2026) и [страхование от наводнений](/ru/flood-insurance-homestead-fl).',
          sources: NFIP,
        },
        {
          headline: 'Citizens назначила Джереми Поупа временным CEO; 7 января совет рассмотрит тарифные рекомендации на 2027 год',
          summary:
            'На заседании 9 декабря Совет управляющих Citizens Property Insurance Corp. назначил главного административного директора **Джереми Поупа** временным президентом, CEO и исполнительным директором — с момента ухода Тима Серио **8 января 2027 года**; постоянного руководителя должен утвердить Сенат Флориды. По данным Citizens, сейчас у компании около **195 000** полисов — самый низкий показатель за всю историю, а у страхователей не должно быть никаких изменений в покрытии, урегулировании претензий и обслуживании на время смены руководства. Совет планирует собраться **7 января 2027 года**, чтобы принять тарифные рекомендации на 2027 год, которые также должен рассмотреть Офис регулирования страхования (OIR). Как пишет Insurance Journal, совет также без обсуждения одобрил изменение плана работы для коммерческих клиринговых центров, которое теперь передано в Комиссию по финансовым услугам.',
          why: 'Если у вас полис Citizens, сегодня ничего не меняется: платите вовремя и сообщайте о претензиях как обычно. Следите за тарифными рекомендациями в январе, а если у вас коммерческая недвижимость, застрахованная в Citizens, внимательно читайте любые предложения частного рынка. Подробнее — [страхование жилья в Майами-Дейд](/ru/homeowners-insurance-miami-dade-county-fl) и [коммерческое страхование](/ru/commercial-insurance-florida-city).',
          sources: CITIZENS,
        },
        {
          headline: 'Обновление: сегодня холодный фронт, в субботу прохладное утро, а в понедельник–вторник возможны сильные грозы и локальные подтопления',
          summary:
            'Национальная метеослужба в Майами ожидает, что холодный фронт пройдёт через Южную Флориду ближе к вечеру с отдельными ливнями, после чего до второй половины пятницы будет порывистый северо-западный ветер, а сегодня ночью и в пятницу — опасные условия на воде. В пятницу в большинстве районов будет лишь 65–69 °F (около 18–21 °C), а самым холодным станет утро субботы: 45–49 °F (7–9 °C) у озера Окичоби и около 50–59 °F (10–15 °C) в остальных районах. Затем синоптики ждут более активной погоды: ливни и грозы в воскресенье и вероятность **сильных, местами опасных гроз в понедельник и вторник (14–15 декабря)**, хотя точное время пока неясно. Они также предупреждают о сильных ливнях, которые могут несколько раз пройти над одними и теми же районами, и отмечают, что часть территории, особенно агломерация восточного побережья, всё ещё переувлажнена после ноября, так что возможны локальные подтопления.',
          why: 'До воскресенья прочистите водостоки и дренаж во дворе, закрепите или уберите садовую мебель и заранее решите, где можно поставить машину подальше от улиц, которые затапливает; владельцам лодок стоит проверить швартовы до сегодняшнего ветра. Стандартные полисы для жилья и арендаторов не покрывают наводнение, а ущерб автомобилю от воды обычно покрывает только комплексное страхование (comprehensive). Подробнее — [страхование от наводнений](/ru/flood-insurance-homestead-fl) и [автострахование в Майами-Дейд](/ru/car-insurance-miami-dade-county-fl).',
          sources: WEATHER,
        },
        {
          headline: 'Обновление: NOAA ожидает, что сильное или очень сильное Эль-Ниньо продержится всю зиму и достигнет пика через месяц-два',
          summary:
            'В ежемесячном обновлении в четверг, 10 декабря, Центр климатических прогнозов (CPC) NOAA сохранил предупреждение об Эль-Ниньо и сообщил, что сильное или очень сильное Эль-Ниньо, вероятно, сохранится до января–марта 2027 года (вероятность выше 81%), а весной начнёт ослабевать. Ключевой индекс Niño-3.4 в ноябре составил +2,3 °C, и центр ожидает пика в ближайшие один-два месяца; шансы на событие исторического масштаба (+2,5 °C и выше) снизились примерно до 1 из 4. Сезонный прогноз CPC от 19 ноября уже давал Флориде более 70% вероятности осадков выше нормы с декабря по февраль. Следующее обновление — 14 января 2027 года.',
          why: 'Более дождливая зима — это больше риска протечек крыши, переполненных стоков и затопленных улиц. Проверьте крышу и водостоки уже сейчас и помните: полисы для жилья не покрывают наводнение, а обратный ток воды из канализации обычно оформляется отдельной опцией. Подробнее — [обратный ток воды и страхование от наводнений](/ru/blog/water-backup-vs-flood-insurance-florida) и [страхование жилья в Майами-Дейд](/ru/homeowners-insurance-miami-dade-county-fl).',
          sources: ENSO,
        },
      ],
      extra: [
        {
          type: 'callout',
          title: 'Даты, которые стоит запомнить',
          text: '**Четверг, 10 декабря:** холодный фронт ближе к вечеру, ночью ветрено. **Пятница, 11 декабря, 23:59:** истекают полномочия NFIP, если не подписан новый закон. **Суббота, 12 декабря:** самое холодное утро. **Понедельник–вторник, 14–15 декабря:** возможны сильные грозы и ливни, а также перекрытия дорог из-за G20 (проверяйте FL511). **7 января 2027 года:** заседание совета Citizens по тарифам на 2027 год. **8 января 2027 года:** к работе приступает временный CEO Citizens.',
        },
      ],
    },
  },
};
