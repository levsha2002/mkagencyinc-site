import type { NewsEdition, NewsSource } from '../types';

// Edition for Wednesday, Dec. 9, 2026 (ET). Facts checked against linked sources.
// Items also logged in /workspace/articles/news_log.md.

const SENATE_APPROPS: NewsSource = {
  name: 'U.S. Senate Committee on Appropriations',
  date: '2026-12-08',
  url: 'https://www.appropriations.senate.gov/news/majority/senate-appropriations-committee-releases-continuing-resolution-two-full-year-funding-bills',
  title: 'Senate Appropriations Committee Releases Continuing Resolution, Two Full-Year Funding Bills',
};

const PLAW_119_103: NewsSource = {
  name: 'GovInfo (Public Law 119-103)',
  date: '2026-09-02',
  url: 'https://www.govinfo.gov/link/plaw/119/public/103?link-type=html',
  title: 'Continuing Appropriations and Extensions Act, 2027 (sec. 139, National Flood Insurance Program)',
};

const POLITICO: NewsSource = {
  name: 'Politico',
  date: '2026-12-09',
  url: 'https://www.politico.com/live-updates/2026/12/09/congress/chambers-race-rival-funding-plans-01200980',
  title: 'Capitol agenda: Chambers race on rival funding plans',
};

const CITIZENS_BOG: NewsSource = {
  name: 'Citizens Property Insurance Corporation',
  date: '2026-12-09',
  url: 'https://www.citizensfla.com/-/20261209-bog',
  title: 'Board of Governors meeting, Dec. 9, 2026: agenda and meeting documents',
};

const CITIZENS_BUDGET: NewsSource = {
  name: 'Citizens Property Insurance Corporation',
  date: '2026-12-09',
  url: 'https://www.citizensfla.com/documents/20702/43093963/20261209+06B+2027+Operating+Budget+CI.pdf/5144e1b5-3a1c-e931-b675-da89c9070dbb?t=1795579048956',
  title: '2027 Operating Budget: financial schedules and supporting information',
};

const CITIZENS_PLAN: NewsSource = {
  name: 'Citizens Property Insurance Corporation',
  date: '2026-12-09',
  url: 'https://www.citizensfla.com/documents/20702/43093963/20261209+06E+Amendment+to+Plan+of+Operation+re+Clearinghouse+combined.pdf/6d0c36f9-0da7-4455-62d5-4065fa3f826a?t=1795579050315',
  title: 'Amendment to the Plan of Operation per section 627.3518 (clearinghouse)',
};

const MIAMIDADE_G20: NewsSource = {
  name: 'Miami-Dade County Transportation and Public Works',
  date: '2026-12-08',
  url: 'https://www.miamidade.gov/g20/',
  title: 'G20 Leaders’ Summit: Prepare for Countywide Traffic Impacts & Detours, Dec. 10–16',
};

const CBS_G20: NewsSource = {
  name: 'CBS News Miami',
  date: '2026-12-07',
  url: 'https://www.cbsnews.com/miami/news/g20-doral-barriers-northwest-41st-street-turnpike-closures-miami-beach-cancels-lane-closures/',
  title: 'Miami Beach cancels G20 lane closures, parking bans after delegation moves to Doral',
};

const NWS_AFD: NewsSource = {
  name: 'National Weather Service Miami',
  date: '2026-12-09',
  url: 'https://forecast.weather.gov/product.php?site=MFL&issuedby=MFL&product=AFD&format=txt&version=1&glossary=0',
  title: 'Area Forecast Discussion, NWS Miami, 6:25 a.m. EST Wed Dec. 9, 2026',
};

const NFIP = [SENATE_APPROPS, PLAW_119_103, POLITICO];
const CITIZENS = [CITIZENS_BOG, CITIZENS_BUDGET, CITIZENS_PLAN];
const G20 = [MIAMIDADE_G20, CBS_G20];
const WEATHER = [NWS_AFD];

export const edition: NewsEdition = {
  slug: '2026-12-09-flood-extension-text-citizens-board-g20-detours-weekend-chill',
  datePublished: '2026-12-09',
  translations: {
    en: {
      title:
        'Florida insurance news, Dec. 9, 2026: stopgap text would carry flood insurance to March 19; Citizens’ board meets on its 2027 budget; Miami-Dade details G20 detours; a chilly weekend morning ahead',
      metaTitle: 'Insurance News Dec. 9, 2026: Flood Extension Text, Citizens | M&K',
      description:
        'Stopgap text that would extend the NFIP to March 19, Citizens’ board agenda and 2027 budget, new G20 detours in Miami-Dade, and a cool weekend after Thursday’s front.',
      ogAlt:
        'A domed government building next to a calendar and a house with a dashed water line, a meeting table with documents, a road with an orange barrier and detour arrow under an airplane, and a thermometer with a rain cloud',
      intro:
        'Four items for South Florida homeowners, drivers and small businesses this Wednesday. Each one is summarized in our own words, with a link to the original source.',
      items: [
        {
          headline: 'Update: stopgap bill text would carry the flood insurance program to March 19, 2027',
          summary:
            'House and Senate appropriators released the text of a stopgap funding bill on Tuesday, Dec. 8, that would push the end date of the current stopgap law from Dec. 11 to **March 19, 2027**; the Senate committee says its version matches the House text apart from minor changes. Under that September law, the National Flood Insurance Program’s authority is tied to the same end date (section 139), so if the new bill is passed and signed, NFIP authority would also run through March 19. Politico reported Wednesday that House leaders want to pass their narrower bill today while Senate Republicans push for a broader agreement. Nothing has been signed yet, so the program’s deadline is still **11:59 p.m. on Friday, Dec. 11**.',
          why: 'Until a bill is actually signed, treat Dec. 11 as the real deadline: if you are buying a home that needs an NFIP flood policy, or your NFIP policy renews soon, finish the application and payment before then. See [the NFIP and the Dec. 11 date](/en/blog/nfip-reauthorization-deadline-december-2026) and [flood insurance](/en/flood-insurance-homestead-fl).',
          sources: NFIP,
        },
        {
          headline: 'Citizens’ board meets today on a smaller 2027 budget, a commercial clearinghouse change and an interim CEO',
          summary:
            'Citizens Property Insurance Corp.’s Board of Governors meets Wednesday in Palmetto, and the meeting documents are now posted. The proposed 2027 operating budget expects about **189,000 policies** in force at the end of 2027, slightly below the roughly 191,000 projected for the end of 2026. The consent agenda also includes an amendment to Citizens’ plan of operation that would allow two clearinghouses for commercial policies, one for authorized insurers and one for approved surplus lines insurers, following a 2026 change in state law; if the board approves it, the amendment still needs approval from the Financial Services Commission. The board is also set to consider an interim president and CEO; the outcome of today’s votes was not yet available when we published.',
          why: 'If you own a business property or manage an association insured with Citizens, note that once the commercial clearinghouses are approved and running, a qualifying private-market offer can make a commercial risk ineligible for Citizens; read any offer carefully and compare coverage before you decide. Homeowners: nothing changes today. See [commercial insurance](/en/commercial-insurance-florida-city) and [homeowners insurance in Miami-Dade](/en/homeowners-insurance-miami-dade-county-fl).',
          sources: CITIZENS,
        },
        {
          headline: 'Update: Miami-Dade lists new G20 detours starting as early as Thursday; Miami Beach scales back',
          summary:
            'Miami-Dade’s transportation department said Tuesday that summit-related closures and detours may begin as early as **Thursday, Dec. 10**, and last through Dec. 16. New details include a full closure of NW 36th/41st Street between NW 87th Avenue and Florida’s Turnpike on Monday, Dec. 14, from 3 to 6:30 p.m., and closed Palmetto Expressway exit ramps to NW 36th Street from 6 a.m. to 10 p.m. on both Dec. 14 and 15; South Miami Avenue in Coconut Grove is set to close from 10 a.m. to 3 p.m. on Dec. 14, and travelers heading to MIA are told to allow extra time Dec. 10–16. Meanwhile, CBS News Miami reported that Miami Beach canceled planned lane closures and parking restrictions on Collins Avenue between 44th and 47th streets after a delegation moved its stay to Doral.',
          why: 'If you run a business or send crews around Doral, move deliveries and service calls away from Dec. 14–15, tell employees about the detours and check FL511 before each trip. See [commercial insurance](/en/commercial-insurance-florida-city) and [car insurance in Miami-Dade](/en/car-insurance-miami-dade-county-fl).',
          sources: G20,
        },
        {
          headline: 'Update: a weak front Thursday, a chilly Saturday morning, then a wetter start to next week',
          summary:
            'The National Weather Service in Miami expects Thursday’s cold front to arrive weakened, with rain chances of only about 20–30% at most, highest near Lake Okeechobee and northern Palm Beach County, and gusty northwest winds around 25 mph Thursday night into Friday. Behind it, Saturday morning lows are forecast in the mid-to-upper 40s inland and the low-to-mid 50s elsewhere, before a quick warm-up to the low 80s by Sunday. Forecasters also see deeper moisture moving in early next week, with rain chances of 60–80% by Tuesday and a possibility of strong storms, though timing and intensity are still uncertain.',
          why: 'Bring sensitive plants and pets inside Friday night; if you use a space heater, keep it at least three feet from anything that can burn and plug it straight into the wall. Before next week’s rain, clear gutters and drains, and boat owners should check lines for the windy end of the week. See [homeowners insurance in Miami-Dade](/en/homeowners-insurance-miami-dade-county-fl) and [boat insurance](/en/boat-insurance-florida).',
          sources: WEATHER,
        },
      ],
      extra: [
        {
          type: 'callout',
          title: 'Dates to remember',
          text: '**Thu, Dec. 10:** first G20 detours possible around Doral; weak cold front, windy at night. **Fri, Dec. 11, 11:59 p.m.:** NFIP authority expires unless a new law is signed. **Sat, Dec. 12:** chilly morning, 40s inland. **Mon–Tue, Dec. 14–15:** G20 closures, including the Turnpike on Monday and Palmetto ramps to NW 36th Street; check FL511.',
        },
      ],
    },
    es: {
      title:
        'Noticias de seguros en Florida, 9 de diciembre de 2026: el texto de la prórroga llevaría el seguro de inundación hasta el 19 de marzo; la junta de Citizens se reúne por su presupuesto 2027; Miami-Dade detalla los desvíos del G20; se acerca una mañana fría de fin de semana',
      metaTitle: 'Noticias 9 dic. 2026: prórroga del NFIP, Citizens | M&K',
      description:
        'El texto que prorrogaría el NFIP hasta el 19 de marzo, la agenda y el presupuesto 2027 de Citizens, nuevos desvíos del G20 y un fin de semana fresco tras el frente.',
      ogAlt:
        'Un edificio de gobierno con cúpula junto a un calendario y una casa con una línea de agua punteada, una mesa de reunión con documentos, una carretera con una barrera naranja y una flecha de desvío bajo un avión, y un termómetro con una nube de lluvia',
      intro:
        'Cuatro noticias de este miércoles para propietarios de vivienda, conductores y pequeños negocios del sur de Florida. Cada una está resumida con nuestras propias palabras y enlaza a la fuente original.',
      items: [
        {
          headline: 'Actualización: el texto de la prórroga extendería el programa de seguro de inundación hasta el 19 de marzo de 2027',
          summary:
            'Los comités de asignaciones de la Cámara y del Senado publicaron el martes 8 de diciembre el texto de una ley de financiamiento provisional que movería la fecha final de la prórroga vigente del 11 de diciembre al **19 de marzo de 2027**; el comité del Senado dice que su versión coincide con la de la Cámara salvo cambios menores. Según la ley de septiembre, la autoridad del Programa Nacional de Seguro contra Inundaciones (NFIP) está atada a esa misma fecha (sección 139), así que si la nueva ley se aprueba y se firma, el NFIP también seguiría vigente hasta el 19 de marzo. Politico informó el miércoles que los líderes de la Cámara quieren aprobar hoy su versión más limitada, mientras los republicanos del Senado buscan un acuerdo más amplio. Todavía no hay nada firmado, así que el plazo del programa sigue siendo las **11:59 p.m. del viernes 11 de diciembre**.',
          why: 'Mientras no se firme una ley, tome el 11 de diciembre como el plazo real: si va a comprar una vivienda que necesita una póliza de inundación del NFIP, o su póliza del NFIP se renueva pronto, complete la solicitud y el pago antes de esa fecha. Vea [el NFIP y la fecha del 11 de diciembre](/es/blog/nfip-reauthorization-deadline-december-2026) y [seguro de inundación](/es/flood-insurance-homestead-fl).',
          sources: NFIP,
        },
        {
          headline: 'La junta de Citizens se reúne hoy: presupuesto 2027 más reducido, un cambio para pólizas comerciales y un CEO interino',
          summary:
            'La Junta de Gobernadores de Citizens Property Insurance Corp. se reúne este miércoles en Palmetto, y los documentos de la reunión ya están publicados. El presupuesto operativo propuesto para 2027 prevé unas **189,000 pólizas** vigentes a fines de 2027, un poco menos que las cerca de 191,000 proyectadas para fines de 2026. La agenda también incluye una enmienda al plan de operación de Citizens que permitiría dos centros de intercambio (clearinghouses) para pólizas comerciales, uno para aseguradoras autorizadas y otro para aseguradoras de líneas excedentes aprobadas, tras un cambio en la ley estatal de 2026; si la junta la aprueba, la enmienda aún necesita la aprobación de la Comisión de Servicios Financieros. La junta también considerará nombrar un presidente y CEO interino; el resultado de las votaciones de hoy no estaba disponible al publicar esta edición.',
          why: 'Si tiene un local comercial o administra una asociación asegurada con Citizens, tenga en cuenta que, una vez aprobados y en marcha los centros comerciales, una oferta del mercado privado que cumpla los requisitos puede dejar ese riesgo comercial fuera de la elegibilidad de Citizens; lea con cuidado cualquier oferta y compare las coberturas antes de decidir. Para propietarios de vivienda, hoy no cambia nada. Vea [seguro comercial](/es/commercial-insurance-florida-city) y [seguro de vivienda en Miami-Dade](/es/homeowners-insurance-miami-dade-county-fl).',
          sources: CITIZENS,
        },
        {
          headline: 'Actualización: Miami-Dade publica nuevos desvíos del G20 desde el jueves; Miami Beach reduce sus cierres',
          summary:
            'El departamento de transporte de Miami-Dade informó el martes que los cierres y desvíos por la cumbre podrían empezar ya el **jueves 10 de diciembre** y durar hasta el 16. Entre los nuevos detalles: cierre total de la NW 36th/41st Street entre la NW 87th Avenue y el Florida’s Turnpike el lunes 14 de diciembre de 3:00 a 6:30 p.m., y las salidas del Palmetto Expressway hacia la NW 36th Street cerradas de 6 a.m. a 10 p.m. el 14 y el 15; la South Miami Avenue en Coconut Grove cerrará de 10 a.m. a 3 p.m. el 14, y se pide a quienes vayan al aeropuerto MIA que salgan con más tiempo del 10 al 16. Por otra parte, CBS News Miami informó que Miami Beach canceló los cierres de carriles y las restricciones de estacionamiento previstos en Collins Avenue entre las calles 44 y 47, después de que una delegación trasladara su alojamiento a Doral.',
          why: 'Si tiene un negocio o envía cuadrillas por la zona de Doral, mueva entregas y visitas de servicio fuera del 14 y 15 de diciembre, avise a sus empleados de los desvíos y consulte FL511 antes de cada viaje. Vea [seguro comercial](/es/commercial-insurance-florida-city) y [seguro de auto en Miami-Dade](/es/car-insurance-miami-dade-county-fl).',
          sources: G20,
        },
        {
          headline: 'Actualización: un frente débil el jueves, una mañana fría el sábado y un inicio de semana más lluvioso',
          summary:
            'El Servicio Nacional de Meteorología en Miami espera que el frente frío del jueves llegue debilitado, con una probabilidad de lluvia de apenas un 20–30% como máximo, mayor cerca del lago Okeechobee y el norte de Palm Beach, y rachas del noroeste de unas 25 mph entre el jueves por la noche y el viernes. Después, las mínimas del sábado por la mañana rondarían los 45–49 °F tierra adentro y los 50–55 °F en el resto, antes de un rápido regreso a los 80 y pocos grados el domingo. Los meteorólogos también ven más humedad a comienzos de la próxima semana, con probabilidades de lluvia del 60–80% para el martes y posibles tormentas fuertes, aunque el momento y la intensidad todavía son inciertos.',
          why: 'Entre plantas delicadas y mascotas el viernes por la noche; si usa un calentador portátil, manténgalo al menos a tres pies de cualquier cosa que pueda quemarse y conéctelo directo a la pared. Antes de las lluvias de la próxima semana, limpie canaletas y desagües, y si tiene bote, revise las amarras por el viento de fin de semana. Vea [seguro de vivienda en Miami-Dade](/es/homeowners-insurance-miami-dade-county-fl) y [seguro de bote](/es/boat-insurance-florida).',
          sources: WEATHER,
        },
      ],
      extra: [
        {
          type: 'callout',
          title: 'Fechas para recordar',
          text: '**Jueves 10 de diciembre:** posibles primeros desvíos del G20 en Doral; frente frío débil y viento por la noche. **Viernes 11 de diciembre, 11:59 p.m.:** vence la autoridad del NFIP si no se firma una nueva ley. **Sábado 12 de diciembre:** mañana fría, en los 40 °F tierra adentro. **Lunes 14 y martes 15:** cierres por el G20, incluido el Turnpike el lunes y las salidas del Palmetto hacia la NW 36th Street; consulte FL511.',
        },
      ],
    },
    ru: {
      title:
        'Страховые новости Флориды, 9 декабря 2026 года: текст временного закона продлил бы страхование от наводнений до 19 марта; совет Citizens обсуждает бюджет на 2027 год; Майами-Дейд уточняет объезды из-за G20; впереди прохладное утро выходных',
      metaTitle: 'Новости 9 дек. 2026: продление NFIP, совет Citizens | M&K',
      description:
        'Текст закона, продлевающего NFIP до 19 марта, повестка и бюджет Citizens на 2027 год, новые объезды из-за G20 и прохладные выходные после фронта.',
      ogAlt:
        'Здание с куполом рядом с календарём и домом с пунктирной линией воды, стол для совещаний с документами, дорога с оранжевым барьером и стрелкой объезда под самолётом, термометр и дождевое облако',
      intro:
        'Четыре новости этой среды для владельцев жилья, водителей и малого бизнеса Южной Флориды. Каждая пересказана своими словами, со ссылкой на первоисточник.',
      items: [
        {
          headline: 'Обновление: текст временного закона продлил бы программу страхования от наводнений до 19 марта 2027 года',
          summary:
            'Во вторник, 8 декабря, комитеты по ассигнованиям Палаты представителей и Сената опубликовали текст временного закона о финансировании, который переносит дату окончания действующего временного закона с 11 декабря на **19 марта 2027 года**; сенатский комитет сообщает, что его версия совпадает с текстом Палаты, за исключением небольших правок. По сентябрьскому закону полномочия Национальной программы страхования от наводнений (NFIP) привязаны к той же дате (раздел 139), поэтому если новый закон примут и подпишут, NFIP тоже продолжит работу до 19 марта. Politico в среду сообщило, что руководство Палаты хочет принять свой, более узкий, вариант уже сегодня, а республиканцы в Сенате добиваются более широкой договорённости. Пока ничего не подписано, поэтому срок программы по-прежнему — **23:59 в пятницу, 11 декабря**.',
          why: 'Пока закон не подписан, считайте 11 декабря реальным сроком: если вы покупаете дом, для которого нужен полис NFIP от наводнения, или ваш полис NFIP скоро продлевается, завершите заявку и оплату до этой даты. Подробнее — [NFIP и дата 11 декабря](/ru/blog/nfip-reauthorization-deadline-december-2026) и [страхование от наводнений](/ru/flood-insurance-homestead-fl).',
          sources: NFIP,
        },
        {
          headline: 'Совет Citizens собирается сегодня: урезанный бюджет на 2027 год, изменение для коммерческих полисов и временный CEO',
          summary:
            'Совет управляющих Citizens Property Insurance Corp. собирается в среду в Палметто, документы к заседанию уже опубликованы. Проект операционного бюджета на 2027 год исходит из того, что к концу 2027 года будет действовать около **189 000 полисов** — немного меньше примерно 191 000, ожидаемых на конец 2026 года. В повестке также поправка к плану работы Citizens, которая позволит создать два «клиринговых центра» (clearinghouse) для коммерческих полисов — один для лицензированных страховщиков и один для одобренных страховщиков рынка surplus lines — после изменения закона штата в 2026 году; если совет её одобрит, поправку ещё должна утвердить Комиссия по финансовым услугам. Совет также рассмотрит назначение временного президента и CEO; на момент публикации итоги сегодняшних голосований ещё не были известны.',
          why: 'Если у вас коммерческая недвижимость или вы управляете ассоциацией, застрахованной в Citizens, учтите: когда коммерческие клиринговые центры одобрят и запустят, подходящее предложение частного рынка может лишить коммерческий объект права на полис Citizens; внимательно читайте любое предложение и сравнивайте покрытие, прежде чем решать. Для владельцев домов сегодня ничего не меняется. Подробнее — [коммерческое страхование](/ru/commercial-insurance-florida-city) и [страхование жилья в Майами-Дейд](/ru/homeowners-insurance-miami-dade-county-fl).',
          sources: CITIZENS,
        },
        {
          headline: 'Обновление: Майами-Дейд публикует новые объезды из-за G20 уже с четверга; Майами-Бич сокращает перекрытия',
          summary:
            'Транспортный департамент Майами-Дейд сообщил во вторник, что перекрытия и объезды из-за саммита могут начаться уже в **четверг, 10 декабря**, и продлиться до 16 декабря. Среди новых подробностей — полное перекрытие NW 36th/41st Street между NW 87th Avenue и Florida’s Turnpike в понедельник, 14 декабря, с 15:00 до 18:30, а также закрытые съезды с Palmetto Expressway на NW 36th Street с 6:00 до 22:00 и 14, и 15 декабря; South Miami Avenue в Коконат-Гроув закроют с 10:00 до 15:00 14 декабря, а тем, кто едет в аэропорт MIA, советуют закладывать больше времени с 10 по 16 декабря. Тем временем CBS News Miami сообщило, что Майами-Бич отменил запланированные перекрытия полос и ограничения парковки на Collins Avenue между 44-й и 47-й улицами, после того как одна из делегаций перенесла проживание в Дорал.',
          why: 'Если у вас бизнес или бригады работают в районе Дорала, перенесите доставки и выезды с 14–15 декабря на другие дни, предупредите сотрудников об объездах и проверяйте FL511 перед каждой поездкой. Подробнее — [коммерческое страхование](/ru/commercial-insurance-florida-city) и [автострахование в Майами-Дейд](/ru/car-insurance-miami-dade-county-fl).',
          sources: G20,
        },
        {
          headline: 'Обновление: слабый фронт в четверг, прохладное утро в субботу и дождливое начало следующей недели',
          summary:
            'Национальная метеослужба в Майами ожидает, что холодный фронт в четверг придёт ослабленным: вероятность дождя не выше 20–30%, больше всего у озера Окичоби и на севере округа Палм-Бич, а с вечера четверга до пятницы — порывы северо-западного ветра около 25 миль/ч. За фронтом минимальная температура утром в субботу составит около 45–49 °F (7–9 °C) вглубь от побережья и 50–55 °F (10–13 °C) в остальных районах, а к воскресенью быстро вернётся тепло — до 80–83 °F. Синоптики также видят приток влаги в начале следующей недели: вероятность дождя ко вторнику 60–80%, возможны сильные грозы, хотя сроки и интенсивность пока неясны.',
          why: 'В пятницу вечером занесите в дом теплолюбивые растения и питомцев; если пользуетесь обогревателем, держите его минимум в трёх футах (около метра) от всего, что может загореться, и включайте прямо в розетку. До дождей следующей недели прочистите водостоки и дренаж, а владельцам лодок стоит проверить швартовы перед ветреным концом недели. Подробнее — [страхование жилья в Майами-Дейд](/ru/homeowners-insurance-miami-dade-county-fl) и [страхование лодок](/ru/boat-insurance-florida).',
          sources: WEATHER,
        },
      ],
      extra: [
        {
          type: 'callout',
          title: 'Даты, которые стоит запомнить',
          text: '**Четверг, 10 декабря:** возможны первые объезды из-за G20 в Дорале; слабый холодный фронт, ночью ветрено. **Пятница, 11 декабря, 23:59:** истекают полномочия NFIP, если не подписан новый закон. **Суббота, 12 декабря:** холодное утро, вглубь от побережья около 45–49 °F. **Понедельник и вторник, 14–15 декабря:** перекрытия из-за G20, в том числе Turnpike в понедельник и съезды с Palmetto на NW 36th Street; проверяйте FL511.',
        },
      ],
    },
  },
};
