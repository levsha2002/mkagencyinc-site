import type { NewsEdition, NewsSource } from '../types';

// Edition for Sunday, Dec. 6, 2026 (ET). Facts checked against linked sources.
// Items also logged in /workspace/articles/news_log.md.

const HILL: NewsSource = {
  name: 'The Hill',
  date: '2026-12-05',
  url: 'https://thehill.com/homenews/senate/6260351-congress-government-funding-deadline/',
  title: '3 ways Congress can avoid a holiday government shutdown',
};

const AP: NewsSource = {
  name: 'Associated Press (via WTOP)',
  date: '2026-12-05',
  url: 'https://wtop.com/national/2026/12/democrats-see-new-leverage-to-restrict-trumps-war-in-iran-as-a-possible-government-shutdown-looms/',
  title: 'Democrats see new leverage to restrict Trump’s war in Iran as a possible government shutdown looms',
};

const S5852: NewsSource = {
  name: 'Congress.gov',
  date: '2026-12-03',
  url: 'https://www.congress.gov/bill/119th-congress/senate-bill/5852',
  title: 'S.5852 – A bill to reauthorize the National Flood Insurance Program, and for other purposes',
};

const FEMA_REAUTH: NewsSource = {
  name: 'FEMA',
  date: '2026-09-28',
  url: 'https://www.fema.gov/flood-insurance/rules-legislation/congressional-reauthorization',
  title: 'Congressional Reauthorization for the National Flood Insurance Program',
};

const RULE: NewsSource = {
  name: 'Florida Administrative Code (Department of Business and Professional Regulation)',
  date: '2026-11-30',
  url: 'https://www.flrules.org/gateway/ruleNo.asp?id=61B-23.001',
  title: 'Rule 61B-23.001, Condominium Meetings (amended, effective Nov. 30, 2026)',
};

const PBP: NewsSource = {
  name: 'The Palm Beach Post',
  date: '2026-12-06',
  url: 'https://www.palmbeachpost.com/story/news/local/2026/12/06/new-florida-condo-meeting-rules-coming-december-2026-explained/92927083007/',
  title: 'Big changes coming to Florida condo meetings as new rules kick in',
};

const NWS_RER_MIA: NewsSource = {
  name: 'National Weather Service Miami (record event report)',
  date: '2026-12-06',
  url: 'https://forecast.weather.gov/product.php?site=MFL&product=RER&issuedby=MIA',
  title: 'Record Event Report: record high minimum temperature set at Miami (Dec. 5)',
};

const NWS_RER_FLL: NewsSource = {
  name: 'National Weather Service Miami (record event report)',
  date: '2026-12-06',
  url: 'https://forecast.weather.gov/product.php?site=MFL&product=RER&issuedby=FLL',
  title: 'Record Event Report: record high minimum temperature set at Fort Lauderdale (Dec. 5)',
};

const NWS_AFD: NewsSource = {
  name: 'National Weather Service Miami',
  date: '2026-12-06',
  url: 'https://forecast.weather.gov/product.php?site=MFL&issuedby=MFL&product=AFD&format=txt&version=1&glossary=0',
  title: 'Area Forecast Discussion, NWS Miami, 6:14 a.m. EST Sun Dec. 6, 2026',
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

const NFIP = [HILL, AP, S5852, FEMA_REAUTH];
const CONDO = [RULE, PBP];
const HEAT = [NWS_RER_MIA, NWS_RER_FLL, NWS_AFD];
const BOX = [CITIZENS_BOG, FDOT_G20];

export const edition: NewsEdition = {
  slug: '2026-12-06-flood-deadline-options-condo-meeting-rules-record-warmth-early-front',
  datePublished: '2026-12-06',
  translations: {
    en: {
      title:
        'Florida insurance news, Dec. 6, 2026: five days before the Dec. 11 flood insurance deadline, Congress weighs three paths; new condo meeting rules are in effect; more record-warm nights, with a cold front now due Thursday',
      metaTitle: 'Insurance News Dec. 6, 2026: Flood Deadline, Condo Rules | M&K',
      description:
        'Congress weighs three ways past the Dec. 11 flood insurance deadline, Florida’s new condo meeting rules take effect, and record-warm nights before a Thursday front.',
      ogAlt:
        'A calendar page next to a house with a dashed water line, a condo building beside a clipboard with check marks, and a sun with a thermometer next to a blue cloud with a cold-front arrow',
      intro:
        'Three updates for South Florida homeowners, condo owners and drivers this Sunday. Each item is summarized in our own words, with a link to the original source.',
      items: [
        {
          headline:
            'Update: with five days left before the Dec. 11 flood insurance deadline, Congress is weighing three ways to keep the government and the NFIP running',
          summary:
            'Current federal funding and the National Flood Insurance Program’s authority run out at **11:59 p.m. on Friday, Dec. 11**, and lawmakers left for the weekend without a final bill. The Hill describes three options: a large package that funds the government into March and carries other bills such as the annual defense bill and the farm bill, a “clean” extension through March, or a very short extension of a week or 10 days to keep negotiating. The Associated Press reported Saturday that Senate Majority Leader John Thune hoped to finalize a deal over the weekend and that Democrats want any extension to run through March; as of Sunday morning we had not found published bill text. Separately, a bill to reauthorize the NFIP itself (S. 5852) was introduced in the Senate on Dec. 3 and referred to the Banking Committee, and its text had not yet been posted.',
          why: 'If you are buying a home in a flood zone or your NFIP flood policy renews this month, finish the application and payment before Dec. 11 instead of waiting on Congress. FEMA says that during a lapse, claims on existing policies are still paid, but new policies and renewals can’t be issued, and a new flood policy usually starts after a 30-day wait. See [flood insurance](/en/flood-insurance-homestead-fl) and [the Citizens flood insurance requirement](/en/blog/citizens-flood-insurance-requirement-2027).',
          sources: NFIP,
        },
        {
          headline:
            'New: Florida’s rewritten condo meeting rule took effect Nov. 30, giving owners 14 days to review special-assessment and loan contracts before a vote',
          summary:
            'The state’s amended rule on condominium meetings (Florida Administrative Code 61B-23.001) took effect on **Nov. 30**. Meeting notices now need a detailed agenda and a set time for owner questions and comments, owners can speak on each agenda item, and the board must make a good-faith effort to answer. If the board will consider a contract or proposal tied to a **special assessment, loan or line of credit** that needs an owner vote, it must be open for owners to inspect and copy at least 14 days before the meeting (or when the notice goes out, if that is later); video meetings open to owners must be recorded and kept as official records, and a rescheduled meeting has to be noticed again. In a Palm Beach Post column published Sunday, a condo attorney wrote that some parts, such as the re-notice requirement, still need clarification.',
          why: 'Special assessments often pay for major building repairs, so use the 14-day window to read the contract and ask how the cost will be split among owners. Also check whether your HO-6 policy includes loss assessment coverage and how much: it can help with your share of certain covered losses the association passes on to owners, but usually not routine maintenance or reserve funding. See [condo insurance](/en/condo-insurance-florida-city), [the master policy vs. your HO-6](/en/blog/condo-association-vs-ho6-florida) and [milestone inspections and SIRS](/en/blog/condo-milestone-inspection-sirs-florida).',
          sources: CONDO,
        },
        {
          headline:
            'Update: two more record-warm nights in Miami and Fort Lauderdale, and the next cold front now looks to arrive Thursday',
          summary:
            'The National Weather Service says Saturday’s low in Miami was **77°F**, the warmest minimum on record for Dec. 5 (the old record was 75°F, set in 2016), and Fort Lauderdale’s low of 78°F broke its 2016 record of 77°F. Sunday’s forecast discussion says South Florida was again the hottest place in the country on Saturday and expects highs and lows about 10 degrees above normal for the next few days, with “feels-like” temperatures in the mid-90s, Moderate HeatRisk in metro areas and patchy early-morning fog inland and in Southwest Florida. Forecasters now expect the late-week front to move through faster, on **Thursday and Thursday night**, mainly with quick showers (about a 20% chance), followed by breezy north winds and cooler, drier air into the first half of next weekend; hazardous boating conditions are possible late in the week.',
          why: 'In morning fog, slow down, use low beams and leave extra distance. Before Thursday, secure patio furniture and loose items, and if you own a boat, check lines and covers and make sure your boat policy is current. See [car insurance in Miami-Dade](/en/car-insurance-miami-dade-county-fl) and [boat insurance](/en/boat-insurance-florida).',
          sources: HEAT,
        },
      ],
      extra: [
        {
          type: 'callout',
          title: 'This week',
          text: '**Wed, Dec. 9:** Citizens’ Board of Governors meets in Palmetto, starting with committee meetings at 8:30 a.m. (also on Zoom). **Thu, Dec. 10:** cold front expected. **Fri, Dec. 11, 11:59 p.m.:** NFIP authority and federal funding expire unless Congress acts. **Mon, Dec. 14:** G20 closures on Florida’s Turnpike; check FL511 before you drive.',
        },
      ],
      extraSources: BOX,
    },
    es: {
      title:
        'Noticias de seguros en Florida, 6 de diciembre de 2026: a cinco días del plazo del 11 de diciembre para el seguro de inundación, el Congreso baraja tres opciones; ya rigen las nuevas reglas para las reuniones de condominios; más noches con calor récord y un frente frío que ahora llegaría el jueves',
      metaTitle: 'Noticias 6 dic. 2026: plazo NFIP, reglas de condominio | M&K',
      description:
        'El Congreso baraja tres salidas antes del plazo del 11 de diciembre del seguro de inundación, nuevas reglas para reuniones de condominios y noches con calor récord.',
      ogAlt:
        'Una hoja de calendario junto a una casa con una línea de agua discontinua, un edificio de condominios junto a una tablilla con marcas de verificación, y un sol con un termómetro junto a una nube azul con la flecha de un frente frío',
      intro:
        'Tres novedades para propietarios de viviendas y condominios y para conductores del sur de Florida este domingo. Cada nota está resumida con nuestras propias palabras e incluye un enlace a la fuente original.',
      items: [
        {
          headline:
            'Actualización: a cinco días del plazo del 11 de diciembre para el seguro de inundación, el Congreso evalúa tres maneras de mantener abierto el gobierno y el NFIP',
          summary:
            'El financiamiento federal actual y la autoridad del Programa Nacional de Seguro contra Inundaciones (NFIP) vencen a las **11:59 p.m. del viernes 11 de diciembre**, y los legisladores se fueron el fin de semana sin un proyecto final. The Hill describe tres opciones: un paquete grande que financie al gobierno hasta marzo e incluya otras leyes, como la de defensa anual y la ley agrícola; una extensión “limpia” hasta marzo; o una extensión muy corta, de una semana o 10 días, para seguir negociando. Según informó Associated Press el sábado, el líder de la mayoría del Senado, John Thune, esperaba cerrar un acuerdo durante el fin de semana, y los demócratas quieren que cualquier extensión llegue hasta marzo; hasta el domingo por la mañana no encontramos un texto publicado. Por otra parte, el 3 de diciembre se presentó en el Senado un proyecto para reautorizar el propio NFIP (S. 5852), que pasó al Comité de Banca; su texto aún no se había publicado.',
          why: 'Si está comprando una casa en zona inundable o su póliza de inundación del NFIP se renueva este mes, complete la solicitud y el pago antes del 11 de diciembre, sin esperar al Congreso. FEMA explica que, si el programa se interrumpe, se siguen pagando los reclamos de las pólizas vigentes, pero no se pueden emitir pólizas nuevas ni renovaciones; además, una póliza nueva normalmente entra en vigor tras un período de espera de 30 días. Vea [seguro de inundación](/es/flood-insurance-homestead-fl) y [el requisito de seguro de inundación de Citizens](/es/blog/citizens-flood-insurance-requirement-2027).',
          sources: NFIP,
        },
        {
          headline:
            'Nuevo: desde el 30 de noviembre rige la nueva regla de Florida sobre reuniones de condominios, con 14 días para revisar contratos de derramas y préstamos antes de votar',
          summary:
            'La regla estatal modificada sobre reuniones de condominios (Código Administrativo de Florida 61B-23.001) entró en vigor el **30 de noviembre**. Ahora los avisos de reunión deben llevar una agenda detallada y un tiempo fijo para preguntas y comentarios de los propietarios, quienes pueden opinar sobre cada punto, y la junta debe esforzarse de buena fe en responder. Si la junta va a considerar un contrato o propuesta relacionado con una **derrama (special assessment), un préstamo o una línea de crédito** que requiera el voto de los propietarios, debe ponerlo a su disposición para revisarlo y copiarlo al menos 14 días antes de la reunión (o cuando se envíe el aviso, si eso ocurre después); las reuniones por video abiertas a los propietarios deben grabarse y guardarse como registros oficiales, y una reunión reprogramada debe convocarse de nuevo. En una columna publicada el domingo en The Palm Beach Post, un abogado especializado en condominios señaló que algunos puntos, como la nueva convocatoria obligatoria, aún necesitan aclaración.',
          why: 'Las derramas suelen financiar reparaciones importantes del edificio, así que aproveche esos 14 días para leer el contrato y preguntar cómo se repartirá el costo entre los propietarios. Revise también si su póliza HO-6 incluye cobertura de evaluaciones por pérdidas (loss assessment) y por qué monto: puede ayudar con su parte de ciertas pérdidas cubiertas que la asociación traslada a los propietarios, pero normalmente no con el mantenimiento rutinario ni con las reservas. Vea [seguro de condominio](/es/condo-insurance-florida-city), [la póliza maestra frente a su HO-6](/es/blog/condo-association-vs-ho6-florida) e [inspecciones de hito y SIRS](/es/blog/condo-milestone-inspection-sirs-florida).',
          sources: CONDO,
        },
        {
          headline:
            'Actualización: dos noches más con calor récord en Miami y Fort Lauderdale, y el próximo frente frío ahora llegaría el jueves',
          summary:
            'El Servicio Nacional de Meteorología informa que la mínima del sábado en Miami fue de **77 °F**, la más alta registrada para un 5 de diciembre (el récord anterior era de 75 °F, de 2016), y que la mínima de 78 °F en Fort Lauderdale superó su récord de 77 °F, también de 2016. La discusión del pronóstico del domingo indica que el sur de Florida volvió a ser el sábado el lugar más caluroso del país y prevé máximas y mínimas unos 10 grados por encima de lo normal en los próximos días, con sensación térmica de mediados de los 90, riesgo moderado por calor (HeatRisk) en zonas urbanas y niebla aislada al amanecer en el interior y el suroeste de Florida. Los meteorólogos ahora esperan que el frente de fin de semana avance más rápido, el **jueves y la noche del jueves**, sobre todo con chubascos breves (alrededor de un 20% de probabilidad), seguido de vientos del norte, aire más fresco y seco hasta la primera mitad del próximo fin de semana; hacia el final de la semana podría haber condiciones peligrosas para navegar.',
          why: 'Con niebla por la mañana, reduzca la velocidad, use luces bajas y deje más distancia. Antes del jueves, asegure los muebles del patio y objetos sueltos, y si tiene un bote, revise amarras y cubiertas y confirme que su póliza de bote esté vigente. Vea [seguro de auto en Miami-Dade](/es/car-insurance-miami-dade-county-fl) y [seguro de bote](/es/boat-insurance-florida).',
          sources: HEAT,
        },
      ],
      extra: [
        {
          type: 'callout',
          title: 'Esta semana',
          text: '**Miércoles 9 de diciembre:** se reúne la Junta de Gobernadores de Citizens en Palmetto; las reuniones de comités empiezan a las 8:30 a.m. (también por Zoom). **Jueves 10 de diciembre:** se espera el frente frío. **Viernes 11 de diciembre, 11:59 p.m.:** vencen la autoridad del NFIP y el financiamiento federal si el Congreso no actúa. **Lunes 14 de diciembre:** cierres del Turnpike por el G20; consulte FL511 antes de salir.',
        },
      ],
      extraSources: BOX,
    },
    ru: {
      title:
        'Новости страхования во Флориде, 6 декабря 2026: за пять дней до срока 11 декабря для страхования от наводнений Конгресс выбирает из трёх вариантов; вступили в силу новые правила собраний в кондоминиумах; ещё две рекордно тёплые ночи, а холодный фронт теперь ждут в четверг',
      metaTitle: 'Новости 6 дек. 2026: срок NFIP, правила кондо | M&K',
      description:
        'Конгресс выбирает, как пройти срок 11 декабря для страхования от наводнений, новые правила собраний в кондоминиумах и рекордно тёплые ночи перед фронтом в четверг.',
      ogAlt:
        'Листок календаря рядом с домом с пунктирной линией воды, многоквартирный дом рядом с планшетом с галочками, солнце с термометром рядом с синим облаком со стрелкой холодного фронта',
      intro:
        'Три новости этого воскресенья для владельцев домов и квартир в кондоминиумах и для водителей Южной Флориды. Каждая изложена нашими словами, со ссылкой на первоисточник.',
      items: [
        {
          headline:
            'Обновление: до срока 11 декабря для страхования от наводнений осталось пять дней, и Конгресс обсуждает три способа продлить работу правительства и NFIP',
          summary:
            'Текущее федеральное финансирование и полномочия Национальной программы страхования от наводнений (NFIP) истекают в **23:59 в пятницу, 11 декабря**, а законодатели разъехались на выходные без итогового законопроекта. The Hill называет три варианта: большой пакет, который профинансирует правительство до марта и заодно включит другие законы, например ежегодный оборонный и сельскохозяйственный; «чистое» продление до марта; или очень короткое продление на неделю–10 дней, чтобы продолжить переговоры. Как сообщило Associated Press в субботу, лидер сенатского большинства Джон Тьюн надеялся завершить сделку за выходные, а демократы хотят, чтобы любое продление действовало до марта; на утро воскресенья опубликованного текста законопроекта мы не нашли. Кроме того, 3 декабря в Сенат внесён отдельный законопроект о продлении самой NFIP (S. 5852); он передан в банковский комитет, но его текст пока не опубликован.',
          why: 'Если вы покупаете дом в зоне затопления или ваш полис NFIP продлевается в этом месяце, оформите заявку и оплату до 11 декабря, не дожидаясь Конгресса. По данным FEMA, при перерыве в работе программы выплаты по действующим полисам продолжаются, но новые полисы и продления оформить нельзя; к тому же новый полис от наводнения обычно вступает в силу после 30-дневного ожидания. Подробнее: [страхование от наводнений](/ru/flood-insurance-homestead-fl) и [требование Citizens о страховке от наводнений](/ru/blog/citizens-flood-insurance-requirement-2027).',
          sources: NFIP,
        },
        {
          headline:
            'Новое: с 30 ноября действует обновлённое правило Флориды о собраниях в кондоминиумах — договоры о спецвзносах и кредитах нужно показать владельцам за 14 дней до голосования',
          summary:
            'Обновлённое правило штата о собраниях в кондоминиумах (Административный кодекс Флориды, 61B-23.001) вступило в силу **30 ноября**. Теперь в уведомлении о собрании должна быть подробная повестка и отдельное время для вопросов и замечаний владельцев; владельцы вправе высказаться по каждому пункту, а правление обязано добросовестно стараться отвечать. Если правление рассматривает договор или предложение, связанное со **спецвзносом (special assessment), кредитом или кредитной линией** и требующее голосования владельцев, документ нужно дать владельцам для просмотра и копирования не позднее чем за 14 дней до собрания (или вместе с уведомлением, если оно рассылается позже); открытые для владельцев видеособрания нужно записывать и хранить как официальные документы, а о перенесённом собрании нужно заново уведомлять по полной процедуре. В колонке, опубликованной в воскресенье в The Palm Beach Post, юрист по кондоминиумам пишет, что некоторые пункты, например требование повторного уведомления, ещё требуют разъяснений.',
          why: 'Спецвзносы часто идут на крупный ремонт здания, поэтому используйте эти 14 дней, чтобы прочитать договор и спросить, как расходы разделят между владельцами. Проверьте и свой полис HO-6: есть ли в нём покрытие спецвзносов (loss assessment) и на какую сумму. Оно может помочь с вашей долей некоторых застрахованных убытков, которые ассоциация распределяет на владельцев, но обычно не покрывает плановое обслуживание и пополнение резервов. Подробнее: [страхование квартиры в кондо](/ru/condo-insurance-florida-city), [полис ассоциации и ваш HO-6](/ru/blog/condo-association-vs-ho6-florida) и [этапные инспекции и SIRS](/ru/blog/condo-milestone-inspection-sirs-florida).',
          sources: CONDO,
        },
        {
          headline:
            'Обновление: ещё две рекордно тёплые ночи в Майами и Форт-Лодердейле, а следующий холодный фронт теперь ожидают в четверг',
          summary:
            'По данным Национальной метеослужбы, минимальная температура в Майами в субботу составила **77 °F (25 °C)** — самая высокая за всю историю наблюдений для 5 декабря (прежний рекорд, 75 °F, был установлен в 2016 году), а минимум в Форт-Лодердейле, 78 °F (около 26 °C), побил рекорд 2016 года в 77 °F. В воскресном прогнозе сказано, что в субботу Южная Флорида снова была самым жарким местом в стране; в ближайшие дни дневные и ночные температуры будут примерно на 10 градусов по Фаренгейту выше нормы, ощущаемая температура — около 95 °F (35 °C), в городах — умеренный тепловой риск (HeatRisk), а ранним утром во внутренних районах и на юго-западе Флориды возможен туман. Синоптики теперь ждут, что фронт в конце недели пройдёт быстрее — в **четверг и в ночь на пятницу**, в основном с короткими ливнями (вероятность около 20%), а за ним придут свежий северный ветер и более прохладная и сухая погода в первой половине следующих выходных; к концу недели на воде возможны опасные условия.',
          why: 'В утреннем тумане снижайте скорость, включайте ближний свет и держите дистанцию больше обычного. До четверга закрепите садовую мебель и всё, что может унести ветром, а если у вас есть лодка, проверьте швартовы и чехлы и убедитесь, что полис на лодку действует. Подробнее: [автостраховка в Майами-Дейд](/ru/car-insurance-miami-dade-county-fl) и [страхование лодки](/ru/boat-insurance-florida).',
          sources: HEAT,
        },
      ],
      extra: [
        {
          type: 'callout',
          title: 'На этой неделе',
          text: '**Среда, 9 декабря:** заседание совета управляющих Citizens в Палметто; заседания комитетов начинаются в 8:30 (также в Zoom). **Четверг, 10 декабря:** ожидается холодный фронт. **Пятница, 11 декабря, 23:59:** истекают полномочия NFIP и федеральное финансирование, если Конгресс ничего не примет. **Понедельник, 14 декабря:** перекрытия на Florida’s Turnpike из-за саммита G20; перед поездкой проверяйте FL511.',
        },
      ],
      extraSources: BOX,
    },
  },
};
