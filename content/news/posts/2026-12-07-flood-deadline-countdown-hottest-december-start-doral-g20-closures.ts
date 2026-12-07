import type { NewsEdition, NewsSource } from '../types';

// Edition for Monday, Dec. 7, 2026 (ET). Facts checked against linked sources.
// Items also logged in /workspace/articles/news_log.md.

const IJ: NewsSource = {
  name: 'Insurance Journal',
  date: '2026-12-07',
  url: 'https://www.insurancejournal.com/news/national/2026/12/07/894762.htm',
  title: 'National Flood Insurance Program Could Lapse (Again) This Week',
};

const ROLLCALL: NewsSource = {
  name: 'Roll Call',
  date: '2026-12-07',
  url: 'https://www.rollcall.com/2026/12/07/this-week-funding-deadline-sets-stage-for-end-of-year-legislative-frenzy',
  title: 'This week: Funding deadline sets stage for end-of-year legislative frenzy',
};

const FEMA_REAUTH: NewsSource = {
  name: 'FEMA',
  date: '2026-09-28',
  url: 'https://www.fema.gov/flood-insurance/rules-legislation/congressional-reauthorization',
  title: 'Congressional Reauthorization for the National Flood Insurance Program',
};

const NWS_AFD: NewsSource = {
  name: 'National Weather Service Miami',
  date: '2026-12-07',
  url: 'https://forecast.weather.gov/product.php?site=MFL&issuedby=MFL&product=AFD&format=txt&version=1&glossary=0',
  title: 'Area Forecast Discussion, NWS Miami, 6:24 a.m. EST Mon Dec. 7, 2026',
};

const CBS: NewsSource = {
  name: 'CBS News Miami',
  date: '2026-12-07',
  url: 'https://www.cbsnews.com/miami/news/south-florida-weather-december-2026-near-record-heat-cold-front-cooler-temperatures/',
  title: 'South Florida faces near-record heat before cold front sends temperatures into the low 60s',
};

const DORAL: NewsSource = {
  name: 'City of Doral',
  date: '2026-12-03',
  url: 'https://www.cityofdoral.com/Elected-officials/Christi-Fraga/G20',
  title: 'Doral at the Center of G20: traffic advisories and road closures (updated Dec. 3, 2026)',
};

const POLITICO: NewsSource = {
  name: 'Politico',
  date: '2026-12-04',
  url: 'https://www.politico.com/news/2026/12/04/south-florida-preparation-g20-01193780',
  title: 'South Florida finalizes preparation for G20 upheaval',
};

const CITIZENS_BOG: NewsSource = {
  name: 'Citizens Property Insurance Corporation',
  date: '2026-11-06',
  url: 'https://www.citizensfla.com/-/20261209-bog',
  title: 'Board of Governors meeting, Dec. 9, 2026',
};

const FDOT_G20: NewsSource = {
  name: 'Florida’s Turnpike (FDOT)',
  date: '2026-12-03',
  url: 'https://floridasturnpike.com/g20/',
  title: 'G20 Summit Traffic Impacts: South Florida Travel Advisory, Dec. 11–16, 2026',
};

const NFIP = [IJ, ROLLCALL, FEMA_REAUTH];
const HEAT = [NWS_AFD, CBS];
const G20 = [DORAL, POLITICO];
const BOX = [CITIZENS_BOG, FDOT_G20];

export const edition: NewsEdition = {
  slug: '2026-12-07-flood-deadline-countdown-hottest-december-start-doral-g20-closures',
  datePublished: '2026-12-07',
  translations: {
    en: {
      title:
        'Florida insurance news, Dec. 7, 2026: four days left before the Dec. 11 flood insurance deadline; South Florida’s hottest start to December on record; Doral posts its G20 street closures',
      metaTitle: 'Insurance News Dec. 7, 2026: Flood Deadline, G20 Closures | M&K',
      description:
        'Four days to the Dec. 11 flood insurance deadline, the hottest start to December on record in South Florida, and Doral’s G20 street closures for Dec. 12–16.',
      ogAlt:
        'A calendar page next to a house with a dashed water line, a sun with a thermometer next to a blue cloud with a cold-front arrow, and a road with an orange barrier, a delivery truck and an airplane',
      intro:
        'Three updates for South Florida homeowners, drivers and small businesses this Monday. Each item is summarized in our own words, with a link to the original source.',
      items: [
        {
          headline:
            'Update: four days before the Dec. 11 flood insurance deadline, Congress is still assembling its year-end funding package',
          summary:
            'The National Flood Insurance Program’s authority and current federal funding run out at **11:59 p.m. on Friday, Dec. 11**; Insurance Journal notes that a lapse would begin at 12:00 a.m. on Saturday, Dec. 12. Roll Call reported Monday that leaders are putting together a large year-end package: House and Senate agriculture leaders released a farm bill agreement on Sunday, while final text of the annual defense bill was still awaited, and as of Monday morning we had not found published text of the stopgap funding bill that would extend the NFIP. Insurance Journal also points out that a lapse affects only NFIP policies: existing NFIP policies stay in force until they expire and FEMA can keep paying valid claims as long as funds last, while private flood policies are not affected.',
          why: 'If you need an NFIP flood policy for a home closing, or your NFIP policy renews this month, finish the application and payment before Dec. 11; FEMA says new policies and renewals can’t be issued during a lapse, and a new flood policy usually starts after a 30-day wait. See our explainer on [the NFIP and the Dec. 11 date](/en/blog/nfip-reauthorization-deadline-december-2026) and [flood insurance](/en/flood-insurance-homestead-fl).',
          sources: NFIP,
        },
        {
          headline:
            'Update: the weather service calls this South Florida’s hottest start to December on record; a cold front with showers is due late Thursday',
          summary:
            'In its Monday morning forecast discussion, the National Weather Service in Miami said the first six days of December have been the hottest start to the month in local records, which go back to the late 1800s and early 1900s. Average temperatures at its climate sites are running about 10 degrees above normal, close to 80°F instead of the usual December average of about 69°F in Miami, Fort Lauderdale, Naples and Palm Beach; slightly drier air should keep “feels-like” temperatures in the low 90s, with Minor HeatRisk, and patchy, locally dense fog is possible inland and in Southwest Florida over the next couple of mornings. Forecasters expect a cold front late Thursday into Thursday night with showers and hazardous boating conditions, and CBS News Miami forecasts Friday morning lows in the upper 60s and Saturday morning lows in the low 60s.',
          why: 'In morning fog, slow down, use low beams and leave extra distance. Before Thursday night, secure patio furniture and loose items, and if you own a boat, check lines and covers and make sure your boat policy is current. See [car insurance in Miami-Dade](/en/car-insurance-miami-dade-county-fl) and [boat insurance](/en/boat-insurance-florida).',
          sources: HEAT,
        },
        {
          headline:
            'Update: Doral lists the streets that will close for the G20 summit, and some delegation planes will park in Homestead',
          summary:
            'The City of Doral’s G20 page (last updated Dec. 3) says that from **Dec. 12 to 16**, NW 36th Street (NW 94th Avenue to the 8400 block), NW 87th Avenue (NW 58th Street to NW 35th Lane) and NW 41st Street (NW 87th Avenue to the 8400 block) will close, and it suggests NW 12th, 25th, 33rd, 58th and 74th streets and NW 79th, 97th and 107th avenues as alternate routes. Only people who live or work in the secured area, or have another authorized reason, may enter, with photo ID checks and possible vehicle screening; through traffic, including commercial trucks, is not allowed, and commercial vehicles serving businesses inside must first be inspected at Doral Central Park and then escorted. Politico reported Friday that about 40 aircraft carrying 19 delegations are expected, some of them to be parked in Homestead, and the county mayor said traffic congestion is also likely in downtown Miami, Miami Beach, North Miami Beach, Coral Gables and Homestead.',
          why: 'If your business delivers or sends crews near Doral, move nonessential deliveries outside Dec. 12–16, as the city recommends, and plan extra time on routes through Homestead. Make sure drivers carry their license and registration, and that employees who use personal cars for work are covered (hired and non-owned auto). See [commercial insurance](/en/commercial-insurance-florida-city) and [car insurance in Miami-Dade](/en/car-insurance-miami-dade-county-fl).',
          sources: G20,
        },
      ],
      extra: [
        {
          type: 'callout',
          title: 'This week',
          text: '**Wed, Dec. 9:** Citizens’ Board of Governors meets in Palmetto, starting with committee meetings at 8:30 a.m. (also on Zoom). **Thu, Dec. 10 (late):** cold front with showers. **Fri, Dec. 11, 11:59 p.m.:** NFIP authority and federal funding expire unless Congress acts. **Dec. 12–16:** street closures in Doral. **Mon, Dec. 14:** G20 closures on Florida’s Turnpike; check FL511 before you drive.',
        },
      ],
      extraSources: BOX,
    },
    es: {
      title:
        'Noticias de seguros en Florida, 7 de diciembre de 2026: quedan cuatro días para el plazo del 11 de diciembre del seguro de inundación; el inicio de diciembre más caluroso registrado en el sur de Florida; Doral publica los cierres de calles por el G20',
      metaTitle: 'Noticias 7 dic. 2026: plazo NFIP, cierres por el G20 | M&K',
      description:
        'Quedan cuatro días para el plazo del seguro de inundación, el inicio de diciembre más caluroso registrado en el sur de Florida y los cierres de calles en Doral por el G20.',
      ogAlt:
        'Una hoja de calendario junto a una casa con una línea de agua punteada, un sol con un termómetro junto a una nube azul con una flecha de frente frío y una carretera con una barrera naranja, un camión de reparto y un avión',
      intro:
        'Tres actualizaciones de este lunes para propietarios de vivienda, conductores y pequeños negocios del sur de Florida. Cada noticia está resumida con nuestras propias palabras y enlaza a la fuente original.',
      items: [
        {
          headline:
            'Actualización: a cuatro días del plazo del 11 de diciembre para el seguro de inundación, el Congreso sigue armando su paquete de fin de año',
          summary:
            'La autorización del Programa Nacional de Seguro contra Inundaciones (NFIP) y los fondos federales actuales vencen a las **11:59 p.m. del viernes 11 de diciembre**; Insurance Journal señala que una interrupción comenzaría a las 12:00 a.m. del sábado 12 de diciembre. Roll Call informó el lunes que los líderes están armando un gran paquete de fin de año: los líderes de agricultura de la Cámara y del Senado publicaron el domingo un acuerdo sobre la ley agrícola, mientras aún se esperaba el texto final de la ley anual de defensa, y hasta la mañana del lunes no habíamos encontrado publicado el texto de la ley de financiamiento temporal que extendería el NFIP. Insurance Journal también aclara que una interrupción solo afecta las pólizas del NFIP: las pólizas vigentes siguen activas hasta su vencimiento y FEMA puede seguir pagando reclamos válidos mientras haya fondos, y las pólizas de inundación privadas no se ven afectadas.',
          why: 'Si necesita una póliza de inundación del NFIP para cerrar la compra de una vivienda, o su póliza del NFIP se renueva este mes, complete la solicitud y el pago antes del 11 de diciembre; FEMA indica que durante una interrupción no se pueden emitir pólizas nuevas ni renovaciones, y una póliza nueva de inundación normalmente entra en vigor después de 30 días de espera. Vea nuestra guía sobre [el NFIP y la fecha del 11 de diciembre](/es/blog/nfip-reauthorization-deadline-december-2026) y [seguro de inundación](/es/flood-insurance-homestead-fl).',
          sources: NFIP,
        },
        {
          headline:
            'Actualización: el Servicio Meteorológico califica este inicio de diciembre como el más caluroso registrado en el sur de Florida; un frente frío con lluvias llegaría el jueves por la noche',
          summary:
            'En su discusión de pronóstico del lunes por la mañana, el Servicio Nacional de Meteorología en Miami dijo que los primeros seis días de diciembre han sido el inicio de mes más caluroso en los registros locales, que comienzan a finales del siglo XIX y principios del XX. Las temperaturas promedio en sus estaciones climáticas van unos 10 grados por encima de lo normal, cerca de 80°F en lugar del promedio habitual de diciembre de unos 69°F en Miami, Fort Lauderdale, Naples y Palm Beach; un aire algo más seco mantendría la sensación térmica en los bajos 90, con riesgo de calor menor, y es posible niebla dispersa, densa en algunos puntos, en el interior y el suroeste de Florida durante las próximas mañanas. Se espera un frente frío desde el jueves por la tarde hasta la noche, con lluvias y condiciones peligrosas para la navegación, y CBS News Miami pronostica mínimas en los altos 60 el viernes por la mañana y en los bajos 60 el sábado por la mañana.',
          why: 'Con niebla por la mañana, reduzca la velocidad, use luces bajas y deje más distancia. Antes del jueves por la noche, asegure los muebles del patio y los objetos sueltos, y si tiene un bote, revise las amarras y las cubiertas y confirme que su póliza del bote esté vigente. Vea [seguro de auto en Miami-Dade](/es/car-insurance-miami-dade-county-fl) y [seguro de bote](/es/boat-insurance-florida).',
          sources: HEAT,
        },
        {
          headline:
            'Actualización: Doral publica las calles que cerrarán por la cumbre del G20, y algunos aviones de las delegaciones se estacionarán en Homestead',
          summary:
            'La página del G20 de la Ciudad de Doral (actualizada el 3 de diciembre) indica que del **12 al 16 de diciembre** cerrarán la NW 36th Street (de la NW 94th Avenue a la cuadra 8400), la NW 87th Avenue (de la NW 58th Street a la NW 35th Lane) y la NW 41st Street (de la NW 87th Avenue a la cuadra 8400), y sugiere como rutas alternas las calles NW 12, 25, 33, 58 y 74 y las avenidas NW 79, 97 y 107. Solo podrán entrar al área asegurada quienes vivan o trabajen allí o tengan otro motivo autorizado, con verificación de identificación con foto y posible revisión del vehículo; no se permitirá el tráfico de paso, incluidos los camiones comerciales, y los vehículos comerciales que atiendan negocios dentro del área deberán pasar primero una inspección en Doral Central Park y luego ser escoltados. Politico informó el viernes que se esperan unos 40 aviones con 19 delegaciones, algunos de los cuales se estacionarán en Homestead, y la alcaldesa del condado dijo que también se prevé congestión en el centro de Miami, Miami Beach, North Miami Beach, Coral Gables y Homestead.',
          why: 'Si su negocio hace entregas o envía cuadrillas cerca de Doral, mueva las entregas no esenciales fuera del 12 al 16 de diciembre, como recomienda la ciudad, y calcule más tiempo en las rutas que pasan por Homestead. Asegúrese de que sus conductores lleven licencia y registro, y de que los empleados que usan su auto personal para el trabajo estén cubiertos (auto contratado y no propio). Vea [seguro comercial](/es/commercial-insurance-florida-city) y [seguro de auto en Miami-Dade](/es/car-insurance-miami-dade-county-fl).',
          sources: G20,
        },
      ],
      extra: [
        {
          type: 'callout',
          title: 'Esta semana',
          text: '**Miércoles 9 de diciembre:** la Junta de Gobernadores de Citizens se reúne en Palmetto; las reuniones de comités empiezan a las 8:30 a.m. (también por Zoom). **Jueves 10 de diciembre (por la noche):** frente frío con lluvias. **Viernes 11 de diciembre, 11:59 p.m.:** vencen la autorización del NFIP y los fondos federales si el Congreso no actúa. **Del 12 al 16 de diciembre:** cierres de calles en Doral. **Lunes 14 de diciembre:** cierres del Florida’s Turnpike por el G20; consulte FL511 antes de manejar.',
        },
      ],
      extraSources: BOX,
    },
    ru: {
      title:
        'Новости страхования во Флориде, 7 декабря 2026: до срока 11 декабря для страхования от наводнений осталось четыре дня; самое жаркое начало декабря в истории наблюдений на юге Флориды; Дорал опубликовал список улиц, закрываемых из-за G20',
      metaTitle: 'Новости 7 дек. 2026: срок NFIP, перекрытия из-за G20 | M&K',
      description:
        'Четыре дня до срока 11 декабря для страхования от наводнений, самое жаркое начало декабря на юге Флориды и перекрытия улиц в Дорале из-за G20 с 12 по 16 декабря.',
      ogAlt:
        'Листок календаря рядом с домом с пунктирной линией воды, солнце с термометром рядом с синим облаком со стрелкой холодного фронта и дорога с оранжевым барьером, грузовиком и самолётом',
      intro:
        'Три обновления этого понедельника для владельцев домов, водителей и малого бизнеса Южной Флориды. Каждая новость изложена нашими словами, со ссылкой на первоисточник.',
      items: [
        {
          headline:
            'Обновление: за четыре дня до срока 11 декабря для страхования от наводнений Конгресс всё ещё собирает итоговый пакет законов на конец года',
          summary:
            'Полномочия Национальной программы страхования от наводнений (NFIP) и текущее федеральное финансирование истекают в **23:59 в пятницу, 11 декабря**; Insurance Journal уточняет, что перерыв в работе программы начнётся в 0:00 в субботу, 12 декабря. Roll Call в понедельник сообщил, что лидеры Конгресса собирают большой пакет законов на конец года: в воскресенье руководители сельскохозяйственных комитетов Палаты представителей и Сената опубликовали согласованный текст закона о сельском хозяйстве, а окончательный текст ежегодного оборонного закона ещё ожидается; на утро понедельника мы не нашли опубликованного текста временного закона о финансировании, который продлил бы NFIP. Insurance Journal также напоминает, что перерыв касается только полисов NFIP: действующие полисы сохраняют силу до окончания срока, FEMA может продолжать выплаты по обоснованным претензиям, пока хватает средств, а частные полисы от наводнений не затрагиваются.',
          why: 'Если вам нужен полис NFIP для закрытия сделки по покупке дома или ваш полис NFIP продлевается в этом месяце, оформите заявку и оплату до 11 декабря: по данным FEMA, во время перерыва нельзя выпускать новые полисы и продлевать старые, а новый полис от наводнений обычно вступает в силу через 30 дней. Читайте наш разбор [NFIP и срок 11 декабря](/ru/blog/nfip-reauthorization-deadline-december-2026) и страницу о [страховании от наводнений](/ru/flood-insurance-homestead-fl).',
          sources: NFIP,
        },
        {
          headline:
            'Обновление: метеослужба называет это начало декабря самым жарким в истории наблюдений на юге Флориды; холодный фронт с ливнями ожидается поздно вечером в четверг',
          summary:
            'В утреннем прогностическом обсуждении в понедельник Национальная метеослужба в Майами сообщила, что первые шесть дней декабря стали самым жарким началом месяца за всю историю местных наблюдений, которые ведутся с конца XIX — начала XX века. Средняя температура на её климатических станциях примерно на 10 градусов выше нормы, около 80°F вместо обычных для декабря примерно 69°F в Майами, Форт-Лодердейле, Нейплсе и Палм-Бич; чуть более сухой воздух удержит ощущаемую температуру в пределах низких 90-х, при незначительном тепловом риске (Minor HeatRisk), а в ближайшие утра во внутренних районах и на юго-западе Флориды возможен местами густой туман. Холодный фронт ожидается с вечера четверга до ночи с ливнями и опасными условиями для судов, а CBS News Miami прогнозирует, что в пятницу утром температура опустится до верхних 60-х °F, а в субботу утром — до низких 60-х °F.',
          why: 'В утреннем тумане снижайте скорость, включайте ближний свет и держите увеличенную дистанцию. До вечера четверга закрепите садовую мебель и незакреплённые вещи, а если у вас есть лодка, проверьте швартовы и чехлы и убедитесь, что полис на лодку действует. См. [автострахование в Майами-Дейд](/ru/car-insurance-miami-dade-county-fl) и [страхование лодок](/ru/boat-insurance-florida).',
          sources: HEAT,
        },
        {
          headline:
            'Обновление: Дорал опубликовал список улиц, которые закроют на время саммита G20, а часть самолётов делегаций будет стоять в Хомстеде',
          summary:
            'На странице города Дорал о G20 (обновлена 3 декабря) сказано, что с **12 по 16 декабря** будут закрыты NW 36th Street (от NW 94th Avenue до квартала 8400), NW 87th Avenue (от NW 58th Street до NW 35th Lane) и NW 41st Street (от NW 87th Avenue до квартала 8400); в качестве объездов город предлагает NW 12th, 25th, 33rd, 58th и 74th Street и NW 79th, 97th и 107th Avenue. В охраняемую зону пропустят только тех, кто там живёт или работает или имеет другую разрешённую причину, с проверкой удостоверения с фото и возможным досмотром машины; транзитное движение, включая коммерческие грузовики, запрещено, а коммерческие машины, обслуживающие предприятия внутри зоны, сначала проходят досмотр в Doral Central Park и затем едут в сопровождении. Politico в пятницу сообщил, что ожидается около 40 самолётов с 19 делегациями, часть из них разместят в Хомстеде, а мэр округа предупредила о вероятных пробках также в центре Майами, Майами-Бич, Норт-Майами-Бич, Корал-Гейблс и Хомстеде.',
          why: 'Если ваш бизнес доставляет товары или отправляет бригады в район Дорала, перенесите несрочные доставки за пределы 12–16 декабря, как советует город, и закладывайте больше времени на маршруты через Хомстед. Проследите, чтобы у водителей были права и регистрация, а сотрудники, которые ездят по работе на личных машинах, были застрахованы (hired and non-owned auto). См. [коммерческое страхование](/ru/commercial-insurance-florida-city) и [автострахование в Майами-Дейд](/ru/car-insurance-miami-dade-county-fl).',
          sources: G20,
        },
      ],
      extra: [
        {
          type: 'callout',
          title: 'На этой неделе',
          text: '**Среда, 9 декабря:** заседание Совета управляющих Citizens в Палметто; заседания комитетов начинаются в 8:30 (также в Zoom). **Четверг, 10 декабря (вечер):** холодный фронт с ливнями. **Пятница, 11 декабря, 23:59:** истекают полномочия NFIP и федеральное финансирование, если Конгресс не примет решение. **12–16 декабря:** перекрытия улиц в Дорале. **Понедельник, 14 декабря:** перекрытия Florida’s Turnpike из-за G20; перед поездкой проверьте FL511.',
        },
      ],
      extraSources: BOX,
    },
  },
};
