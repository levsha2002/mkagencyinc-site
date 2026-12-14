import type { NewsEdition, NewsSource } from '../types';

// Edition for Monday, Dec. 14, 2026 (ET). Facts checked against linked sources.
// Items also logged in /workspace/articles/news_log.md.

const NWS_AFD: NewsSource = {
  name: 'National Weather Service Miami',
  date: '2026-12-14',
  url: 'https://forecast.weather.gov/product.php?site=MFL&issuedby=MFL&product=AFD&format=txt&version=1&glossary=0',
  title: 'Area Forecast Discussion, NWS Miami, 7:00 a.m. EST Mon Dec. 14, 2026',
};

const SPC_DAY1: NewsSource = {
  name: 'NOAA Storm Prediction Center',
  date: '2026-12-14',
  url: 'https://www.spc.noaa.gov/products/outlook/day1otlk.html',
  title: 'Day 1 Convective Outlook, issued 6:47 a.m. CST Dec. 14, 2026',
};

const CITIZENS_CAL_2026: NewsSource = {
  name: 'Citizens Property Insurance Corporation',
  date: '2026-03-26',
  url: 'https://www.citizensfla.com/documents/20702/107636/2026+Personal+Lines+Calendar_Agent.pdf/bcfde5f2-5171-a05a-e6b6-3e22be318012',
  title: '2026 Personal Lines Depopulation Calendar (Agent), updated March 26, 2026',
};

const CITIZENS_CAL_2027: NewsSource = {
  name: 'Citizens Property Insurance Corporation',
  date: '2026-07-22',
  url: 'https://www.citizensfla.com/documents/20702/107636/2027+Personal+Lines+Calendar_Agent.pdf/02af663c-ac84-64e1-0fd5-310524e8566d',
  title: '2027 Personal Lines Depopulation Calendar (Agent)',
};

const CITIZENS_DEPOP: NewsSource = {
  name: 'Citizens Property Insurance Corporation',
  date: '2026-12-14',
  url: 'https://www.citizensfla.com/depopulation-resources',
  title: 'Depopulation Resources (page checked Dec. 14, 2026)',
};

const FEMA_REAUTH: NewsSource = {
  name: 'FEMA',
  date: '2026-12-14',
  url: 'https://www.fema.gov/flood-insurance/rules-legislation/congressional-reauthorization',
  title: 'Congressional Reauthorization for the National Flood Insurance Program (last updated Dec. 14, 2026)',
};

const CONGRESS_HR1520: NewsSource = {
  name: 'Congress.gov',
  date: '2026-12-12',
  url: 'https://www.congress.gov/bill/119th-congress/house-bill/1520/all-actions',
  title: 'H.R. 1520, Further Continuing Appropriations, Legislative Branch, Military Construction and Veterans Affairs, and Extensions Act, 2027: All Actions',
};

const DORAL_G20: NewsSource = {
  name: 'City of Doral',
  date: '2026-12-11',
  url: 'https://www.cityofdoral.com/News-articles/G20-Leaders-Summit-What-Doral-Residents-and-Businesses-Need-to-Know',
  title: 'G20 Leaders Summit: What Doral Residents and Businesses Need to Know',
};

const WEATHER = [NWS_AFD, SPC_DAY1];
const TAKEOUT = [CITIZENS_CAL_2026, CITIZENS_CAL_2027, CITIZENS_DEPOP];
const NFIP = [FEMA_REAUTH, CONGRESS_HR1520];

export const edition: NewsEdition = {
  slug: '2026-12-14-storm-line-tuesday-citizens-final-takeout-flood-extension-confirmed',
  datePublished: '2026-12-14',
  translations: {
    en: {
      title:
        'Florida insurance news, Dec. 14, 2026: a lower flood threat but storms late tonight into Tuesday; Citizens’ last 2026 policy transfer round is Tuesday; FEMA confirms the flood program runs to March 19',
      metaTitle: 'Insurance News Dec. 14, 2026: Storms, Citizens Takeout | M&K',
      description:
        'Storms arrive late tonight into Tuesday with a lower flood threat, Citizens’ last 2026 takeout round is Tuesday, and FEMA confirms the NFIP extension.',
      ogAlt:
        'A storm cloud with lightning and rain over a palm tree and a beach flag, two houses with an arrow between them next to an envelope and a calendar, and a domed government building with a checked document beside a house with a dashed water line',
      intro:
        'Three items for South Florida homeowners, drivers and small businesses this Monday. Each one is summarized in our own words, with a link to the original source.',
      items: [
        {
          headline: 'Update: the flood threat is lower, but a few storms could still turn severe this evening and as a line moves through late tonight into Tuesday',
          summary:
            'In its Monday morning discussion, the National Weather Service in Miami said isolated strong to severe storms could form **late this afternoon into tonight**. Confidence that they develop is low because of a layer of dry air, but any storm that does form could bring damaging winds or a tornado, and the setup allows a somewhat stronger tornado than South Florida usually sees; NOAA’s Storm Prediction Center keeps South Florida at a **Level 1 of 5 (marginal) risk**, while its Level 2 of 5 (slight) risk covers parts of northern and central Florida. A second round arrives as a line of storms along the cold front moves through **late tonight into Tuesday**, with isolated damaging gusts and possibly a weak tornado, before skies clear Tuesday night. Forecasters now call the flash flood threat **low**, with reasonable high-end totals of 2 to 3 inches in the northwest half of the region and 1 to 2 inches in the southeast; a high risk of rip currents continues on Palm Beach, Broward and Miami-Dade beaches through Tuesday morning, and Wednesday turns much cooler and drier.',
          why: 'Use today to bring in patio furniture and trash cans, keep your phone charged for warnings and never drive through standing water. If wind or a falling tree damages your home or car, take photos before you clean up. Homeowners and renters policies exclude flood, which needs a separate policy, and flood damage to a car is generally covered only if you carry comprehensive; boat owners should expect rough Atlantic waters through Tuesday evening. See [flood insurance](/en/flood-insurance-homestead-fl), [car insurance in Miami-Dade](/en/car-insurance-miami-dade-county-fl) and [boat insurance](/en/boat-insurance-florida).',
          sources: WEATHER,
        },
        {
          headline: 'Citizens’ last policy transfer round of 2026 takes effect Tuesday, and the 2027 schedule starts with letters on Dec. 30',
          summary:
            'Tuesday, **Dec. 15**, is the final personal-lines assumption date on Citizens’ 2026 depopulation calendar, the day Citizens policies taken out in this round move to the private insurers that made the offers; eight private insurers are listed for this round, and the deadline for policyholders to register a choice was Dec. 4. On the assumption date, Citizens mails a Notice of Assumption and Nonrenewal with a Certificate of Assumption to policyholders whose policies moved, and an Unsuccessful Assumption Notice to those whose policies did not. Citizens’ 2027 calendar lists six personal-lines rounds: the first packets go out **Dec. 30, 2026**, the choice deadline is **Feb. 5, 2027**, and those policies move on **Feb. 16, 2027**, with later rounds in April, June, August, October and December.',
          why: 'Watch your mail this week. If your policy moved and your insurance is paid through a mortgage escrow account, make sure your lender or loan servicer has the new company’s declarations page so the bill goes to the right place. If you are still with Citizens and get a packet after Dec. 30, compare coverage limits, deductibles and exclusions on the worksheet side by side and register your choice by the date on the form. See [Citizens takeout offers explained](/en/blog/citizens-takeout-offer) and [homeowners insurance in Miami-Dade](/en/homeowners-insurance-miami-dade-county-fl).',
          sources: TAKEOUT,
        },
        {
          headline: 'Update: FEMA confirms the flood insurance program is extended to March 19, 2027',
          summary:
            'FEMA updated its NFIP reauthorization page on **Monday, Dec. 14**: it now says the President signed the extension on Dec. 12 and that Congress must reauthorize the program by **11:59 p.m. on March 19, 2027**. Congress.gov likewise lists H.R. 1520 as signed on Dec. 12 with the status “Became Law,” although no public law number had been posted as of Monday morning. FEMA repeats that if the program’s authority ever lapses, valid claims are still paid with available funds, but new policies and renewals stop.',
          why: 'NFIP flood policies can be bought and renewed normally until the next deadline. A new NFIP policy usually has a 30-day waiting period, so if you need flood coverage, for example to meet Citizens’ flood requirement at a 2027 renewal or to close on a home, start now rather than in March. See [the NFIP deadline explained](/en/blog/nfip-reauthorization-deadline-december-2026) and [flood insurance](/en/flood-insurance-homestead-fl).',
          sources: NFIP,
        },
      ],
      extra: [
        {
          type: 'callout',
          title: 'Dates to remember',
          text: '**Monday, Dec. 14:** G20 closures, with Florida’s Turnpike closed northbound from about 3 to 7 p.m. and southbound from about 9 p.m. to 1 a.m. between the Dolphin Expressway (SR 836) and Southern Boulevard, and the southbound Palmetto Expressway exit to NW 36th Street closed 6 a.m. to 10 p.m. Monday and Tuesday (check FL511; Doral’s 24/7 G20 line is (305) 593-6685). **Late Monday night to Tuesday, Dec. 15:** line of storms. **Tuesday, Dec. 15:** Citizens’ last 2026 personal-lines assumption date. **Wednesday, Dec. 16:** cooler and drier. **Dec. 30:** first 2027 Citizens takeout packets. **Jan. 1, 2027:** Citizens’ flood requirement reaches all wind policies at renewal. **Jan. 7, 2027:** Citizens board meets on 2027 rate recommendations. **Feb. 5, 2027:** choice deadline for the February takeout round. **March 19, 2027:** next NFIP deadline.',
        },
      ],
      extraSources: [DORAL_G20],
    },
    es: {
      title:
        'Noticias de seguros en Florida, 14 de diciembre de 2026: menor riesgo de inundación, pero tormentas desde esta noche hasta el martes; la última ronda de traspasos de Citizens de 2026 es el martes; FEMA confirma que el programa de inundación sigue hasta el 19 de marzo',
      metaTitle: 'Noticias 14 dic. 2026: tormentas y traspasos de Citizens | M&K',
      description:
        'Tormentas entre esta noche y el martes con menor riesgo de inundación, última ronda de traspasos de Citizens de 2026 y FEMA confirma la extensión del NFIP.',
      ogAlt:
        'Una nube de tormenta con un rayo y lluvia sobre una palmera y una bandera de playa, dos casas con una flecha entre ellas junto a un sobre y un calendario, y un edificio de gobierno con cúpula con un documento aprobado junto a una casa con una línea de agua punteada',
      intro:
        'Tres noticias para propietarios, conductores y pequeños negocios del sur de Florida este lunes. Cada una está resumida con nuestras propias palabras y enlaza a la fuente original.',
      items: [
        {
          headline: 'Actualización: baja el riesgo de inundación, pero algunas tormentas podrían ser severas esta tarde y con una línea que pasará entre esta noche y el martes',
          summary:
            'En su discusión del lunes por la mañana, el Servicio Nacional de Meteorología en Miami indicó que podrían formarse tormentas fuertes o severas aisladas **desde el final de la tarde hasta esta noche**. Hay poca confianza en que se desarrollen por una capa de aire seco, pero cualquier tormenta que se forme podría traer vientos dañinos o un tornado, y las condiciones permiten un tornado algo más fuerte de lo habitual en el sur de Florida; el Centro de Predicción de Tormentas de NOAA mantiene al sur de Florida en **riesgo nivel 1 de 5 (marginal)**, mientras que su riesgo nivel 2 de 5 (leve) cubre partes del norte y centro del estado. Una segunda ronda llegará con una línea de tormentas a lo largo del frente frío **entre esta noche y el martes**, con ráfagas dañinas aisladas y quizá un tornado débil, antes de que el cielo se despeje el martes por la noche. Los meteorólogos califican ahora de **bajo** el riesgo de inundaciones repentinas, con acumulados altos razonables de 2 a 3 pulgadas en la mitad noroeste de la región y de 1 a 2 pulgadas en el sureste; sigue el riesgo alto de corrientes de resaca en las playas de Palm Beach, Broward y Miami-Dade hasta el martes por la mañana, y el miércoles será mucho más fresco y seco.',
          why: 'Aproveche hoy para guardar los muebles del patio y los botes de basura, mantenga el teléfono cargado para recibir alertas y nunca maneje por agua acumulada. Si el viento o un árbol caído daña su casa o su auto, tome fotos antes de limpiar. Las pólizas de propietarios e inquilinos excluyen las inundaciones, que requieren una póliza aparte, y los daños por inundación a un auto normalmente solo están cubiertos si tiene cobertura amplia (comprehensive); si tiene un bote, espere aguas agitadas en el Atlántico hasta el martes por la noche. Vea [seguro de inundación](/es/flood-insurance-homestead-fl), [seguro de auto en Miami-Dade](/es/car-insurance-miami-dade-county-fl) y [seguro de bote](/es/boat-insurance-florida).',
          sources: WEATHER,
        },
        {
          headline: 'La última ronda de traspasos de pólizas de Citizens de 2026 entra en vigor el martes, y el calendario de 2027 empieza con cartas el 30 de diciembre',
          summary:
            'El martes **15 de diciembre** es la última fecha de asunción de pólizas personales del calendario de despoblación de Citizens para 2026, el día en que las pólizas de Citizens incluidas en esta ronda pasan a las aseguradoras privadas que hicieron las ofertas; para esta ronda figuran ocho aseguradoras privadas, y el plazo para que los asegurados registraran su elección venció el 4 de diciembre. En la fecha de asunción, Citizens envía por correo un Aviso de Asunción y No Renovación con un Certificado de Asunción a quienes vieron su póliza traspasada, y un Aviso de Asunción No Realizada a quienes no. El calendario de Citizens para 2027 incluye seis rondas de pólizas personales: los primeros paquetes se envían el **30 de diciembre de 2026**, el plazo para elegir es el **5 de febrero de 2027** y esas pólizas se traspasan el **16 de febrero de 2027**, con más rondas en abril, junio, agosto, octubre y diciembre.',
          why: 'Revise su correo esta semana. Si su póliza fue traspasada y paga el seguro a través de una cuenta de depósito (escrow) de su hipoteca, asegúrese de que su prestamista o administrador del préstamo tenga la página de declaraciones de la nueva compañía para que el cobro llegue al lugar correcto. Si sigue con Citizens y recibe un paquete después del 30 de diciembre, compare lado a lado los límites de cobertura, los deducibles y las exclusiones de la hoja comparativa, y registre su elección antes de la fecha indicada en el formulario. Vea [las ofertas de traspaso de Citizens explicadas](/es/blog/citizens-takeout-offer) y [seguro de vivienda en Miami-Dade](/es/homeowners-insurance-miami-dade-county-fl).',
          sources: TAKEOUT,
        },
        {
          headline: 'Actualización: FEMA confirma que el programa de seguro de inundación se extiende hasta el 19 de marzo de 2027',
          summary:
            'FEMA actualizó su página de reautorización del NFIP el **lunes 14 de diciembre**: ahora indica que el Presidente firmó la extensión el 12 de diciembre y que el Congreso debe reautorizar el programa a más tardar a las **11:59 p.m. del 19 de marzo de 2027**. Congress.gov también registra la ley H.R. 1520 como firmada el 12 de diciembre, con el estado “Became Law” (se convirtió en ley), aunque el lunes por la mañana aún no figuraba un número de ley pública. FEMA recuerda que, si la autoridad del programa vence alguna vez, las reclamaciones válidas se siguen pagando con los fondos disponibles, pero se detienen las pólizas nuevas y las renovaciones.',
          why: 'Las pólizas de inundación del NFIP se pueden comprar y renovar con normalidad hasta el próximo plazo. Una póliza nueva del NFIP suele tener un período de espera de 30 días, así que si necesita cobertura de inundación, por ejemplo para cumplir el requisito de Citizens en una renovación de 2027 o para cerrar la compra de una casa, empiece ahora y no en marzo. Vea [el plazo del NFIP explicado](/es/blog/nfip-reauthorization-deadline-december-2026) y [seguro de inundación](/es/flood-insurance-homestead-fl).',
          sources: NFIP,
        },
      ],
      extra: [
        {
          type: 'callout',
          title: 'Fechas para recordar',
          text: '**Lunes 14 de diciembre:** cierres por el G20; el Florida’s Turnpike cierra hacia el norte aproximadamente de 3 a 7 p.m. y hacia el sur de 9 p.m. a 1 a.m. entre el Dolphin Expressway (SR 836) y Southern Boulevard, y la salida del Palmetto Expressway en dirección sur hacia la NW 36th Street estará cerrada de 6 a.m. a 10 p.m. el lunes y el martes (consulte FL511; la línea del G20 de Doral, las 24 horas, es (305) 593-6685). **Desde la noche del lunes hasta el martes 15 de diciembre:** línea de tormentas. **Martes 15 de diciembre:** última fecha de asunción de pólizas personales de Citizens en 2026. **Miércoles 16 de diciembre:** más fresco y seco. **30 de diciembre:** primeros paquetes de traspaso de Citizens para 2027. **1 de enero de 2027:** el requisito de seguro de inundación de Citizens se aplica a todas las pólizas con cobertura de viento al renovar. **7 de enero de 2027:** la junta de Citizens se reúne sobre las recomendaciones de tarifas para 2027. **5 de febrero de 2027:** plazo para elegir en la ronda de traspasos de febrero. **19 de marzo de 2027:** próximo plazo del NFIP.',
        },
      ],
      extraSources: [DORAL_G20],
    },
    ru: {
      title:
        'Страховые новости Флориды, 14 декабря 2026 года: риск наводнений ниже, но грозы ожидаются с ночи до вторника; последний в 2026 году раунд передачи полисов Citizens — во вторник; FEMA подтверждает продление программы страхования от наводнений до 19 марта',
      metaTitle: 'Новости 14 дек. 2026: грозы и передача полисов Citizens | M&K',
      description:
        'Грозы с ночи понедельника до вторника при меньшем риске наводнений, последний в 2026 году раунд передачи полисов Citizens и подтверждение FEMA о продлении NFIP.',
      ogAlt:
        'Грозовая туча с молнией и дождём над пальмой и пляжным флагом, два дома со стрелкой между ними рядом с конвертом и календарём, а также правительственное здание с куполом и одобренный документ рядом с домом с пунктирной линией воды',
      intro:
        'Три новости для домовладельцев, водителей и владельцев малого бизнеса на юге Флориды в этот понедельник. Каждая изложена нашими словами, со ссылкой на первоисточник.',
      items: [
        {
          headline: 'Обновление: риск наводнений снизился, но отдельные грозы вечером и линия гроз с ночи до вторника всё ещё могут быть сильными',
          summary:
            'В утреннем обзоре в понедельник Национальная метеослужба в Майами сообщила, что **с конца дня и до ночи** могут сформироваться отдельные сильные грозы. Уверенности в том, что они разовьются, мало из-за слоя сухого воздуха, но любая сформировавшаяся гроза может принести шквалистый ветер или торнадо, причём условия допускают торнадо несколько сильнее, чем обычно бывает на юге Флориды; Центр прогнозирования штормов NOAA оставляет юг Флориды на **уровне риска 1 из 5 (минимальный)**, а более высокий уровень 2 из 5 (slight) относится к части северной и центральной Флориды. Вторая волна придёт вместе с линией гроз вдоль холодного фронта **с ночи понедельника до вторника** — возможны отдельные разрушительные порывы ветра и слабый торнадо, а к ночи вторника небо прояснится. Риск внезапных наводнений синоптики теперь называют **низким**: разумный максимум осадков — от 2 до 3 дюймов в северо-западной половине региона и от 1 до 2 дюймов на юго-востоке; высокий риск отбойных течений на пляжах Палм-Бич, Бровард и Майами-Дейд сохраняется до утра вторника, а в среду станет заметно прохладнее и суше.',
          why: 'Используйте сегодняшний день, чтобы убрать садовую мебель и мусорные баки, держите телефон заряженным, чтобы получать предупреждения, и никогда не въезжайте в стоячую воду. Если ветер или упавшее дерево повредит дом или машину, сфотографируйте ущерб до уборки. Полисы домовладельцев и арендаторов не покрывают наводнение — для этого нужен отдельный полис, а ущерб автомобилю от воды обычно покрывается, только если у вас есть comprehensive (каско); владельцам лодок стоит готовиться к сильному волнению в Атлантике до вечера вторника. См. [страхование от наводнений](/ru/flood-insurance-homestead-fl), [автострахование в Майами-Дейд](/ru/car-insurance-miami-dade-county-fl) и [страхование лодок](/ru/boat-insurance-florida).',
          sources: WEATHER,
        },
        {
          headline: 'Последний в 2026 году раунд передачи полисов Citizens вступает в силу во вторник, а график на 2027 год начинается с писем 30 декабря',
          summary:
            'Вторник, **15 декабря**, — последняя дата передачи (assumption) личных полисов по графику Citizens на 2026 год: в этот день полисы Citizens, включённые в этот раунд, переходят к частным страховщикам, сделавшим предложения; в этом раунде участвуют восемь частных страховщиков, а срок, до которого страхователи могли зарегистрировать свой выбор, истёк 4 декабря. В день передачи Citizens рассылает по почте уведомление о передаче и непродлении (Notice of Assumption and Nonrenewal) с сертификатом о передаче тем, чьи полисы перешли, и уведомление о несостоявшейся передаче — тем, чьи полисы остались. В графике Citizens на 2027 год шесть раундов для личных полисов: первые пакеты рассылаются **30 декабря 2026 года**, срок выбора — **5 февраля 2027 года**, а сами полисы переходят **16 февраля 2027 года**; следующие раунды — в апреле, июне, августе, октябре и декабре.',
          why: 'Следите за почтой на этой неделе. Если ваш полис перешёл к другой компании и страховка оплачивается через эскроу-счёт по ипотеке, убедитесь, что у банка или обслуживающей ипотеку компании есть страница деклараций (declarations page) новой компании, чтобы счёт пришёл куда нужно. Если вы остаётесь в Citizens и после 30 декабря получите пакет с предложением, сравните по сравнительной таблице лимиты покрытия, франшизы и исключения и зарегистрируйте выбор до даты, указанной в форме. См. [предложения о передаче полисов Citizens](/ru/blog/citizens-takeout-offer) и [страхование жилья в Майами-Дейд](/ru/homeowners-insurance-miami-dade-county-fl).',
          sources: TAKEOUT,
        },
        {
          headline: 'Обновление: FEMA подтверждает, что программа страхования от наводнений продлена до 19 марта 2027 года',
          summary:
            'FEMA обновило страницу о продлении NFIP в **понедельник, 14 декабря**: теперь там сказано, что президент подписал продление 12 декабря и что Конгресс должен продлить программу не позднее **23:59 19 марта 2027 года**. На Congress.gov законопроект H.R. 1520 также значится подписанным 12 декабря со статусом «Became Law» (стал законом), хотя номер публичного закона к утру понедельника ещё не был опубликован. FEMA напоминает: если полномочия программы когда-либо истекут, обоснованные страховые требования по-прежнему оплачиваются из имеющихся средств, но продажа новых полисов и продление прекращаются.',
          why: 'Полисы NFIP от наводнений можно покупать и продлевать в обычном порядке до следующего срока. Новый полис NFIP обычно вступает в силу через 30 дней, поэтому если вам нужна защита от наводнений — например, чтобы выполнить требование Citizens при продлении в 2027 году или для закрытия сделки по покупке дома, — начинайте сейчас, а не в марте. См. [что означает срок NFIP](/ru/blog/nfip-reauthorization-deadline-december-2026) и [страхование от наводнений](/ru/flood-insurance-homestead-fl).',
          sources: NFIP,
        },
      ],
      extra: [
        {
          type: 'callout',
          title: 'Даты, которые стоит запомнить',
          text: '**Понедельник, 14 декабря:** перекрытия из-за G20 — Florida’s Turnpike закрыт в северном направлении примерно с 15:00 до 19:00 и в южном примерно с 21:00 до 1:00 между Dolphin Expressway (SR 836) и Southern Boulevard, а съезд с Palmetto Expressway в южном направлении на NW 36th Street закрыт с 6:00 до 22:00 в понедельник и вторник (проверяйте FL511; круглосуточная линия Дорала по G20 — (305) 593-6685). **С ночи понедельника до вторника, 15 декабря:** линия гроз. **Вторник, 15 декабря:** последняя в 2026 году дата передачи личных полисов Citizens. **Среда, 16 декабря:** прохладнее и суше. **30 декабря:** первые пакеты Citizens о передаче полисов на 2027 год. **1 января 2027 года:** требование Citizens о полисе от наводнений распространяется на все полисы с покрытием от ветра при продлении. **7 января 2027 года:** совет Citizens обсуждает рекомендуемые тарифы на 2027 год. **5 февраля 2027 года:** срок выбора в февральском раунде передачи полисов. **19 марта 2027 года:** следующий срок NFIP.',
        },
      ],
      extraSources: [DORAL_G20],
    },
  },
};
