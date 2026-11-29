import type { NewsEdition, NewsSource } from '../types';

// Edition for Sunday, Nov. 29, 2026 (ET). Facts checked against linked sources.
// Items also logged in /workspace/articles/news_log.md.

const CITIZENS_FORMS: NewsSource = {
  name: 'Citizens Property Insurance Corporation',
  date: '2026-10-01',
  url: 'https://www.citizensfla.com/-/20261001-2026-form-changes-1',
  title: 'Personal Lines: 2026 Form Changes (effective for new and renewal business Dec. 1, 2026)',
};

const BAYNEWS9_MSFH: NewsSource = {
  name: 'Bay News 9 (Spectrum News)',
  date: '2026-11-26',
  url: 'https://baynews9.com/fl/tampa/news/2026/11/26/revamped-my-safe-florida-home-website-set-to-relaunch-dec-4',
  title: "Revamped 'My Safe Florida Home' website set for relaunch",
};

const MSFH_FAQ: NewsSource = {
  name: 'My Safe Florida Home Support Center',
  date: '2026-11-06',
  url: 'https://support.mysafeflhome.com/en/support/solutions/articles/156000390446-msfh-program-modernization-faqs',
  title: 'MSFH Program Modernization FAQs',
};

const NWS_MFL_AFD: NewsSource = {
  name: 'National Weather Service Miami',
  date: '2026-11-29',
  url: 'https://forecast.weather.gov/product.php?site=MFL&issuedby=MFL&product=AFD&format=txt&version=1&glossary=0',
  title: 'Area Forecast Discussion, NWS Miami, 5:36 a.m. EST Sun Nov 29, 2026',
};

const NWS_CLI_FLL: NewsSource = {
  name: 'National Weather Service Miami',
  date: '2026-11-29',
  url: 'https://forecast.weather.gov/product.php?site=MFL&issuedby=FLL&product=CLI&format=txt&version=1&glossary=0',
  title: 'Fort Lauderdale Climate Summary for Nov. 28, 2026',
};

const NWS_CLI_MIA: NewsSource = {
  name: 'National Weather Service Miami',
  date: '2026-11-29',
  url: 'https://forecast.weather.gov/product.php?site=MFL&issuedby=MIA&product=CLI&format=txt&version=1&glossary=0',
  title: 'Miami Climate Summary for Nov. 28, 2026',
};

const HOLLYWOOD_RECOVERY: NewsSource = {
  name: 'City of Hollywood',
  date: '2026-11-28',
  url: 'https://www.hollywoodfl.org/CivicAlerts.aspx?AID=1899',
  title: 'Hollywood Flood Recovery: More Assistance and Community Resources Available',
};

const FEMA_REAUTH: NewsSource = {
  name: 'FEMA',
  date: '2026-09-28',
  url: 'https://www.fema.gov/flood-insurance/rules-legislation/congressional-reauthorization',
  title: 'Congressional Reauthorization for the National Flood Insurance Program',
};

const NHC_TWO: NewsSource = {
  name: 'National Hurricane Center',
  date: '2026-11-29',
  url: 'https://www.nhc.noaa.gov/text/MIATWOAT.shtml',
  title: 'Tropical Weather Outlook, 7 a.m. EST Sun Nov 29, 2026',
};

const FORMS = [CITIZENS_FORMS];
const MSFH = [BAYNEWS9_MSFH, MSFH_FAQ];
const RAIN = [NWS_MFL_AFD, NWS_CLI_FLL, NWS_CLI_MIA];
const HOLLYWOOD = [HOLLYWOOD_RECOVERY];
const BOX = [FEMA_REAUTH, NHC_TWO];

export const edition: NewsEdition = {
  slug: '2026-11-29-citizens-form-changes-safe-home-portal-monday-rain-hollywood-help',
  datePublished: '2026-11-29',
  translations: {
    en: {
      title:
        'Florida insurance news, Nov. 29, 2026: new Citizens policy forms take effect Dec. 1, the My Safe Florida Home portal is still set for Dec. 4, Monday rain before a warmer week, and more flood help in Hollywood',
      metaTitle: 'Insurance News Nov. 29, 2026: Citizens Forms, MSFH Portal | M&K',
      description:
        'Citizens policy form changes from Dec. 1, the My Safe Florida Home portal reopening Dec. 4, Monday showers then a warm week, and new flood recovery help in Hollywood.',
      ogAlt:
        'A policy document with a calendar page next to a house, a laptop showing a house under a green refresh arrow, a sun behind a light rain cloud with a palm, and a box fan, a dehumidifier and sandbags',
      intro:
        'Four updates for South Florida homeowners, drivers and small-business owners this Sunday. Each item is summarized in our own words, with a link to the original source.',
      items: [
        {
          headline:
            'Coming Tuesday: Citizens’ updated personal policy forms take effect Dec. 1, with changes for short-term rentals, required flood coverage and appraisal disputes',
          summary:
            'Citizens says the Office of Insurance Regulation approved new editions of its personal lines policy forms that apply to **new and renewal policies from Dec. 1, 2026**. On HO-3, HO-4, HO-6 and HO-8 forms, a home **rented to guests more than three times in a calendar year for stays shorter than 30 days** (or one calendar month), or advertised as regularly rented to guests, is treated as a business, and the liability section excludes that activity. For policyholders who must carry flood insurance, a new condition says **wind losses may not be covered if the required flood policy is not in force on the date of the loss**, and Citizens may ask you to sign a form releasing your flood policy information and **return it within 30 days**. If the two appraisers can’t agree on the amount of a loss, **either you or Citizens** can now ask the state Division of Administrative Hearings to arbitrate, and renewal packages with wind coverage will include a new wind-driven rain notice.',
          why: 'If you rent out your home or a room on a short-term rental platform, talk with your agent before your renewal, because liability for those guests may not be covered. Keep any required flood policy in force for the whole year, answer a flood-information request within 30 days, and read the new notices in your renewal package. See [the Citizens flood requirement for 2027](/en/blog/citizens-flood-insurance-requirement-2027), [a local agent for Citizens](/en/blog/citizens-property-insurance-local-agent) and [the year-end renewal checklist](/en/blog/year-end-homeowners-renewal-checklist-florida).',
          sources: FORMS,
        },
        {
          headline:
            'Update: the My Safe Florida Home portal is still scheduled to reopen Dec. 4, and current applicants will get a password reset',
          summary:
            'A project manager for the state’s technology vendor said at a Nov. 26 conference in Clearwater that the redesigned **My Safe Florida Home portal is scheduled to relaunch Dec. 4** and that **no existing or pending application will be delayed** by the upgrade, Bay News 9 reported. Approved applicants can keep scheduling home inspections, but new applications are paused until the new site opens. Current applicants will get a **password reset** when it goes live, and state officials said applications already submitted will stay active. By November the program counted more than 319,000 registered homes and more than 335,000 reviewed applications; the program’s own FAQ, posted Nov. 6, also gives Dec. 4 as the expected launch date.',
          why: 'If you already applied, watch for the password-reset email after Dec. 4 and sign in only through the official My Safe Florida Home site, not through links in unexpected texts. If you have a wind mitigation inspection report, send a copy to your agent so it can be reviewed for your policy. See [our My Safe Florida Home guide](/en/blog/my-safe-florida-home-2026) and [wind mitigation inspections](/en/blog/wind-mitigation-inspection-florida).',
          sources: MSFH,
        },
        {
          headline:
            'Update: showers return Monday, then rain chances trend down from Tuesday as a warm week sets in',
          summary:
            'NWS Miami’s Sunday morning discussion calls for a mostly dry Sunday, a few showers possible along the East Coast tonight, then **scattered to numerous showers Monday** as a front approaches, with **up to an inch of rain** through Monday night and, in a reasonable worst case, **localized 2 to 3 inches**, mainly in Southwest Florida and around Lake Okeechobee. On Saturday the forecast had pointed to Tuesday for the most widespread rain; now the front is expected to **stall near the lake on Tuesday and gradually wash out**, with rain chances trending down by midweek, leaving mostly evening and overnight showers along the East Coast and highs in the **mid to upper 80s**, 5 to 8 degrees above normal. Another front may bring rain chances back next weekend. Through Nov. 28, Fort Lauderdale has had **19.07 inches** of rain this month (normal for the date 3.49 inches) and Miami **15.11 inches** (normal 3.35).',
          why: 'With the ground still soaked, clear gutters and yard drains before Monday, and don’t drive through standing water. Water rising into a home is covered only by a flood policy, which usually has a 30-day wait if new, and a car damaged by flooding needs comprehensive coverage. See [flood insurance in Homestead](/en/flood-insurance-homestead-fl), [water backup vs. flood](/en/blog/water-backup-vs-flood-insurance-florida) and [comprehensive vs. collision](/en/blog/comprehensive-vs-collision-florida).',
          sources: RAIN,
        },
        {
          headline:
            'Update: Hollywood adds flood recovery help, including damage reporting for homes and cars, drying supplies and help for businesses',
          summary:
            'The City of Hollywood updated its flood recovery page on **Nov. 28**. Residents applying for federal aid should choose **Broward County and Disaster 4957** at DisasterAssistance.gov or call 1-800-621-3362, and the city has an **online portal to report property or vehicle damage** (home damage can also be reported at 311 or 954-831-4000). The **Driftwood Community Center, 3000 N. 69th Ave.**, is handing out hygiene and cleaning kits, **one fan per household** and a **limited number of dehumidifiers** for residents with storm damage, while supplies last, with a photo ID showing a Hollywood address. Businesses that need flood cleanup buckets, tarps or temporary power can contact the state’s **ESF 18 team at 850-815-4925**.',
          why: 'Reporting damage to the city or to FEMA doesn’t open an insurance claim, so report it to your insurance company too, and keep receipts for fans, dehumidifiers and cleanup, since policies generally expect you to take reasonable steps to prevent further damage. Flood damage to a car falls under comprehensive coverage. See [homeowners insurance in Hollywood](/en/homeowners-insurance-hollywood-fl), [car insurance in Hollywood](/en/car-insurance-hollywood-fl) and [the storm claim checklist](/en/blog/hurricane-claim-checklist-florida).',
          sources: HOLLYWOOD,
        },
      ],
      extra: [
        {
          type: 'callout',
          title: 'This week',
          text: 'Citizens’ new policy forms apply from **Tuesday, Dec. 1**, and the My Safe Florida Home portal is expected back **Friday, Dec. 4**. The National Flood Insurance Program is authorized **through 11:59 p.m. on Dec. 11** (12 days left; FEMA’s reauthorization page has not changed since Sept. 28), and a new NFIP policy usually starts after a 30-day wait. The National Hurricane Center expects no tropical cyclones in the next seven days, and the Atlantic hurricane season officially ends **Monday, Nov. 30**.',
        },
      ],
      extraSources: BOX,
    },
    es: {
      title:
        'Noticias de seguros en Florida, 29 de noviembre de 2026: los nuevos formularios de póliza de Citizens rigen desde el 1 de diciembre, el portal de My Safe Florida Home sigue previsto para el 4 de diciembre, lluvia el lunes antes de una semana cálida y más ayuda por las inundaciones en Hollywood',
      metaTitle: 'Noticias de seguros 29 nov. 2026: Citizens y portal MSFH | M&K',
      description:
        'Cambios en las pólizas de Citizens desde el 1 de diciembre, el portal de My Safe Florida Home vuelve el 4 de diciembre, lluvia el lunes y nueva ayuda en Hollywood.',
      ogAlt:
        'Un documento de póliza con una hoja de calendario junto a una casa, una laptop que muestra una casa bajo una flecha verde de actualización, un sol detrás de una nube con poca lluvia y una palma, y un ventilador, un deshumidificador y sacos de arena',
      intro:
        'Cuatro novedades para propietarios de vivienda, conductores y dueños de pequeños negocios del sur de Florida este domingo. Cada punto está resumido con nuestras propias palabras, con enlace a la fuente original.',
      items: [
        {
          headline:
            'Este martes: los formularios actualizados de las pólizas personales de Citizens entran en vigor el 1 de diciembre, con cambios para alquileres a corto plazo, la cobertura de inundación obligatoria y las disputas de tasación',
          summary:
            'Citizens informa que la Oficina de Regulación de Seguros aprobó nuevas ediciones de sus formularios de pólizas personales, que se aplican a **pólizas nuevas y renovaciones desde el 1 de diciembre de 2026**. En los formularios HO-3, HO-4, HO-6 y HO-8, una vivienda **alquilada a huéspedes más de tres veces en un año calendario por estadías de menos de 30 días** (o de un mes calendario), o anunciada como lugar que se alquila regularmente a huéspedes, se considera un negocio, y la sección de responsabilidad civil excluye esa actividad. Para quienes están obligados a tener seguro de inundación, una nueva condición indica que **las pérdidas por viento podrían no estar cubiertas si la póliza de inundación requerida no está vigente en la fecha del daño**, y Citizens puede pedirle que firme un formulario para entregar la información de su póliza de inundación y **lo devuelva en 30 días**. Si los dos tasadores no se ponen de acuerdo sobre el monto de una pérdida, ahora **tanto usted como Citizens** pueden pedir un arbitraje a la División de Audiencias Administrativas del estado, y los paquetes de renovación con cobertura de viento incluirán un nuevo aviso sobre lluvia impulsada por el viento.',
          why: 'Si alquila su casa o una habitación por plataformas de alquiler a corto plazo, hable con su agente antes de la renovación, porque la responsabilidad civil frente a esos huéspedes podría no estar cubierta. Mantenga vigente todo el año la póliza de inundación que le exigen, responda en 30 días si le piden la información de esa póliza y lea los nuevos avisos de su paquete de renovación. Vea [el requisito de inundación de Citizens para 2027](/es/blog/citizens-flood-insurance-requirement-2027), [un agente local para Citizens](/es/blog/citizens-property-insurance-local-agent) y [la lista de renovación de fin de año](/es/blog/year-end-homeowners-renewal-checklist-florida).',
          sources: FORMS,
        },
        {
          headline:
            'Actualización: el portal de My Safe Florida Home sigue previsto para reabrir el 4 de diciembre, y quienes ya aplicaron recibirán un cambio de contraseña',
          summary:
            'Un gerente de proyecto de la empresa tecnológica contratada por el estado dijo en una conferencia en Clearwater el **26 de noviembre** que el nuevo **portal de My Safe Florida Home está previsto para relanzarse el 4 de diciembre** y que **ninguna solicitud existente o pendiente se retrasará** por la actualización, según Bay News 9. Los solicitantes aprobados pueden seguir programando inspecciones, pero las solicitudes nuevas están en pausa hasta que abra el nuevo sitio. Quienes ya aplicaron recibirán un **restablecimiento de contraseña** cuando el portal esté en línea, y funcionarios del estado dijeron que las solicitudes enviadas seguirán activas. Hasta noviembre, el programa sumaba más de 319,000 viviendas registradas y más de 335,000 solicitudes revisadas; las preguntas frecuentes del propio programa, publicadas el 6 de noviembre, también dan el 4 de diciembre como fecha prevista.',
          why: 'Si ya aplicó, esté atento al correo para restablecer la contraseña después del 4 de diciembre y entre solo por el sitio oficial de My Safe Florida Home, no por enlaces en mensajes inesperados. Si tiene un informe de inspección de mitigación de viento, envíe una copia a su agente para que lo revise en su póliza. Vea [nuestra guía de My Safe Florida Home](/es/blog/my-safe-florida-home-2026) y [inspecciones de mitigación de viento](/es/blog/wind-mitigation-inspection-florida).',
          sources: MSFH,
        },
        {
          headline:
            'Actualización: vuelven los aguaceros el lunes y desde el martes bajan las probabilidades de lluvia, con una semana cálida',
          summary:
            'La discusión del domingo por la mañana del NWS Miami prevé un domingo mayormente seco, posibles aguaceros en la costa este esta noche y luego **aguaceros dispersos a numerosos el lunes** con la llegada de un frente, con **hasta una pulgada de lluvia** hasta el lunes por la noche y, en el peor escenario razonable, **2 a 3 pulgadas en puntos aislados**, sobre todo en el suroeste de Florida y cerca del lago Okeechobee. El sábado el pronóstico señalaba el martes como el día de lluvia más extendida; ahora se espera que el frente **se estacione cerca del lago el martes y se disipe poco a poco**, con menos probabilidad de lluvia a mitad de semana y aguaceros mayormente de tarde-noche y madrugada en la costa este y máximas **entre mediados y altos de los 80 °F**, 5 a 8 grados por encima de lo normal. Otro frente podría traer de nuevo lluvia el próximo fin de semana. Hasta el 28 de noviembre, Fort Lauderdale acumula **19.07 pulgadas** este mes (lo normal a esta fecha: 3.49) y Miami **15.11 pulgadas** (lo normal: 3.35).',
          why: 'Con el suelo todavía saturado, limpie canaletas y desagües del patio antes del lunes y no maneje por agua estancada. El agua que sube y entra a la casa solo la cubre una póliza de inundación, que suele tener 30 días de espera si es nueva, y un auto dañado por inundación necesita cobertura comprensiva. Vea [seguro de inundación en Homestead](/es/flood-insurance-homestead-fl), [retroceso de agua vs. inundación](/es/blog/water-backup-vs-flood-insurance-florida) y [comprensivo vs. colisión](/es/blog/comprehensive-vs-collision-florida).',
          sources: RAIN,
        },
        {
          headline:
            'Actualización: Hollywood suma ayuda por las inundaciones, con reporte de daños a casas y autos, artículos para secar y apoyo a negocios',
          summary:
            'La Ciudad de Hollywood actualizó su página de recuperación el **28 de noviembre**. Quienes soliciten ayuda federal deben elegir **Broward County y el desastre 4957** en DisasterAssistance.gov o llamar al 1-800-621-3362, y la ciudad tiene un **portal en línea para reportar daños a la propiedad o a vehículos** (los daños a la vivienda también se reportan al 311 o al 954-831-4000). El **Driftwood Community Center, 3000 N. 69th Ave.**, entrega kits de higiene y limpieza, **un ventilador por hogar** y una **cantidad limitada de deshumidificadores** para residentes con daños por la tormenta, hasta agotar existencias, con una identificación con foto y dirección en Hollywood. Los negocios que necesiten cubetas de limpieza, lonas o energía temporal pueden contactar al **equipo ESF 18 del estado al 850-815-4925**.',
          why: 'Reportar el daño a la ciudad o a FEMA no abre un reclamo de seguro, así que repórtelo también a su compañía de seguros y guarde los recibos de ventiladores, deshumidificadores y limpieza, ya que las pólizas en general esperan que usted tome medidas razonables para evitar más daños. El daño por inundación a un auto entra en la cobertura comprensiva. Vea [seguro de vivienda en Hollywood](/es/homeowners-insurance-hollywood-fl), [seguro de auto en Hollywood](/es/car-insurance-hollywood-fl) y [la lista para reclamos por tormenta](/es/blog/hurricane-claim-checklist-florida).',
          sources: HOLLYWOOD,
        },
      ],
      extra: [
        {
          type: 'callout',
          title: 'Esta semana',
          text: 'Los nuevos formularios de Citizens se aplican desde el **martes 1 de diciembre**, y se espera que el portal de My Safe Florida Home vuelva el **viernes 4 de diciembre**. El Programa Nacional de Seguro contra Inundaciones (NFIP) está autorizado **hasta las 11:59 p.m. del 11 de diciembre** (faltan 12 días; la página de FEMA sobre la reautorización no ha cambiado desde el 28 de septiembre), y una póliza nueva del NFIP suele empezar tras 30 días de espera. El Centro Nacional de Huracanes no prevé ciclones tropicales en los próximos siete días, y la temporada de huracanes del Atlántico termina oficialmente el **lunes 30 de noviembre**.',
        },
      ],
      extraSources: BOX,
    },
    ru: {
      title:
        'Страховые новости Флориды, 29 ноября 2026: с 1 декабря вступают в силу новые формы полисов Citizens, портал My Safe Florida Home по-прежнему откроется 4 декабря, дождь в понедельник перед тёплой неделей и новая помощь пострадавшим от наводнения в Голливуде',
      metaTitle: 'Страховые новости 29.11.2026: Citizens и портал MSFH | M&K',
      description:
        'Новые формы полисов Citizens с 1 декабря, портал My Safe Florida Home откроется 4 декабря, ливни в понедельник и новая помощь пострадавшим от наводнения в Голливуде.',
      ogAlt:
        'Документ полиса с листком календаря рядом с домом, ноутбук с домиком под зелёной стрелкой обновления, солнце за облаком с небольшим дождём и пальма, а также вентилятор, осушитель воздуха и мешки с песком',
      intro:
        'Четыре новости для владельцев домов, водителей и владельцев малого бизнеса в Южной Флориде в это воскресенье. Каждая новость пересказана своими словами, со ссылкой на первоисточник.',
      items: [
        {
          headline:
            'Со вторника: обновлённые формы личных полисов Citizens вступают в силу 1 декабря — изменения касаются краткосрочной аренды, обязательной страховки от наводнения и споров при оценке ущерба',
          summary:
            'Citizens сообщает, что Управление по регулированию страхования (OIR) одобрило новые редакции форм личных полисов, которые применяются к **новым полисам и продлениям с 1 декабря 2026 года**. В формах HO-3, HO-4, HO-6 и HO-8 жильё, которое **сдаётся гостям чаще трёх раз за календарный год на срок меньше 30 дней** (или календарного месяца) либо рекламируется как регулярно сдаваемое гостям, считается бизнесом, и раздел об ответственности такую деятельность исключает. Для тех, кто обязан иметь страховку от наводнения, появилось новое условие: **ущерб от ветра может не покрываться, если требуемый полис от наводнения не действует на дату убытка**, а Citizens может попросить подписать форму о передаче сведений о вашем полисе от наводнения и **вернуть её в течение 30 дней**. Если два оценщика не сходятся в сумме ущерба, теперь **и вы, и Citizens** можете попросить об арбитраже в Отделе административных слушаний штата, а в пакеты продления с покрытием от ветра добавят новое уведомление о дожде, принесённом ветром.',
          why: 'Если вы сдаёте дом или комнату через платформы краткосрочной аренды, поговорите с агентом до продления: ответственность перед такими гостями может не покрываться. Держите обязательный полис от наводнения в силе весь год, отвечайте на запрос о нём в течение 30 дней и прочитайте новые уведомления в пакете продления. См. [требование Citizens о страховке от наводнения на 2027 год](/ru/blog/citizens-flood-insurance-requirement-2027), [местный агент по Citizens](/ru/blog/citizens-property-insurance-local-agent) и [чек-лист продления в конце года](/ru/blog/year-end-homeowners-renewal-checklist-florida).',
          sources: FORMS,
        },
        {
          headline:
            'Обновление: портал My Safe Florida Home по-прежнему планируют открыть 4 декабря, а уже подавшим заявку сбросят пароль',
          summary:
            'Руководитель проекта у технологического подрядчика штата заявил **26 ноября** на конференции в Клируотере, что обновлённый **портал My Safe Florida Home планируют перезапустить 4 декабря** и что **ни одна существующая или рассматриваемая заявка не задержится** из-за обновления, сообщает Bay News 9. Одобренные заявители могут и дальше записываться на осмотр дома, но приём новых заявок приостановлен до открытия нового сайта. Когда портал заработает, уже подавшие заявку получат **сброс пароля**, а представители штата заверили, что поданные заявки останутся в силе. К ноябрю в программе было зарегистрировано более 319 000 домов и рассмотрено более 335 000 заявок; в разделе вопросов и ответов самой программы, опубликованном 6 ноября, дата запуска тоже указана как 4 декабря.',
          why: 'Если вы уже подавали заявку, ждите письмо о сбросе пароля после 4 декабря и входите только через официальный сайт My Safe Florida Home, а не по ссылкам из неожиданных сообщений. Если у вас есть отчёт об осмотре wind mitigation, отправьте копию агенту, чтобы его учли в вашем полисе. См. [наш гид по My Safe Florida Home](/ru/blog/my-safe-florida-home-2026) и [осмотр wind mitigation](/ru/blog/wind-mitigation-inspection-florida).',
          sources: MSFH,
        },
        {
          headline:
            'Обновление: в понедельник вернутся ливни, а со вторника вероятность дождя пойдёт на спад — впереди тёплая неделя',
          summary:
            'В воскресном утреннем обзоре NWS Miami: воскресенье в основном сухое, ночью возможны отдельные ливни на восточном побережье, а **в понедельник с приближением фронта — от рассеянных до частых ливней**: **до дюйма осадков** до ночи понедельника, а при реалистичном худшем сценарии — **местами 2–3 дюйма**, в основном на юго-западе Флориды и в районе озера Окичоби. В субботу самым дождливым днём называли вторник; теперь фронт, как ожидается, **во вторник остановится у озера и постепенно размоется**, к середине недели вероятность дождя снизится: останутся в основном вечерние и ночные ливни на восточном побережье, а дневная температура поднимется **до середины–верхней части 80-х °F**, на 5–8 градусов выше нормы. Следующий фронт может снова принести дожди к выходным. По данным на 28 ноября, в Форт-Лодердейле за месяц выпало **19,07 дюйма** осадков (норма на эту дату — 3,49), в Майами — **15,11 дюйма** (норма — 3,35).',
          why: 'Земля всё ещё пропитана водой, поэтому до понедельника прочистите водостоки и дренаж во дворе и не въезжайте в стоячую воду. Вода, поднявшаяся и зашедшая в дом, покрывается только полисом от наводнения, а у нового полиса обычно 30 дней ожидания; машине, пострадавшей от воды, нужно покрытие comprehensive. См. [страховку от наводнения в Хомстеде](/ru/flood-insurance-homestead-fl), [обратный поток воды и наводнение](/ru/blog/water-backup-vs-flood-insurance-florida) и [comprehensive и collision](/ru/blog/comprehensive-vs-collision-florida).',
          sources: RAIN,
        },
        {
          headline:
            'Обновление: Голливуд расширил помощь после наводнения — сообщения об ущербе домам и машинам, средства для просушки и поддержка бизнеса',
          summary:
            'Город Голливуд обновил страницу о восстановлении после наводнения **28 ноября**. Подавая заявку на федеральную помощь на DisasterAssistance.gov или по телефону 1-800-621-3362, жителям нужно выбрать **Broward County и бедствие 4957**; у города есть **онлайн-портал для сообщений об ущербе имуществу и автомобилям** (об ущербе дому можно сообщить и по номеру 311 или 954-831-4000). В **Driftwood Community Center, 3000 N. 69th Ave.**, раздают гигиенические и чистящие наборы, **один вентилятор на семью** и **ограниченное число осушителей воздуха** жителям с ущербом от шторма, пока они есть, по удостоверению с фото и адресом в Голливуде. Предприятия, которым нужны вёдра для уборки после наводнения, брезент или временное электропитание, могут обратиться в **команду ESF 18 штата: 850-815-4925**.',
          why: 'Сообщение об ущербе городу или FEMA не открывает страховую претензию, поэтому сообщите и своей страховой компании, а также сохраняйте чеки на вентиляторы, осушители и уборку: полисы обычно ожидают, что вы примете разумные меры, чтобы ущерб не увеличивался. Ущерб машине от наводнения относится к покрытию comprehensive. См. [страховку дома в Голливуде](/ru/homeowners-insurance-hollywood-fl), [автостраховку в Голливуде](/ru/car-insurance-hollywood-fl) и [чек-лист по страховым претензиям после шторма](/ru/blog/hurricane-claim-checklist-florida).',
          sources: HOLLYWOOD,
        },
      ],
      extra: [
        {
          type: 'callout',
          title: 'На этой неделе',
          text: 'Новые формы полисов Citizens применяются со **вторника, 1 декабря**, а портал My Safe Florida Home ожидается в **пятницу, 4 декабря**. Национальная программа страхования от наводнений (NFIP) действует **до 23:59 11 декабря** (осталось 12 дней; страница FEMA о продлении не менялась с 28 сентября), а новый полис NFIP обычно начинает действовать после 30 дней ожидания. Национальный центр по ураганам не ожидает тропических циклонов в ближайшие семь дней, а сезон ураганов в Атлантике официально заканчивается в **понедельник, 30 ноября**.',
        },
      ],
      extraSources: BOX,
    },
  },
};
