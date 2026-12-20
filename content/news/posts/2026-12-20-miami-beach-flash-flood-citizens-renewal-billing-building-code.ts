import type { NewsEdition, NewsSource } from '../types';

// Edition for Sunday, Dec. 20, 2026 (ET). Facts checked against linked sources.
// Items also logged in /workspace/articles/news_log.md.
// No private insurer is named.

const NWS_FFW: NewsSource = {
  name: 'National Weather Service Miami',
  date: '2026-12-18',
  url: 'https://forecast.weather.gov/product.php?site=MFL&issuedby=MFL&product=FFW&format=txt&version=1&glossary=0',
  title: 'Flash Flood Warning, NWS Miami, 10:30 p.m. EST Fri Dec. 18, 2026',
};

const NWS_LSR: NewsSource = {
  name: 'National Weather Service Miami',
  date: '2026-12-18',
  url: 'https://forecast.weather.gov/product.php?site=MFL&issuedby=MFL&product=LSR&format=txt&version=1&glossary=0',
  title: 'Preliminary Local Storm Report, NWS Miami, 11:58 p.m. EST Fri Dec. 18, 2026',
};

const LOCAL10: NewsSource = {
  name: 'Local 10 News (WPLG)',
  date: '2026-12-18',
  url: 'https://www.local10.com/news/local/2026/12/18/flash-flood-warning-issued-for-parts-of-miami-beach/',
  title: 'Flash flood warning issued for parts of Miami Beach, 10:56 p.m. EST Dec. 18, 2026',
};

const WSVN: NewsSource = {
  name: 'WSVN 7News',
  date: '2026-12-18',
  url: 'https://wsvn.com/news/local/miami-dade/video-shows-surfside-streets-underwater-following-rapid-rainfall/',
  title: 'Video shows Surfside streets underwater following rapid rainfall, Dec. 18, 2026',
};

const CITIZENS: NewsSource = {
  name: 'Citizens Property Insurance Corporation',
  date: '2026-12-18',
  url: 'https://www.citizensfla.com/-/20261218-premium-bearing-policy-changes-at-renewal-improvements',
  title: 'Agent Updates: Improvements on Premium-Bearing Policy Changes at Renewal, Dec. 18, 2026',
};

const PINELLAS: NewsSource = {
  name: 'Pinellas County',
  date: '2026-12-18',
  url: 'https://pinellas.gov/news/new-florida-building-code-takes-effect-dec-31/',
  title: 'New Florida Building Code takes effect Dec. 31, Dec. 18, 2026',
};

const MELBOURNE: NewsSource = {
  name: 'City of Melbourne',
  date: '2026-12-17',
  url: 'https://www.melbourneflorida.org/News-articles/New-Florida-Building-Code-Goes-Into-Effect-Dec.-31',
  title: 'New Florida Building Code Goes Into Effect Dec. 31, Dec. 17, 2026',
};

const NWS_AFD: NewsSource = {
  name: 'National Weather Service Miami',
  date: '2026-12-20',
  url: 'https://forecast.weather.gov/product.php?site=MFL&issuedby=MFL&product=AFD&format=txt&version=1&glossary=0',
  title: 'Area Forecast Discussion, NWS Miami, 7:16 a.m. EST Sun Dec. 20, 2026',
};

const FLOOD = [NWS_FFW, NWS_LSR, LOCAL10, WSVN];
const RENEWAL = [CITIZENS];
const CODE = [PINELLAS, MELBOURNE];

export const edition: NewsEdition = {
  slug: '2026-12-20-miami-beach-flash-flood-citizens-renewal-billing-building-code',
  datePublished: '2026-12-20',
  translations: {
    en: {
      title:
        'Florida insurance news, Dec. 20, 2026: Friday night flash flooding in Miami Beach and Surfside; Citizens changes renewal billing after policy changes; the 2026 Florida Building Code starts Dec. 31',
      metaTitle: 'Insurance News Dec. 20, 2026: Miami Beach Flood | M&K',
      description:
        'Miami Beach and Surfside flooded Friday night, Citizens now recalculates renewal bills after policy changes, and the new Florida Building Code starts Dec. 31.',
      ogAlt:
        'A car on a flooded coastal street under a rain cloud, a renewal statement with a recalculated amount, and building blueprints beside a calendar',
      intro:
        'Three items for South Florida homeowners, drivers and small businesses this Sunday. Each one is summarized in our own words, with a link to the original source.',
      items: [
        {
          headline: 'Friday night storms flooded streets in Miami Beach and Surfside, and cars stalled',
          summary:
            'At **10:30 p.m. Friday, Dec. 18**, the National Weather Service in Miami issued a flash flood warning for Miami-Dade County until **12:30 a.m. Saturday**, naming Miami Beach and Fisher Island. Radar showed that **2 to 4 inches** of rain had already fallen, with another **1 to 3 inches** possible. In a local storm report at 11:58 p.m., the weather service said trained spotters and members of the public shared videos of flooded roadways in Miami Beach and stalled cars. Local 10 reported flooding along Ocean Drive, near Fifth Street and along Alton Road on the way to the MacArthur Causeway, and said Virginia Key recorded nearly **9 inches** of rain. WSVN showed Harding Avenue in Surfside, between 90th and 95th streets, completely underwater, with drivers moving to the middle lanes.',
          why:
            'Never drive through standing water: a stalled car in floodwater is usually a comprehensive claim, not a liability claim, and standard homeowners and renters policies do not cover rising water, which takes a separate flood policy. After a flood, photograph the damage before cleanup and keep receipts. See [flood insurance](/en/flood-insurance-homestead-fl), [comprehensive vs. collision](/en/blog/comprehensive-vs-collision-florida) and [flood-damaged used cars](/en/blog/flood-damaged-used-car-florida).',
          sources: FLOOD,
        },
        {
          headline: 'Citizens now recalculates renewal bills when policyholders change a policy before renewal',
          summary:
            'In an agent bulletin dated **Dec. 18**, Citizens Property Insurance announced a billing change, effective immediately, for personal and commercial lines policies. When a policyholder makes a change that takes effect at renewal and affects the renewal amount, and the change is processed before the renewal date, Citizens will now recalculate the renewal amount as soon as the change is approved and issue a new statement showing the updated amount due. If the change raises the amount owed, the policyholder can also pay the difference before the renewal date. Updated balances show up right away in myPolicy, in the one-time payment system and on the phone payment line. Changes received after the renewal date still follow the existing billing process.',
          why:
            'If you adjust coverage, deductibles or other details on a Citizens policy for the upcoming renewal term, check the new statement and pay the updated amount by its due date so the renewal is not left short. See [Citizens property insurance and a local agent](/en/blog/citizens-property-insurance-local-agent).',
          sources: RENEWAL,
        },
        {
          headline: 'The 2026 Florida Building Code, Ninth Edition, takes effect statewide on Dec. 31',
          summary:
            'Pinellas County (Dec. 18) and the City of Melbourne (Dec. 17) are reminding contractors, builders and property owners that the Florida Building Code, Ninth Edition (2026), takes effect statewide on **Thursday, Dec. 31, 2026**; Melbourne adds that permit applications submitted on or after that date must meet the new code. Among the updates Pinellas lists: construction drawings for residential and commercial buildings must show base flood elevations and proposed lowest-floor elevations, with FEMA Elevation Certificates required at foundation and final inspections, and flood-resistant standards extend to structures such as gazebos, pole barns and boat shelters. Pinellas also notes new corrosion-resistance requirements for fasteners and metal connectors within **3,000 feet** of a saltwater coastline, and drip edges on steep-slope roofs must be mechanically fastened no more than **4 inches** apart.',
          why:
            'If you plan a remodel, a new roof or new construction, ask your contractor which code edition applies to your permit, and keep elevation certificates and permit records, which insurers and flood policies may ask for later. See [elevation certificates and flood zones](/en/blog/flood-zone-x-elevation-certificate-florida) and [builders risk insurance](/en/builders-risk-insurance-florida).',
          sources: CODE,
        },
      ],
      extra: [
        {
          type: 'callout',
          title: 'Dates to remember',
          text: '**Monday, Dec. 21:** scattered showers, possibly a thunderstorm or two, in the afternoon and evening; rain chances highest **Tuesday and Wednesday** (about 35–50%), with minimal impacts expected. **Tuesday, Dec. 22:** last day to choose a HealthCare.gov plan for Jan. 1, 2027 coverage. **Wednesday–Friday, Dec. 23–25, and Dec. 31–Jan. 1:** Citizens offices closed for the holidays; claims can be reported through myPolicy or the 24/7 claims line. **Thursday, Dec. 24:** the weather service expects temperatures to reach record warmth by Christmas Eve. **Dec. 30:** Citizens’ 2027 depopulation packets. **Dec. 31, 2026:** 2026 Florida Building Code, Ninth Edition, takes effect. **Jan. 1, 2027:** Citizens’ flood-insurance requirement applies to all wind policies at renewal. **Jan. 7, 2027:** Citizens board reviews recommended 2027 rates. **March 19, 2027:** next authorization deadline for the national flood program.',
        },
      ],
      extraSources: [NWS_AFD],
    },
    es: {
      title:
        'Noticias de seguros en Florida, 20 de diciembre de 2026: inundaciones repentinas el viernes por la noche en Miami Beach y Surfside; Citizens cambia la facturación de renovaciones tras cambios en la póliza; el Código de Construcción de Florida 2026 entra en vigor el 31 de diciembre',
      metaTitle: 'Noticias 20 dic. 2026: inundación en Miami Beach | M&K',
      description:
        'Miami Beach y Surfside se inundaron el viernes por la noche, Citizens recalcula la renovación tras cambios en la póliza y el nuevo código rige el 31 dic.',
      ogAlt:
        'Un auto en una calle costera inundada bajo una nube de lluvia, un estado de cuenta de renovación con el monto recalculado y planos de construcción junto a un calendario',
      intro:
        'Tres noticias para propietarios de vivienda, conductores y pequeños negocios del sur de Florida este domingo. Cada una está resumida con nuestras propias palabras y enlaza a la fuente original.',
      items: [
        {
          headline: 'Las tormentas del viernes por la noche inundaron calles de Miami Beach y Surfside, y hubo autos varados',
          summary:
            'A las **10:30 p.m. del viernes 18 de diciembre**, el Servicio Nacional de Meteorología en Miami emitió una advertencia de inundación repentina para el condado de Miami-Dade hasta las **12:30 a.m. del sábado**, mencionando a Miami Beach y Fisher Island. El radar indicaba que ya habían caído **de 2 a 4 pulgadas** de lluvia y que podían caer **de 1 a 3 pulgadas** más. En un informe de tormentas locales de las 11:58 p.m., el servicio meteorológico señaló que observadores capacitados y vecinos compartieron videos de calles inundadas en Miami Beach y de autos varados. Local 10 informó de inundaciones en Ocean Drive, cerca de la calle 5 y en Alton Road, camino a la MacArthur Causeway, y de que Virginia Key registró casi **9 pulgadas** de lluvia. WSVN mostró Harding Avenue en Surfside, entre las calles 90 y 95, completamente bajo el agua, con los conductores pasando por los carriles del centro.',
          why:
            'Nunca cruce agua estancada: un auto que se queda varado en una inundación suele ser un reclamo de cobertura amplia (comprehensive), no de responsabilidad civil, y las pólizas estándar de vivienda y de inquilinos no cubren el agua que sube; para eso hace falta una póliza de inundación aparte. Después de una inundación, fotografíe los daños antes de limpiar y guarde los recibos. Vea [seguro contra inundaciones](/es/flood-insurance-homestead-fl), [cobertura amplia frente a colisión](/es/blog/comprehensive-vs-collision-florida) y [autos usados dañados por inundación](/es/blog/flood-damaged-used-car-florida).',
          sources: FLOOD,
        },
        {
          headline: 'Citizens ahora recalcula la factura de renovación cuando el asegurado cambia la póliza antes de renovar',
          summary:
            'En un boletín para agentes fechado el **18 de diciembre**, Citizens Property Insurance anunció un cambio de facturación, vigente de inmediato, para pólizas personales y comerciales. Cuando el asegurado hace un cambio que entra en vigor al renovar y modifica el monto de la renovación, y ese cambio se procesa antes de la fecha de renovación, Citizens ahora recalcula el monto de la renovación en cuanto se aprueba el cambio y envía un nuevo estado de cuenta con el monto actualizado. Si el cambio aumenta lo que se debe, el asegurado también puede pagar la diferencia antes de la fecha de renovación. Los saldos actualizados aparecen de inmediato en myPolicy, en el sistema de pago único y en la línea telefónica de pagos. Los cambios que lleguen después de la fecha de renovación siguen el proceso de facturación de siempre.',
          why:
            'Si ajusta coberturas, deducibles u otros datos de su póliza de Citizens para el próximo período de renovación, revise el nuevo estado de cuenta y pague el monto actualizado antes de su fecha límite para que la renovación no quede incompleta. Vea [seguro de propiedad de Citizens y un agente local](/es/blog/citizens-property-insurance-local-agent).',
          sources: RENEWAL,
        },
        {
          headline: 'El Código de Construcción de Florida 2026, novena edición, entra en vigor en todo el estado el 31 de diciembre',
          summary:
            'El condado de Pinellas (18 de diciembre) y la ciudad de Melbourne (17 de diciembre) recuerdan a contratistas, constructores y propietarios que el Código de Construcción de Florida, novena edición (2026), entra en vigor en todo el estado el **jueves 31 de diciembre de 2026**; Melbourne añade que las solicitudes de permiso presentadas a partir de esa fecha deben cumplir el nuevo código. Entre los cambios que enumera Pinellas: los planos de construcción de edificios residenciales y comerciales deben mostrar la elevación base de inundación y la elevación propuesta del piso más bajo, con certificados de elevación de FEMA en las inspecciones de cimientos y final, y las normas de resistencia a inundaciones se extienden a estructuras como glorietas, graneros de postes y refugios para botes. Pinellas también menciona nuevos requisitos de resistencia a la corrosión para sujetadores y conectores metálicos a menos de **3,000 pies** de una costa de agua salada, y que los bordes de goteo de los techos inclinados deben fijarse mecánicamente a no más de **4 pulgadas** de distancia.',
          why:
            'Si planea una remodelación, un techo nuevo o una construcción nueva, pregunte a su contratista qué edición del código se aplica a su permiso, y guarde los certificados de elevación y los registros del permiso, que la aseguradora o la póliza de inundación pueden pedirle más adelante. Vea [certificados de elevación y zonas de inundación](/es/blog/flood-zone-x-elevation-certificate-florida) y [seguro de riesgo del constructor](/es/builders-risk-insurance-florida).',
          sources: CODE,
        },
      ],
      extra: [
        {
          type: 'callout',
          title: 'Fechas para recordar',
          text: '**Lunes 21 de diciembre:** chubascos dispersos, quizá alguna tormenta, por la tarde y la noche; las mayores probabilidades de lluvia llegan el **martes y el miércoles** (entre 35 y 50 %), con impactos mínimos previstos. **Martes 22 de diciembre:** último día para elegir un plan de HealthCare.gov con cobertura desde el 1 de enero de 2027. **Miércoles a viernes, 23 a 25 de diciembre, y del 31 de diciembre al 1 de enero:** oficinas de Citizens cerradas por las fiestas; los reclamos se pueden reportar por myPolicy o por la línea de reclamos 24/7. **Jueves 24 de diciembre:** el servicio meteorológico prevé que las temperaturas alcancen calor récord para Nochebuena. **30 de diciembre:** paquetes de despoblación de Citizens para 2027. **31 de diciembre de 2026:** entra en vigor el Código de Construcción de Florida 2026, novena edición. **1 de enero de 2027:** el requisito de seguro contra inundaciones de Citizens se aplica a todas las pólizas con cobertura de viento al renovar. **7 de enero de 2027:** la junta de Citizens revisa las tarifas recomendadas para 2027. **19 de marzo de 2027:** próximo plazo de autorización del programa nacional de seguro contra inundaciones.',
        },
      ],
      extraSources: [NWS_AFD],
    },
    ru: {
      title:
        'Новости страхования во Флориде, 20 декабря 2026 года: внезапное затопление в Майами-Бич и Серфсайде в пятницу вечером; Citizens меняет порядок выставления счетов при продлении после изменений в полисе; новый Строительный кодекс Флориды 2026 года вступает в силу 31 декабря',
      metaTitle: 'Новости 20 дек. 2026: затопление в Майами-Бич | M&K',
      description:
        'В пятницу вечером затопило Майами-Бич и Серфсайд, Citizens пересчитывает продление после изменений в полисе, новый Строительный кодекс — с 31 декабря.',
      ogAlt:
        'Автомобиль на затопленной прибрежной улице под дождевой тучей, счёт за продление с пересчитанной суммой и строительные чертежи рядом с календарём',
      intro:
        'Три новости для владельцев жилья, водителей и малого бизнеса Южной Флориды в это воскресенье. Каждая изложена своими словами, со ссылкой на первоисточник.',
      items: [
        {
          headline: 'Пятничные вечерние грозы затопили улицы Майами-Бич и Серфсайда, машины глохли в воде',
          summary:
            'В **22:30 в пятницу, 18 декабря**, Национальная метеослужба в Майами объявила предупреждение о внезапном наводнении для округа Майами-Дейд до **00:30 субботы**, отдельно назвав Майами-Бич и Фишер-Айленд. По данным радара, к тому моменту уже выпало **от 2 до 4 дюймов** дождя, и ожидалось ещё **от 1 до 3 дюймов**. В сводке местных штормовых сообщений в 23:58 метеослужба сообщила, что подготовленные наблюдатели и жители прислали видео затопленных дорог в Майами-Бич и заглохших машин. Local 10 сообщил о затоплении на Оушен-драйв, возле Пятой улицы и на Олтон-роуд по пути к дамбе Макартур, а также о том, что на Вирджиния-Ки выпало почти **9 дюймов** дождя. WSVN показал Хардинг-авеню в Серфсайде между 90-й и 95-й улицами полностью под водой: водителям приходилось ехать по средним полосам.',
          why:
            'Никогда не проезжайте через стоячую воду: заглохшая в воде машина обычно проходит по comprehensive (покрытию от иных рисков), а не по страхованию ответственности, а стандартные полисы жилья и арендаторов не покрывают поднимающуюся воду — для этого нужен отдельный полис от наводнения. После затопления сфотографируйте ущерб до уборки и сохраните чеки. См. [страхование от наводнений](/ru/flood-insurance-homestead-fl), [comprehensive и collision](/ru/blog/comprehensive-vs-collision-florida) и [подержанные автомобили после затопления](/ru/blog/flood-damaged-used-car-florida).',
          sources: FLOOD,
        },
        {
          headline: 'Citizens теперь пересчитывает счёт за продление, если страхователь меняет полис до даты продления',
          summary:
            'В бюллетене для агентов от **18 декабря** Citizens Property Insurance объявила об изменении порядка выставления счетов, действующем немедленно, для полисов физических лиц и коммерческих полисов. Если страхователь вносит изменение, которое вступает в силу при продлении и влияет на сумму продления, и это изменение обработано до даты продления, Citizens теперь пересчитывает сумму продления сразу после одобрения изменения и выставляет новый счёт с обновлённой суммой к оплате. Если изменение увеличивает сумму, страхователь может доплатить разницу до даты продления. Обновлённые остатки сразу видны в myPolicy, в системе разовой оплаты и по телефону оплаты. Изменения, поступившие после даты продления, по-прежнему обрабатываются по прежним правилам.',
          why:
            'Если вы меняете покрытие, франшизы или другие условия полиса Citizens на предстоящий срок продления, проверьте новый счёт и оплатите обновлённую сумму до указанной даты, чтобы продление не осталось недооплаченным. См. [страхование имущества Citizens и местный агент](/ru/blog/citizens-property-insurance-local-agent).',
          sources: RENEWAL,
        },
        {
          headline: 'Строительный кодекс Флориды 2026 года (девятая редакция) вступает в силу по всему штату 31 декабря',
          summary:
            'Округ Пинеллас (18 декабря) и город Мельбурн (17 декабря) напоминают подрядчикам, застройщикам и владельцам недвижимости, что Строительный кодекс Флориды, девятая редакция (2026), вступает в силу по всему штату в **четверг, 31 декабря 2026 года**; Мельбурн уточняет, что заявки на разрешение, поданные начиная с этой даты, должны соответствовать новому кодексу. Среди изменений, перечисленных Пинелласом: на строительных чертежах жилых и коммерческих зданий должны быть указаны базовая отметка затопления и проектная отметка самого низкого этажа, а сертификаты отметок FEMA требуются при проверке фундамента и при итоговой проверке; требования по защите от наводнений распространяются и на такие сооружения, как беседки, сараи на столбах и навесы для лодок. Пинеллас также отмечает новые требования к коррозионной стойкости крепежа и металлических соединителей в пределах **3 000 футов** от берега солёной воды и то, что капельники на скатных крышах должны крепиться механически с шагом не более **4 дюймов**.',
          why:
            'Если вы планируете ремонт, новую крышу или строительство, спросите подрядчика, какая редакция кодекса применяется к вашему разрешению, и сохраните сертификаты отметок и документы по разрешению — позже их могут запросить страховщик или по полису от наводнения. См. [сертификаты отметок и зоны затопления](/ru/blog/flood-zone-x-elevation-certificate-florida) и [страхование строительно-монтажных рисков](/ru/builders-risk-insurance-florida).',
          sources: CODE,
        },
      ],
      extra: [
        {
          type: 'callout',
          title: 'Даты, которые стоит запомнить',
          text: '**Понедельник, 21 декабря:** местами ливни, возможно, одна-две грозы, днём и вечером; больше всего шансов на дождь во **вторник и среду** (около 35–50 %), серьёзных последствий не ожидается. **Вторник, 22 декабря:** последний день, чтобы выбрать план на HealthCare.gov с покрытием с 1 января 2027 года. **Среда–пятница, 23–25 декабря, и 31 декабря – 1 января:** офисы Citizens закрыты на праздники; о страховом случае можно сообщить через myPolicy или по круглосуточной линии. **Четверг, 24 декабря:** по прогнозу метеослужбы, к сочельнику температура может достичь рекордной жары. **30 декабря:** пакеты депопуляции Citizens на 2027 год. **31 декабря 2026 года:** вступает в силу Строительный кодекс Флориды 2026 года, девятая редакция. **1 января 2027 года:** требование Citizens о полисе от наводнений распространяется на все полисы с покрытием от ветра при продлении. **7 января 2027 года:** совет Citizens обсуждает рекомендуемые тарифы на 2027 год. **19 марта 2027 года:** следующий срок авторизации национальной программы страхования от наводнений.',
        },
      ],
      extraSources: [NWS_AFD],
    },
  },
};
