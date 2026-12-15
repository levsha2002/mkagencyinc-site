import type { NewsEdition, NewsSource } from '../types';

// Edition for Tuesday, Dec. 15, 2026 (ET). Facts checked against linked sources.
// Items also logged in /workspace/articles/news_log.md.

const NWS_TOR_DADE: NewsSource = {
  name: 'National Weather Service Miami (Iowa Environmental Mesonet archive)',
  date: '2026-12-14',
  url: 'https://mesonet.agron.iastate.edu/vtec/f/2026-O-NEW-KMFL-TO-W-0005',
  title: 'Tornado Warning, northern Miami-Dade County, 10:41 p.m. EST Mon Dec. 14, 2026',
};

const NWS_TOR_BROWARD: NewsSource = {
  name: 'National Weather Service Miami (Iowa Environmental Mesonet archive)',
  date: '2026-12-15',
  url: 'https://mesonet.agron.iastate.edu/vtec/f/2026-O-NEW-KMFL-TO-W-0006',
  title: 'Tornado Warning, southern Broward County, 1:13 a.m. EST Tue Dec. 15, 2026',
};

const NWS_AFD: NewsSource = {
  name: 'National Weather Service Miami',
  date: '2026-12-15',
  url: 'https://forecast.weather.gov/product.php?site=MFL&issuedby=MFL&product=AFD&format=txt&version=1&glossary=0',
  title: 'Area Forecast Discussion, NWS Miami, 6:42 a.m. EST Tue Dec. 15, 2026',
};

const FP_PANEL: NewsSource = {
  name: 'Florida Politics',
  date: '2026-12-12',
  url: 'https://floridapolitics.com/archives/837025-fran-haasch-chip-merlin-and-chris-sprowls-join-byron-donalds-insurance-transition-panel/',
  title: 'Fran Haasch, Chip Merlin, and Chris Sprowls join Byron Donalds’ insurance transition panel',
};

const CITIZENS_DEC9: NewsSource = {
  name: 'Citizens Property Insurance Corporation',
  date: '2026-12-09',
  url: 'https://www.citizensfla.com/-/20261209-reforms-a-success.-citizens-at-lowest-policy-count-ever',
  title: 'Reforms a Success. Citizens at Lowest Policy Count Ever',
};

const HC_DATES: NewsSource = {
  name: 'HealthCare.gov',
  date: '2026-12-15',
  url: 'https://www.healthcare.gov/quick-guide/dates-and-deadlines/',
  title: 'Dates and deadlines for 2027 health insurance (page checked Dec. 15, 2026)',
};

const FP_LASTCALL: NewsSource = {
  name: 'Florida Politics',
  date: '2026-12-14',
  url: 'https://floridapolitics.com/archives/837788-last-call-for-12-14-26-a-prime-time-read-of-whats-going-down-in-florida-politics/',
  title: 'Last Call for 12.14.26',
};

const WEATHER = [NWS_TOR_DADE, NWS_TOR_BROWARD, NWS_AFD];
const PANEL = [FP_PANEL, CITIZENS_DEC9];
const HEALTH = [HC_DATES, FP_LASTCALL];

export const edition: NewsEdition = {
  slug: '2026-12-15-overnight-tornado-warnings-insurance-transition-panel-health-deadline',
  datePublished: '2026-12-15',
  translations: {
    en: {
      title:
        'Florida insurance news, Dec. 15, 2026: tornado warnings overnight as the cold front moves through; the governor-elect names an insurance panel; today is the deadline for Jan. 1 health coverage',
      metaTitle: 'Insurance News Dec. 15, 2026: Storms, Insurance Panel | M&K',
      description:
        'Overnight tornado warnings in Miami-Dade and Broward as the front passes, the governor-elect’s new insurance panel, and today’s HealthCare.gov deadline.',
      ogAlt:
        'A storm cloud with lightning and a funnel over a house and a palm tree, a domed government building next to a clipboard with a checklist, and a calendar with a highlighted day beside a document with a green medical cross',
      intro:
        'Three items for South Florida homeowners, drivers and small businesses this Tuesday. Each one is summarized in our own words, with a link to the original source.',
      items: [
        {
          headline: 'Update: tornado warnings in Miami-Dade and Broward overnight, and the front can still bring strong storms and heavy rain today',
          summary:
            'The storm line we flagged this week brought **three tornado warnings** overnight from the National Weather Service in Miami, all based on radar-indicated rotation rather than confirmed tornadoes: at 10:41 p.m. Monday for mostly rural northern Miami-Dade, at 1:13 a.m. Tuesday for southern Broward including Fort Lauderdale, Hollywood, Dania Beach and the airport area, and at 5:12 a.m. for northern Broward, southwestern Palm Beach and southeastern Hendry counties, while a severe thunderstorm warning covered the Weston and Coral Springs area around midnight and a tornado watch ran until 3 a.m. As of Tuesday morning, the weather service had not posted any storm damage reports for the night. In its 6:42 a.m. discussion, it said isolated strong to severe storms can still form along the front **today**, mainly with damaging winds or an isolated tornado, that heavy rain along the front could drop a quick **2 to 3 inches** (very isolated spots up to 5 to 6), and that steady lighter rain lingers behind it into Wednesday morning. After that it turns much cooler, with Wednesday highs near 70 on the east coast and a cool, rainy Thursday, and a small craft advisory stays up for Atlantic waters until 1 p.m. Thursday.',
          why: 'If wind, hail or a falling tree damaged your roof, fence, car or business sign overnight, take photos and video before you clean up, make temporary repairs only to prevent more damage and keep the receipts, then report the claim promptly; Florida now generally gives you one year to report a new property claim. Water that comes in from rising floodwater is not covered by a homeowners or renters policy, and flood damage to a car is generally covered only if you carry comprehensive. See [hurricane and storm claim timelines](/en/blog/hurricane-claim-timeline-florida), [flood insurance](/en/flood-insurance-homestead-fl) and [car insurance in Miami-Dade](/en/car-insurance-miami-dade-county-fl).',
          sources: WEATHER,
        },
        {
          headline: 'Governor-elect Byron Donalds names an eight-member insurance panel for his transition',
          summary:
            'Gov.-elect Byron Donalds’ transition named **eight members to its Insurance Subcommittee** on Friday, Dec. 11, Florida Politics reported. The panel is chaired by homebuilder Carlos Beruff, who also chairs Citizens’ Board of Governors, and John Parker; members include former House Speaker Chris Sprowls, two Tampa Bay attorneys who represent policyholders and accident victims, the head of the Florida Association of Insurance Agents, a former Citizens chief risk officer and the founder of a Florida home insurer. The subcommittee sits under the transition’s Economy & Affordability Committee, and Donalds campaigned on a “Bring Down the Bill” plan aimed at property insurance costs.',
          why: 'A transition panel only gives advice; nothing in your policy changes because of it, and any change to insurance law would still have to pass the Legislature. The nearer date for many homeowners is Citizens’ board meeting on Jan. 7, 2027, on 2027 rate recommendations, which also need approval from state regulators. Keep your renewal paperwork, compare coverage and deductibles, not just the bill, and ask us if a notice is unclear. See [Florida insurance changes in January 2027](/en/blog/florida-insurance-changes-january-2027) and [homeowners insurance in Miami-Dade](/en/homeowners-insurance-miami-dade-county-fl).',
          sources: PANEL,
        },
        {
          headline: 'Today is the last day to pick a HealthCare.gov plan that starts Jan. 1',
          summary:
            'Tuesday, **Dec. 15**, is the last day to enroll in or change a Marketplace health plan on HealthCare.gov for coverage that starts **Jan. 1, 2027**, as long as the first premium is paid. Plans chosen from Dec. 16 through **Jan. 15** start on Feb. 1, and after Jan. 15 you can enroll or switch only if you qualify for a special enrollment period. Florida Politics noted on Dec. 14 that Florida regulators approved an average rate increase of 10.4% for 2027 in the individual health insurance market, which covers plans sold on and off the federal exchange.',
          why: 'If you are self-employed, a 1099 worker or a small-business owner who buys your own coverage, check today whether your plan renews as you expect, and compare deductibles and doctor networks, not only the monthly premium. Health coverage matters for drivers too, because Florida’s required PIP pays only up to $10,000 for injuries in a crash. See [Florida minimum car insurance](/en/blog/florida-minimum-car-insurance-requirements).',
          sources: HEALTH,
        },
      ],
      extra: [
        {
          type: 'callout',
          title: 'Dates to remember',
          text: '**Tuesday, Dec. 15:** last day to enroll on HealthCare.gov for Jan. 1 coverage; Citizens’ last 2026 personal-lines assumption date; storms and heavy rain possible along the front. **Wednesday, Dec. 16:** much cooler. **Thursday, Dec. 17:** cool and rainy; small craft advisory on Atlantic waters until 1 p.m. **Dec. 30:** first 2027 Citizens takeout packets. **Jan. 1, 2027:** Citizens’ flood requirement reaches all wind policies at renewal. **Jan. 7, 2027:** Citizens board meets on 2027 rate recommendations. **Jan. 15, 2027:** HealthCare.gov open enrollment ends. **March 19, 2027:** next NFIP deadline.',
        },
      ],
    },
    es: {
      title:
        'Noticias de seguros en Florida, 15 de diciembre de 2026: avisos de tornado durante la noche al pasar el frente frío; el gobernador electo nombra un panel de seguros; hoy vence el plazo para cobertura médica desde el 1 de enero',
      metaTitle: 'Noticias 15 dic. 2026: tormentas y panel de seguros | M&K',
      description:
        'Avisos de tornado de madrugada en Miami-Dade y Broward al pasar el frente, el nuevo panel de seguros del gobernador electo y el plazo de HealthCare.gov de hoy.',
      ogAlt:
        'Una nube de tormenta con un rayo y un embudo sobre una casa y una palmera, un edificio de gobierno con cúpula junto a un portapapeles con una lista de verificación, y un calendario con un día resaltado al lado de un documento con una cruz médica verde',
      intro:
        'Tres noticias para propietarios, conductores y pequeños negocios del sur de Florida este martes. Cada una está resumida con nuestras propias palabras y enlaza a la fuente original.',
      items: [
        {
          headline: 'Actualización: avisos de tornado en Miami-Dade y Broward durante la noche, y el frente todavía puede traer tormentas fuertes y lluvia intensa hoy',
          summary:
            'La línea de tormentas que anticipamos esta semana provocó **tres avisos de tornado** del Servicio Nacional de Meteorología en Miami durante la noche, todos por rotación detectada por radar y no por tornados confirmados: a las 10:41 p.m. del lunes para una zona mayormente rural del norte de Miami-Dade, a la 1:13 a.m. del martes para el sur de Broward, incluidos Fort Lauderdale, Hollywood, Dania Beach y el área del aeropuerto, y a las 5:12 a.m. para el norte de Broward, el suroeste de Palm Beach y el sureste de Hendry, mientras que un aviso de tormenta severa cubrió el área de Weston y Coral Springs cerca de la medianoche y una vigilancia de tornado estuvo vigente hasta las 3 a.m. Hasta el martes por la mañana, el servicio meteorológico no había publicado reportes de daños de la noche. En su discusión de las 6:42 a.m. indicó que **hoy** todavía pueden formarse tormentas fuertes o severas aisladas a lo largo del frente, sobre todo con vientos dañinos o un tornado aislado; que la lluvia intensa en el frente podría dejar rápidamente **de 2 a 3 pulgadas** (en puntos muy aislados, hasta 5 o 6), y que detrás seguirá una lluvia más ligera hasta el miércoles por la mañana. Después refrescará bastante, con máximas cercanas a 70 grados el miércoles en la costa este y un jueves fresco y lluvioso, y sigue vigente un aviso para embarcaciones pequeñas en aguas del Atlántico hasta la 1 p.m. del jueves.',
          why: 'Si el viento, el granizo o un árbol caído dañó anoche su techo, su cerca, su auto o el letrero de su negocio, tome fotos y video antes de limpiar, haga solo las reparaciones temporales necesarias para evitar más daños, guarde los recibos y reporte el reclamo pronto; en Florida, por lo general, ahora tiene un año para reportar un reclamo nuevo de propiedad. El agua que entra por una inundación no está cubierta por una póliza de propietario o de inquilino, y los daños por inundación a un auto normalmente solo están cubiertos si tiene cobertura amplia (comprehensive). Vea [los plazos de reclamos por huracanes y tormentas](/es/blog/hurricane-claim-timeline-florida), [seguro de inundación](/es/flood-insurance-homestead-fl) y [seguro de auto en Miami-Dade](/es/car-insurance-miami-dade-county-fl).',
          sources: WEATHER,
        },
        {
          headline: 'El gobernador electo Byron Donalds nombra un panel de seguros de ocho miembros para su transición',
          summary:
            'La transición del gobernador electo Byron Donalds nombró el viernes 11 de diciembre a **ocho miembros de su Subcomité de Seguros**, informó Florida Politics. El panel lo presiden el constructor Carlos Beruff, quien también preside la Junta de Gobernadores de Citizens, y John Parker; entre sus miembros están el expresidente de la Cámara de Representantes Chris Sprowls, dos abogados del área de Tampa Bay que representan a asegurados y a víctimas de accidentes, el director de la Asociación de Agentes de Seguros de Florida, un ex director de riesgos de Citizens y el fundador de una aseguradora de viviendas de Florida. El subcomité depende del Comité de Economía y Asequibilidad de la transición, y Donalds hizo campaña con un plan llamado “Bring Down the Bill” (bajar la factura) enfocado en el costo del seguro de propiedad.',
          why: 'Un panel de transición solo da recomendaciones: nada cambia en su póliza por eso, y cualquier cambio en la ley de seguros tendría que aprobarlo la Legislatura. La fecha más cercana para muchos propietarios es la reunión de la junta de Citizens del 7 de enero de 2027 sobre las tarifas recomendadas para 2027, que además necesitan la aprobación de los reguladores estatales. Guarde los documentos de su renovación, compare coberturas y deducibles, no solo el monto, y consúltenos si un aviso no está claro. Vea [los cambios de seguros en Florida en enero de 2027](/es/blog/florida-insurance-changes-january-2027) y [seguro de vivienda en Miami-Dade](/es/homeowners-insurance-miami-dade-county-fl).',
          sources: PANEL,
        },
        {
          headline: 'Hoy es el último día para elegir un plan de HealthCare.gov que empiece el 1 de enero',
          summary:
            'El martes **15 de diciembre** es el último día para inscribirse o cambiar de plan médico del Mercado en HealthCare.gov con cobertura desde el **1 de enero de 2027**, siempre que se pague la primera prima. Los planes elegidos del 16 de diciembre al **15 de enero** empiezan el 1 de febrero, y después del 15 de enero solo se puede inscribir o cambiar de plan si califica para un período especial de inscripción. Florida Politics señaló el 14 de diciembre que los reguladores de Florida aprobaron un aumento promedio de tarifas del 10.4% para 2027 en el mercado de seguros médicos individuales, que incluye los planes vendidos dentro y fuera del mercado federal.',
          why: 'Si trabaja por cuenta propia, cobra con formulario 1099 o tiene un pequeño negocio y compra su propia cobertura, revise hoy si su plan se renueva como espera y compare deducibles y redes de médicos, no solo la prima mensual. La cobertura médica también importa al manejar, porque el PIP obligatorio en Florida paga solo hasta $10,000 por lesiones en un accidente. Vea [el seguro de auto mínimo en Florida](/es/blog/florida-minimum-car-insurance-requirements).',
          sources: HEALTH,
        },
      ],
      extra: [
        {
          type: 'callout',
          title: 'Fechas para recordar',
          text: '**Martes, 15 de diciembre:** último día para inscribirse en HealthCare.gov con cobertura desde el 1 de enero; última fecha de asunción de pólizas personales de Citizens en 2026; posibles tormentas y lluvia intensa con el frente. **Miércoles, 16 de diciembre:** mucho más fresco. **Jueves, 17 de diciembre:** fresco y lluvioso; aviso para embarcaciones pequeñas en el Atlántico hasta la 1 p.m. **30 de diciembre:** primeros paquetes de traspaso de Citizens para 2027. **1 de enero de 2027:** el requisito de seguro de inundación de Citizens se extiende a todas las pólizas con cobertura de viento al renovarse. **7 de enero de 2027:** la junta de Citizens se reúne sobre las tarifas recomendadas para 2027. **15 de enero de 2027:** termina la inscripción abierta de HealthCare.gov. **19 de marzo de 2027:** próximo plazo del NFIP.',
        },
      ],
    },
    ru: {
      title:
        'Новости страхования во Флориде, 15 декабря 2026 года: ночные предупреждения о торнадо при прохождении холодного фронта; избранный губернатор назначил группу по страхованию; сегодня последний день оформить медицинскую страховку с 1 января',
      metaTitle: 'Новости 15 дек. 2026: грозы, группа по страхованию | M&K',
      description:
        'Ночные предупреждения о торнадо в Майами-Дейд и Бровард при прохождении фронта, новая группа избранного губернатора по страхованию и срок HealthCare.gov сегодня.',
      ogAlt:
        'Грозовая туча с молнией и воронкой над домом и пальмой, здание правительства с куполом рядом с планшетом со списком, календарь с выделенным днём рядом с документом с зелёным медицинским крестом',
      intro:
        'Три новости для владельцев жилья, водителей и малого бизнеса Южной Флориды в этот вторник. Каждая пересказана своими словами со ссылкой на первоисточник.',
      items: [
        {
          headline: 'Обновление: ночью в Майами-Дейд и Бровард объявлялись предупреждения о торнадо, а сегодня фронт ещё может принести сильные грозы и ливни',
          summary:
            'Линия гроз, о которой мы предупреждали на этой неделе, принесла ночью **три предупреждения о торнадо** от Национальной метеослужбы в Майами — все по вращению, замеченному радаром, а не по подтверждённым торнадо: в 22:41 в понедельник для преимущественно сельской северной части Майами-Дейд, в 1:13 во вторник для южного Бровард, включая Форт-Лодердейл, Голливуд, Дания-Бич и район аэропорта, и в 5:12 для северного Бровард, юго-запада Палм-Бич и юго-востока Хендри; около полуночи действовало предупреждение о сильной грозе для района Уэстона и Корал-Спрингс, а штормовое оповещение о возможности торнадо (watch) действовало до 3:00. К утру вторника метеослужба не опубликовала ни одного сообщения о ночных повреждениях. В обзоре от 6:42 она указала, что **сегодня** вдоль фронта ещё могут возникнуть отдельные сильные грозы, в основном с порывами ветра, способными вызвать повреждения, или отдельным торнадо; ливень на самом фронте может быстро дать **2–3 дюйма** осадков (в отдельных местах — до 5–6), а за фронтом более слабый дождь продержится до утра среды. Затем заметно похолодает: в среду на восточном побережье около 70 °F, в четверг прохладно и дождливо, а предупреждение для малых судов в водах Атлантики действует до 13:00 четверга.',
          why: 'Если ночью ветер, град или упавшее дерево повредили крышу, забор, машину или вывеску вашего бизнеса, сфотографируйте и снимите повреждения на видео до уборки, делайте только временный ремонт, чтобы не допустить нового ущерба, сохраняйте чеки и сообщите о страховом случае без промедления: во Флориде теперь, как правило, на заявление о новом имущественном убытке отводится один год. Вода от наводнения не покрывается полисом домовладельца или арендатора, а ущерб машине от наводнения обычно покрывается, только если у вас есть комплексное покрытие (comprehensive). См. [сроки по претензиям после ураганов и штормов](/ru/blog/hurricane-claim-timeline-florida), [страхование от наводнения](/ru/flood-insurance-homestead-fl) и [автострахование в Майами-Дейд](/ru/car-insurance-miami-dade-county-fl).',
          sources: WEATHER,
        },
        {
          headline: 'Избранный губернатор Байрон Доналдс назначил группу из восьми человек по страхованию в своей переходной команде',
          summary:
            'Переходная команда избранного губернатора Байрона Доналдса в пятницу, 11 декабря, назвала **восемь членов своего подкомитета по страхованию**, сообщило издание Florida Politics. Возглавляют группу застройщик Карлос Беруфф, который также председательствует в совете управляющих Citizens, и Джон Паркер; в неё вошли бывший спикер Палаты представителей Крис Спроулз, два адвоката из района Тампа-Бэй, представляющие страхователей и пострадавших в ДТП, глава Ассоциации страховых агентов Флориды, бывший директор Citizens по рискам и основатель флоридской компании по страхованию жилья. Подкомитет входит в комитет переходной команды по экономике и доступности жизни, а Доналдс шёл на выборы с планом «Bring Down the Bill» («Снизить счёт»), нацеленным на стоимость страхования имущества.',
          why: 'Переходная группа лишь даёт рекомендации: из-за неё в вашем полисе ничего не меняется, а любые изменения закона о страховании всё равно должна принять Легислатура. Ближайшая дата для многих домовладельцев — заседание совета Citizens 7 января 2027 года по рекомендуемым тарифам на 2027 год, которые затем должны одобрить регуляторы штата. Сохраняйте документы о продлении, сравнивайте покрытие и франшизы, а не только сумму, и обращайтесь к нам, если уведомление непонятно. См. [изменения в страховании Флориды в январе 2027 года](/ru/blog/florida-insurance-changes-january-2027) и [страхование жилья в Майами-Дейд](/ru/homeowners-insurance-miami-dade-county-fl).',
          sources: PANEL,
        },
        {
          headline: 'Сегодня последний день выбрать план на HealthCare.gov с началом действия 1 января',
          summary:
            'Вторник, **15 декабря**, — последний день, чтобы оформить или сменить медицинский план на федеральной бирже HealthCare.gov с покрытием с **1 января 2027 года** при условии оплаты первого взноса. Планы, выбранные с 16 декабря по **15 января**, начнут действовать 1 февраля, а после 15 января оформить или сменить план можно только при праве на особый период регистрации. Florida Politics 14 декабря отметило, что регуляторы Флориды одобрили на 2027 год среднее повышение тарифов на 10,4% на рынке индивидуального медицинского страхования, куда входят планы, продаваемые и на федеральной бирже, и вне её.',
          why: 'Если вы работаете на себя, получаете оплату по форме 1099 или владеете малым бизнесом и сами покупаете страховку, проверьте сегодня, продлевается ли ваш план так, как вы рассчитываете, и сравнивайте франшизы и сети врачей, а не только ежемесячный взнос. Медицинская страховка важна и для водителей: обязательный во Флориде PIP оплачивает травмы в ДТП лишь до $10 000. См. [минимальное автострахование во Флориде](/ru/blog/florida-minimum-car-insurance-requirements).',
          sources: HEALTH,
        },
      ],
      extra: [
        {
          type: 'callout',
          title: 'Даты, которые стоит запомнить',
          text: '**Вторник, 15 декабря:** последний день записи на HealthCare.gov с покрытием с 1 января; последняя в 2026 году дата передачи личных полисов Citizens; возможны грозы и ливни на фронте. **Среда, 16 декабря:** заметно прохладнее. **Четверг, 17 декабря:** прохладно и дождливо; предупреждение для малых судов в Атлантике до 13:00. **30 декабря:** первые пакеты Citizens о передаче полисов на 2027 год. **1 января 2027 года:** требование Citizens о полисе от наводнений распространяется на все полисы с покрытием от ветра при продлении. **7 января 2027 года:** совет Citizens обсуждает рекомендуемые тарифы на 2027 год. **15 января 2027 года:** заканчивается открытая регистрация на HealthCare.gov. **19 марта 2027 года:** следующий срок NFIP.',
        },
      ],
    },
  },
};
