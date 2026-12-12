import type { NewsEdition, NewsSource } from '../types';

// Edition for Saturday, Dec. 12, 2026 (ET). Facts checked against linked sources.
// Items also logged in /workspace/articles/news_log.md.

const CONGRESS_HR1520: NewsSource = {
  name: 'Congress.gov',
  date: '2026-12-11',
  url: 'https://www.congress.gov/bill/119th-congress/house-bill/1520/all-actions',
  title: 'H.R. 1520, Further Continuing Appropriations, Legislative Branch, Military Construction and Veterans Affairs, and Extensions Act, 2027: All Actions',
};

const ROLLCALL_CR: NewsSource = {
  name: 'Roll Call',
  date: '2026-12-11',
  url: 'https://www.rollcall.com/2026/12/11/funding-extension-clears-senate-avoiding-risk-of-shutdown',
  title: 'Funding extension clears Senate, avoiding risk of shutdown',
};

const NAHB_NFIP: NewsSource = {
  name: 'National Association of Home Builders',
  date: '2026-12-11',
  url: 'https://www.nahb.org/blog/2026/12/nfip-government-reauthorization',
  title: 'Congress Funds the Government, Reauthorizes NFIP Through March 19, 2027',
};

const FEMA_REAUTH: NewsSource = {
  name: 'FEMA',
  date: '2026-09-28',
  url: 'https://www.fema.gov/flood-insurance/rules-legislation/congressional-reauthorization',
  title: 'Congressional Reauthorization for the National Flood Insurance Program',
};

const NWS_AFD: NewsSource = {
  name: 'National Weather Service Miami',
  date: '2026-12-12',
  url: 'https://forecast.weather.gov/product.php?site=MFL&issuedby=MFL&product=AFD&format=txt&version=1&glossary=0',
  title: 'Area Forecast Discussion, NWS Miami, 6:54 a.m. EST Sat Dec. 12, 2026',
};

const SPC_DAY2: NewsSource = {
  name: 'NOAA Storm Prediction Center',
  date: '2026-12-12',
  url: 'https://www.spc.noaa.gov/products/outlook/day2otlk.html',
  title: 'Day 2 Convective Outlook, issued 12:35 a.m. CST Dec. 12, 2026 (valid Sunday, Dec. 13)',
};

const SPC_DAY3: NewsSource = {
  name: 'NOAA Storm Prediction Center',
  date: '2026-12-12',
  url: 'https://www.spc.noaa.gov/products/outlook/day3otlk.html',
  title: 'Day 3 Convective Outlook, issued 1:44 a.m. CST Dec. 12, 2026 (valid Monday, Dec. 14)',
};

const USAT_DORAL: NewsSource = {
  name: 'USA TODAY Network',
  date: '2026-12-11',
  url: 'https://www.usatoday.com/story/news/state/florida/miami/2026/12/11/miami-dade-doral-schools-closed-g20-summit/93187991007/',
  title: 'These Miami-Dade schools will close for G20. What families should know',
};

const NFIP = [CONGRESS_HR1520, ROLLCALL_CR, NAHB_NFIP, FEMA_REAUTH];
const WEATHER = [NWS_AFD, SPC_DAY2, SPC_DAY3];
const G20 = [USAT_DORAL];

export const edition: NewsEdition = {
  slug: '2026-12-12-congress-passes-flood-extension-storms-sunday-tuesday-doral-schools',
  datePublished: '2026-12-12',
  translations: {
    en: {
      title:
        'Florida insurance news, Dec. 12, 2026: Congress passes the stopgap that extends flood insurance to March 19; severe storms possible Sunday to Tuesday; Doral schools go virtual for the G20',
      metaTitle: 'Insurance News Dec. 12, 2026: Flood Extension Passes, Storms | M&K',
      description:
        'Congress passed the stopgap that carries the NFIP to March 19, severe storms and heavy rain are possible Sunday to Tuesday, and Doral schools go virtual Dec. 14–15.',
      ogAlt:
        'A domed government building with a calendar showing a green check and a house with a dashed water line, a storm cloud with lightning and a funnel over a beach with a red flag, and a school building next to a laptop and an orange road barrier',
      intro:
        'Three items for South Florida homeowners, drivers and small businesses this Saturday. Each one is summarized in our own words, with a link to the original source.',
      items: [
        {
          headline: 'Update: Congress passes the stopgap that extends flood insurance to March 19; the President’s signature is the last step',
          summary:
            'The Senate voted **82–14** on Friday night, Dec. 11, to approve the stopgap the House passed on Dec. 9, and Congress.gov shows the bill (H.R. 1520) was presented to the President the same day. It keeps most of the federal government funded through **March 19, 2027**, and the National Association of Home Builders notes that it also extends the National Flood Insurance Program (NFIP) through that date. Roll Call reported that the President was expected to sign it quickly, but as of Saturday morning Congress.gov still listed “Presented to President” as the latest action, and FEMA’s reauthorization page had not been updated since September.',
          why: 'FEMA says it can still pay valid claims on existing NFIP policies even during a lapse. If you tried to buy or renew an NFIP policy this weekend, or you are closing on a home soon, check that the policy was issued once the bill is signed, and remember that a new flood policy usually has a 30-day waiting period. See [the NFIP and the Dec. 11 date](/en/blog/nfip-reauthorization-deadline-december-2026) and [flood insurance](/en/flood-insurance-homestead-fl).',
          sources: NFIP,
        },
        {
          headline: 'Update: severe storms possible from Sunday afternoon to Tuesday, with 1 to 2 inches of rain and locally much more',
          summary:
            'In its Saturday morning discussion, the National Weather Service in Miami said severe weather could begin late Sunday afternoon and last into Tuesday, with damaging wind gusts, isolated tornadoes, small hail and heavy rain. Sunday’s and Monday’s best chances are around Lake Okeechobee (and Palm Beach County on Monday), and a line of strong to severe storms may then cross South Florida from northwest to southeast Monday night into Tuesday, ahead of a cold front expected to clear Tuesday afternoon. Most areas should get **1 to 2 inches** of rain from Sunday night through Tuesday, but places hit by repeated downpours could see **4 to 6 inches or more**, raising the risk of local flooding in east coast metro areas still saturated from November. NOAA’s Storm Prediction Center has a **Level 2 of 5 (slight) risk** of severe storms for parts of Florida on both Sunday and Monday, and Atlantic beaches are under a **high risk of rip currents** this weekend, with seas building to 7 to 11 feet Sunday into Monday.',
          why: 'Before Sunday afternoon, clear gutters and storm drains, secure patio furniture and park away from streets that flood easily, and never drive through standing water. Homeowners and renters policies exclude flood, which needs a separate policy, and flood damage to a car is generally covered only if you carry comprehensive; boat owners should double their lines and check bilge pumps. See [flood insurance](/en/flood-insurance-homestead-fl), [car insurance in Miami-Dade](/en/car-insurance-miami-dade-county-fl) and [boat insurance](/en/boat-insurance-florida).',
          sources: WEATHER,
        },
        {
          headline: 'Update: Doral schools switch to virtual classes Monday and Tuesday as G20 closures overlap the storm days',
          summary:
            'Miami-Dade County Public Schools is moving eight schools in Doral to virtual instruction on **Monday and Tuesday, Dec. 14–15**, during the G20 Leaders’ Summit, and several charter schools in the area plan a virtual option too, USA TODAY Network reported, citing the district and the City of Doral. On those days, school transportation into Doral, athletics and before- and after-school programs are suspended, and the district warns of road closures, security checkpoints and commuting delays. At a Florida Highway Patrol press conference, officials asked drivers to avoid affected areas and limit nonessential travel, and asked employers to consider flexible work options; closure times may change for security reasons.',
          why: 'With storms possible on the same days, plan school pickups and deliveries early, check FL511 before you leave and consider letting staff work from home on Dec. 14–15. If your business depends on deliveries or walk-in customers, review what your commercial policy says about business interruption. See [commercial insurance](/en/commercial-insurance-florida-city) and [car insurance in Miami-Dade](/en/car-insurance-miami-dade-county-fl).',
          sources: G20,
        },
      ],
      extra: [
        {
          type: 'callout',
          title: 'Dates to remember',
          text: '**Sunday, Dec. 13, late afternoon:** first round of strong storms possible. **Monday–Tuesday, Dec. 14–15:** more severe storms and heavy rain possible, G20 road closures and Doral schools on virtual classes (check FL511). **Tuesday afternoon, Dec. 15:** cold front expected to clear, cooler and drier mid-week. **Jan. 7, 2027:** Citizens board meets on 2027 rate recommendations. **March 19, 2027:** next federal funding and NFIP deadline once the stopgap is signed.',
        },
      ],
    },
    es: {
      title:
        'Noticias de seguros en Florida, 12 de diciembre de 2026: el Congreso aprueba la ley temporal que extiende el seguro de inundación hasta el 19 de marzo; posibles tormentas severas de domingo a martes; las escuelas de Doral pasan a clases virtuales por el G20',
      metaTitle: 'Noticias de seguros 12 dic. 2026: NFIP aprobado, tormentas | M&K',
      description:
        'El Congreso aprobó la ley temporal que lleva el NFIP al 19 de marzo, hay riesgo de tormentas y lluvias fuertes de domingo a martes y Doral pasa a clases virtuales.',
      ogAlt:
        'Un edificio de gobierno con cúpula junto a un calendario con una marca verde y una casa con una línea de agua discontinua, una nube de tormenta con rayo y un embudo sobre una playa con bandera roja, y una escuela junto a una laptop y una barrera naranja de carretera',
      intro:
        'Tres noticias para propietarios de vivienda, conductores y pequeños negocios del sur de Florida este sábado. Cada una está resumida con nuestras propias palabras y enlaza a la fuente original.',
      items: [
        {
          headline: 'Actualización: el Congreso aprueba la ley temporal que extiende el seguro de inundación hasta el 19 de marzo; falta la firma del presidente',
          summary:
            'El Senado votó **82 a 14** el viernes 11 de diciembre por la noche para aprobar la ley temporal que la Cámara de Representantes había aprobado el 9 de diciembre, y Congress.gov muestra que el proyecto (H.R. 1520) se presentó al presidente ese mismo día. La ley mantiene financiada la mayor parte del gobierno federal hasta el **19 de marzo de 2027**, y la Asociación Nacional de Constructores de Viviendas (NAHB) señala que también extiende el Programa Nacional de Seguro contra Inundaciones (NFIP) hasta esa fecha. Roll Call informó que se esperaba que el presidente la firmara pronto, pero el sábado por la mañana Congress.gov seguía mostrando “Presented to President” como la última acción, y la página de FEMA sobre la reautorización no se había actualizado desde septiembre.',
          why: 'FEMA dice que, incluso durante una interrupción, puede seguir pagando reclamaciones válidas de pólizas del NFIP ya vigentes. Si intentó comprar o renovar una póliza del NFIP este fin de semana, o va a cerrar la compra de una casa pronto, confirme que la póliza se emitió una vez firmada la ley, y recuerde que una póliza de inundación nueva suele tener un período de espera de 30 días. Vea [el NFIP y la fecha del 11 de diciembre](/es/blog/nfip-reauthorization-deadline-december-2026) y [seguro de inundación](/es/flood-insurance-homestead-fl).',
          sources: NFIP,
        },
        {
          headline: 'Actualización: posibles tormentas severas desde el domingo por la tarde hasta el martes, con 1 a 2 pulgadas de lluvia y mucho más en algunos puntos',
          summary:
            'En su análisis del sábado por la mañana, el Servicio Meteorológico Nacional en Miami indicó que el tiempo severo podría comenzar el domingo al final de la tarde y extenderse hasta el martes, con ráfagas de viento dañinas, tornados aislados, granizo pequeño y lluvias intensas. El domingo y el lunes, las mayores probabilidades están alrededor del lago Okeechobee (y el lunes también en el condado de Palm Beach); después, una línea de tormentas fuertes a severas podría cruzar el sur de Florida de noroeste a sureste entre el lunes por la noche y el martes, antes de un frente frío que se espera pase el martes por la tarde. La mayoría de las zonas recibiría **de 1 a 2 pulgadas** de lluvia entre el domingo por la noche y el martes, pero donde los aguaceros se repitan podrían caer **de 4 a 6 pulgadas o más**, con riesgo de inundaciones locales en las zonas urbanas de la costa este, cuyo suelo sigue saturado desde noviembre. El Centro de Predicción de Tormentas de NOAA mantiene un **riesgo nivel 2 de 5 (leve)** de tormentas severas para partes de Florida el domingo y el lunes, y en las playas del Atlántico hay **alto riesgo de corrientes de resaca** este fin de semana, con olas que crecerán a entre 7 y 11 pies del domingo al lunes.',
          why: 'Antes del domingo por la tarde, limpie canaletas y desagües, asegure los muebles del patio, estacione lejos de las calles que se inundan con facilidad y nunca maneje por agua estancada. Las pólizas de propietarios e inquilinos excluyen las inundaciones, que requieren una póliza aparte, y los daños por inundación a un carro por lo general solo están cubiertos si tiene cobertura amplia (comprehensive); si tiene bote, duplique las amarras y revise las bombas de achique. Vea [seguro de inundación](/es/flood-insurance-homestead-fl), [seguro de auto en Miami-Dade](/es/car-insurance-miami-dade-county-fl) y [seguro de bote](/es/boat-insurance-florida).',
          sources: WEATHER,
        },
        {
          headline: 'Actualización: las escuelas de Doral pasan a clases virtuales el lunes y el martes, cuando los cierres del G20 coinciden con los días de tormenta',
          summary:
            'Las Escuelas Públicas del Condado Miami-Dade pasarán ocho escuelas de Doral a clases virtuales el **lunes y martes, 14 y 15 de diciembre**, durante la Cumbre de Líderes del G20, y varias escuelas chárter de la zona también ofrecerán una opción virtual, informó USA TODAY Network citando al distrito y a la Ciudad de Doral. Esos días se suspenden el transporte escolar hacia Doral, los deportes y los programas antes y después de clases, y el distrito advierte sobre cierres de vías, puntos de control de seguridad y demoras en los trayectos. En una conferencia de prensa de la Patrulla de Carreteras de Florida, las autoridades pidieron a los conductores evitar las zonas afectadas y limitar los viajes no esenciales, y a los empleadores considerar opciones de trabajo flexible; los horarios de cierre pueden cambiar por razones de seguridad.',
          why: 'Como también puede haber tormentas esos días, planifique con tiempo la recogida de los niños y las entregas, consulte FL511 antes de salir y considere dejar que su personal trabaje desde casa el 14 y 15 de diciembre. Si su negocio depende de entregas o de clientes que llegan en persona, revise lo que dice su póliza comercial sobre la interrupción del negocio. Vea [seguro comercial](/es/commercial-insurance-florida-city) y [seguro de auto en Miami-Dade](/es/car-insurance-miami-dade-county-fl).',
          sources: G20,
        },
      ],
      extra: [
        {
          type: 'callout',
          title: 'Fechas para recordar',
          text: '**Domingo 13 de diciembre, al final de la tarde:** posible primera ronda de tormentas fuertes. **Lunes y martes, 14 y 15 de diciembre:** más tormentas severas y lluvias intensas posibles, cierres de vías por el G20 y escuelas de Doral en clases virtuales (consulte FL511). **Martes 15 de diciembre por la tarde:** se espera que pase el frente frío; mitad de semana más fresca y seca. **7 de enero de 2027:** reunión de la junta de Citizens sobre las tarifas recomendadas para 2027. **19 de marzo de 2027:** próxima fecha límite de la financiación federal y del NFIP, una vez firmada la ley temporal.',
        },
      ],
    },
    ru: {
      title:
        'Страховые новости Флориды, 12 декабря 2026 года: Конгресс принял временный закон, продлевающий страхование от наводнений до 19 марта; с воскресенья по вторник возможны сильные грозы; школы Дорала переходят на дистанционное обучение из-за G20',
      metaTitle: 'Страховые новости 12.12.2026: Конгресс за продление NFIP, грозы | M&K',
      description:
        'Конгресс принял временный закон, продлевающий NFIP до 19 марта; с воскресенья по вторник возможны сильные грозы и ливни, а школы Дорала 14–15 декабря учатся онлайн.',
      ogAlt:
        'Правительственное здание с куполом рядом с календарём с зелёной галочкой и домом с пунктирной линией воды, грозовая туча с молнией и воронкой над пляжем с красным флагом, а также здание школы рядом с ноутбуком и оранжевым дорожным барьером',
      intro:
        'Три новости для домовладельцев, водителей и малого бизнеса Южной Флориды в эту субботу. Каждая изложена своими словами, со ссылкой на первоисточник.',
      items: [
        {
          headline: 'Обновление: Конгресс принял временный закон, продлевающий страхование от наводнений до 19 марта; осталась подпись президента',
          summary:
            'В пятницу вечером, 11 декабря, Сенат **82 голосами против 14** одобрил временный закон, который Палата представителей приняла 9 декабря, и, по данным Congress.gov, в тот же день законопроект (H.R. 1520) был направлен президенту. Закон сохраняет финансирование большей части федерального правительства до **19 марта 2027 года**, а Национальная ассоциация строителей жилья (NAHB) отмечает, что он продлевает до той же даты и Национальную программу страхования от наводнений (NFIP). Roll Call сообщил, что президент, как ожидается, подпишет закон в ближайшее время, однако в субботу утром последним действием на Congress.gov всё ещё значилось «Presented to President», а страница FEMA о продлении программы не обновлялась с сентября.',
          why: 'FEMA сообщает, что даже при перерыве в работе программы может продолжать выплаты по обоснованным претензиям по уже действующим полисам NFIP. Если вы пытались оформить или продлить полис NFIP в эти выходные или скоро закрываете сделку по покупке дома, убедитесь, что полис выпущен после подписания закона, и помните, что у нового полиса от наводнения обычно 30-дневный период ожидания. См. [NFIP и дата 11 декабря](/ru/blog/nfip-reauthorization-deadline-december-2026) и [страхование от наводнений](/ru/flood-insurance-homestead-fl).',
          sources: NFIP,
        },
        {
          headline: 'Обновление: сильные грозы возможны с воскресенья днём до вторника, осадков 1–2 дюйма, местами значительно больше',
          summary:
            'В субботнем утреннем обзоре Национальная метеослужба в Майами сообщила, что опасная погода может начаться в воскресенье ближе к вечеру и продлиться до вторника: возможны разрушительные порывы ветра, отдельные торнадо, мелкий град и сильные ливни. В воскресенье и понедельник вероятность наиболее высока в районе озера Окичоби (в понедельник также в округе Палм-Бич), а в ночь с понедельника на вторник через Южную Флориду с северо-запада на юго-восток может пройти линия сильных гроз перед холодным фронтом, который, как ожидается, уйдёт во вторник днём. В большинстве районов с воскресного вечера по вторник выпадет **1–2 дюйма** осадков, но там, где ливни будут повторяться, может выпасть **4–6 дюймов и больше**, что повышает риск локальных подтоплений в городах восточного побережья, где земля всё ещё насыщена влагой после ноября. Центр прогнозирования штормов NOAA оценивает риск сильных гроз для части Флориды в воскресенье и понедельник на **уровне 2 из 5 (небольшой)**, а на атлантических пляжах в эти выходные **высокий риск разрывных течений**, волны с воскресенья на понедельник вырастут до 7–11 футов.',
          why: 'До воскресного дня прочистите водостоки и ливнёвки, закрепите садовую мебель, паркуйтесь подальше от улиц, которые легко затапливает, и никогда не въезжайте в стоячую воду. Полисы для домовладельцев и арендаторов не покрывают наводнения, для этого нужен отдельный полис, а ущерб автомобилю от наводнения обычно покрывается только при наличии comprehensive; владельцам лодок стоит удвоить швартовы и проверить трюмные помпы. См. [страхование от наводнений](/ru/flood-insurance-homestead-fl), [автостраховка в Майами-Дейд](/ru/car-insurance-miami-dade-county-fl) и [страхование лодок](/ru/boat-insurance-florida).',
          sources: WEATHER,
        },
        {
          headline: 'Обновление: школы Дорала в понедельник и вторник учатся онлайн, а перекрытия из-за G20 совпадают с днями гроз',
          summary:
            'Государственные школы округа Майами-Дейд переводят восемь школ Дорала на дистанционное обучение в **понедельник и вторник, 14–15 декабря**, на время саммита лидеров G20, а несколько чартерных школ района также предложат онлайн-вариант, сообщает USA TODAY Network со ссылкой на школьный округ и город Дорал. В эти дни отменяются школьные автобусы в Дорал, спортивные занятия и программы до и после уроков, а округ предупреждает о перекрытиях дорог, пунктах досмотра и задержках в пути. На пресс-конференции Дорожного патруля Флориды официальные лица призвали водителей объезжать затронутые районы и ограничить необязательные поездки, а работодателей — рассмотреть гибкий график; время перекрытий может меняться по соображениям безопасности.',
          why: 'Поскольку в те же дни возможны грозы, заранее спланируйте, как забирать детей и получать доставки, проверяйте FL511 перед выездом и подумайте об удалённой работе сотрудников 14–15 декабря. Если ваш бизнес зависит от доставок или посетителей, посмотрите, что ваш коммерческий полис говорит о перерыве в деятельности. См. [коммерческое страхование](/ru/commercial-insurance-florida-city) и [автостраховка в Майами-Дейд](/ru/car-insurance-miami-dade-county-fl).',
          sources: G20,
        },
      ],
      extra: [
        {
          type: 'callout',
          title: 'Даты, которые стоит запомнить',
          text: '**Воскресенье, 13 декабря, ближе к вечеру:** возможна первая волна сильных гроз. **Понедельник–вторник, 14–15 декабря:** новые сильные грозы и ливни, перекрытия дорог из-за G20 и онлайн-уроки в школах Дорала (проверяйте FL511). **Вторник, 15 декабря, днём:** ожидается уход холодного фронта, середина недели прохладнее и суше. **7 января 2027 года:** заседание совета Citizens по рекомендуемым тарифам на 2027 год. **19 марта 2027 года:** следующий срок федерального финансирования и NFIP после подписания временного закона.',
        },
      ],
    },
  },
};
