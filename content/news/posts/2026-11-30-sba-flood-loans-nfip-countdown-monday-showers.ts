import type { NewsEdition, NewsSource } from '../types';

// Edition for Monday, Nov. 30, 2026 (ET). Facts checked against linked sources.
// Items also logged in /workspace/articles/news_log.md.

const SBA_FL20047: NewsSource = {
  name: 'U.S. Small Business Administration (Federal Register, public inspection)',
  date: '2026-11-30',
  url: 'https://public-inspection.federalregister.gov/2026-24357.pdf',
  title: 'Presidential Declaration of a Major Disaster for the State of Florida (FEMA-4956-DR), SBA disaster FL-20047',
};

const BGOV_FUNDING: NewsSource = {
  name: 'Bloomberg Government',
  date: '2026-11-30',
  url: 'https://news.bgov.com/bloomberg-government-news/congress-returns-for-two-week-funding-sprint-shutdown-tracker',
  title: 'Congress Returns for Two-Week Funding Sprint: Shutdown Tracker',
};

const FEMA_REAUTH: NewsSource = {
  name: 'FEMA',
  date: '2026-09-28',
  url: 'https://www.fema.gov/flood-insurance/rules-legislation/congressional-reauthorization',
  title: 'Congressional Reauthorization for the National Flood Insurance Program',
};

const CRS_LAPSE: NewsSource = {
  name: 'Congressional Research Service',
  date: '2026-09-11',
  url: 'https://www.congress.gov/crs_external_products/IN/HTML/IN10835.web.html',
  title: 'What Happens If the National Flood Insurance Program (NFIP) Lapses? (IN10835)',
};

const NWS_MFL_AFD: NewsSource = {
  name: 'National Weather Service Miami',
  date: '2026-11-30',
  url: 'https://forecast.weather.gov/product.php?site=MFL&issuedby=MFL&product=AFD&format=txt&version=1&glossary=0',
  title: 'Area Forecast Discussion, NWS Miami, 5:58 a.m. EST Mon Nov 30, 2026',
};

const NWS_CLI_FLL: NewsSource = {
  name: 'National Weather Service Miami',
  date: '2026-11-30',
  url: 'https://forecast.weather.gov/product.php?site=MFL&issuedby=FLL&product=CLI&format=txt&version=1&glossary=0',
  title: 'Fort Lauderdale Climate Summary for Nov. 29, 2026',
};

const NWS_CLI_MIA: NewsSource = {
  name: 'National Weather Service Miami',
  date: '2026-11-30',
  url: 'https://forecast.weather.gov/product.php?site=MFL&issuedby=MIA&product=CLI&format=txt&version=1&glossary=0',
  title: 'Miami Climate Summary for Nov. 29, 2026',
};

const NHC_SEASON: NewsSource = {
  name: 'National Hurricane Center',
  date: '2026-11-30',
  url: 'https://www.nhc.noaa.gov/data/tcr/?basin=atl&season=2026',
  title: '2026 Atlantic Hurricane Season summary (as of 09 UTC Nov. 30, 2026)',
};

const NHC_TWO: NewsSource = {
  name: 'National Hurricane Center',
  date: '2026-11-30',
  url: 'https://www.nhc.noaa.gov/text/MIATWOAT.shtml',
  title: 'Tropical Weather Outlook, 7 a.m. EST Mon Nov 30, 2026',
};

const SBA = [SBA_FL20047];
const NFIP = [BGOV_FUNDING, FEMA_REAUTH, CRS_LAPSE];
const RAIN = [NWS_MFL_AFD, NWS_CLI_FLL, NWS_CLI_MIA];
const BOX = [NHC_SEASON, NHC_TWO];

export const edition: NewsEdition = {
  slug: '2026-11-30-sba-flood-loans-nfip-countdown-monday-showers',
  datePublished: '2026-11-30',
  translations: {
    en: {
      title:
        'Florida insurance news, Nov. 30, 2026: federal disaster loans open for the fall flooding, Congress returns with 11 days left before the flood insurance deadline, and Monday showers on a rain-soaked month',
      metaTitle: 'Insurance News Nov. 30, 2026: SBA Flood Loans, NFIP Deadline | M&K',
      description:
        'SBA disaster loans for the fall flooding (Broward businesses can apply for economic injury loans), the Dec. 11 flood insurance deadline, and Monday showers.',
      ogAlt:
        'A storefront and a house beside a document with a green check mark, a calendar page with a highlighted day next to a house with a water line, and a light-rain cloud over a full rain gauge and a palm tree',
      intro:
        'Three updates for South Florida homeowners, drivers and small-business owners as the hurricane season officially ends today. Each item is summarized in our own words, with a link to the original source.',
      items: [
        {
          headline:
            'New: federal disaster loans are open for the flooding that began Oct. 31, and Broward small businesses can apply for economic injury loans',
          summary:
            'A U.S. Small Business Administration notice filed with the Federal Register on Monday (scheduled for publication Dec. 1) confirms disaster loans tied to the **Nov. 24 major disaster declaration** for severe storms and flooding that began **Oct. 31**. Homeowners and businesses in **Brevard, Indian River, Martin, Okeechobee, Palm Beach and St. Lucie** counties can apply for **physical damage loans by Jan. 23, 2027**. Small businesses and private nonprofits in neighboring counties, including **Broward**, can apply only for **economic injury disaster loans**, which are due by **Aug. 24, 2027**. Applications go through the **MySBA Loan Portal** at lending.sba.gov, and SBA’s disaster customer service line is **1-800-659-2955**; as of Monday morning we had not seen a matching notice yet for the second declaration (DR-4957) covering the later flooding in Broward.',
          why: 'An SBA disaster loan is a loan you repay, not a grant, and it doesn’t replace an insurance claim, so report the damage to your insurance company first and keep your claim number, adjuster notes and any denial letter. If your business lost income without its own property being damaged, ask your agent whether your policy has business income coverage and what it requires. See [business insurance in Florida City](/en/commercial-insurance-florida-city), [homeowners insurance in Palm Beach County](/en/homeowners-insurance-palm-beach-county-fl) and [the storm claim checklist](/en/blog/hurricane-claim-checklist-florida).',
          sources: SBA,
        },
        {
          headline:
            'Update: Congress is back with 11 days to go before Dec. 11, when government funding and the National Flood Insurance Program both run out',
          summary:
            'Lawmakers returned to Washington on **Monday, Nov. 30** with **11 days left** before the Dec. 11 government funding deadline, and Bloomberg Government reported that a short-term continuing resolution is the most likely outcome. The flood insurance program’s authority was extended through **11:59 p.m. on Dec. 11, 2026** in the same summer funding law, and FEMA’s reauthorization page still shows that date. If Congress lets it lapse, FEMA says it would **stop selling and renewing NFIP policies**, while valid claims would still be paid with available funds; policies already in force would run to the end of their one-year term, according to the Congressional Research Service. FEMA cites a National Association of Realtors estimate that a lapse could affect about **1,300 home sales a day**.',
          why: 'If you are buying a home in a high-risk flood zone with a mortgage, or your NFIP policy renews in December, talk with your agent now so the flood policy is bound and paid before Dec. 11. A new NFIP policy usually starts after a 30-day wait, and Citizens policyholders who must carry flood insurance should keep it in force. See [flood insurance in Homestead](/en/flood-insurance-homestead-fl) and [the Citizens flood requirement for 2027](/en/blog/citizens-flood-insurance-requirement-2027).',
          sources: NFIP,
        },
        {
          headline:
            'Update: scattered showers Monday ahead of a front, more possible Tuesday, then a warm and mostly drier week',
          summary:
            'NWS Miami expects **scattered showers on Monday**, mostly light to moderate, with rain totals of **up to about an inch** and most places getting **less than half an inch**; repeated showers over the same spot could bring **2 to 3 inches** in a reasonable worst case. The front is forecast to **stall over Central Florida and the Lake Okeechobee area on Tuesday**, which could mean another inch in spots before showers taper off Tuesday night. Rain chances then trend down midweek, with some evening and overnight showers along the East Coast and highs in the **mid to upper 80s**, and another front may approach next weekend. No watches or warnings were in effect Monday morning. Through Nov. 29, Fort Lauderdale has logged **19.07 inches** of rain this month (normal for the date: 3.59) and Miami **15.11 inches** (normal: 3.44).',
          why: 'After a month this wet, check ceilings, attics and window frames for slow leaks or mold and photograph anything new with the date, because damage you report late is harder to document. Water entering from outside at ground level is a flood loss, which needs a flood policy, and a car damaged by high water falls under comprehensive coverage. See [water backup vs. flood](/en/blog/water-backup-vs-flood-insurance-florida), [flood insurance in Homestead](/en/flood-insurance-homestead-fl) and [comprehensive vs. collision](/en/blog/comprehensive-vs-collision-florida).',
          sources: RAIN,
        },
      ],
      extra: [
        {
          type: 'callout',
          title: 'This week',
          text: 'The Atlantic hurricane season officially ends **today, Nov. 30**. The National Hurricane Center’s season summary counts **10 named storms, one hurricane (Isaias) and one major hurricane**, with overall activity about 83% below normal, and its 7 a.m. outlook expects no tropical cyclones in the next seven days. The next season starts **June 1, 2027**. Citizens’ new policy forms apply from **Tuesday, Dec. 1**, the My Safe Florida Home portal is expected back **Friday, Dec. 4**, and the flood insurance program is authorized **through 11:59 p.m. on Dec. 11**.',
        },
      ],
      extraSources: BOX,
    },
    es: {
      title:
        'Noticias de seguros en Florida, 30 de noviembre de 2026: se abren préstamos federales por las inundaciones de otoño, el Congreso regresa a 11 días del plazo del seguro de inundación y chubascos el lunes tras un mes muy lluvioso',
      metaTitle: 'Noticias de seguros 30 nov. 2026: préstamos SBA y plazo NFIP | M&K',
      description:
        'Préstamos de la SBA por las inundaciones de otoño (negocios de Broward pueden pedir préstamos por daño económico), el plazo del NFIP del 11 de diciembre y lluvia.',
      ogAlt:
        'Una tienda y una casa junto a un documento con una marca verde, una hoja de calendario con un día resaltado al lado de una casa con una línea de agua, y una nube con poca lluvia sobre un pluviómetro lleno y una palma',
      intro:
        'Tres novedades para propietarios de vivienda, conductores y dueños de pequeños negocios del sur de Florida, justo cuando hoy termina oficialmente la temporada de huracanes. Cada noticia está resumida con nuestras propias palabras y enlazada a su fuente original.',
      items: [
        {
          headline:
            'Nuevo: ya hay préstamos federales por desastre para las inundaciones que empezaron el 31 de octubre, y los pequeños negocios de Broward pueden pedir préstamos por daño económico',
          summary:
            'Un aviso de la Administración de Pequeños Negocios de EE. UU. (SBA), registrado el lunes en el Federal Register y previsto para publicarse el 1 de diciembre, confirma préstamos por desastre vinculados a la **declaración de desastre mayor del 24 de noviembre** por las tormentas e inundaciones que comenzaron el **31 de octubre**. Propietarios de vivienda y negocios de los condados de **Brevard, Indian River, Martin, Okeechobee, Palm Beach y St. Lucie** pueden solicitar **préstamos por daños físicos hasta el 23 de enero de 2027**. Los pequeños negocios y organizaciones sin fines de lucro de los condados vecinos, entre ellos **Broward**, solo pueden pedir **préstamos por daño económico (EIDL)**, con plazo hasta el **24 de agosto de 2027**. La solicitud se hace en el **portal MySBA Loan Portal** (lending.sba.gov), y la línea de atención al cliente de la SBA para desastres es el **1-800-659-2955**; hasta el lunes por la mañana no habíamos visto un aviso equivalente para la segunda declaración (DR-4957), la de las inundaciones posteriores en Broward.',
          why: 'Un préstamo de la SBA hay que devolverlo: no es una ayuda a fondo perdido ni sustituye el reclamo al seguro. Reporte primero los daños a su compañía de seguros y guarde el número de reclamo, las notas del ajustador y cualquier carta de negación. Si su negocio perdió ingresos sin que su propio local sufriera daños, pregunte a su agente si su póliza incluye cobertura de ingresos del negocio y qué exige. Vea [seguro comercial en Florida City](/es/commercial-insurance-florida-city), [seguro de vivienda en el condado de Palm Beach](/es/homeowners-insurance-palm-beach-county-fl) y [la lista para reclamos por tormenta](/es/blog/hurricane-claim-checklist-florida).',
          sources: SBA,
        },
        {
          headline:
            'Actualización: el Congreso regresa a 11 días del 11 de diciembre, cuando vencen a la vez los fondos del gobierno y el Programa Nacional de Seguro contra Inundaciones',
          summary:
            'Los legisladores volvieron a Washington el **lunes 30 de noviembre** con **11 días por delante** antes del plazo de financiamiento del gobierno del 11 de diciembre, y Bloomberg Government informó que lo más probable es una resolución de continuidad a corto plazo. La autoridad del programa de seguro contra inundaciones se extendió **hasta las 11:59 p.m. del 11 de diciembre de 2026** en esa misma ley de fondos aprobada en verano, y la página de FEMA sobre la reautorización todavía muestra esa fecha. Si el Congreso deja que venza, FEMA dice que **dejaría de vender y renovar pólizas del NFIP**, aunque seguiría pagando reclamos válidos con los fondos disponibles; según el Servicio de Investigación del Congreso, las pólizas vigentes seguirían hasta el final de su plazo de un año. FEMA cita un cálculo de la Asociación Nacional de Agentes Inmobiliarios según el cual una interrupción podría afectar unas **1,300 ventas de viviendas al día**.',
          why: 'Si está comprando casa con hipoteca en una zona de alto riesgo de inundación, o su póliza del NFIP se renueva en diciembre, hable ya con su agente para que la póliza quede emitida y pagada antes del 11 de diciembre. Una póliza nueva del NFIP normalmente empieza tras una espera de 30 días, y quienes tienen Citizens y deben llevar seguro de inundación tienen que mantenerlo vigente. Vea [seguro de inundación en Homestead](/es/flood-insurance-homestead-fl) y [el requisito de seguro de inundación de Citizens para 2027](/es/blog/citizens-flood-insurance-requirement-2027).',
          sources: NFIP,
        },
        {
          headline:
            'Actualización: chubascos dispersos el lunes antes de un frente, posible más lluvia el martes y luego una semana cálida y más seca',
          summary:
            'El NWS de Miami prevé **chubascos dispersos el lunes**, en su mayoría de ligeros a moderados, con acumulados de **hasta cerca de una pulgada** y **menos de media pulgada** en la mayoría de los lugares; si los aguaceros se repiten sobre la misma zona, en el peor escenario razonable podrían caer **de 2 a 3 pulgadas**. Se espera que el frente **se estacione sobre el centro de Florida y la zona del lago Okeechobee el martes**, lo que podría dejar otra pulgada en algunos puntos antes de que la lluvia disminuya el martes por la noche. Después, las probabilidades de lluvia bajan a mitad de semana, con algunos chubascos nocturnos en la costa este y máximas **entre mediados y altos de los 80 °F**, y otro frente podría acercarse el próximo fin de semana. El lunes por la mañana no había vigilancias ni avisos. Hasta el 29 de noviembre, Fort Lauderdale acumula **19.07 pulgadas** de lluvia este mes (lo normal a esta fecha: 3.59) y Miami **15.11 pulgadas** (normal: 3.44).',
          why: 'Después de un mes tan lluvioso, revise techos, ático y marcos de ventanas en busca de filtraciones lentas o moho, y fotografíe cualquier daño nuevo con la fecha, porque lo que se reporta tarde es más difícil de documentar. El agua que entra desde afuera a nivel del suelo es una pérdida por inundación y requiere póliza de inundación, y un carro dañado por el agua se cubre con la cobertura amplia (comprehensive). Vea [desbordamiento de drenaje vs. inundación](/es/blog/water-backup-vs-flood-insurance-florida), [seguro de inundación en Homestead](/es/flood-insurance-homestead-fl) y [cobertura amplia vs. de choque](/es/blog/comprehensive-vs-collision-florida).',
          sources: RAIN,
        },
      ],
      extra: [
        {
          type: 'callout',
          title: 'Esta semana',
          text: 'La temporada de huracanes del Atlántico termina oficialmente **hoy, 30 de noviembre**. El resumen del Centro Nacional de Huracanes cuenta **10 tormentas con nombre, un huracán (Isaías) y un huracán mayor**, con una actividad total cerca de un 83 % por debajo de lo normal, y su pronóstico de las 7 a.m. no espera ciclones tropicales en los próximos siete días. La próxima temporada empieza el **1 de junio de 2027**. Los nuevos formularios de póliza de Citizens se aplican desde el **martes 1 de diciembre**, el portal de My Safe Florida Home debería volver el **viernes 4 de diciembre** y el programa de seguro contra inundaciones está autorizado **hasta las 11:59 p.m. del 11 de diciembre**.',
        },
      ],
      extraSources: BOX,
    },
    ru: {
      title:
        'Новости страхования во Флориде, 30 ноября 2026: открыты федеральные займы после осенних наводнений, Конгресс вернулся за 11 дней до срока программы страхования от наводнений, а в понедельник снова ливни после очень дождливого месяца',
      metaTitle: 'Новости страхования 30.11.2026: займы SBA и срок NFIP | M&K',
      description:
        'Займы SBA после осенних наводнений (бизнес в Бровард может подать на займы за экономический ущерб), срок NFIP 11 декабря и ливни в понедельник.',
      ogAlt:
        'Магазин и дом рядом с документом с зелёной галочкой, лист календаря с выделенным днём возле дома с отметкой уровня воды, облако с небольшим дождём над полным дождемером и пальма',
      intro:
        'Три новости для владельцев домов, водителей и малого бизнеса Южной Флориды — в день, когда официально заканчивается сезон ураганов. Каждая новость изложена своими словами, со ссылкой на первоисточник.',
      items: [
        {
          headline:
            'Новое: открыты федеральные займы после наводнений, начавшихся 31 октября, а малый бизнес округа Бровард может подать на займы за экономический ущерб',
          summary:
            'Уведомление Управления по делам малого бизнеса США (SBA), поданное в Federal Register в понедельник (публикация намечена на 1 декабря), подтверждает займы по **объявлению крупного стихийного бедствия от 24 ноября** — после штормов и наводнений, начавшихся **31 октября**. Владельцы домов и компании в округах **Бреворд, Индиан-Ривер, Мартин, Окичоби, Палм-Бич и Сент-Луси** могут подать заявку на **займы на ремонт физического ущерба до 23 января 2027 года**. Малый бизнес и некоммерческие организации соседних округов, в том числе **Бровард**, могут получить только **займы за экономический ущерб (EIDL)**, срок подачи — до **24 августа 2027 года**. Заявки подаются через **портал MySBA Loan Portal** (lending.sba.gov), а телефон службы поддержки SBA по стихийным бедствиям — **1-800-659-2955**; на утро понедельника мы ещё не видели аналогичного уведомления по второму объявлению (DR-4957), которое касается более поздних наводнений в Бровард.',
          why: 'Заём SBA нужно возвращать: это не безвозмездная помощь и не замена страховому требованию. Сначала сообщите об ущербе своей страховой компании и сохраните номер претензии, заметки оценщика и любое письмо с отказом. Если ваш бизнес потерял доход, хотя его собственное помещение не пострадало, спросите своего агента, есть ли в полисе покрытие потери дохода и какие у него условия. Смотрите [страхование бизнеса во Флорида-Сити](/ru/commercial-insurance-florida-city), [страхование дома в округе Палм-Бич](/ru/homeowners-insurance-palm-beach-county-fl) и [чек-лист для претензии после шторма](/ru/blog/hurricane-claim-checklist-florida).',
          sources: SBA,
        },
        {
          headline:
            'Обновление: Конгресс вернулся за 11 дней до 11 декабря, когда одновременно заканчиваются финансирование правительства и полномочия программы страхования от наводнений',
          summary:
            'Законодатели вернулись в Вашингтон в **понедельник, 30 ноября**, и до срока финансирования правительства 11 декабря у них **11 дней**; по данным Bloomberg Government, наиболее вероятный исход — краткосрочная резолюция о продолжении финансирования. Полномочия Национальной программы страхования от наводнений (NFIP) были продлены **до 23:59 11 декабря 2026 года** тем же летним законом о финансировании, и страница FEMA о продлении по-прежнему указывает эту дату. Если Конгресс допустит перерыв, FEMA, по её словам, **перестанет продавать и продлевать полисы NFIP**, но будет оплачивать обоснованные претензии из имеющихся средств; по данным Исследовательской службы Конгресса, действующие полисы сохранятся до конца своего годового срока. FEMA приводит оценку Национальной ассоциации риелторов: перерыв может затронуть около **1 300 сделок с жильём в день**.',
          why: 'Если вы покупаете дом с ипотекой в зоне высокого риска наводнений или ваш полис NFIP продлевается в декабре, свяжитесь с агентом уже сейчас, чтобы полис был оформлен и оплачен до 11 декабря. Новый полис NFIP обычно начинает действовать после 30 дней ожидания, а клиентам Citizens, которым обязателен полис от наводнений, нужно держать его в силе. Смотрите [страхование от наводнений в Хомстеде](/ru/flood-insurance-homestead-fl) и [требование Citizens о страховке от наводнений в 2027 году](/ru/blog/citizens-flood-insurance-requirement-2027).',
          sources: NFIP,
        },
        {
          headline:
            'Обновление: в понедельник местами ливни перед холодным фронтом, во вторник возможен ещё дождь, затем тёплая и в основном более сухая неделя',
          summary:
            'Метеослужба NWS Miami ожидает **местами ливни в понедельник**, в основном слабые и умеренные: **до дюйма** осадков, а в большинстве мест — **меньше полудюйма**; если ливни будут проходить над одним и тем же местом, в худшем реалистичном сценарии может выпасть **2–3 дюйма**. Во **вторник фронт, по прогнозу, остановится над Центральной Флоридой и районом озера Окичоби**, и местами может добавиться ещё до дюйма, прежде чем дожди ослабнут во вторник вечером. Затем к середине недели вероятность дождя снижается: возможны вечерние и ночные ливни на восточном побережье, а дневная температура — **около 85–89 °F**; к следующим выходным может подойти ещё один фронт. Утром в понедельник предупреждений не было. С 1 по 29 ноября в Форт-Лодердейле выпало **19,07 дюйма** осадков (норма на эту дату — 3,59), в Майами — **15,11 дюйма** (норма — 3,44).',
          why: 'После такого дождливого месяца проверьте потолки, чердак и оконные рамы на медленные протечки и плесень и сфотографируйте любое новое повреждение с датой: ущерб, о котором сообщили поздно, труднее подтвердить. Вода, попавшая в дом снаружи на уровне земли, считается наводнением и покрывается только полисом от наводнений, а машину, повреждённую водой, покрывает комплексное покрытие (comprehensive). Смотрите [обратный поток канализации и наводнение](/ru/blog/water-backup-vs-flood-insurance-florida), [страхование от наводнений в Хомстеде](/ru/flood-insurance-homestead-fl) и [comprehensive и collision](/ru/blog/comprehensive-vs-collision-florida).',
          sources: RAIN,
        },
      ],
      extra: [
        {
          type: 'callout',
          title: 'На этой неделе',
          text: 'Сезон ураганов в Атлантике официально заканчивается **сегодня, 30 ноября**. По сводке Национального центра по ураганам, в этом сезоне было **10 именованных штормов, один ураган («Исайас») и один крупный ураган**, а общая активность оказалась примерно на 83% ниже нормы; прогноз центра на 7 утра не ожидает тропических циклонов в ближайшие семь дней. Следующий сезон начнётся **1 июня 2027 года**. Новые формы полисов Citizens применяются со **вторника, 1 декабря**, портал My Safe Florida Home ожидается в **пятницу, 4 декабря**, а программа страхования от наводнений действует **до 23:59 11 декабря**.',
        },
      ],
      extraSources: BOX,
    },
  },
};
