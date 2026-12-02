import type { NewsEdition, NewsSource } from '../types';

// Edition for Wednesday, Dec. 2, 2026 (ET). Facts checked against linked sources.
// Items also logged in /workspace/articles/news_log.md.

const SBA_FL20048: NewsSource = {
  name: 'U.S. Small Business Administration (Federal Register public inspection)',
  date: '2026-12-02',
  url: 'https://public-inspection.federalregister.gov/2026-24515.pdf',
  title: 'Presidential Declaration of a Major Disaster for the State of Florida (FL-20048, FEMA-4957-DR)',
};

const WUSF_INSURANCE: NewsSource = {
  name: 'WUSF',
  date: '2026-12-02',
  url: 'https://www.wusf.org/politics-issues/2026-12-02/new-governor-new-legislature-florida-property-insurance-market',
  title: 'With a new governor and new Legislature, what’s next for Florida’s property insurance market?',
};

const NSF_AMEND3: NewsSource = {
  name: 'News Service of Florida (via Miami Herald)',
  date: '2026-12-02',
  url: 'https://www.miamiherald.com/news/politics-government/state-politics/article318349010.html',
  title: 'Legislative leaders resist DeSantis’ push for special session on Amendment 3',
};

const CITIZENS_NEWS: NewsSource = {
  name: 'Citizens Property Insurance Corporation',
  date: '2026-11-27',
  url: 'https://www.citizensfla.com/news',
  title: 'Citizens News: Current Policies in Force (as of Nov. 27, 2026)',
};

const CITIZENS_PIF_OCT: NewsSource = {
  name: 'Citizens Property Insurance Corporation',
  date: '2026-11-10',
  url: 'https://www.citizensfla.com/-/20261031-policies-in-force',
  title: 'Policies in Force as of Oct. 31, 2026',
};

const NWS_MFL_AFD: NewsSource = {
  name: 'National Weather Service Miami',
  date: '2026-12-02',
  url: 'https://forecast.weather.gov/product.php?site=MFL&issuedby=MFL&product=AFD&format=txt&version=1&glossary=0',
  title: 'Area Forecast Discussion, NWS Miami, 5:45 a.m. EST Wed Dec. 2, 2026',
};

const MSFH_FAQ: NewsSource = {
  name: 'My Safe Florida Home',
  date: '2026-11-06',
  url: 'https://support.mysafeflhome.com/en/support/solutions/articles/156000390446-msfh-program-modernization-faqs',
  title: 'MSFH Program Modernization FAQs',
};

const CITIZENS_BOG: NewsSource = {
  name: 'Citizens Property Insurance Corporation (Florida Administrative Register notice)',
  date: '2026-11-06',
  url: 'https://www.citizensfla.com/documents/20702/43093963/FAR+Notice+BOG+12.09.26.pdf/8c71e985-a198-30ed-b674-76576e50b546?t=1794250193983',
  title: 'Notice of Meeting: Citizens Board of Governors & Committee Meetings, Dec. 9, 2026',
};

const FEMA_REAUTH: NewsSource = {
  name: 'FEMA',
  date: '2026-09-28',
  url: 'https://www.fema.gov/flood-insurance/rules-legislation/congressional-reauthorization',
  title: 'Congressional Reauthorization for the National Flood Insurance Program',
};

const SBA = [SBA_FL20048];
const LEG = [WUSF_INSURANCE, NSF_AMEND3];
const CIT = [CITIZENS_NEWS, CITIZENS_PIF_OCT];
const BOX = [NWS_MFL_AFD, MSFH_FAQ, CITIZENS_BOG, FEMA_REAUTH];

export const edition: NewsEdition = {
  slug: '2026-12-02-broward-sba-loans-insurance-plans-citizens-below-200k',
  datePublished: '2026-12-02',
  translations: {
    en: {
      title:
        'Florida insurance news, Dec. 2, 2026: federal disaster loans for Broward, with Miami-Dade businesses eligible for economic injury loans; lawmakers weigh the governor-elect’s insurance ideas; Citizens drops below 200,000 policies',
      metaTitle: 'Insurance News Dec. 2, 2026: SBA Flood Loans, Citizens Count | M&K',
      description:
        'SBA disaster loans after the November floods (Miami-Dade businesses included for economic injury), lawmakers on insurance and Amendment 3, and Citizens’ policy count.',
      ogAlt:
        'A small storefront with water at its base next to a small house and a document with a green check mark, a columned government building under a blue shield with a house, and a falling bar chart above a house with a palm tree',
      intro:
        'Three updates for South Florida homeowners, drivers and small-business owners this Wednesday. Each item is summarized in our own words, with a link to the original source.',
      items: [
        {
          headline:
            'New: SBA disaster loans open for Broward after the November floods, and Miami-Dade and Palm Beach small businesses can apply for economic injury loans',
          summary:
            'A U.S. Small Business Administration notice filed with the Federal Register on Wednesday (to be published Thursday) confirms SBA disaster loans under the **Nov. 26 federal disaster declaration** for the severe storms and flooding that began **Nov. 16**. In **Broward and Brevard**, homeowners, businesses and private nonprofits can apply for **physical damage loans**, and businesses there can also apply for economic injury loans. In nine neighboring counties, including **Miami-Dade, Palm Beach and Collier**, small businesses, small agricultural cooperatives and private nonprofits can apply for **economic injury loans only**. The deadlines are **Jan. 25, 2027** for physical damage and **Aug. 26, 2027** for economic injury; applications go through the MySBA Loan Portal (lending.sba.gov), and SBA customer service is at 1-800-659-2955.',
          why: 'An SBA loan is a loan you repay, not a grant and not an insurance payment, so file your insurance claim first and keep the claim number and any denial letter. If your business lost income during the flooding, ask your agent whether your policy includes business income coverage and what it requires. See [commercial insurance in Florida City](/en/commercial-insurance-florida-city), [homeowners insurance in Broward County](/en/homeowners-insurance-broward-county-fl) and [the storm claim checklist](/en/blog/hurricane-claim-checklist-florida).',
          sources: SBA,
        },
        {
          headline:
            'New: legislative leaders say they are open to the governor-elect’s property insurance ideas, and want to handle the property tax amendment in the regular session',
          summary:
            'At a Capitol press conference on Tuesday, Senate President Jim Boyd said he had looked at Gov.-elect Byron Donalds’ plan to bring insurance rates down and that lawmakers will discuss it, while House Speaker Sam Garrison said insurers must stay profitable enough to remain in Florida and homeowners must be treated fairly, WUSF reported. Among Donalds’ ideas are an **online scorecard** showing how often insurers approve or deny claims and how quickly they pay, **smaller insurer payments into the Florida Hurricane Catastrophe Fund** when the fund is strong, and putting state grants first toward **hurricane-resistant roofs and windows**. On Amendment 3, Boyd again resisted Gov. Ron DeSantis’ call for a special session — “I don’t want to rush it, because I want to get it right” — and leaders appear to prefer the regular session that starts **March 2**, according to the News Service of Florida. The homestead exemption increase in Amendment 3 takes effect **Jan. 1** without further action by lawmakers.',
          why: 'Nothing changes in your policy today; any new insurance law would most likely come out of the 2027 session. In the meantime, the steps that already count with insurers still work: keep your wind mitigation report current and watch for the My Safe Florida Home relaunch. If you bought a home this year, confirm your homestead exemption with the county property appraiser. See [My Safe Florida Home](/en/blog/my-safe-florida-home-2026) or [get a quote or review](/en/quote).',
          sources: LEG,
        },
        {
          headline:
            'New: Citizens now has fewer than 200,000 policies, down about 20,000 since the end of October',
          summary:
            'Citizens Property Insurance Corporation reports **196,116 policies in force as of Nov. 27, 2026**. Its monthly report counted **216,447** policies at the end of October, so the total has fallen by roughly 20,000 in about four weeks. The new figure comes one month before Citizens’ flood insurance requirement reaches **every new and renewing home policy with wind coverage on Jan. 1, 2027**.',
          why: 'If you are still with Citizens, read every letter you get from Citizens or another company about your policy, including any offer to move your policy and its response date, and check the coverage, deductibles and flood requirement before you decide. A local agent can compare the options with you. See [Citizens and your local agent](/en/blog/citizens-property-insurance-local-agent) and [the Citizens flood requirement for 2027](/en/blog/citizens-flood-insurance-requirement-2027).',
          sources: CIT,
        },
      ],
      extra: [
        {
          type: 'callout',
          title: 'This week',
          text: 'Drivers: the National Weather Service warned of **morning fog, locally dense**, mainly inland and in Southwest Florida, then a mostly dry and warm stretch through the weekend with no watches or warnings in effect; slow down and use low beams in fog. The My Safe Florida Home applicant portal is expected to relaunch **Friday, Dec. 4**. Citizens’ Board of Governors meets **Wednesday, Dec. 9**. The National Flood Insurance Program is authorized through **11:59 p.m. Friday, Dec. 11**, and no extension has been enacted yet; a new NFIP policy usually has a 30-day wait.',
        },
      ],
      extraSources: BOX,
    },
    es: {
      title:
        'Noticias de seguros en Florida, 2 de diciembre de 2026: préstamos federales por desastre para Broward, con negocios de Miami-Dade elegibles para préstamos por daño económico; legisladores estudian las ideas del gobernador electo sobre seguros; Citizens baja de 200,000 pólizas',
      metaTitle: 'Noticias 2 dic. 2026: préstamos de la SBA y pólizas de Citizens | M&K',
      description:
        'Préstamos de la SBA tras las inundaciones de noviembre (negocios de Miami-Dade incluidos por daño económico), legisladores sobre seguros y la Enmienda 3, y el total de Citizens.',
      ogAlt:
        'Una pequeña tienda con agua en la base junto a una casita y un documento con una marca verde, un edificio de gobierno con columnas bajo un escudo azul con una casa, y una gráfica de barras en descenso sobre una casa con una palmera',
      intro:
        'Tres novedades para propietarios, conductores y dueños de pequeños negocios del sur de Florida este miércoles. Cada noticia está resumida con nuestras propias palabras, con enlace a la fuente original.',
      items: [
        {
          headline:
            'Nuevo: la SBA abre préstamos por desastre para Broward tras las inundaciones de noviembre, y los pequeños negocios de Miami-Dade y Palm Beach pueden pedir préstamos por daño económico',
          summary:
            'Un aviso de la Administración de Pequeños Negocios de EE. UU. (SBA), presentado el miércoles ante el Federal Register (se publica el jueves), confirma los préstamos por desastre bajo la **declaración federal del 26 de noviembre** por las tormentas e inundaciones que comenzaron el **16 de noviembre**. En **Broward y Brevard**, propietarios de vivienda, negocios y organizaciones sin fines de lucro pueden solicitar **préstamos por daños físicos**, y los negocios de esos condados también pueden pedir préstamos por daño económico. En nueve condados vecinos, entre ellos **Miami-Dade, Palm Beach y Collier**, los pequeños negocios, las pequeñas cooperativas agrícolas y las organizaciones sin fines de lucro pueden solicitar **solo préstamos por daño económico**. Las fechas límite son el **25 de enero de 2027** para daños físicos y el **26 de agosto de 2027** para daño económico; la solicitud se hace en el portal MySBA Loan Portal (lending.sba.gov), y el servicio al cliente de la SBA atiende en el 1-800-659-2955.',
          why: 'Un préstamo de la SBA hay que devolverlo: no es una subvención ni un pago del seguro. Presente primero su reclamo al seguro y guarde el número de reclamo y cualquier carta de negación. Si su negocio perdió ingresos durante las inundaciones, pregunte a su agente si su póliza incluye cobertura por pérdida de ingresos y qué requisitos tiene. Vea [seguro comercial en Florida City](/es/commercial-insurance-florida-city), [seguro de vivienda en el condado de Broward](/es/homeowners-insurance-broward-county-fl) y [la lista para reclamos por tormenta](/es/blog/hurricane-claim-checklist-florida).',
          sources: SBA,
        },
        {
          headline:
            'Nuevo: los líderes legislativos se muestran abiertos a las ideas del gobernador electo sobre el seguro de propiedad y prefieren tratar la enmienda de impuestos en la sesión ordinaria',
          summary:
            'En una conferencia de prensa en el Capitolio el martes, el presidente del Senado, Jim Boyd, dijo que revisó el plan del gobernador electo Byron Donalds para bajar las tarifas de seguros y que los legisladores lo van a discutir, mientras que el presidente de la Cámara, Sam Garrison, dijo que las aseguradoras deben seguir siendo rentables para quedarse en Florida y que los propietarios deben recibir un trato justo, según WUSF. Entre las ideas de Donalds están una **calificación pública en línea** que muestre con qué frecuencia las aseguradoras aprueban o niegan reclamos y qué tan rápido pagan, **menores aportes de las aseguradoras al Fondo de Catástrofes por Huracanes de Florida** cuando el fondo esté fuerte, y dar prioridad en las subvenciones estatales a **techos y ventanas resistentes a huracanes**. Sobre la Enmienda 3, Boyd volvió a resistir el pedido del gobernador Ron DeSantis de una sesión especial —“no quiero apresurarlo, porque quiero hacerlo bien”— y los líderes parecen preferir la sesión ordinaria que empieza el **2 de marzo**, según el News Service of Florida. El aumento de la exención de vivienda principal (homestead) de la Enmienda 3 entra en vigor el **1 de enero** sin que los legisladores tengan que actuar.',
          why: 'Su póliza no cambia hoy; cualquier ley nueva de seguros saldría, con mayor probabilidad, de la sesión de 2027. Mientras tanto, lo que ya cuenta para las aseguradoras sigue sirviendo: mantenga al día su informe de mitigación de viento y esté atento al relanzamiento de My Safe Florida Home. Si compró casa este año, confirme su exención homestead con el tasador de propiedades del condado. Vea [My Safe Florida Home](/es/blog/my-safe-florida-home-2026) o [pida una cotización o revisión](/es/quote).',
          sources: LEG,
        },
        {
          headline:
            'Nuevo: Citizens ya tiene menos de 200,000 pólizas, unas 20,000 menos que a fines de octubre',
          summary:
            'Citizens Property Insurance Corporation informa **196,116 pólizas vigentes al 27 de noviembre de 2026**. Su informe mensual contaba **216,447** pólizas a fines de octubre, así que el total bajó en unas 20,000 en cerca de cuatro semanas. La nueva cifra llega un mes antes de que el requisito de seguro de inundación de Citizens se aplique a **todas las pólizas de vivienda nuevas y renovadas con cobertura de viento a partir del 1 de enero de 2027**.',
          why: 'Si sigue con Citizens, lea cada carta que reciba de Citizens o de otra compañía sobre su póliza, incluida cualquier oferta para trasladar su póliza y su fecha límite de respuesta, y revise la cobertura, los deducibles y el requisito de inundación antes de decidir. Un agente local puede comparar las opciones con usted. Vea [Citizens y su agente local](/es/blog/citizens-property-insurance-local-agent) y [el requisito de inundación de Citizens para 2027](/es/blog/citizens-flood-insurance-requirement-2027).',
          sources: CIT,
        },
      ],
      extra: [
        {
          type: 'callout',
          title: 'Esta semana',
          text: 'Conductores: el Servicio Nacional de Meteorología advirtió de **neblina por la mañana, localmente densa**, sobre todo en el interior y el suroeste de Florida, y luego días mayormente secos y cálidos hasta el fin de semana, sin vigilancias ni avisos vigentes; con neblina, reduzca la velocidad y use luces bajas. Se espera que el portal de solicitantes de My Safe Florida Home vuelva a abrir el **viernes 4 de diciembre**. La Junta de Gobernadores de Citizens se reúne el **miércoles 9 de diciembre**. El Programa Nacional de Seguro contra Inundaciones está autorizado hasta las **11:59 p. m. del viernes 11 de diciembre**, y todavía no se ha aprobado una extensión; una póliza nueva del NFIP normalmente tiene un período de espera de 30 días.',
        },
      ],
      extraSources: BOX,
    },
    ru: {
      title:
        'Новости страхования во Флориде, 2 декабря 2026: федеральные займы после наводнения для Бровард, бизнесы Майами-Дейд могут получить займы на экономический ущерб; законодатели обсуждают идеи избранного губернатора по страхованию; у Citizens меньше 200 000 полисов',
      metaTitle: 'Новости 2 дек. 2026: займы SBA и число полисов Citizens | M&K',
      description:
        'Займы SBA после ноябрьских наводнений (бизнесы Майами-Дейд — на экономический ущерб), законодатели о страховании и поправке 3, число полисов Citizens.',
      ogAlt:
        'Небольшой магазин с водой у основания рядом с маленьким домом и документом с зелёной галочкой, правительственное здание с колоннами под синим щитом с домиком и падающая столбчатая диаграмма над домом с пальмой',
      intro:
        'Три новости для домовладельцев, водителей и владельцев малого бизнеса Южной Флориды в эту среду. Каждая изложена своими словами, со ссылкой на первоисточник.',
      items: [
        {
          headline:
            'Новое: SBA открыла займы для Бровард после ноябрьского наводнения, а малый бизнес Майами-Дейд и Палм-Бич может подать заявку на займы на экономический ущерб',
          summary:
            'Уведомление Администрации малого бизнеса США (SBA), поданное в Federal Register в среду (публикация в четверг), подтверждает займы на ликвидацию последствий по **федеральной декларации о бедствии от 26 ноября** — за штормы и наводнения, начавшиеся **16 ноября**. В округах **Бровард и Бревард** домовладельцы, компании и некоммерческие организации могут подать заявку на **займы на восстановление имущества**, а компании там же — ещё и на займы на экономический ущерб. В девяти соседних округах, в том числе **Майами-Дейд, Палм-Бич и Коллиер**, малый бизнес, небольшие сельхозкооперативы и некоммерческие организации могут получить **только займы на экономический ущерб**. Крайние сроки — **25 января 2027 года** для займов на имущество и **26 августа 2027 года** для экономического ущерба; заявки подаются через портал MySBA Loan Portal (lending.sba.gov), служба поддержки SBA — 1-800-659-2955.',
          why: 'Заём SBA нужно возвращать: это не грант и не страховая выплата. Сначала подайте страховую претензию и сохраните её номер и письмо об отказе, если оно будет. Если ваш бизнес потерял доход из-за наводнения, спросите агента, есть ли в полисе покрытие потери дохода и какие у него условия. Смотрите [коммерческое страхование во Флорида-Сити](/ru/commercial-insurance-florida-city), [страхование дома в округе Бровард](/ru/homeowners-insurance-broward-county-fl) и [чек-лист по претензии после шторма](/ru/blog/hurricane-claim-checklist-florida).',
          sources: SBA,
        },
        {
          headline:
            'Новое: лидеры Легислатуры готовы обсуждать идеи избранного губернатора по страхованию жилья, а налоговую поправку хотят рассмотреть на очередной сессии',
          summary:
            'На пресс-конференции в Капитолии во вторник председатель Сената Джим Бойд сказал, что изучил план избранного губернатора Байрона Дональдса по снижению страховых тарифов и что законодатели его обсудят, а спикер Палаты представителей Сэм Гаррисон заявил, что страховщики должны оставаться достаточно прибыльными, чтобы не уходить из Флориды, а с домовладельцами должны обращаться справедливо, сообщает WUSF. Среди идей Дональдса — **публичный онлайн-рейтинг** страховщиков: как часто они одобряют или отклоняют претензии и как быстро платят; **меньшие взносы страховщиков во Флоридский фонд ураганных катастроф**, когда фонд финансово крепок; приоритет в госгрантах для **ураганостойких крыш и окон**. По поправке 3 Бойд снова не поддержал призыв губернатора Рона Десантиса к внеочередной сессии — «Я не хочу спешить, потому что хочу сделать это правильно», — и лидеры, судя по всему, предпочитают очередную сессию, которая начнётся **2 марта**, пишет News Service of Florida. Повышение льготы homestead по поправке 3 вступает в силу **1 января** без дополнительных действий законодателей.',
          why: 'Сегодня в вашем полисе ничего не меняется; новые законы о страховании, скорее всего, появятся по итогам сессии 2027 года. А пока по-прежнему работает то, что уже учитывают страховщики: держите отчёт о защите от ветра (wind mitigation) актуальным и следите за перезапуском программы My Safe Florida Home. Если вы купили дом в этом году, проверьте у оценщика недвижимости округа, оформлена ли льгота homestead. Смотрите [My Safe Florida Home](/ru/blog/my-safe-florida-home-2026) или [запросите расчёт или проверку полиса](/ru/quote).',
          sources: LEG,
        },
        {
          headline:
            'Новое: у Citizens теперь меньше 200 000 полисов — примерно на 20 000 меньше, чем в конце октября',
          summary:
            'Citizens Property Insurance Corporation сообщает о **196 116 действующих полисах на 27 ноября 2026 года**. В ежемесячном отчёте на конец октября было **216 447** полисов, то есть за четыре с небольшим недели их стало меньше примерно на 20 000. Новая цифра появилась за месяц до того, как требование Citizens о страховании от наводнения распространится на **все новые и продлеваемые полисы на дом с покрытием от ветра с 1 января 2027 года**.',
          why: 'Если вы по-прежнему застрахованы в Citizens, внимательно читайте все письма о вашем полисе от Citizens или другой компании, включая любые предложения о переводе полиса и срок ответа, и перед решением сравните покрытие, франшизы и требование о страховании от наводнения. Местный агент поможет сравнить варианты. Смотрите [Citizens и ваш местный агент](/ru/blog/citizens-property-insurance-local-agent) и [требование Citizens о страховании от наводнения в 2027 году](/ru/blog/citizens-flood-insurance-requirement-2027).',
          sources: CIT,
        },
      ],
      extra: [
        {
          type: 'callout',
          title: 'На этой неделе',
          text: 'Водителям: Национальная метеослужба предупредила об **утреннем тумане, местами густом**, в основном во внутренних районах и на юго-западе Флориды; дальше до выходных в основном сухо и тепло, предупреждений нет. В тумане снижайте скорость и включайте ближний свет. Портал для заявителей My Safe Florida Home, как ожидается, заработает снова в **пятницу, 4 декабря**. Совет управляющих Citizens собирается в **среду, 9 декабря**. Национальная программа страхования от наводнений действует **до 23:59 в пятницу, 11 декабря**, и продление пока не принято; у нового полиса NFIP обычно 30-дневный период ожидания.',
        },
      ],
      extraSources: BOX,
    },
  },
};
