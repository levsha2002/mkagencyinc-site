import type { NewsEdition, NewsSource } from '../types';

// Edition for Friday, Dec. 4, 2026 (ET). Facts checked against linked sources.
// Items also logged in /workspace/articles/news_log.md.

const WSUN_CR: NewsSource = {
  name: 'The Washington Sun',
  date: '2026-12-03',
  url: 'https://www.washingtonsun.com/congress/senate-leaders-government-funding-shutdown-weeklong-stopgap-iran-war',
  title: 'Senate Leaders Don’t Rule Out a Weeklong Stopgap as Funding Talks Continue',
};

const QZ_CR: NewsSource = {
  name: 'Quartz (citing Reuters)',
  date: '2026-12-04',
  url: 'https://qz.com/thune-funding-deal-text-needed-before-monday-avoid-shutdown-120326',
  title: 'Senate Majority Leader John Thune said funding deal text is needed before Monday',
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

const WMO_ENSO: NewsSource = {
  name: 'World Meteorological Organization',
  date: '2026-12-03',
  url: 'https://wmo.int/news/media-centre/record-breaking-el-nino-set-continue-until-least-march-2027',
  title: 'Record-breaking El Niño set to continue until at least March 2027',
};

const CPC_OUTLOOK: NewsSource = {
  name: 'NOAA Climate Prediction Center',
  date: '2026-11-19',
  url: 'https://www.cpc.ncep.noaa.gov/products/predictions/long_range/fxus05.html',
  title: 'Prognostic Discussion for Long-Lead Seasonal Outlooks (issued Nov. 19, 2026)',
};

const HERALD_BUDGET: NewsSource = {
  name: 'Miami Herald',
  date: '2026-12-03',
  url: 'https://www.miamiherald.com/news/local/community/miami-dade/article318366158.html',
  title: 'Miami-Dade faces almost $600M budget shortfall next year after Amendment 3 vote',
};

const LOCAL10_BUDGET: NewsSource = {
  name: 'WPLG Local 10',
  date: '2026-12-03',
  url: 'https://www.local10.com/news/local/2026/12/03/amendment-3-raises-concerns-over-millions-in-lost-property-tax-revenue/',
  title: 'Amendment 3 raises concerns over millions in lost property tax revenue',
};

const IJ_ROOFER: NewsSource = {
  name: 'Insurance Journal',
  date: '2026-12-01',
  url: 'https://www.insurancejournal.com/news/southeast/2026/12/01/894099.htm',
  title: 'Florida Roofing Company to Shut Down After Complaints, Lawsuit by Attorney General',
};

const COURT_ROOFER: NewsSource = {
  name: 'Duval County Circuit Court (consent final judgment, via Insurance Journal)',
  date: '2026-10-16',
  url: 'https://www.insurancejournal.com/app/uploads/2026/12/Consent-order-FRS.pdf',
  title: 'Consent Final Judgment, Office of the Attorney General v. Florida Roof Specialists, Inc., et al.',
};

const NWS_MFL_AFD: NewsSource = {
  name: 'National Weather Service Miami',
  date: '2026-12-04',
  url: 'https://forecast.weather.gov/product.php?site=MFL&issuedby=MFL&product=AFD&format=txt&version=1&glossary=0',
  title: 'Area Forecast Discussion, NWS Miami, 6:22 a.m. EST Fri Dec. 4, 2026',
};

const MSFH_FAQ: NewsSource = {
  name: 'My Safe Florida Home',
  date: '2026-11-06',
  url: 'https://support.mysafeflhome.com/en/support/solutions/articles/156000390446-msfh-program-modernization-faqs',
  title: 'MSFH Program Modernization FAQs',
};

const NFIP = [WSUN_CR, QZ_CR, FEMA_REAUTH, CRS_LAPSE];
const ENSO = [WMO_ENSO, CPC_OUTLOOK];
const BUDGET = [HERALD_BUDGET, LOCAL10_BUDGET];
const ROOFER = [IJ_ROOFER, COURT_ROOFER];
const BOX = [NWS_MFL_AFD, MSFH_FAQ];

export const edition: NewsEdition = {
  slug: '2026-12-04-funding-deadline-el-nino-winter-miami-dade-budget-roofer-order',
  datePublished: '2026-12-04',
  translations: {
    en: {
      title:
        'Florida insurance news, Dec. 4, 2026: Senate needs bill text this weekend to beat the Dec. 11 flood insurance deadline; a record El Niño points to a wet Florida winter; Miami-Dade’s Amendment 3 budget gap; a roofer ordered to shut down',
      metaTitle: 'Insurance News Dec. 4, 2026: NFIP Deadline, Wet Winter | M&K',
      description:
        'The Dec. 11 flood insurance deadline in Congress, a record El Niño and a wet winter outlook for Florida, Miami-Dade’s Amendment 3 budget gap, and a court order against a roofer.',
      ogAlt:
        'A calendar page with an orange highlighted day above a house with a dashed water line, a dark rain cloud over a full rain gauge and a palm tree, a columned government building next to a falling bar chart, and a roof with a red stop sign and a document with a red X',
      intro:
        'Four updates for South Florida homeowners, drivers and small-business owners this Friday. Each item is summarized in our own words, with a link to the original source.',
      items: [
        {
          headline:
            'Update: one week before the Dec. 11 deadline, the Senate needs funding bill text this weekend, and a one-week patch is the fallback',
          summary:
            'Senate Majority Leader John Thune said Thursday that a year-end funding deal is still “a work in progress” and that bill text would have to be released this weekend to set up votes before federal funding, and with it the National Flood Insurance Program’s current authority, runs out after **Friday, Dec. 11**, The Washington Sun reported. Thune also left open a short **one-week stopgap** to buy more time, while most parties say they would prefer a bill that lasts through March. Reuters, as summarized by Quartz, reported that Thune has scheduled a procedural vote early next week on a House bill that would carry the deal. Nothing has passed yet; if NFIP authority lapses, existing flood policies stay in force until the end of their term and valid claims are still paid, but FEMA would stop selling and renewing policies until Congress acts.',
          why: 'If you are closing on a home in a flood zone or your NFIP flood policy renews in the next few weeks, finish the application and payment before Dec. 11 instead of waiting on Congress. A new flood policy usually takes effect after a 30-day wait. See [flood insurance](/en/flood-insurance-homestead-fl) and [the Citizens flood insurance requirement](/en/blog/citizens-flood-insurance-requirement-2027).',
          sources: NFIP,
        },
        {
          headline:
            'New: the record El Niño is expected to last into spring 2027, and NOAA’s winter outlook favors a wetter-than-normal season for Florida',
          summary:
            'The World Meteorological Organization said Thursday that the current El Niño, the strongest since modern records began in 1950, is close to its peak and has a near-100% chance of continuing through **March 2027** (80% for March–May). Its seasonal update lists above-average rainfall as likely for the northern Caribbean and parts of North America. NOAA’s Climate Prediction Center, in its Nov. 19 winter outlook, gives **Florida**, southern Georgia and the coastal Carolinas a **greater than 70% chance** of above-normal precipitation for December through February, the highest odds it shows anywhere in the country. A seasonal outlook describes the odds for the whole season and can’t predict a single storm.',
          why: 'Most homeowners, condo and renters policies don’t cover flood, so a wet winter is a good reason to check whether you have a flood policy, and to clear gutters and look for roof leaks before the rain. Water that backs up through drains is a separate coverage question, and a flooded car is covered only with comprehensive. See [flood insurance](/en/flood-insurance-homestead-fl), [water backup vs. flood](/en/blog/water-backup-vs-flood-insurance-florida) and [roof age and home insurance](/en/blog/roof-age-home-insurance-florida).',
          sources: ENSO,
        },
        {
          headline:
            'New: Miami-Dade projects a budget gap of almost $600 million after Amendment 3, and the mayor calls a higher tax rate a last resort',
          summary:
            'Mayor Daniella Levine Cava told union and nonprofit leaders on Wednesday that the county has to close a gap of about **$586 million** for the budget year that begins in fall 2027: a previously forecast shortfall of about **$200 million** plus roughly **$386 million** in property-tax revenue lost in Amendment 3’s first year, the Miami Herald reported. In a statement published by Local 10, the county projects that loss grows to **$697 million** the following year. A Nov. 30 memo froze hiring for nonessential jobs, and the mayor said spending cuts come first, with a higher millage (tax) rate considered only if cuts can’t balance the budget; a detailed report on options is due in January.',
          why: 'Your insurance coverage doesn’t change because of this. Amendment 3 lowers the taxable value of homesteaded homes starting with the late-2027 tax bills, but the county sets its tax rate separately, so if you pay taxes through mortgage escrow, review each new escrow statement. Your dwelling coverage should match the cost to rebuild, not the assessed or taxable value. See [homeowners insurance in Miami-Dade County](/en/homeowners-insurance-miami-dade-county-fl) or [get a quote or review](/en/quote).',
          sources: BUDGET,
        },
        {
          headline:
            'New: a Jacksonville roofing company must shut down and drop liens under a court judgment won by the Florida Attorney General',
          summary:
            'Florida Roof Specialists and Minorcan Construction Group agreed to a consent judgment in the Attorney General’s lawsuit, filed after more than 130 consumers complained that they were promised new roofs paid mostly by insurance and were later billed for more than their policies paid, Insurance Journal reported Tuesday. The judgment, entered in Duval County court in October, bars the companies from doing business in Florida except to wind down, and sets a **$500,000** judgment, of which **$450,000** goes to consumer relief. They must also release construction liens and drop pending lawsuits tied to contracts that didn’t state the cost or include a good-faith estimate, and the owner may no longer own a residential roofing company.',
          why: 'After storm damage, don’t sign a roofing contract that doesn’t spell out the cost or a good-faith estimate, check the contractor’s license with the state (DBPR), and call your insurer or agent before you sign anything that involves your claim. Your policy pays for covered damage minus your deductible, and you can be billed for anything beyond that. See [the storm claim checklist](/en/blog/hurricane-claim-checklist-florida) and [roof age and home insurance](/en/blog/roof-age-home-insurance-florida).',
          sources: ROOFER,
        },
      ],
      extra: [
        {
          type: 'callout',
          title: 'This weekend',
          text: 'Weather: the National Weather Service in Miami expects much warmer than average weather through early next week, with highs in the mid to upper 80s, near records in some spots, lows in the mid 70s and a moderate heat risk across the region; a few showers and storms are possible this afternoon, mainly from Alligator Alley north, with breezy southeast winds. If you work outdoors or run an outdoor crew, plan for water, shade and breaks. The redesigned My Safe Florida Home applicant portal is scheduled to reopen **today, Dec. 4**, and current applications are being moved to the new system. NFIP authority runs through **11:59 p.m. Friday, Dec. 11**.',
        },
      ],
      extraSources: BOX,
    },
    es: {
      title:
        'Noticias de seguros en Florida, 4 de diciembre de 2026: el Senado necesita el texto de la ley este fin de semana para salvar el plazo del 11 de diciembre del seguro de inundación; un El Niño récord anuncia un invierno lluvioso en Florida; el hueco presupuestario de Miami-Dade por la Enmienda 3; un techador obligado a cerrar',
      metaTitle: 'Noticias 4 dic. 2026: plazo del NFIP e invierno lluvioso | M&K',
      description:
        'El plazo del 11 de diciembre del seguro de inundación en el Congreso, un El Niño récord y un invierno lluvioso para Florida, el déficit de Miami-Dade por la Enmienda 3 y una orden judicial contra un techador.',
      ogAlt:
        'Una hoja de calendario con un día resaltado en naranja sobre una casa con una línea de agua punteada, una nube oscura de lluvia sobre un pluviómetro lleno y una palmera, un edificio de gobierno con columnas junto a un gráfico de barras en descenso, y un techo con una señal roja de alto y un documento con una X roja',
      intro:
        'Cuatro novedades para dueños de casa, conductores y pequeños negocios del sur de Florida este viernes. Cada noticia está resumida con nuestras propias palabras y enlaza a la fuente original.',
      items: [
        {
          headline:
            'Actualización: a una semana del plazo del 11 de diciembre, el Senado necesita el texto de la ley de fondos este fin de semana, y una prórroga de una semana es el plan B',
          summary:
            'El líder de la mayoría del Senado, John Thune, dijo el jueves que el acuerdo de fondos de fin de año sigue siendo “un trabajo en curso” y que el texto tendría que publicarse este fin de semana para programar las votaciones antes de que se acaben los fondos federales, y con ellos la autorización actual del Programa Nacional de Seguro contra Inundaciones (NFIP), al terminar el **viernes 11 de diciembre**, según The Washington Sun. Thune tampoco descartó una prórroga corta de **una semana** para ganar tiempo, aunque la mayoría de las partes prefiere una ley que dure hasta marzo. Reuters, según el resumen de Quartz, informó que Thune programó para principios de la próxima semana una votación de procedimiento sobre un proyecto de la Cámara que serviría de vehículo para el acuerdo. Todavía no se ha aprobado nada; si la autorización del NFIP vence, las pólizas de inundación vigentes siguen activas hasta el final de su plazo y los reclamos válidos se siguen pagando, pero FEMA dejaría de vender y renovar pólizas hasta que actúe el Congreso.',
          why: 'Si va a cerrar la compra de una casa en zona inundable o su póliza de inundación del NFIP se renueva en las próximas semanas, complete la solicitud y el pago antes del 11 de diciembre en vez de esperar al Congreso. Una póliza de inundación nueva normalmente entra en vigor después de 30 días de espera. Vea [seguro de inundación](/es/flood-insurance-homestead-fl) y [el requisito de seguro de inundación de Citizens](/es/blog/citizens-flood-insurance-requirement-2027).',
          sources: NFIP,
        },
        {
          headline:
            'Nuevo: se espera que el El Niño récord dure hasta la primavera de 2027, y el pronóstico de invierno de NOAA favorece una temporada más lluviosa de lo normal en Florida',
          summary:
            'La Organización Meteorológica Mundial informó el jueves que el actual El Niño, el más fuerte desde que comenzaron los registros modernos en 1950, está cerca de su punto máximo y tiene una probabilidad cercana al 100% de continuar hasta **marzo de 2027** (80% para marzo–mayo). Su actualización estacional señala como probables lluvias por encima del promedio en el norte del Caribe y partes de Norteamérica. El Centro de Predicción Climática de NOAA, en su pronóstico de invierno del 19 de noviembre, da a **Florida**, el sur de Georgia y la costa de las Carolinas una **probabilidad superior al 70%** de lluvias por encima de lo normal entre diciembre y febrero, la más alta que muestra en todo el país. Un pronóstico estacional describe las probabilidades de toda la temporada y no puede anticipar una tormenta concreta.',
          why: 'La mayoría de las pólizas de vivienda, condominio e inquilino no cubren inundaciones, así que un invierno lluvioso es buena razón para revisar si tiene póliza de inundación, limpiar canaletas y buscar goteras en el techo antes de las lluvias. El agua que regresa por los desagües es otra cuestión de cobertura, y un auto inundado solo está cubierto si tiene cobertura amplia (comprehensive). Vea [seguro de inundación](/es/flood-insurance-homestead-fl), [desbordamiento de desagües vs. inundación](/es/blog/water-backup-vs-flood-insurance-florida) y [la edad del techo y el seguro de vivienda](/es/blog/roof-age-home-insurance-florida).',
          sources: ENSO,
        },
        {
          headline:
            'Nuevo: Miami-Dade proyecta un déficit de casi $600 millones tras la Enmienda 3, y la alcaldesa dice que subir la tasa de impuestos sería el último recurso',
          summary:
            'La alcaldesa Daniella Levine Cava dijo el miércoles a líderes sindicales y de organizaciones sin fines de lucro que el condado debe cerrar un hueco de unos **$586 millones** en el año presupuestario que comienza en el otoño de 2027: un déficit ya previsto de unos **$200 millones** más alrededor de **$386 millones** en ingresos por impuestos a la propiedad que se perderán en el primer año de la Enmienda 3, según el Miami Herald. En un comunicado publicado por Local 10, el condado calcula que esa pérdida subirá a **$697 millones** el año siguiente. Un memorando del 30 de noviembre congeló las contrataciones para puestos no esenciales, y la alcaldesa dijo que primero vendrán los recortes de gastos y que una tasa de impuestos (millage) más alta solo se consideraría si los recortes no bastan; en enero se presentará un informe detallado con opciones.',
          why: 'Su cobertura de seguro no cambia por esto. La Enmienda 3 reduce el valor imponible de las viviendas con homestead a partir de las facturas de impuestos de finales de 2027, pero el condado fija su tasa por separado, así que si paga los impuestos a través del escrow de su hipoteca, revise cada nuevo estado de cuenta. La cobertura de la vivienda debe reflejar el costo de reconstrucción, no el valor tasado ni el imponible. Vea [seguro de vivienda en el condado de Miami-Dade](/es/homeowners-insurance-miami-dade-county-fl) o [pida una cotización o revisión](/es/quote).',
          sources: BUDGET,
        },
        {
          headline:
            'Nuevo: una empresa de techos de Jacksonville debe cerrar y retirar gravámenes por un fallo judicial obtenido por la Fiscalía General de Florida',
          summary:
            'Florida Roof Specialists y Minorcan Construction Group aceptaron un fallo por consentimiento en la demanda de la Fiscalía General, presentada después de que más de 130 consumidores se quejaran de que les prometieron techos nuevos pagados en su mayor parte por el seguro y luego les cobraron más de lo que pagó su póliza, informó Insurance Journal el martes. El fallo, dictado en octubre en un tribunal del condado de Duval, prohíbe a las empresas operar en Florida salvo para liquidar sus actividades y fija una sentencia de **$500,000**, de los cuales **$450,000** se destinan a compensar a los consumidores. Además deben liberar los gravámenes de construcción (liens) y retirar las demandas pendientes vinculadas a contratos que no indicaban el costo ni incluían un estimado de buena fe, y el dueño ya no puede ser propietario de una empresa de techos residenciales.',
          why: 'Si su casa sufre daños por una tormenta, no firme un contrato de techo que no indique el costo o un estimado de buena fe, verifique la licencia del contratista con el estado (DBPR) y llame a su aseguradora o agente antes de firmar cualquier documento relacionado con su reclamo. Su póliza paga el daño cubierto menos el deducible, y le pueden cobrar cualquier monto adicional. Vea [la lista para reclamos por tormenta](/es/blog/hurricane-claim-checklist-florida) y [la edad del techo y el seguro de vivienda](/es/blog/roof-age-home-insurance-florida).',
          sources: ROOFER,
        },
      ],
      extra: [
        {
          type: 'callout',
          title: 'Este fin de semana',
          text: 'Clima: el Servicio Nacional de Meteorología en Miami prevé temperaturas muy por encima del promedio hasta principios de la próxima semana, con máximas de entre 85 y 89 °F, cerca de récords en algunos lugares, mínimas alrededor de 75 °F y riesgo de calor moderado en toda la región; esta tarde podrían caer algunos aguaceros y tormentas, sobre todo de Alligator Alley hacia el norte, con viento racheado del sureste. Si trabaja al aire libre o tiene una cuadrilla en exteriores, prevea agua, sombra y descansos. El portal renovado de My Safe Florida Home está programado para reabrir **hoy, 4 de diciembre**, y las solicitudes actuales se están pasando al nuevo sistema. La autorización del NFIP vence a las **11:59 p.m. del viernes 11 de diciembre**.',
        },
      ],
      extraSources: BOX,
    },
    ru: {
      title:
        'Страховые новости Флориды, 4 декабря 2026: Сенату нужен текст законопроекта уже в эти выходные, чтобы успеть к сроку 11 декабря по страхованию от наводнений; рекордный Эль-Ниньо обещает дождливую зиму во Флориде; дефицит бюджета Майами-Дейд из-за поправки 3; кровельную компанию обязали закрыться',
      metaTitle: 'Новости 4 дек. 2026: срок NFIP и дождливая зима | M&K',
      description:
        'Срок 11 декабря по страхованию от наводнений в Конгрессе, рекордный Эль-Ниньо и прогноз дождливой зимы во Флориде, дефицит бюджета Майами-Дейд из-за поправки 3 и решение суда против кровельщика.',
      ogAlt:
        'Лист календаря с выделенным оранжевым днём над домом с пунктирной линией воды, тёмная дождевая туча над полным дождемером и пальма, здание с колоннами рядом с падающей столбчатой диаграммой, крыша с красным знаком «стоп» и документ с красным крестом',
      intro:
        'Четыре новости для домовладельцев, водителей и владельцев малого бизнеса Южной Флориды в эту пятницу. Каждая изложена своими словами, со ссылкой на первоисточник.',
      items: [
        {
          headline:
            'Обновление: за неделю до срока 11 декабря Сенату нужен текст закона о финансировании уже в эти выходные, а запасной вариант — продление на одну неделю',
          summary:
            'Лидер сенатского большинства Джон Тьюн заявил в четверг, что договорённость о финансировании на конец года всё ещё «в работе» и что текст нужно опубликовать в эти выходные, чтобы успеть назначить голосования до того, как после **пятницы, 11 декабря**, закончится федеральное финансирование, а вместе с ним и нынешние полномочия Национальной программы страхования от наводнений (NFIP), сообщает The Washington Sun. Тьюн также не исключил короткое продление на **одну неделю**, чтобы выиграть время, хотя большинство сторон предпочли бы закон до марта. По данным Reuters в пересказе Quartz, Тьюн назначил на начало следующей недели процедурное голосование по законопроекту Палаты представителей, который станет основой сделки. Пока ничего не принято; если полномочия NFIP истекут, действующие полисы от наводнений сохранят силу до конца срока, а обоснованные претензии будут оплачиваться, но FEMA перестанет продавать и продлевать полисы, пока Конгресс не примет решение.',
          why: 'Если вы покупаете дом в зоне затопления или ваш полис NFIP продлевается в ближайшие недели, оформите заявку и оплату до 11 декабря, не дожидаясь решения Конгресса. Новый полис от наводнений обычно вступает в силу через 30 дней. Подробнее: [страхование от наводнений](/ru/flood-insurance-homestead-fl) и [требование Citizens о страховке от наводнений](/ru/blog/citizens-flood-insurance-requirement-2027).',
          sources: NFIP,
        },
        {
          headline:
            'Новое: рекордный Эль-Ниньо продлится до весны 2027 года, а зимний прогноз NOAA говорит о более дождливом, чем обычно, сезоне во Флориде',
          summary:
            'Всемирная метеорологическая организация сообщила в четверг, что нынешний Эль-Ниньо — самый сильный с начала современных наблюдений в 1950 году — близок к пику, и вероятность того, что он сохранится до **марта 2027 года**, близка к 100% (на март–май — 80%). В её сезонном обзоре осадки выше нормы названы вероятными для северной части Карибского бассейна и части Северной Америки. Центр климатических прогнозов NOAA в зимнем прогнозе от 19 ноября даёт **Флориде**, югу Джорджии и побережью Каролин **вероятность выше 70%** осадков выше нормы с декабря по февраль — это самые высокие шансы по всей стране. Сезонный прогноз описывает вероятности на весь сезон и не может предсказать отдельный шторм.',
          why: 'Большинство полисов для дома, кондо и арендаторов не покрывают наводнения, поэтому дождливая зима — хороший повод проверить, есть ли у вас полис от наводнений, прочистить водостоки и поискать протечки в крыше до начала дождей. Вода, которая поднимается через канализацию, — отдельный вопрос покрытия, а затопленная машина покрывается только при наличии comprehensive. Подробнее: [страхование от наводнений](/ru/flood-insurance-homestead-fl), [обратный поток канализации и наводнение](/ru/blog/water-backup-vs-flood-insurance-florida) и [возраст крыши и страховка дома](/ru/blog/roof-age-home-insurance-florida).',
          sources: ENSO,
        },
        {
          headline:
            'Новое: Майами-Дейд ожидает дефицит бюджета почти в $600 млн из-за поправки 3, а мэр называет повышение налоговой ставки крайней мерой',
          summary:
            'Мэр Даниэлла Левин Кава в среду сказала руководителям профсоюзов и некоммерческих организаций, что округу предстоит закрыть дыру примерно в **$586 млн** в бюджетном году, который начнётся осенью 2027 года: это ранее прогнозируемый дефицит около **$200 млн** плюс примерно **$386 млн** недополученного налога на недвижимость в первый год действия поправки 3, сообщает Miami Herald. Согласно заявлению, опубликованному Local 10, на следующий год округ оценивает потери уже в **$697 млн**. Меморандум от 30 ноября заморозил найм на неключевые должности; мэр сказала, что сначала будут сокращаться расходы, а более высокую ставку налога (millage) рассмотрят, только если сокращений не хватит. Подробный доклад с вариантами ожидается в январе.',
          why: 'Ваша страховка от этого не меняется. Поправка 3 снижает налогооблагаемую стоимость домов с homestead начиная с налоговых счетов конца 2027 года, но ставку округ устанавливает отдельно, поэтому, если налоги идут через escrow ипотеки, проверяйте каждую новую выписку. Страховая сумма на дом должна соответствовать стоимости восстановления, а не оценочной или налогооблагаемой стоимости. Подробнее: [страхование дома в округе Майами-Дейд](/ru/homeowners-insurance-miami-dade-county-fl) или [расчёт или проверка полиса](/ru/quote).',
          sources: BUDGET,
        },
        {
          headline:
            'Новое: кровельная компания из Джексонвилла должна закрыться и снять залоговые права по решению суда, которого добилась генеральная прокуратура Флориды',
          summary:
            'Florida Roof Specialists и Minorcan Construction Group согласились на мировое решение суда по иску генерального прокурора, поданному после жалоб более 130 потребителей: им обещали новые крыши, оплаченные в основном страховкой, а потом выставляли счёт сверх того, что заплатил полис, сообщил во вторник Insurance Journal. Решение, вынесенное в октябре судом округа Дювал, запрещает компаниям работать во Флориде, кроме сворачивания дел, и устанавливает взыскание в **$500 000**, из которых **$450 000** пойдут на компенсации потребителям. Компании также должны снять строительные залоги (liens) и отозвать иски по договорам, в которых не была указана стоимость или добросовестная смета, а владельцу запрещено владеть компанией по ремонту крыш жилых домов.',
          why: 'Если дом пострадал от шторма, не подписывайте договор на крышу без указанной стоимости или добросовестной сметы, проверьте лицензию подрядчика в штате (DBPR) и позвоните страховщику или агенту, прежде чем подписывать что-либо, связанное с вашей претензией. Полис оплачивает покрытый ущерб за вычетом франшизы, а всё сверх этого вам могут выставить к оплате. Подробнее: [чек-лист для претензии после шторма](/ru/blog/hurricane-claim-checklist-florida) и [возраст крыши и страховка дома](/ru/blog/roof-age-home-insurance-florida).',
          sources: ROOFER,
        },
      ],
      extra: [
        {
          type: 'callout',
          title: 'В эти выходные',
          text: 'Погода: Национальная метеослужба в Майами ожидает погоду намного теплее обычного до начала следующей недели — днём от 85 до 89 °F (около 29–32 °C), местами близко к рекордам, ночью около 75 °F (около 24 °C), с умеренным риском перегрева по всему региону; сегодня днём возможны отдельные ливни и грозы, в основном к северу от Alligator Alley, при порывистом юго-восточном ветре. Если вы работаете на улице или у вас бригада на объектах, запаситесь водой, тенью и перерывами. Обновлённый портал My Safe Florida Home должен снова открыться **сегодня, 4 декабря**; текущие заявки переносятся в новую систему. Полномочия NFIP действуют **до 23:59 в пятницу, 11 декабря**.',
        },
      ],
      extraSources: BOX,
    },
  },
};
