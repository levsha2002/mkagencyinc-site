import type { NewsEdition, NewsSource } from '../types';

// Edition for Friday, Dec. 11, 2026 (ET). Facts checked against linked sources.
// Items also logged in /workspace/articles/news_log.md.

const SENATE_FLOOR: NewsSource = {
  name: 'U.S. Senate Press Gallery',
  date: '2026-12-11',
  url: 'https://www.dailypress.senate.gov/',
  title: 'Senate Floor Activity, Friday, Dec. 11, 2026',
};

const NYT_CR: NewsSource = {
  name: 'The New York Times (via West Hawaii Today)',
  date: '2026-12-11',
  url: 'https://www.westhawaiitoday.com/2026/12/11/nation-world-news/shutdown-threat-dims-as-senate-plans-vote-on-stopgap-spending-bill/',
  title: 'Shutdown threat dims as Senate plans vote on stopgap spending bill',
};

const FEMA_REAUTH: NewsSource = {
  name: 'FEMA',
  date: '2026-09-28',
  url: 'https://www.fema.gov/flood-insurance/rules-legislation/congressional-reauthorization',
  title: 'Congressional Reauthorization for the National Flood Insurance Program',
};

const NWS_AFD: NewsSource = {
  name: 'National Weather Service Miami',
  date: '2026-12-11',
  url: 'https://forecast.weather.gov/product.php?site=MFL&issuedby=MFL&product=AFD&format=txt&version=1&glossary=0',
  title: 'Area Forecast Discussion, NWS Miami, 6:19 a.m. EST Fri Dec. 11, 2026',
};

const SPC_DAY3: NewsSource = {
  name: 'NOAA Storm Prediction Center',
  date: '2026-12-11',
  url: 'https://www.spc.noaa.gov/products/outlook/day3otlk.html',
  title: 'Day 3 Convective Outlook, issued 1:52 a.m. CST Dec. 11, 2026 (valid Sunday, Dec. 13)',
};

const NSF_SUMMIT: NewsSource = {
  name: 'News Service of Florida (via ClickOrlando)',
  date: '2026-12-10',
  url: 'https://www.clickorlando.com/news/2026/12/10/florida-insurance-officials-push-to-maintain-reforms/',
  title: 'Florida insurance officials push to maintain reforms',
};

const FOX13_SUMMIT: NewsSource = {
  name: 'FOX 13 Tampa Bay',
  date: '2026-12-11',
  url: 'https://www.fox13news.com/news/more-florida-property-insurance-rate-cuts-could-arrive-january',
};

const NFIP = [SENATE_FLOOR, NYT_CR, FEMA_REAUTH];
const WEATHER = [NWS_AFD, SPC_DAY3];
const REFORMS = [NSF_SUMMIT, FOX13_SUMMIT];

export const edition: NewsEdition = {
  slug: '2026-12-11-flood-deadline-senate-vote-weekend-severe-storms-claim-rules',
  datePublished: '2026-12-11',
  translations: {
    en: {
      title:
        'Florida insurance news, Dec. 11, 2026: the Senate votes today on the stopgap that would extend flood insurance; severe storms possible Sunday to Tuesday; state leaders defend the insurance reforms',
      metaTitle: 'Insurance News Dec. 11, 2026: Flood Deadline Vote, Storms | M&K',
      description:
        'The Senate votes today on the stopgap that would carry the NFIP to March 19, severe storms are possible Sunday to Tuesday, and state leaders defend Florida’s claim reforms.',
      ogAlt:
        'A domed government building with a clock near midnight and a house with a dashed water line, a storm cloud with lightning and rain over a house and a palm tree, and a clipboard with checkmarks next to a camera and a calendar',
      intro:
        'Three items for South Florida homeowners, drivers and small businesses this Friday. Each one is summarized in our own words, with a link to the original source.',
      items: [
        {
          headline: 'Update: the Senate votes today on the House stopgap that would carry flood insurance to March 19',
          summary:
            'After a broader year-end package stalled, Senate Majority Leader John Thune said Thursday that the Senate would take up the stopgap the House passed **344–74** on Dec. 9, and The New York Times reports that Senate Democrats signaled support. The Senate’s schedule for Friday sets a procedural (cloture) vote on the House bill for **11:45 a.m. ET**, with more roll-call votes possible during the day. The bill funds most of the federal government through **March 19, 2027**, and because the National Flood Insurance Program’s authority is tied to that same end date, the program would be extended too once the bill clears the Senate and is signed by the President. Until that happens, FEMA’s page still lists the deadline as **11:59 p.m. tonight, Friday, Dec. 11**.',
          why: 'If the bill is not signed by midnight, a short lapse is possible: FEMA says it would still pay valid claims, but it would stop selling and renewing NFIP policies until Congress acts. If you are closing on a home that needs an NFIP policy, or your NFIP renewal is due, finish the application and payment today. See [the NFIP and the Dec. 11 date](/en/blog/nfip-reauthorization-deadline-december-2026) and [flood insurance](/en/flood-insurance-homestead-fl).',
          sources: NFIP,
        },
        {
          headline: 'Update: a chilly night, then a growing risk of severe storms and local flooding from Sunday through Tuesday',
          summary:
            'The National Weather Service in Miami said Friday morning that the threat of severe weather is increasing from **Sunday afternoon into Tuesday**, with damaging wind gusts, small hail and an isolated tornado or two possible. Sunday’s strongest storms are most likely around Lake Okeechobee and Southwest Florida, while on Monday and Tuesday a line of storms ahead of a cold front could move in from the Gulf; NOAA’s Storm Prediction Center has a **Level 2 of 5 (slight) risk** of severe storms for parts of the Florida Peninsula on Sunday. Forecasters also warn of heavy downpours hitting the same places more than once, especially along the east coast, where the ground is still saturated, and all of South Florida is in a marginal risk of excessive rainfall for Monday and Monday night. Before that, tonight should be the coldest of the stretch, with lows in the mid-to-upper 50s in the east coast metro area and lower 50s at most inland spots, and Atlantic seas of 7 to 10 feet today.',
          why: 'Use dry Saturday to clear gutters and storm drains, bring in or tie down patio furniture, charge phones and take date-stamped photos of your home and car. Standard homeowners and renters policies exclude flood, which needs a separate policy, and flood damage to a car is generally covered only if you carry comprehensive. See [flood insurance](/en/flood-insurance-homestead-fl) and [car insurance in Miami-Dade](/en/car-insurance-miami-dade-county-fl).',
          sources: WEATHER,
        },
        {
          headline: 'State leaders urge Florida to keep its 2022–2023 insurance claim and litigation reforms',
          summary:
            'At the Florida Chamber of Commerce’s annual Insurance Summit in Orlando on Thursday, Dec. 10, Chief Financial Officer Blaise Ingoglia said there is still more work to do but pledged to “hold the line on tort reform.” Outgoing Citizens Property Insurance CEO Tim Cerio also urged the industry to defend the changes and said Citizens’ litigation is down about 85% from last year. The reforms the News Service of Florida recapped include ending automatic attorney-fee awards for policyholders who sue property insurers, cutting the time to report a new or reopened property claim from two years to one, and giving most insurers 60 days instead of 90 to pay or deny a claim. Both spoke ahead of the 2027 legislative session.',
          why: 'These rules apply to any damage from next week’s storms: report a claim promptly (the one-year limit for new claims applies), keep photos and receipts, and remember that on newer policies you cannot sign your claim benefits over to a contractor. See [the claim timeline in Florida](/en/blog/hurricane-claim-timeline-florida) and [homeowners insurance in Miami-Dade](/en/homeowners-insurance-miami-dade-county-fl).',
          sources: REFORMS,
        },
      ],
      extra: [
        {
          type: 'callout',
          title: 'Dates to remember',
          text: '**Friday, Dec. 11, 11:45 a.m.:** Senate procedural vote on the House stopgap. **Friday, Dec. 11, 11:59 p.m.:** NFIP authority expires unless a new law is signed. **Saturday, Dec. 12:** chilly morning, dry day. **Sunday, Dec. 13:** storms possible from the afternoon. **Monday–Tuesday, Dec. 14–15:** possible strong storms and heavy rain, plus G20 road closures (check FL511). **Jan. 7, 2027:** Citizens board meets on 2027 rate recommendations.',
        },
      ],
    },
    es: {
      title:
        'Noticias de seguros en Florida, 11 de diciembre de 2026: el Senado vota hoy la prórroga que extendería el seguro de inundación; posibles tormentas fuertes de domingo a martes; líderes estatales defienden las reformas de seguros',
      metaTitle: 'Noticias 11 dic. 2026: voto sobre el NFIP y tormentas | M&K',
      description:
        'El Senado vota hoy la prórroga que llevaría el NFIP al 19 de marzo, hay riesgo de tormentas fuertes de domingo a martes y líderes estatales defienden las reformas de reclamos.',
      ogAlt:
        'Un edificio de gobierno con cúpula junto a un reloj cerca de la medianoche y una casa con una línea de agua punteada, una nube de tormenta con un rayo y lluvia sobre una casa y una palmera, y un portapapeles con marcas de verificación junto a una cámara y un calendario',
      intro:
        'Tres noticias para propietarios, conductores y pequeños negocios del sur de Florida este viernes. Cada una está resumida con nuestras propias palabras, con enlace a la fuente original.',
      items: [
        {
          headline: 'Actualización: el Senado vota hoy la prórroga de la Cámara que extendería el seguro de inundación hasta el 19 de marzo',
          summary:
            'Después de que se estancara un paquete más amplio de fin de año, el líder de la mayoría del Senado, John Thune, dijo el jueves que el Senado tomaría la prórroga que la Cámara aprobó por **344 a 74** el 9 de diciembre, y The New York Times informa que los demócratas del Senado señalaron su apoyo. La agenda del Senado para el viernes fija una votación de procedimiento (cloture) sobre el proyecto de la Cámara a las **11:45 a.m. (hora del Este)**, con otras votaciones posibles durante el día. El proyecto financia la mayor parte del gobierno federal hasta el **19 de marzo de 2027**, y como la autorización del Programa Nacional de Seguro contra Inundaciones (NFIP) está ligada a esa misma fecha, el programa también quedaría extendido una vez que el Senado lo apruebe y el presidente lo firme. Mientras tanto, la página de FEMA sigue indicando como fecha límite las **11:59 p.m. de hoy, viernes 11 de diciembre**.',
          why: 'Si el proyecto no se firma antes de la medianoche, podría haber una breve interrupción: FEMA dice que seguiría pagando reclamos válidos, pero dejaría de vender y renovar pólizas del NFIP hasta que actúe el Congreso. Si va a cerrar la compra de una casa que necesita póliza del NFIP, o si su renovación del NFIP está por vencer, complete la solicitud y el pago hoy mismo. Vea [el NFIP y la fecha del 11 de diciembre](/es/blog/nfip-reauthorization-deadline-december-2026) y [seguro de inundación](/es/flood-insurance-homestead-fl).',
          sources: NFIP,
        },
        {
          headline: 'Actualización: una noche fresca y luego un riesgo creciente de tormentas fuertes e inundaciones locales de domingo a martes',
          summary:
            'El Servicio Nacional de Meteorología en Miami indicó el viernes por la mañana que la amenaza de tiempo severo aumenta desde **el domingo por la tarde hasta el martes**, con posibles ráfagas dañinas, granizo pequeño y algún tornado aislado. Las tormentas más fuertes del domingo son más probables alrededor del lago Okeechobee y en el suroeste de Florida, mientras que el lunes y el martes podría llegar desde el Golfo una línea de tormentas por delante de un frente frío; el Centro de Predicción de Tormentas de NOAA marca un **riesgo nivel 2 de 5 (leve)** de tormentas severas para partes de la península de Florida el domingo. Los pronosticadores también advierten de aguaceros fuertes que podrían repetirse sobre los mismos lugares, sobre todo en la costa este, donde el suelo sigue saturado, y todo el sur de Florida está en riesgo marginal de lluvia excesiva para el lunes y la noche del lunes. Antes de eso, esta noche sería la más fría del período, con mínimas entre 55 y 59 °F en el área metropolitana de la costa este y de unos 50 a 53 °F en la mayoría de las zonas del interior, y con olas de 7 a 10 pies hoy en aguas del Atlántico.',
          why: 'Aproveche el sábado seco para limpiar canaletas y desagües, guardar o amarrar los muebles del patio, cargar los teléfonos y tomar fotos con fecha de su casa y su auto. Las pólizas estándar de propietarios e inquilinos excluyen las inundaciones, que requieren una póliza aparte, y los daños por inundación a un auto en general solo están cubiertos si tiene cobertura amplia (comprehensive). Vea [seguro de inundación](/es/flood-insurance-homestead-fl) y [seguro de auto en Miami-Dade](/es/car-insurance-miami-dade-county-fl).',
          sources: WEATHER,
        },
        {
          headline: 'Líderes estatales piden mantener las reformas de reclamos y litigios de seguros de 2022–2023',
          summary:
            'En la cumbre anual de seguros de la Cámara de Comercio de Florida, celebrada en Orlando el jueves 10 de diciembre, el director financiero del estado, Blaise Ingoglia, dijo que aún queda trabajo por hacer, pero se comprometió a mantener firme la reforma de responsabilidad civil. El director ejecutivo saliente de Citizens Property Insurance, Tim Cerio, también pidió a la industria defender los cambios y dijo que los litigios de Citizens bajaron cerca de un 85% frente al año pasado. Entre las reformas que repasó el News Service of Florida están el fin del pago automático de honorarios de abogados a los asegurados que demandan a aseguradoras de propiedad, la reducción de dos años a uno del plazo para reportar un reclamo de propiedad nuevo o reabierto, y un plazo de 60 días en lugar de 90 para que la mayoría de las aseguradoras paguen o nieguen un reclamo. Ambos hablaron antes de la sesión legislativa de 2027.',
          why: 'Estas reglas se aplican a cualquier daño que dejen las tormentas de la próxima semana: reporte el reclamo pronto (rige el límite de un año para reclamos nuevos), guarde fotos y recibos, y recuerde que en las pólizas más recientes no puede ceder los beneficios de su reclamo a un contratista. Vea [los plazos de un reclamo en Florida](/es/blog/hurricane-claim-timeline-florida) y [seguro de vivienda en Miami-Dade](/es/homeowners-insurance-miami-dade-county-fl).',
          sources: REFORMS,
        },
      ],
      extra: [
        {
          type: 'callout',
          title: 'Fechas para recordar',
          text: '**Viernes 11 de diciembre, 11:45 a.m.:** votación de procedimiento en el Senado sobre la prórroga de la Cámara. **Viernes 11 de diciembre, 11:59 p.m.:** vence la autorización del NFIP si no se firma una nueva ley. **Sábado 12 de diciembre:** mañana fresca y día seco. **Domingo 13 de diciembre:** posibles tormentas desde la tarde. **Lunes y martes, 14 y 15 de diciembre:** posibles tormentas fuertes y lluvias intensas, además de cierres de calles por el G20 (consulte FL511). **7 de enero de 2027:** la junta de Citizens se reúne sobre las tarifas recomendadas para 2027.',
        },
      ],
    },
    ru: {
      title:
        'Страховые новости Флориды, 11 декабря 2026 года: Сенат сегодня голосует за временный закон, который продлит страхование от наводнений; с воскресенья по вторник возможны сильные грозы; власти штата защищают страховые реформы',
      metaTitle: 'Новости 11 дек. 2026: голосование по NFIP и грозы | M&K',
      description:
        'Сенат сегодня голосует за временный закон, который продлит NFIP до 19 марта; с воскресенья по вторник возможны сильные грозы; власти штата защищают реформы по страховым претензиям.',
      ogAlt:
        'Государственное здание с куполом, часы около полуночи и дом с пунктирной линией воды; грозовая туча с молнией и дождём над домом и пальмой; планшет с галочками рядом с фотоаппаратом и календарём',
      intro:
        'Три новости для домовладельцев, водителей и малого бизнеса Южной Флориды в эту пятницу. Каждая изложена своими словами, со ссылкой на первоисточник.',
      items: [
        {
          headline: 'Обновление: Сенат сегодня голосует за временный закон Палаты представителей, который продлит страхование от наводнений до 19 марта',
          summary:
            'После того как более широкий итоговый пакет законов застрял, лидер большинства в Сенате Джон Тун заявил в четверг, что Сенат рассмотрит временный закон о финансировании, который Палата представителей приняла **344 голосами против 74** 9 декабря; по данным The New York Times, сенаторы-демократы дали понять, что поддержат его. В пятничном расписании Сената процедурное голосование (cloture) по этому законопроекту назначено на **11:45 по восточному времени**, в течение дня возможны и другие голосования. Законопроект финансирует большую часть федерального правительства до **19 марта 2027 года**, а поскольку полномочия Национальной программы страхования от наводнений (NFIP) привязаны к той же дате, программа тоже будет продлена, как только закон пройдёт Сенат и его подпишет президент. Пока этого не произошло, на странице FEMA крайний срок по-прежнему указан как **23:59 сегодня, в пятницу, 11 декабря**.',
          why: 'Если закон не подпишут до полуночи, возможен короткий перерыв: FEMA сообщает, что продолжит оплачивать обоснованные претензии, но прекратит продавать и продлевать полисы NFIP, пока Конгресс не примет решение. Если вы закрываете сделку по дому, для которого нужен полис NFIP, или у вас подходит срок продления полиса NFIP, оформите заявку и оплату сегодня. См. [NFIP и срок 11 декабря](/ru/blog/nfip-reauthorization-deadline-december-2026) и [страхование от наводнений](/ru/flood-insurance-homestead-fl).',
          sources: NFIP,
        },
        {
          headline: 'Обновление: прохладная ночь, а с воскресенья по вторник растёт риск сильных гроз и местных подтоплений',
          summary:
            'Национальная метеослужба в Майами в пятницу утром сообщила, что угроза опасной погоды растёт **с воскресенья во второй половине дня до вторника**: возможны сильные порывы ветра, мелкий град и отдельные торнадо. В воскресенье самые сильные грозы вероятнее всего в районе озера Окичоби и на юго-западе Флориды, а в понедельник и вторник с Мексиканского залива может пройти линия гроз перед холодным фронтом; Центр прогнозирования штормов NOAA дал на воскресенье **риск уровня 2 из 5 (slight)** для части полуострова Флорида. Синоптики также предупреждают о сильных ливнях, которые могут повторяться над одними и теми же местами, особенно на восточном побережье, где земля всё ещё пропитана водой, а вся Южная Флорида на понедельник и ночь на вторник отнесена к зоне маргинального риска чрезмерных осадков. Перед этим нынешняя ночь будет самой холодной: от 55 до 59 °F в агломерации восточного побережья и около 50–53 °F в большинстве районов вглубь суши, а волны в Атлантике сегодня достигают 7–10 футов.',
          why: 'Воспользуйтесь сухой субботой: прочистите водостоки и ливнёвки, уберите или закрепите мебель во дворе, зарядите телефоны и сделайте фотографии дома и машины с датой. Стандартные полисы для домовладельцев и арендаторов не покрывают наводнение, для этого нужен отдельный полис, а ущерб машине от наводнения обычно покрывается только при наличии comprehensive. См. [страхование от наводнений](/ru/flood-insurance-homestead-fl) и [автострахование в Майами-Дейд](/ru/car-insurance-miami-dade-county-fl).',
          sources: WEATHER,
        },
        {
          headline: 'Власти штата призывают сохранить реформы 2022–2023 годов по страховым претензиям и судебным искам',
          summary:
            'На ежегодном страховом саммите Торговой палаты Флориды в Орландо в четверг, 10 декабря, финансовый директор штата Блейз Инголья сказал, что работа ещё не закончена, но пообещал твёрдо отстаивать реформу деликтного права. Уходящий глава Citizens Property Insurance Тим Серио тоже призвал отрасль защищать эти изменения и сообщил, что число судебных исков против Citizens по сравнению с прошлым годом сократилось примерно на 85%. Среди реформ, которые перечислила News Service of Florida: отмена автоматической оплаты адвокатов страхователям, которые судятся со страховщиками имущества, сокращение срока подачи новой или повторно открытой претензии по имуществу с двух лет до одного и 60 дней вместо 90 для большинства страховщиков, чтобы оплатить претензию или отказать в ней. Оба выступили накануне законодательной сессии 2027 года.',
          why: 'Эти правила касаются и любого ущерба от гроз на следующей неделе: подавайте претензию без промедления (для новых претензий действует годовой срок), сохраняйте фотографии и чеки и помните, что по более новым полисам нельзя переуступить выплату по претензии подрядчику. См. [сроки страховой претензии во Флориде](/ru/blog/hurricane-claim-timeline-florida) и [страхование жилья в Майами-Дейд](/ru/homeowners-insurance-miami-dade-county-fl).',
          sources: REFORMS,
        },
      ],
      extra: [
        {
          type: 'callout',
          title: 'Даты, которые стоит запомнить',
          text: '**Пятница, 11 декабря, 11:45:** процедурное голосование в Сенате по временному закону Палаты представителей. **Пятница, 11 декабря, 23:59:** истекают полномочия NFIP, если не подписан новый закон. **Суббота, 12 декабря:** прохладное утро, сухой день. **Воскресенье, 13 декабря:** грозы возможны со второй половины дня. **Понедельник–вторник, 14–15 декабря:** возможны сильные грозы и ливни, а также перекрытия дорог из-за G20 (проверяйте FL511). **7 января 2027 года:** заседание совета Citizens по рекомендуемым тарифам на 2027 год.',
        },
      ],
    },
  },
};
