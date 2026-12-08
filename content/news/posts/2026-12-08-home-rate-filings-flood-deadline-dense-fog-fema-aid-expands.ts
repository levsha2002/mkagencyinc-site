import type { NewsEdition, NewsSource } from '../types';

// Edition for Tuesday, Dec. 8, 2026 (ET). Facts checked against linked sources.
// Items also logged in /workspace/articles/news_log.md.

const OIR: NewsSource = {
  name: 'Florida Office of Insurance Regulation',
  date: '2026-12-07',
  url: 'https://content.govdelivery.com/accounts/FLOIR/bulletins/43564e6',
  title: 'Commissioner Mike Yaworsky and Chief Financial Officer Blaise Ingoglia Announce More Rate Decreases for over 177,000 Floridians',
};

const SUNSENTINEL: NewsSource = {
  name: 'South Florida Sun Sentinel',
  date: '2026-12-07',
  url: 'https://www.sun-sentinel.com/2026/12/07/home-insurance-rates-drop-for-over-177100-floridians/',
  title: 'Home insurance rates drop for over 177,100 Floridians',
};

const POLITICO: NewsSource = {
  name: 'Politico',
  date: '2026-12-08',
  url: 'https://www.politico.com/newsletters/inside-congress/2026/12/08/thune-seeks-time-as-house-eyes-skinny-stopgap-01197708',
  title: 'Thune seeks time as House eyes skinny stopgap',
};

const PUNCHBOWL: NewsSource = {
  name: 'Punchbowl News',
  date: '2026-12-08',
  url: 'https://punchbowl.news/article/washington/thune-johnson-funding-deadline/',
  title: 'Thune vs. Johnson as funding deadline nears',
};

const FEMA_REAUTH: NewsSource = {
  name: 'FEMA',
  date: '2026-09-28',
  url: 'https://www.fema.gov/flood-insurance/rules-legislation/congressional-reauthorization',
  title: 'Congressional Reauthorization for the National Flood Insurance Program',
};

const NWS_AFD: NewsSource = {
  name: 'National Weather Service Miami',
  date: '2026-12-08',
  url: 'https://forecast.weather.gov/product.php?site=MFL&issuedby=MFL&product=AFD&format=txt&version=1&glossary=0',
  title: 'Area Forecast Discussion, NWS Miami, 6:40 a.m. EST Tue Dec. 8, 2026',
};

const NWS_RER: NewsSource = {
  name: 'National Weather Service Miami',
  date: '2026-12-08',
  url: 'https://forecast.weather.gov/product.php?site=MFL&product=RER&issuedby=MIA',
  title: 'Record Event Report: record high temperature tied at Miami (Dec. 7)',
};

const CBS: NewsSource = {
  name: 'CBS News Miami',
  date: '2026-12-08',
  url: 'https://www.cbsnews.com/miami/news/south-florida-weather-forecast-miami-fort-lauderdale-miami-dade-broward-december-8-2026/',
  title: 'South Florida to see dip in temperatures after warm, humid start to the week',
};

const PHOENIX: NewsSource = {
  name: 'Florida Phoenix',
  date: '2026-12-07',
  url: 'https://floridaphoenix.com/2026/12/07/seminole-volusia-counties-approved-for-individual-fema-assistance/',
  title: 'Seminole, Volusia counties approved for individual FEMA assistance',
};

const FEMA_R4: NewsSource = {
  name: 'FEMA',
  date: '2026-12-07',
  url: 'https://www.fema.gov/press-release/20261207/fema-approves-more-243-million-help-communities-recover-become-more',
  title: 'FEMA Approves More than $243 Million to Help Communities Recover, Become More Resilient from Disasters Across the Southeast',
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

const RATES = [OIR, SUNSENTINEL];
const NFIP = [POLITICO, PUNCHBOWL, FEMA_REAUTH];
const WEATHER = [NWS_AFD, NWS_RER, CBS];
const AID = [PHOENIX, FEMA_R4];
const BOX = [CITIZENS_BOG, FDOT_G20];

export const edition: NewsEdition = {
  slug: '2026-12-08-home-rate-filings-flood-deadline-dense-fog-fema-aid-expands',
  datePublished: '2026-12-08',
  translations: {
    en: {
      title:
        'Florida insurance news, Dec. 8, 2026: regulators list new home insurance rate filings; the House eyes a stopgap to March 19 as the flood deadline nears; dense fog and a record-tying Monday; federal flood aid expands',
      metaTitle: 'Insurance News Dec. 8, 2026: Rate Filings, Flood Deadline | M&K',
      description:
        'New home insurance rate filings announced by Florida regulators, the latest on the Dec. 11 flood insurance deadline, dense fog before Thursday’s front, and wider FEMA aid.',
      ogAlt:
        'A document with a downward arrow next to a house, a calendar beside a house with a dashed water line, a car with headlights in gray fog, and a house with a helping hand',
      intro:
        'Four items for South Florida homeowners, drivers and small businesses this Tuesday. Each one is summarized in our own words, with a link to the original source.',
      items: [
        {
          headline: 'Florida regulators announce another round of approved home insurance rate decreases',
          summary:
            'The Florida Office of Insurance Regulation said Monday that rate decrease filings from several property insurers took effect in November and December, applying to more than **177,100 policyholders** at new business or renewal, with the largest filing at -11.6%. The office also said that since January 2024, 52 companies have filed for a rate decrease and 55 have asked for no change, and that more decrease requests are pending for January. As the Sun Sentinel notes, a filed rate is only one input: what each household actually pays also depends on its coverage amounts and other factors, such as rising construction costs.',
          why: 'A rate filing changes the insurer’s base rate, not every bill by the same amount. When your renewal arrives, compare the dwelling limit, deductibles and coverages line by line, not just the total, and ask us if anything looks different. See [homeowners insurance in Miami-Dade](/en/homeowners-insurance-miami-dade-county-fl).',
          sources: RATES,
        },
        {
          headline:
            'Update: with three days left before the Dec. 11 flood insurance deadline, the House eyes a stopgap through March 19',
          summary:
            'Politico reported Tuesday that House Republican leaders are preparing a bare-bones funding bill that would run **through March 19**, which could go to the House Rules Committee as soon as Wednesday or slip to Thursday, while Senate leaders keep working on a much larger year-end package. Punchbowl News reported that the Senate majority leader postponed a procedural vote on Monday night as talks continued. Authority for the National Flood Insurance Program still runs out at **11:59 p.m. on Friday, Dec. 11**; FEMA says that during a lapse it can keep paying valid claims but stops selling and renewing policies.',
          why: 'If you need an NFIP flood policy for a home closing, or your NFIP policy renews this month, finish the application and payment before Dec. 11; a new flood policy usually starts after a 30-day wait. See our explainer on [the NFIP and the Dec. 11 date](/en/blog/nfip-reauthorization-deadline-december-2026) and [flood insurance](/en/flood-insurance-homestead-fl).',
          sources: NFIP,
        },
        {
          headline:
            'Update: dense fog this morning, a record-tying Monday, and a cold front with gusty winds on Thursday',
          summary:
            'A dense fog advisory covered inland Broward and Miami-Dade and Southwest Florida early Tuesday, with visibility under a quarter mile in spots, and the National Weather Service in Miami says fog is possible again Wednesday morning. On Monday, Miami tied its record high for Dec. 7 at 86°F (set in 1978) and Fort Lauderdale’s overnight low of 77°F broke the old record warm low of 75°F from 2001. Forecasters expect a fast-moving cold front Thursday afternoon and night with a 20–40% chance of showers in South Florida and gusty north winds behind it; CBS News Miami forecasts lows in the upper 60s Friday and in the mid-50s to low 60s Saturday morning.',
          why: 'In fog, slow down, use low beams and leave extra following distance. Before Thursday, secure patio furniture and loose items, and boat owners should check lines and covers. See [car insurance in Miami-Dade](/en/car-insurance-miami-dade-county-fl) and [boat insurance](/en/boat-insurance-florida).',
          sources: WEATHER,
        },
        {
          headline: 'FEMA individual assistance for the November floods now reaches Seminole and Volusia counties',
          summary:
            'The Florida Phoenix reported Monday, citing the state Division of Emergency Management, that homeowners and renters in Seminole and Volusia counties with losses from the mid-November flooding can now apply for FEMA individual assistance; Broward and Brevard residents were already eligible, and Palm Beach, Martin and several other counties have public assistance for local governments. The Phoenix also notes that FEMA cannot pay for losses that insurance already covers. Separately, FEMA said Monday it awarded Florida $23.3 million for disaster case management for survivors of Hurricane Isaias.',
          why: 'If you are in Broward and had flood damage, start any insurance claim first and keep photos and receipts, then apply with FEMA for what insurance doesn’t cover. See [homeowners insurance in Broward](/en/homeowners-insurance-broward-county-fl) and [flood insurance](/en/flood-insurance-homestead-fl).',
          sources: AID,
        },
      ],
      extra: [
        {
          type: 'callout',
          title: 'This week',
          text: '**Wed, Dec. 9:** Citizens’ Board of Governors meets in Palmetto, starting with committee meetings at 8:30 a.m. (also on Zoom); patchy fog possible early. **Thu, Dec. 10:** cold front with quick showers and gusty north winds afterward. **Fri, Dec. 11, 11:59 p.m.:** NFIP authority expires unless Congress acts. **Mon, Dec. 14:** G20 closures on Florida’s Turnpike; check FL511 before you drive.',
        },
      ],
      extraSources: BOX,
    },
    es: {
      title:
        'Noticias de seguros en Florida, 8 de diciembre de 2026: el regulador anuncia nuevas solicitudes de tarifas de seguro de vivienda; la Cámara baraja una prórroga hasta el 19 de marzo ante el plazo del seguro de inundación; niebla densa y un lunes de récord; se amplía la ayuda federal por las inundaciones',
      metaTitle: 'Noticias 8 dic. 2026: tarifas de vivienda, plazo NFIP | M&K',
      description:
        'Nuevas bajadas de tarifas de seguro de vivienda anunciadas por el regulador, lo último sobre el plazo del 11 de diciembre, niebla densa antes del frente del jueves y más ayuda de FEMA.',
      ogAlt:
        'Un documento con una flecha hacia abajo junto a una casa, un calendario junto a una casa con una línea de agua punteada, un auto con los faros encendidos en la niebla y una casa con una mano que ayuda',
      intro:
        'Cuatro noticias de este martes para propietarios de vivienda, conductores y pequeños negocios del sur de Florida. Cada una está resumida con nuestras propias palabras y enlaza a la fuente original.',
      items: [
        {
          headline: 'El regulador de Florida anuncia otra tanda de bajadas de tarifas aprobadas en seguros de vivienda',
          summary:
            'La Oficina de Regulación de Seguros de Florida (OIR) informó el lunes que varias aseguradoras de propiedad aplicaron en noviembre y diciembre solicitudes de bajada de tarifas que alcanzan a más de **177,100 asegurados** en pólizas nuevas o renovaciones; la mayor es de -11.6%. La OIR añadió que desde enero de 2024, 52 compañías han pedido bajar sus tarifas y 55 han pedido mantenerlas, y que hay más solicitudes de bajada pendientes para enero. Como recuerda el Sun Sentinel, la tarifa aprobada es solo un factor: lo que paga cada hogar depende también de sus límites de cobertura y de otros elementos, como el aumento de los costos de construcción.',
          why: 'Una solicitud de tarifas cambia la tarifa base de la aseguradora, no cada factura en la misma medida. Cuando llegue su renovación, compare punto por punto el límite de la vivienda, los deducibles y las coberturas, no solo el total, y consúltenos si algo cambió. Vea [seguro de vivienda en Miami-Dade](/es/homeowners-insurance-miami-dade-county-fl).',
          sources: RATES,
        },
        {
          headline:
            'Actualización: a tres días del plazo del 11 de diciembre para el seguro de inundación, la Cámara baraja una prórroga hasta el 19 de marzo',
          summary:
            'Politico informó el martes que los líderes republicanos de la Cámara de Representantes preparan una ley de financiamiento mínima que llegaría **hasta el 19 de marzo** y que podría pasar al Comité de Reglas el miércoles o, si se retrasa, el jueves, mientras el Senado sigue negociando un paquete de fin de año mucho más amplio. Según Punchbowl News, el líder de la mayoría del Senado aplazó el lunes por la noche una votación de procedimiento para dar más tiempo a las negociaciones. La autorización del Programa Nacional de Seguro contra Inundaciones (NFIP) sigue venciendo a las **11:59 p.m. del viernes 11 de diciembre**; FEMA explica que, durante una interrupción, puede seguir pagando reclamaciones válidas, pero deja de vender y renovar pólizas.',
          why: 'Si necesita una póliza del NFIP para cerrar la compra de una casa o su póliza del NFIP se renueva este mes, complete la solicitud y el pago antes del 11 de diciembre; una póliza nueva de inundación suele entrar en vigor tras una espera de 30 días. Vea nuestra guía sobre [el NFIP y la fecha del 11 de diciembre](/es/blog/nfip-reauthorization-deadline-december-2026) y [seguro de inundación](/es/flood-insurance-homestead-fl).',
          sources: NFIP,
        },
        {
          headline:
            'Actualización: niebla densa esta mañana, un lunes que igualó un récord y un frente frío con vientos racheados el jueves',
          summary:
            'Un aviso de niebla densa cubrió el interior de Broward y Miami-Dade y el suroeste de Florida en la madrugada del martes, con visibilidad de menos de un cuarto de milla en algunos puntos, y el Servicio Nacional de Meteorología en Miami dice que la niebla puede repetirse el miércoles por la mañana. El lunes, Miami igualó su récord de temperatura máxima para el 7 de diciembre con 86°F (de 1978) y la mínima nocturna de 77°F en Fort Lauderdale superó el récord anterior de 75°F, de 2001. Se espera un frente frío rápido el jueves por la tarde y la noche, con un 20–40% de probabilidad de chubascos en el sur de Florida y vientos racheados del norte después; CBS News Miami pronostica mínimas en la parte alta de los 60 el viernes y entre mediados de los 50 y los 60 bajos el sábado por la mañana.',
          why: 'Con niebla, baje la velocidad, use las luces bajas y deje más distancia con el vehículo de delante. Antes del jueves, asegure los muebles del patio y los objetos sueltos; si tiene bote, revise amarres y fundas. Vea [seguro de auto en Miami-Dade](/es/car-insurance-miami-dade-county-fl) y [seguro de bote](/es/boat-insurance-florida).',
          sources: WEATHER,
        },
        {
          headline: 'La asistencia individual de FEMA por las inundaciones de noviembre llega ahora a los condados de Seminole y Volusia',
          summary:
            'El Florida Phoenix informó el lunes, citando a la División de Manejo de Emergencias del estado, que los propietarios e inquilinos de los condados de Seminole y Volusia con pérdidas por las inundaciones de mediados de noviembre ya pueden solicitar la asistencia individual de FEMA; los residentes de Broward y Brevard ya eran elegibles, y Palm Beach, Martin y otros condados cuentan con asistencia pública para sus gobiernos locales. El Phoenix recuerda además que FEMA no puede pagar pérdidas que ya cubre un seguro. Por otra parte, FEMA anunció el lunes $23.3 millones para Florida destinados a la gestión de casos de damnificados del huracán Isaías.',
          why: 'Si vive en Broward y sufrió daños por inundación, presente primero cualquier reclamación a su seguro y guarde fotos y recibos; después solicite a FEMA lo que el seguro no cubra. Vea [seguro de vivienda en Broward](/es/homeowners-insurance-broward-county-fl) y [seguro de inundación](/es/flood-insurance-homestead-fl).',
          sources: AID,
        },
      ],
      extra: [
        {
          type: 'callout',
          title: 'Esta semana',
          text: '**Miércoles 9 de diciembre:** se reúne la Junta de Gobernadores de Citizens en Palmetto; los comités empiezan a las 8:30 a.m. (también por Zoom); posible niebla temprano. **Jueves 10 de diciembre:** frente frío con chubascos rápidos y luego vientos racheados del norte. **Viernes 11 de diciembre, 11:59 p.m.:** vence la autorización del NFIP si el Congreso no actúa. **Lunes 14 de diciembre:** cierres en el Florida’s Turnpike por el G20; consulte FL511 antes de salir.',
        },
      ],
      extraSources: BOX,
    },
    ru: {
      title:
        'Страховые новости Флориды, 8 декабря 2026: регулятор объявил новые снижения тарифов на страхование жилья; Палата представителей готовит временный бюджет до 19 марта на фоне срока NFIP; густой туман и рекордный понедельник; федеральная помощь после наводнений расширена',
      metaTitle: 'Новости 8 дек. 2026: тарифы на жильё, срок NFIP | M&K',
      description:
        'Новые снижения тарифов на страхование жилья, последние новости о сроке NFIP 11 декабря, густой туман перед холодным фронтом в четверг и расширение помощи FEMA.',
      ogAlt:
        'Документ со стрелкой вниз рядом с домом, календарь рядом с домом с пунктирной линией воды, машина с включёнными фарами в тумане и дом с протянутой рукой помощи',
      intro:
        'Четыре новости этого вторника для владельцев жилья, водителей и малого бизнеса Южной Флориды. Каждая пересказана своими словами и сопровождается ссылкой на первоисточник.',
      items: [
        {
          headline: 'Регулятор Флориды объявил ещё одну партию одобренных снижений тарифов на страхование жилья',
          summary:
            'Управление по регулированию страхования Флориды (OIR) сообщило в понедельник, что в ноябре и декабре вступили в силу заявки нескольких страховщиков недвижимости на снижение тарифов: они касаются более **177 100 страхователей** при оформлении новых полисов или продлении, самое крупное снижение составляет 11,6%. По данным OIR, с января 2024 года 52 компании подали заявки на снижение тарифов, а 55 попросили оставить их без изменений; ещё несколько заявок на снижение должны вступить в силу в январе. Как отмечает Sun Sentinel, утверждённый тариф — лишь одна из составляющих: сколько платит конкретная семья, зависит и от лимитов покрытия, и от других факторов, например роста стоимости строительства.',
          why: 'Тарифная заявка меняет базовую ставку страховщика, а не каждый счёт на одну и ту же величину. Когда придёт уведомление о продлении, сравните лимит на дом, франшизы и покрытия по пунктам, а не только итоговую сумму, и спросите нас, если что-то изменилось. См. [страхование жилья в Майами-Дейд](/ru/homeowners-insurance-miami-dade-county-fl).',
          sources: RATES,
        },
        {
          headline:
            'Обновление: за три дня до срока 11 декабря по страхованию от наводнений Палата представителей готовит временный бюджет до 19 марта',
          summary:
            'Politico сообщил во вторник, что республиканское руководство Палаты представителей готовит минимальный законопроект о финансировании **до 19 марта**; он может поступить в Комитет по регламенту уже в среду, а если сроки сдвинутся — в четверг. Сенат тем временем продолжает работу над гораздо более крупным пакетом на конец года. По данным Punchbowl News, лидер большинства в Сенате в понедельник вечером отложил процедурное голосование, чтобы продолжить переговоры. Полномочия Национальной программы страхования от наводнений (NFIP) по-прежнему истекают в **23:59 в пятницу, 11 декабря**; FEMA поясняет, что во время перерыва продолжит выплачивать обоснованные страховые возмещения, но перестанет продавать и продлевать полисы.',
          why: 'Если полис NFIP нужен вам для закрытия сделки по дому или ваш полис NFIP продлевается в этом месяце, завершите оформление и оплату до 11 декабря; новый полис от наводнения обычно начинает действовать после 30-дневного ожидания. Подробнее — в нашей статье о [NFIP и сроке 11 декабря](/ru/blog/nfip-reauthorization-deadline-december-2026) и на странице [страхования от наводнений](/ru/flood-insurance-homestead-fl).',
          sources: NFIP,
        },
        {
          headline:
            'Обновление: густой туман утром, повторённый рекорд в понедельник и холодный фронт с порывистым ветром в четверг',
          summary:
            'Рано утром во вторник для внутренних районов Бровард и Майами-Дейд и юго-запада Флориды действовало предупреждение о густом тумане: местами видимость падала до четверти мили, и, по данным Национальной метеослужбы в Майами, туман возможен и в среду утром. В понедельник в Майами был повторён рекорд максимальной температуры для 7 декабря — 86°F (рекорд 1978 года), а ночной минимум в Форт-Лодердейле, 77°F, побил прежний рекорд самой тёплой ночи (75°F, 2001 год). Синоптики ждут быстрый холодный фронт в четверг во второй половине дня и ночью: вероятность ливней в Южной Флориде 20–40%, после него — порывистый северный ветер. По прогнозу CBS News Miami, в пятницу утром температура опустится до верхней части 60-х, а в субботу утром — от середины 50-х до низа 60-х.',
          why: 'В тумане снижайте скорость, включайте ближний свет и держите увеличенную дистанцию. До четверга закрепите садовую мебель и всё, что может унести ветром, а владельцам лодок стоит проверить швартовы и чехлы. См. [автострахование в Майами-Дейд](/ru/car-insurance-miami-dade-county-fl) и [страхование лодок](/ru/boat-insurance-florida).',
          sources: WEATHER,
        },
        {
          headline: 'Индивидуальная помощь FEMA после ноябрьских наводнений теперь доступна в округах Семинол и Волуша',
          summary:
            'Florida Phoenix со ссылкой на Управление по чрезвычайным ситуациям штата сообщил в понедельник, что владельцы жилья и арендаторы в округах Семинол и Волуша, пострадавшие от наводнений в середине ноября, теперь могут подать заявку на индивидуальную помощь FEMA; жители Бровард и Бревард имели на неё право и раньше, а для местных властей Палм-Бич, Мартин и ряда других округов одобрена общественная помощь. Издание напоминает, что FEMA не может оплачивать убытки, которые уже покрывает страховка. Кроме того, FEMA в понедельник объявила о выделении Флориде $23,3 млн на сопровождение пострадавших от урагана Исайас.',
          why: 'Если вы живёте в Бровард и пострадали от наводнения, сначала подайте страховое требование и сохраните фото и чеки, а затем обращайтесь в FEMA за тем, что страховка не покрывает. См. [страхование жилья в Бровард](/ru/homeowners-insurance-broward-county-fl) и [страхование от наводнений](/ru/flood-insurance-homestead-fl).',
          sources: AID,
        },
      ],
      extra: [
        {
          type: 'callout',
          title: 'На этой неделе',
          text: '**Среда, 9 декабря:** заседание Совета управляющих Citizens в Палметто; заседания комитетов начинаются в 8:30 (также в Zoom); рано утром возможен туман. **Четверг, 10 декабря:** холодный фронт с короткими ливнями, затем порывистый северный ветер. **Пятница, 11 декабря, 23:59:** истекают полномочия NFIP, если Конгресс не примет решение. **Понедельник, 14 декабря:** перекрытия Florida’s Turnpike из-за G20; перед поездкой проверьте FL511.',
        },
      ],
      extraSources: BOX,
    },
  },
};
