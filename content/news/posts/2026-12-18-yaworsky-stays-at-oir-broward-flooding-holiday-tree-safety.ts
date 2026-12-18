import type { NewsEdition, NewsSource } from '../types';

// Edition for Friday, Dec. 18, 2026 (ET). Facts checked against linked sources.
// Items also logged in /workspace/articles/news_log.md.
// No private insurer is named. /renters-insurance-homestead-fl is not a route in this repo;
// the tree-safety item links the existing space-heater guide instead.

const PHOENIX: NewsSource = {
  name: 'Florida Phoenix',
  date: '2026-12-17',
  url: 'https://floridaphoenix.com/2026/12/17/yaworsky-to-remain-states-top-insurance-regulator-under-byron-donalds/',
  title: 'Yaworsky to remain state’s top insurance regulator under Byron Donalds, Dec. 17, 2026',
};

const INS_JOURNAL: NewsSource = {
  name: 'Insurance Journal',
  date: '2026-12-17',
  url: 'https://www.insurancejournal.com/news/southeast/2026/12/17/896286.htm',
  title: 'Donalds transition backs keeping Insurance Commissioner Yaworsky, Dec. 17, 2026',
};

const NWS_LSR: NewsSource = {
  name: 'National Weather Service Miami',
  date: '2026-12-17',
  url: 'https://forecast.weather.gov/product.php?site=MFL&issuedby=MFL&product=LSR&format=txt&version=1&glossary=0',
  title: 'Preliminary Local Storm Report, NWS Miami, 4:18 p.m. EST Thu Dec. 17, 2026',
};

const NWS_AFD: NewsSource = {
  name: 'National Weather Service Miami',
  date: '2026-12-18',
  url: 'https://forecast.weather.gov/product.php?site=MFL&issuedby=MFL&product=AFD&format=txt&version=1&glossary=0',
  title: 'Area Forecast Discussion, NWS Miami, 8:28 a.m. EST Fri Dec. 18, 2026',
};

const NBC6: NewsSource = {
  name: 'NBC 6 South Florida',
  date: '2026-12-17',
  url: 'https://www.nbcmiami.com/weather/stories-weather/fort-lauderdale-fll-airport-flooding-flight-delays/3902121/',
  title: 'Flooding at Fort Lauderdale-Hollywood International Airport, 11:27 p.m. EST Dec. 17, 2026',
};

const DFS: NewsSource = {
  name: 'Florida Department of Financial Services',
  date: '2026-12-17',
  url: 'https://myfloridacfo.com/news/pressreleases/press-release-details/2026/12/17/chief-financial-officer-and-state-fire-marshal-blaise-ingoglia-reminds-floridians-of-the-importance-of-christmas-tree-safety',
  title: 'CFO and State Fire Marshal Blaise Ingoglia on Christmas tree safety, Dec. 17, 2026',
};

const CONGRESS: NewsSource = {
  name: 'Congress.gov',
  date: '2026-12-14',
  url: 'https://www.congress.gov/bill/119th-congress/house-bill/152',
  title: 'H.R. 152, Federal Disaster Assistance Coordination Act, 119th Congress (Senate message Dec. 14, 2026)',
};

const FL_POLITICS: NewsSource = {
  name: 'Florida Politics',
  date: '2026-12-16',
  url: 'https://floridapolitics.com/archives/838215-ashley-moody-bill-cutting-fema-red-tape-for-disaster-recovery-awaits-donald-trumps-signature/',
  title: 'Ashley Moody bill on FEMA disaster paperwork awaits the President’s signature, Dec. 16, 2026',
};

const YAWORSKY = [PHOENIX, INS_JOURNAL];
const FLOOD = [NWS_LSR, NWS_AFD, NBC6];
const TREE = [DFS];
const FEMA_BILL = [CONGRESS, FL_POLITICS];

export const edition: NewsEdition = {
  slug: '2026-12-18-yaworsky-stays-at-oir-broward-flooding-holiday-tree-safety',
  datePublished: '2026-12-18',
  translations: {
    en: {
      title:
        'Florida insurance news, Dec. 18, 2026: Donalds backs keeping Insurance Commissioner Yaworsky; Broward flood totals and a rainy Friday; a Christmas tree fire warning; a FEMA paperwork bill heads to the President',
      metaTitle: 'Insurance News Dec. 18, 2026: Yaworsky, Flood, Trees | M&K',
      description:
        'Donalds backs keeping Commissioner Yaworsky, Fort Lauderdale measured 6.27 inches of rain, and Florida’s fire marshal warns on Christmas tree fires.',
      ogAlt:
        'A state capitol beside a plain shield, rain over floodwater, and a decorated evergreen inside a dashed clearance ring next to a small flame',
      intro:
        'Four items for South Florida homeowners, drivers and small businesses this Friday. Each one is summarized in our own words, with a link to the original source.',
      items: [
        {
          headline: 'Update: Gov.-elect Byron Donalds supports keeping Insurance Commissioner Michael Yaworsky at OIR',
          summary:
            'On Dec. 16, reported the next day, Gov.-elect Byron Donalds’ transition team said he supports keeping Florida Insurance Commissioner Michael Yaworsky at the Office of Insurance Regulation when Donalds takes office on **Jan. 5, 2027**. Yaworsky has led the office since **March 2023**, after Gov. Ron DeSantis appointed him and the Financial Services Commission ratified the appointment. Under Florida law, the insurance commissioner can be appointed or removed only if the governor and the chief financial officer agree, and that decision must also have the support of the full Cabinet: the governor, the CFO, the attorney general and the agriculture commissioner. Donalds said, “Commissioner Yaworsky has the demonstrated leadership, record of results, and steady hand this moment requires.”',
          why:
            'Continuity at the Office of Insurance Regulation keeps the same regulator overseeing rate filings, insurer solvency, and Citizens’ depopulation and clearinghouse rules heading into 2027, including Citizens’ **Jan. 7** rate-recommendation meeting. Read renewal notices anyway, and check coverage limits and deductibles line by line. See [homeowners insurance in Miami-Dade](/en/homeowners-insurance-miami-dade-county-fl) and [what changes on January 1, 2027](/en/blog/florida-insurance-changes-january-2027).',
          sources: YAWORSKY,
        },
        {
          headline: 'Update: 6.27 inches at Fort Lauderdale’s airport Thursday, street flooding across Broward, and another rainy Friday',
          summary:
            'In a preliminary local storm report at 4:18 p.m. Thursday, the National Weather Service in Miami measured **6.27 inches** of rain at Fort Lauderdale-Hollywood International Airport, including **more than 4 inches in two hours** (10:45 a.m. to 12:45 p.m.); up to **7 inches of standing water** was reported on SW 12th Terrace in Edgewood, north of the airport, with significant street flooding in downtown Fort Lauderdale, Flagler Village and Rio Vista (**4 to 6 inches** nearby) and along NE 8th Avenue and NE 10th Avenue in Hallandale Beach (**3 to 4 inches**). NBC 6 reported that the FAA issued an afternoon ground stop for flights headed to the airport after parts of the tarmac flooded and standing water collected in the parking garage; by Thursday night more than **370 flights were delayed and 200 were canceled** there, and Miami International Airport reported more than **600 delays**. The weather service’s 8:28 a.m. Friday discussion calls for another cloudy, rainy day, with about **0.5 inches** widespread across the eastern half of South Florida and isolated **1 to 3 inches** where showers train, a **high rip current risk** on east coast beaches through late tonight, and a **small craft advisory** for Atlantic waters until **7 a.m. Sunday** and Gulf waters until **7 p.m. Saturday**. Saturday turns dry and breezy, with peak gusts around **25 mph** and highs near **70°F**, then the coolest night of the week Saturday night: **low-to-mid 50s** on the east coast and **mid 40s** inland.',
          why:
            'A downpour like Thursday’s 4-plus inches in two hours floods streets and parking garages quickly. Standard homeowners and renters policies exclude flood damage, so a separate flood policy is what covers rising water, and flood damage to a parked or stalled car calls for comprehensive auto coverage rather than liability only. Boaters also face advisory-level Atlantic seas through Sunday morning. See [flood insurance](/en/flood-insurance-homestead-fl), [car insurance in Miami-Dade](/en/car-insurance-miami-dade-county-fl) and [boat insurance](/en/boat-insurance-florida).',
          sources: FLOOD,
        },
        {
          headline: 'Florida’s CFO and state fire marshal reminds residents about Christmas tree fires',
          summary:
            'On Dec. 17, Florida Chief Financial Officer and State Fire Marshal Blaise Ingoglia issued a holiday reminder on Christmas tree fire safety. Citing National Fire Protection Association figures for **2020 through 2024**, U.S. fire departments responded to an average of **143 home fires a year** that started with a Christmas tree, causing an estimated **7 deaths, 13 injuries and $15 million in property damage** each year. “The holiday season should be filled with memories, not emergencies,” Ingoglia said. The steps he highlighted follow that association’s guidance: water a fresh tree every day; keep it at least **3 feet** from heat sources (fireplaces, radiators, candles, heat vents or lights) and clear of exits; use lights listed by a nationally recognized testing laboratory and replace frayed cords or loose bulbs; turn the lights off before leaving home or going to bed; and take the tree down once it dries out, or after Christmas.',
          why:
            'Christmas week starts now, and Saturday night is the coolest of the week, which is when space heaters come out. Keep the 3-foot clearance, test smoke alarms, and check that homeowners or renters personal-property limits are current, with a quick photo inventory of what is in the home. See [homeowners insurance in Miami-Dade](/en/homeowners-insurance-miami-dade-county-fl) and [space heater and home fire safety](/en/blog/space-heater-fire-safety-florida-homes).',
          sources: TREE,
        },
        {
          headline: 'Bipartisan H.R. 152, on FEMA disaster paperwork, is waiting for the President’s signature',
          summary:
            'The Federal Disaster Assistance Coordination Act, **H.R. 152**, introduced by Rep. Mike Ezell and championed in the Senate by Florida Sen. Ashley Moody, passed the House **405–5** in January 2025 and passed the Senate by unanimous consent on **Dec. 11, 2026**. The Senate message went back to the House on Dec. 14, and as of a Dec. 16 report the bill was awaiting the President’s signature. It requires FEMA to study and write a plan to streamline and consolidate the information it collects from disaster-assistance applicants and grantees, so the same paperwork is not asked for twice, and to convene a working group within two years of enactment to cut duplication in preliminary damage assessments, including a look at technologies such as drones. Sen. Moody said, “When disaster strikes, the last thing Floridians should have to worry about is navigating a maze of federal bureaucracy.”',
          why:
            'Even if it is signed, H.R. 152 directs studies and plans. It does not change FEMA payments right away, and FEMA disaster assistance does not take the place of a homeowners or flood policy. See [flood insurance](/en/flood-insurance-homestead-fl) and [homeowners insurance in Miami-Dade](/en/homeowners-insurance-miami-dade-county-fl).',
          sources: FEMA_BILL,
        },
      ],
      extra: [
        {
          type: 'callout',
          title: 'Dates to remember',
          text: '**Friday, Dec. 18:** high rip current risk on the east coast through late tonight; small craft advisory for Gulf waters until 7 p.m. Saturday and for Atlantic waters until 7 a.m. Sunday. **Saturday night, Dec. 19:** coolest night of the week (mid 40s inland, low-to-mid 50s on the coast). **Tuesday, Dec. 22:** last day to choose a HealthCare.gov plan for Jan. 1, 2027 coverage. **Dec. 30:** Citizens’ 2027 depopulation packets. **Jan. 1, 2027:** Citizens’ flood-insurance requirement applies to all wind policies at renewal; Florida crypto kiosk limits take effect (Chapter 2026-178). **Jan. 5, 2027:** Gov.-elect Byron Donalds takes office. **Jan. 7, 2027:** Citizens board reviews recommended 2027 rates. **Jan. 31, 2027:** HealthCare.gov open enrollment ends. **March 19, 2027:** next authorization deadline for the national flood program (Public Law 119-163, signed Dec. 12, 2026).',
        },
      ],
    },
    es: {
      title:
        'Noticias de seguros en Florida, 18 de diciembre de 2026: Donalds respalda que el comisionado Yaworsky siga en la OIR; cifras de las inundaciones en Broward y un viernes lluvioso; aviso sobre incendios de árboles de Navidad; un proyecto para reducir trámites de FEMA espera la firma del presidente',
      metaTitle: 'Noticias 18 dic. 2026: Yaworsky, lluvia y árboles | M&K',
      description:
        'Donalds respalda que Yaworsky siga en la OIR, Fort Lauderdale midió 6,27 pulgadas de lluvia y el jefe de bomberos advierte sobre los árboles de Navidad.',
      ogAlt:
        'Un capitolio estatal junto a un escudo liso, lluvia sobre agua de inundación y un pino navideño dentro de un anillo de seguridad punteado, al lado de una llama pequeña',
      intro:
        'Cuatro noticias para propietarios de vivienda, conductores y pequeños negocios del sur de Florida este viernes. Cada una está resumida con nuestras propias palabras y enlaza a la fuente original.',
      items: [
        {
          headline: 'Actualización: el gobernador electo Byron Donalds respalda que el comisionado Michael Yaworsky continúe en la OIR',
          summary:
            'El 16 de diciembre, y así lo publicaron al día siguiente, el equipo de transición del gobernador electo Byron Donalds anunció que respalda mantener a Michael Yaworsky, actual comisionado de seguros de Florida, al frente de la Oficina de Regulación de Seguros (OIR) cuando Donalds asuma el cargo el **5 de enero de 2027**. Yaworsky dirige la oficina desde **marzo de 2023**: lo nombró el gobernador Ron DeSantis y la Comisión de Servicios Financieros ratificó el nombramiento. Según la ley de Florida, el comisionado de seguros solo puede ser nombrado o removido si el gobernador y el director financiero están de acuerdo, y esa decisión también debe contar con el respaldo de todo el Gabinete: el gobernador, el director financiero, el fiscal general y el comisionado de agricultura. Donalds dijo: “El comisionado Yaworsky tiene el liderazgo demostrado, el historial de resultados y la mano firme que este momento exige”.',
          why:
            'La continuidad en la OIR deja al mismo regulador a cargo de las solicitudes de tarifas, la solvencia de las aseguradoras y las reglas de despoblación y de los centros de intercambio de Citizens de cara a 2027, incluida la reunión del **7 de enero** en la que Citizens revisará las tarifas recomendadas. Aun así, conviene leer el aviso de renovación y revisar, renglón por renglón, los límites de cobertura y los deducibles. Vea [seguro de vivienda en Miami-Dade](/es/homeowners-insurance-miami-dade-county-fl) y [qué cambia el 1 de enero de 2027](/es/blog/florida-insurance-changes-january-2027).',
          sources: YAWORSKY,
        },
        {
          headline: 'Actualización: 6,27 pulgadas en el aeropuerto de Fort Lauderdale el jueves, calles inundadas en Broward y otro viernes de lluvia',
          summary:
            'En un informe preliminar de tormentas locales a las 4:18 p.m. del jueves, el Servicio Nacional de Meteorología en Miami midió **6,27 pulgadas** de lluvia en el aeropuerto internacional de Fort Lauderdale-Hollywood, de las cuales **más de 4 pulgadas cayeron en dos horas** (de 10:45 a.m. a 12:45 p.m.). Reportaron hasta **7 pulgadas de agua estancada** en SW 12th Terrace, en Edgewood, al norte del aeropuerto; inundaciones importantes en las calles del centro de Fort Lauderdale, Flagler Village y Rio Vista (**de 4 a 6 pulgadas** en los alrededores) y en Hallandale Beach, a lo largo de NE 8th Avenue y NE 10th Avenue (**de 3 a 4 pulgadas**). NBC 6 informó que la FAA ordenó por la tarde una parada en tierra para los vuelos con destino al aeropuerto, después de que se inundaran partes de la plataforma y se acumulara agua en el estacionamiento; al caer la noche del jueves había más de **370 vuelos demorados y 200 cancelados** allí, y el aeropuerto internacional de Miami reportó más de **600 demoras**. La discusión de las 8:28 a.m. del viernes prevé otro día nublado y lluvioso, con alrededor de **0,5 pulgadas** en gran parte de la mitad oriental del sur de Florida y de **1 a 3 pulgadas** en puntos aislados donde los chubascos se encadenan, **riesgo alto de corrientes de resaca** en las playas de la costa este hasta tarde esta noche, y un **aviso para embarcaciones pequeñas** en el Atlántico hasta las **7 a.m. del domingo** y en el Golfo hasta las **7 p.m. del sábado**. El sábado se pone seco y ventoso, con ráfagas máximas de unos **25 mph** y máximas cerca de **70 °F**, y la noche del sábado será la más fría de la semana: **en la parte baja y media de los 50 °F** en la costa este y **mediados de los 40 °F** tierra adentro.',
          why:
            'Un aguacero como el del jueves, más de 4 pulgadas en dos horas, inunda calles y estacionamientos en muy poco tiempo. Las pólizas estándar de vivienda y de inquilinos excluyen el daño por inundación: el agua que sube se cubre con una póliza de inundación aparte, y el daño por inundación a un auto estacionado o que se quedó varado pide cobertura amplia (comprehensive), no una póliza que solo tiene responsabilidad civil. Quienes tienen bote también enfrentan un aviso de mar en el Atlántico hasta el domingo por la mañana. Vea [seguro contra inundaciones](/es/flood-insurance-homestead-fl), [seguro de auto en Miami-Dade](/es/car-insurance-miami-dade-county-fl) y [seguro de botes](/es/boat-insurance-florida).',
          sources: FLOOD,
        },
        {
          headline: 'El director financiero y jefe de bomberos de Florida recuerda el riesgo de incendio de los árboles de Navidad',
          summary:
            'El 17 de diciembre, el director financiero y jefe de bomberos del estado, Blaise Ingoglia (Departamento de Servicios Financieros de Florida), publicó un recordatorio sobre la seguridad de los árboles de Navidad. Con cifras de la Asociación Nacional de Protección contra Incendios (NFPA) de **2020 a 2024**, los cuerpos de bomberos de Estados Unidos atendieron en promedio **143 incendios de vivienda al año** que empezaron en un árbol de Navidad, con un estimado de **7 muertes, 13 heridos y 15 millones de dólares en daños a la propiedad** cada año. “La temporada de fiestas debe llenarse de recuerdos, no de emergencias”, dijo Ingoglia. Los pasos que destacó siguen la guía de esa asociación: eche agua todos los días a un árbol natural; manténgalo al menos a **3 pies** de fuentes de calor (chimeneas, radiadores, velas, rejillas de calefacción o luces) y sin bloquear las salidas; use luces aprobadas por un laboratorio de pruebas reconocido a nivel nacional y cambie los cables pelados o los bombillos flojos; apague las luces antes de salir de casa o de acostarse; y retire el árbol cuando se seque, o después de Navidad.',
          why:
            'Empieza la semana de Navidad, y la noche del sábado es la más fría de la semana, justo cuando salen los calentadores portátiles. Mantenga los 3 pies de separación, pruebe las alarmas de humo y revise que los límites de propiedad personal de la póliza de vivienda o de inquilinos estén al día, con un inventario rápido en fotos de lo que hay en la casa. Vea [seguro de vivienda en Miami-Dade](/es/homeowners-insurance-miami-dade-county-fl) y [calentadores y seguridad contra incendios en casa](/es/blog/space-heater-fire-safety-florida-homes).',
          sources: TREE,
        },
        {
          headline: 'El proyecto bipartidista H.R. 152, sobre los trámites de FEMA en un desastre, espera la firma del presidente',
          summary:
            'La Ley de Coordinación de la Asistencia Federal en Desastres, **H.R. 152**, presentada por el representante Mike Ezell y impulsada en el Senado por la senadora de Florida Ashley Moody, pasó la Cámara por **405 votos a 5** en enero de 2025 y el Senado la aprobó por consentimiento unánime el **11 de diciembre de 2026**. El mensaje del Senado volvió a la Cámara el 14 de diciembre y, según un reporte del 16 de diciembre, el proyecto esperaba la firma del presidente. Obliga a FEMA a estudiar y preparar un plan para ordenar y unificar la información que pide a quienes solicitan ayuda por desastre y a los beneficiarios, de modo que no se pida dos veces el mismo trámite, y a convocar un grupo de trabajo en un plazo de dos años desde la entrada en vigor para reducir la duplicación en las evaluaciones preliminares de daños, incluso revisando tecnologías como los drones. La senadora Moody dijo: “Cuando ocurre un desastre, lo último de lo que los floridanos deberían preocuparse es de perderse en un laberinto de burocracia federal”.',
          why:
            'Aunque se firme, H.R. 152 ordena estudios y planes. No cambia de inmediato los pagos de FEMA, y la ayuda federal por desastre no reemplaza una póliza de vivienda ni una de inundación. Vea [seguro contra inundaciones](/es/flood-insurance-homestead-fl) y [seguro de vivienda en Miami-Dade](/es/homeowners-insurance-miami-dade-county-fl).',
          sources: FEMA_BILL,
        },
      ],
      extra: [
        {
          type: 'callout',
          title: 'Fechas para recordar',
          text: '**Viernes 18 de diciembre:** riesgo alto de corrientes de resaca en la costa este hasta tarde esta noche; aviso para embarcaciones pequeñas en el Golfo hasta las 7 p.m. del sábado y en el Atlántico hasta las 7 a.m. del domingo. **Noche del sábado 19 de diciembre:** la noche más fría de la semana (mediados de los 40 °F tierra adentro, la parte baja y media de los 50 °F en la costa). **Martes 22 de diciembre:** último día para elegir un plan de HealthCare.gov con cobertura desde el 1 de enero de 2027. **30 de diciembre:** paquetes de despoblación de Citizens para 2027. **1 de enero de 2027:** el requisito de seguro contra inundaciones de Citizens se aplica a todas las pólizas con cobertura de viento al renovar; entran en vigor los límites de Florida para quioscos de criptomonedas (capítulo 2026-178). **5 de enero de 2027:** el gobernador electo Byron Donalds asume el cargo. **7 de enero de 2027:** la junta de Citizens revisa las tarifas recomendadas para 2027. **31 de enero de 2027:** termina la inscripción abierta de HealthCare.gov. **19 de marzo de 2027:** próximo plazo de autorización del programa nacional de seguro contra inundaciones (Ley Pública 119-163, firmada el 12 de diciembre de 2026).',
        },
      ],
    },
    ru: {
      title:
        'Страховые новости Флориды, 18 декабря 2026 года: Дональдс поддерживает, чтобы комиссар Яворски остался в OIR; итоги подтоплений в Брауарде и дождливая пятница; предупреждение о пожарах от новогодних ёлок; законопроект о бумагах FEMA ждёт подписи президента',
      metaTitle: 'Новости 18.12.2026: Яворски, дождь и ёлки | M&K',
      description:
        'Дональдс поддерживает, чтобы Яворски остался в OIR. В Форт-Лодердейле выпало 6,27 дюйма дождя, а пожарный маршал предупреждает о ёлках.',
      ogAlt:
        'Капитолий штата рядом с простым щитом, дождь над паводковой водой и наряженная ёлка внутри пунктирного кольца безопасного расстояния рядом с небольшим пламенем',
      intro:
        'Четыре новости для владельцев домов, водителей и малого бизнеса на юге Флориды в эту пятницу. Каждая пересказана своими словами со ссылкой на первоисточник.',
      items: [
        {
          headline: 'Обновление: избранный губернатор Байрон Дональдс поддерживает сохранение страхового комиссара Майкла Яворски в OIR',
          summary:
            '16 декабря, о чём написали на следующий день, переходная команда избранного губернатора Байрона Дональдса сообщила, что он поддерживает сохранение страхового комиссара Флориды Майкла Яворски во главе Офиса регулирования страхования (OIR), когда Дональдс вступит в должность **5 января 2027 года**. Яворски руководит офисом с **марта 2023 года**: его назначил губернатор Рон Десантис, а Комиссия по финансовым услугам утвердила назначение. По закону Флориды страхового комиссара можно назначить или снять только при согласии губернатора и главного финансового директора, и это решение должен поддержать весь кабинет: губернатор, главный финансовый директор, генеральный прокурор и комиссар по сельскому хозяйству. Дональдс сказал: «У комиссара Яворски есть доказанное лидерство, подтверждённые результаты и твёрдая рука, которых требует нынешний момент».',
          why:
            'Преемственность в OIR означает, что тот же регулятор по-прежнему рассматривает заявки на тарифы, платёжеспособность страховщиков и правила депопуляции и клиринговых центров Citizens на подходе к 2027 году, включая заседание Citizens **7 января** с рекомендациями по тарифам. Уведомление о продлении всё равно стоит прочитать и сверить лимиты покрытия и франшизы по пунктам. См. [страхование жилья в Майами-Дейд](/ru/homeowners-insurance-miami-dade-county-fl) и [что меняется с 1 января 2027 года](/ru/blog/florida-insurance-changes-january-2027).',
          sources: YAWORSKY,
        },
        {
          headline: 'Обновление: 6,27 дюйма в аэропорту Форт-Лодердейла в четверг, затопленные улицы в Брауарде и ещё один дождливый день в пятницу',
          summary:
            'В предварительной сводке о локальных ливнях за 16:18 четверга Национальная метеослужба в Майами зафиксировала **6,27 дюйма** дождя в международном аэропорту Форт-Лодердейл — Голливуд, из них **больше 4 дюймов за два часа** (с 10:45 до 12:45). До **7 дюймов стоячей воды** сообщили на SW 12th Terrace в Эджуде, к северу от аэропорта; серьёзные подтопления улиц — в центре Форт-Лодердейла, во Флаглер-Виллидж и в Рио-Висте (**4–6 дюймов** поблизости) и в Халландейл-Бич вдоль NE 8th Avenue и NE 10th Avenue (**3–4 дюйма**). NBC 6 сообщила, что FAA днём ввело наземную остановку рейсов, летевших в этот аэропорт, после того как затопило часть перрона и вода собралась на парковке; к ночи четверга там задержали больше **370 рейсов и отменили 200**, а в международном аэропорту Майами зафиксировали больше **600 задержек**. В обзоре за 8:28 утра пятницы метеослужба ждёт ещё один пасмурный дождливый день: около **0,5 дюйма** на большей части восточной половины юга Флориды и местами **1–3 дюйма** там, где ливни идут один за другим, **высокий риск обратных течений** на пляжах восточного побережья до позднего вечера и **предупреждение для малых судов** в Атлантике до **7:00 воскресенья** и в Мексиканском заливе до **19:00 субботы**. В субботу станет сухо и ветрено: порывы около **25 миль в час**, дневная температура около **70 °F**, а ночь с субботы на воскресенье будет самой холодной на неделе — **от низких до средних 50 °F** на восточном побережье и **около 45 °F** в глубине полуострова.',
          why:
            'Ливень вроде четвергового, больше 4 дюймов за два часа, быстро заливает улицы и парковки. Обычные полисы на дом и для арендаторов не покрывают ущерб от наводнения: поднявшуюся воду покрывает отдельный полис от наводнения, а ущерб припаркованной или заглохшей машине — каско (comprehensive), а не полис только с ответственностью. Владельцам лодок до утра воскресенья ещё действовать предупреждение по Атлантике. См. [страхование от наводнений](/ru/flood-insurance-homestead-fl), [автострахование в Майами-Дейд](/ru/car-insurance-miami-dade-county-fl) и [страхование лодок](/ru/boat-insurance-florida).',
          sources: FLOOD,
        },
        {
          headline: 'Финансовый директор и пожарный маршал Флориды напоминает об опасности пожара от новогодней ёлки',
          summary:
            '17 декабря главный финансовый директор и пожарный маршал штата Блейз Инголья (Департамент финансовых услуг Флориды) выпустил праздничное напоминание о пожарной безопасности новогодних ёлок. По данным Национальной ассоциации противопожарной защиты (NFPA) за **2020–2024 годы**, пожарные службы США в среднем **143 раза в год** выезжали на домашние пожары, начавшиеся от рождественской ёлки; ежегодно это примерно **7 погибших, 13 пострадавших и 15 миллионов долларов ущерба имуществу**. «Праздники должны оставлять воспоминания, а не экстренные вызовы», — сказал Инголья. Шаги, которые он выделил, совпадают с рекомендациями этой ассоциации: поливайте живую ёлку каждый день; держите её не ближе **3 футов** от источников тепла (камин, радиаторы, свечи, вентиляционные решётки или гирлянды) и не перекрывайте выходы; используйте гирлянды, допущенные признанной на национальном уровне испытательной лабораторией, и замените потёртые шнуры и плохо сидящие лампочки; выключайте гирлянду, уходя из дома или ложась спать; уберите ёлку, когда она высохнет, или после Рождества.',
          why:
            'Начинается рождественская неделя, а ночь на воскресенье — самая холодная на этой неделе, как раз когда достают обогреватели. Держите те самые 3 фута, проверьте дымовые извещатели и убедитесь, что лимит на личное имущество в полисе домовладельца или арендатора актуален и что дома есть короткая опись вещей по фотографиям. См. [страхование жилья в Майами-Дейд](/ru/homeowners-insurance-miami-dade-county-fl) и [обогреватели и пожарная безопасность дома](/ru/blog/space-heater-fire-safety-florida-homes).',
          sources: TREE,
        },
        {
          headline: 'Двухпартийный H.R. 152 о бумажной работе FEMA при бедствиях ждёт подписи президента',
          summary:
            'Закон о координации федеральной помощи при бедствиях, **H.R. 152**, который внёс конгрессмен Майк Эзелл и который в Сенате продвигала сенатор от Флориды Эшли Муди, Палата представителей приняла в январе 2025 года **405 голосами против 5**, а Сенат одобрил единогласным согласием **11 декабря 2026 года**. Сообщение Сената вернулось в Палату 14 декабря, и по публикации от 16 декабря законопроект ждал подписи президента. Он обязывает FEMA изучить вопрос и подготовить план, как упростить и свести воедино сведения, которые агентство собирает с заявителей на помощь при бедствии и с получателей грантов, чтобы одни и те же бумаги не запрашивали дважды, а также в течение двух лет после вступления закона в силу созвать рабочую группу, которая сократит дублирование при предварительной оценке ущерба, в том числе рассмотрит такие технологии, как дроны. Сенатор Муди сказала: «Когда случается бедствие, жителям Флориды меньше всего нужно разбираться в лабиринте федеральной бюрократии».',
          why:
            'Даже если закон подпишут, H.R. 152 требует исследований и планов. Выплаты FEMA он сразу не меняет, а федеральная помощь при бедствии не заменяет полис на дом или полис от наводнения. См. [страхование от наводнений](/ru/flood-insurance-homestead-fl) и [страхование жилья в Майами-Дейд](/ru/homeowners-insurance-miami-dade-county-fl).',
          sources: FEMA_BILL,
        },
      ],
      extra: [
        {
          type: 'callout',
          title: 'Даты, которые стоит запомнить',
          text: '**Пятница, 18 декабря:** высокий риск обратных течений на восточном побережье до позднего вечера; предупреждение для малых судов в Мексиканском заливе до 19:00 субботы и в Атлантике до 7:00 воскресенья. **Ночь на воскресенье, 19–20 декабря:** самая холодная ночь недели (около 45 °F в глубине полуострова, от низких до средних 50 °F на побережье). **Вторник, 22 декабря:** последний день, чтобы выбрать план на HealthCare.gov с покрытием с 1 января 2027 года. **30 декабря:** пакеты депопуляции Citizens на 2027 год. **1 января 2027 года:** требование Citizens о полисе от наводнений распространяется на все полисы с покрытием от ветра при продлении; вступают в силу флоридские лимиты для криптоматов (глава 2026-178). **5 января 2027 года:** избранный губернатор Байрон Дональдс вступает в должность. **7 января 2027 года:** совет Citizens обсуждает рекомендуемые тарифы на 2027 год. **31 января 2027 года:** заканчивается открытая запись на HealthCare.gov. **19 марта 2027 года:** следующий срок авторизации национальной программы страхования от наводнений (Публичный закон 119-163, подписан 12 декабря 2026 года).',
        },
      ],
    },
  },
};
