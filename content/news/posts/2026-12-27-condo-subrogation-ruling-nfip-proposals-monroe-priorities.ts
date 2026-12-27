import type { NewsEdition, NewsSource } from '../types';

// Edition for Sunday, Dec. 27, 2026 (ET). Facts checked against linked sources.
// No private insurer is named.

const COURT: NewsSource = {
  name: 'Supreme Court of Florida',
  date: '2026-12-23',
  url: 'https://flcourts-media.flcourts.gov/content/download/2499896/29312391?version=1',
  title: 'Grove Isle at Vero Beach Condominium Association, Inc. v. unit-owner insurer, No. SC2024-0764 (Fla. Dec. 23, 2026)',
};

const FOX_NFIP: NewsSource = {
  name: 'FOX 13 Tampa Bay',
  date: '2026-12-26',
  url: 'https://www.fox13news.com/news/florida-national-flood-insurance-program-lawmakers-rate-tax-coverage',
  title: 'National Flood Insurance Program: Lawmakers weigh rate hikes, tax deductions and coverage caps, Dec. 26, 2026',
};

const KEYS_MONROE: NewsSource = {
  name: 'Keys Weekly / Florida Keys Free Press',
  date: '2026-12-24',
  url: 'https://www.keysnews.com/flkeysfreepress/news/state/monroe-county-sets-2027-legislative-priorities/article_1071326a-be10-4e57-ac46-7b572918daf8.html',
  title: 'Monroe County sets 2027 legislative priorities, Dec. 24, 2026',
};

const NWS_AFD: NewsSource = {
  name: 'National Weather Service Miami',
  date: '2026-12-27',
  url: 'https://forecast.weather.gov/product.php?site=MFL&issuedby=MFL&product=AFD&format=txt&version=1&glossary=0',
  title: 'Area Forecast Discussion, NWS Miami, 8:15 a.m. EST Sun Dec. 27, 2026',
};

const CONDO = [COURT];
const NFIP = [FOX_NFIP];
const MONROE = [KEYS_MONROE];

export const edition: NewsEdition = {
  slug: '2026-12-27-condo-subrogation-ruling-nfip-proposals-monroe-priorities',
  datePublished: '2026-12-27',
  translations: {
    en: {
      title:
        'Florida insurance news, Dec. 27, 2026: Florida Supreme Court rules on condo subrogation for older unit-owner policies; Congress weighs changes to the federal flood program; Monroe County sets its 2027 legislative priorities',
      metaTitle: 'Insurance News Dec. 27, 2026: Condo Ruling | M&K',
      description:
        'Florida Supreme Court rules on condo subrogation for pre-July 2021 unit-owner policies, Congress weighs NFIP changes, and Monroe County sets 2027 priorities.',
      ogAlt:
        'A condominium building beside flood water, a courthouse with columns, and the Florida Keys islands with a palm tree',
      intro:
        'Three items for South Florida condo owners, homeowners and Keys property owners this Sunday. Each one is summarized in our own words, with a link to the original source.',
      items: [
        {
          headline: 'Florida Supreme Court: 2021 condo subrogation limit does not apply to unit-owner policies issued before July 1, 2021',
          summary:
            'On **Dec. 23, 2026**, the Supreme Court of Florida decided a dispute between a Vero Beach condominium association and the insurer of individual unit owners (No. SC2024-0764). A 2021 amendment to section 627.714(4), Florida Statutes, effective **July 1, 2021**, says that if an association’s own policy does not give its insurer subrogation rights against unit owners, a unit owner’s policy may not give its insurer subrogation rights against the association. In this case, unit-owner policies issued in early 2021 included subrogation rights; after July 1 the insured units had water damage, the insurer paid the losses and then sought repayment from the association, alleging negligence. The court held that the amendment does not bar subrogation claims brought under valid subrogation provisions in policies issued before its effective date, because applying it to those policies would retroactively change settled contract rights and the statute contains no clear command to apply it retroactively. The court approved the Fourth District’s decision and disapproved a contrary Second District decision; the opinion notes it is not final until the time to file a motion for rehearing expires.',
          why:
            'Condo unit owners and association boards should know that, under this ruling, the date a unit-owner policy was issued can decide whether that owner’s insurer may pursue the association after paying a water-damage claim. See [condo association insurance vs. HO-6](/en/blog/condo-association-vs-ho6-florida), [water backup vs. flood insurance](/en/blog/water-backup-vs-flood-insurance-florida) and [condo insurance in Florida City](/en/condo-insurance-florida-city).',
          sources: CONDO,
        },
        {
          headline: 'Congress weighs tax deductions, targeted aid and coverage limits for the federal flood insurance program',
          summary:
            'FOX 13 Tampa Bay reported on **Dec. 26** that the National Flood Insurance Program is **$22.5 billion** in debt, even after a **$16 billion** debt cancellation in 2017, and that Congress is weighing options for the program. The report said FEMA’s Risk Rating 2.0 pricing method, which bases rates more closely on an individual property’s flood risk rather than broad flood zones, has pushed up flood insurance costs across Central Florida, particularly along the coast. Among the ideas under discussion: the Flood Insurance Relief Act introduced by Florida Sens. Ashley Moody and Rick Scott, which would let homeowners deduct flood insurance payments from their federal income taxes; charging full risk-based rates while giving targeted financial help to lower-income homeowners; disqualifying homes that repeatedly flood from future federal coverage; and restricting new construction in flood-prone areas. The station noted that Congress has not signaled which combination of these ideas has enough support to pass, or given a timeline.',
          why:
            'Nothing has changed yet, but flood coverage is separate from a standard homeowners policy, so review your flood policy and renewal date now; the NFIP is currently authorized through March 19, 2027. See [flood insurance in Homestead](/en/flood-insurance-homestead-fl), [the Citizens flood insurance requirement for 2027](/en/blog/citizens-flood-insurance-requirement-2027) and [king tides and flood insurance in Miami-Dade](/en/blog/king-tides-flood-insurance-miami-dade).',
          sources: NFIP,
        },
        {
          headline: 'Monroe County sets 2027 legislative priorities, including Citizens wind coverage and flood insurance proposals',
          summary:
            'The Keys Weekly reported on **Dec. 24** that Monroe County commissioners have set the county’s 2027 state legislative priorities, which they reviewed at their **Dec. 9** meeting ahead of the legislative session scheduled for **March 2 through April 30**. The county’s insurance proposals include limiting annual increases in Citizens Property Insurance wind rates to **10%**, raising the coverage limit from **$1 million to $1.5 million**, and ending mandatory flood insurance requirements for properties outside flood zones. Other priorities include directing more tourist development tax revenue to public safety and tourism-related facilities, seeking **$20 million** for water quality projects and **$5 million** through Florida Forever, and state funding for resilience and flood mitigation, affordable housing and transportation. On transportation, the county supports transferring ownership and maintenance of Card Sound Road, which it calls a key hurricane evacuation route, to the Florida Department of Transportation.',
          why:
            'These are requests to the Legislature, not enacted changes, but Keys homeowners and businesses with Citizens policies or flood insurance may want to follow whether any of them become bills in the 2027 session. See [Citizens property insurance and a local agent](/en/blog/citizens-property-insurance-local-agent) and [the Citizens flood insurance requirement for 2027](/en/blog/citizens-flood-insurance-requirement-2027).',
          sources: MONROE,
        },
      ],
      extra: [
        {
          type: 'callout',
          title: 'Dates to remember',
          text: '**Sunday, Dec. 27:** NWS Miami expects highs in the mid-to-upper 70s, a slight chance of showers (best in Southeast Florida from 4 to 8 p.m.) ahead of a cold front tonight, and an elevated rip current risk on east coast beaches. **Monday, Dec. 28:** the front clears early; cooler and drier, with a Small Craft Advisory for Atlantic waters from 1 to 10 a.m. EST. **Through next weekend:** mostly dry, seasonably cool weather into New Year’s. **Dec. 31:** 2026 Florida Building Code, Ninth Edition, takes effect. **Dec. 31–Jan. 1:** Citizens offices closed (claims via myPolicy or the 24/7 claims line). **Jan. 1, 2027:** Citizens flood insurance requirement begins for policies with wind coverage. **Jan. 4:** A1A in Hollywood’s North Beach closes to through traffic. **March 2–April 30, 2027:** Florida legislative session. **March 19, 2027:** current NFIP authorization ends.',
        },
      ],
      extraSources: [NWS_AFD],
    },
    es: {
      title:
        'Noticias de seguros de Florida, 27 de diciembre de 2026: la Corte Suprema de Florida decide sobre la subrogación en condominios para pólizas antiguas de propietarios; el Congreso evalúa cambios al programa federal de inundación; Monroe County fija sus prioridades legislativas para 2027',
      metaTitle: 'Noticias de seguros 27 dic 2026: condominios | M&K',
      description:
        'La Corte Suprema de Florida decide sobre la subrogación en condominios, el Congreso evalúa cambios al NFIP y Monroe County fija sus prioridades para 2027.',
      ogAlt:
        'Un edificio de condominios junto al agua de una inundación, un tribunal con columnas y las islas de los Cayos de Florida con una palmera',
      intro:
        'Tres noticias para propietarios de condominios, dueños de vivienda y propietarios en los Cayos del sur de Florida este domingo. Cada una está resumida con nuestras propias palabras, con un enlace a la fuente original.',
      items: [
        {
          headline: 'Corte Suprema de Florida: el límite de subrogación de 2021 para condominios no se aplica a pólizas de propietarios emitidas antes del 1 de julio de 2021',
          summary:
            'El **23 de diciembre de 2026**, la Corte Suprema de Florida resolvió una disputa entre una asociación de condominios de Vero Beach y la aseguradora de propietarios individuales de unidades (No. SC2024-0764). Una enmienda de 2021 a la sección 627.714(4) de los Estatutos de Florida, vigente desde el **1 de julio de 2021**, establece que, si la póliza de la propia asociación no otorga a su aseguradora derechos de subrogación contra los propietarios de unidades, la póliza de un propietario no puede otorgar a su aseguradora derechos de subrogación contra la asociación. En este caso, las pólizas de propietarios emitidas a principios de 2021 incluían derechos de subrogación; después del 1 de julio, las unidades aseguradas sufrieron daños por agua, la aseguradora pagó las pérdidas y luego reclamó el reembolso a la asociación, alegando negligencia. La corte determinó que la enmienda no impide las reclamaciones de subrogación basadas en cláusulas de subrogación válidas de pólizas emitidas antes de su entrada en vigor, porque aplicarla a esas pólizas alteraría retroactivamente derechos contractuales ya establecidos y la ley no ordena claramente su aplicación retroactiva. La corte aprobó la decisión del Cuarto Distrito de Apelaciones y desaprobó una decisión contraria del Segundo Distrito; la opinión indica que no es definitiva hasta que venza el plazo para presentar una moción de reconsideración.',
          why:
            'Los propietarios de unidades y las juntas de asociaciones deben saber que, según este fallo, la fecha de emisión de la póliza del propietario puede determinar si la aseguradora de ese propietario puede reclamar a la asociación después de pagar un daño por agua. Vea [seguro de la asociación de condominios vs. HO-6](/es/blog/condo-association-vs-ho6-florida), [respaldo de agua vs. seguro contra inundaciones](/es/blog/water-backup-vs-flood-insurance-florida) y [seguro de condominio en Florida City](/es/condo-insurance-florida-city).',
          sources: CONDO,
        },
        {
          headline: 'El Congreso evalúa deducciones fiscales, ayuda específica y límites de cobertura para el programa federal de seguro contra inundaciones',
          summary:
            'FOX 13 Tampa Bay informó el **26 de diciembre** que el Programa Nacional de Seguro contra Inundaciones (NFIP) tiene una deuda de **22,500 millones de dólares**, incluso después de una cancelación de deuda de **16,000 millones** en 2017, y que el Congreso está evaluando opciones para el programa. El reportaje señaló que el método de tarifas Risk Rating 2.0 de FEMA, que basa las tarifas más directamente en el riesgo de inundación de cada propiedad en lugar de en zonas amplias, ha elevado los costos del seguro contra inundaciones en el centro de Florida, especialmente en la costa. Entre las ideas en discusión: la Flood Insurance Relief Act presentada por los senadores de Florida Ashley Moody y Rick Scott, que permitiría a los propietarios deducir los pagos del seguro contra inundaciones de sus impuestos federales sobre la renta; cobrar tarifas completas basadas en el riesgo y dar ayuda financiera específica a propietarios de bajos ingresos; excluir de la cobertura federal futura a las viviendas que se inundan repetidamente; y restringir nuevas construcciones en zonas propensas a inundaciones. La cadena señaló que el Congreso no ha indicado qué combinación de estas ideas tiene suficiente apoyo para aprobarse, ni ha dado un calendario.',
          why:
            'Todavía no ha cambiado nada, pero la cobertura contra inundaciones es independiente de la póliza estándar de vivienda, así que revise ahora su póliza de inundación y su fecha de renovación; el NFIP está autorizado actualmente hasta el 19 de marzo de 2027. Vea [seguro contra inundaciones en Homestead](/es/flood-insurance-homestead-fl), [el requisito de seguro contra inundaciones de Citizens para 2027](/es/blog/citizens-flood-insurance-requirement-2027) y [mareas reales y seguro contra inundaciones en Miami-Dade](/es/blog/king-tides-flood-insurance-miami-dade).',
          sources: NFIP,
        },
        {
          headline: 'Monroe County fija sus prioridades legislativas para 2027, incluidas propuestas sobre la cobertura de viento de Citizens y el seguro contra inundaciones',
          summary:
            'Keys Weekly informó el **24 de diciembre** que los comisionados de Monroe County fijaron las prioridades legislativas estatales del condado para 2027, que revisaron en su reunión del **9 de diciembre**, antes de la sesión legislativa programada del **2 de marzo al 30 de abril**. Las propuestas de seguros del condado incluyen limitar al **10%** los aumentos anuales de las tarifas de viento de Citizens Property Insurance, elevar el límite de cobertura de **1 millón a 1.5 millones de dólares** y eliminar los requisitos obligatorios de seguro contra inundaciones para propiedades fuera de las zonas inundables. Otras prioridades incluyen destinar más ingresos del impuesto al desarrollo turístico a la seguridad pública y a instalaciones relacionadas con el turismo, solicitar **20 millones de dólares** para proyectos de calidad del agua y **5 millones** a través de Florida Forever, y obtener fondos estatales para resiliencia y mitigación de inundaciones, vivienda asequible y transporte. En transporte, el condado apoya transferir al Departamento de Transporte de Florida la propiedad y el mantenimiento de Card Sound Road, que describe como una ruta clave de evacuación por huracanes.',
          why:
            'Son peticiones a la Legislatura, no cambios aprobados, pero los propietarios de vivienda y los negocios de los Cayos con pólizas de Citizens o seguro contra inundaciones pueden seguir si alguna se convierte en proyecto de ley en la sesión de 2027. Vea [Citizens Property Insurance y un agente local](/es/blog/citizens-property-insurance-local-agent) y [el requisito de seguro contra inundaciones de Citizens para 2027](/es/blog/citizens-flood-insurance-requirement-2027).',
          sources: MONROE,
        },
      ],
      extra: [
        {
          type: 'callout',
          title: 'Fechas para recordar',
          text: '**Domingo 27 de diciembre:** el Servicio Meteorológico Nacional en Miami prevé máximas de entre 75 y 79 °F, una ligera probabilidad de lluvias (mayor en el sureste de Florida entre las 4 y las 8 p.m.) antes de un frente frío esta noche, y un riesgo elevado de corrientes de resaca en las playas de la costa este. **Lunes 28 de diciembre:** el frente sale temprano; tiempo más fresco y seco, con un aviso para embarcaciones pequeñas en aguas del Atlántico de 1 a 10 a.m. EST. **Hasta el próximo fin de semana:** tiempo mayormente seco y fresco para la época hasta Año Nuevo. **31 de diciembre:** entra en vigor el Código de Construcción de Florida 2026, novena edición. **31 de diciembre y 1 de enero:** oficinas de Citizens cerradas (reclamaciones por myPolicy o la línea de reclamaciones 24/7). **1 de enero de 2027:** comienza el requisito de seguro contra inundaciones de Citizens para pólizas con cobertura de viento. **4 de enero:** la A1A en North Beach, Hollywood, cierra al tráfico de paso. **Del 2 de marzo al 30 de abril de 2027:** sesión legislativa de Florida. **19 de marzo de 2027:** vence la autorización actual del NFIP.',
        },
      ],
      extraSources: [NWS_AFD],
    },
    ru: {
      title:
        'Новости страхования Флориды, 27 декабря 2026: Верховный суд Флориды решил вопрос о суброгации в кондоминиумах по старым полисам владельцев; Конгресс рассматривает изменения федеральной программы страхования от наводнений; округ Монро определил законодательные приоритеты на 2027 год',
      metaTitle: 'Новости страхования 27 дек. 2026: кондо | M&K',
      description:
        'Верховный суд Флориды решил вопрос о суброгации в кондоминиумах, Конгресс рассматривает изменения NFIP, а округ Монро определил приоритеты на 2027 год.',
      ogAlt:
        'Здание кондоминиума рядом с паводковой водой, здание суда с колоннами и острова Флорида-Кис с пальмой',
      intro:
        'Три новости для владельцев кондоминиумов, домовладельцев и собственников недвижимости во Флорида-Кис на юге Флориды в это воскресенье. Каждая изложена нашими словами, со ссылкой на первоисточник.',
      items: [
        {
          headline: 'Верховный суд Флориды: ограничение суброгации 2021 года для кондоминиумов не распространяется на полисы владельцев, выданные до 1 июля 2021 года',
          summary:
            '**23 декабря 2026 года** Верховный суд Флориды рассмотрел спор между ассоциацией кондоминиума в Веро-Бич и страховщиком отдельных владельцев квартир (дело № SC2024-0764). Поправка 2021 года к разделу 627.714(4) Статутов Флориды, вступившая в силу **1 июля 2021 года**, гласит: если полис самой ассоциации не даёт её страховщику права суброгации против владельцев квартир, то и полис владельца не может давать его страховщику право суброгации против ассоциации. В этом деле полисы владельцев, выданные в начале 2021 года, содержали право суброгации; после 1 июля застрахованные квартиры пострадали от воды, страховщик оплатил убытки, а затем потребовал возмещения от ассоциации, ссылаясь на её небрежность. Суд постановил, что поправка не препятствует требованиям о суброгации по действительным условиям о суброгации в полисах, выданных до даты её вступления в силу: применение поправки к таким полисам задним числом изменило бы уже сложившиеся договорные права, а закон прямо не требует обратного действия. Суд одобрил решение Четвёртого окружного апелляционного суда и не согласился с противоположным решением Второго округа; в решении указано, что оно не является окончательным до истечения срока подачи ходатайства о пересмотре.',
          why:
            'Владельцам квартир и правлениям ассоциаций стоит знать: согласно этому решению, дата выдачи полиса владельца может определять, вправе ли страховщик этого владельца предъявить требование ассоциации после оплаты ущерба от воды. См. [страхование ассоциации кондоминиума и полис HO-6](/ru/blog/condo-association-vs-ho6-florida), [резервный подпор воды и страхование от наводнения](/ru/blog/water-backup-vs-flood-insurance-florida) и [страхование кондоминиума во Флорида-Сити](/ru/condo-insurance-florida-city).',
          sources: CONDO,
        },
        {
          headline: 'Конгресс рассматривает налоговые вычеты, адресную помощь и ограничения покрытия для федеральной программы страхования от наводнений',
          summary:
            'FOX 13 Tampa Bay сообщил **26 декабря**, что долг Национальной программы страхования от наводнений (NFIP) составляет **22,5 млрд долларов**, даже после списания **16 млрд долларов** долга в 2017 году, и что Конгресс рассматривает варианты для программы. В репортаже говорится, что методика расчёта FEMA Risk Rating 2.0, которая привязывает тарифы теснее к риску наводнения конкретного объекта, а не к общим зонам затопления, повысила стоимость страховки от наводнений в центральной Флориде, особенно на побережье. Среди обсуждаемых идей: законопроект Flood Insurance Relief Act, внесённый сенаторами от Флориды Эшли Муди и Риком Скоттом, который позволил бы домовладельцам вычитать платежи по страховке от наводнений из федерального подоходного налога; полные тарифы по уровню риска с адресной финансовой помощью домовладельцам с низким доходом; исключение из будущего федерального покрытия домов, которые затапливает неоднократно; и ограничения на новое строительство в зонах, подверженных наводнениям. Телеканал отметил, что Конгресс не дал понять, какая комбинация этих идей имеет достаточную поддержку для принятия, и не назвал сроков.',
          why:
            'Пока ничего не изменилось, но покрытие от наводнения оформляется отдельно от стандартного полиса домовладельца, поэтому проверьте сейчас свой полис от наводнения и дату его продления; NFIP в настоящее время авторизована до 19 марта 2027 года. См. [страхование от наводнения в Хомстеде](/ru/flood-insurance-homestead-fl), [требование Citizens о страховании от наводнения на 2027 год](/ru/blog/citizens-flood-insurance-requirement-2027) и [королевские приливы и страхование от наводнения в Майами-Дейд](/ru/blog/king-tides-flood-insurance-miami-dade).',
          sources: NFIP,
        },
        {
          headline: 'Округ Монро определил законодательные приоритеты на 2027 год, включая предложения по ветровому покрытию Citizens и страхованию от наводнений',
          summary:
            'Keys Weekly сообщил **24 декабря**, что комиссия округа Монро определила законодательные приоритеты округа на 2027 год, рассмотрев их на заседании **9 декабря**, перед сессией легислатуры, запланированной на **2 марта — 30 апреля**. Страховые предложения округа включают ограничение ежегодного повышения ветровых тарифов Citizens Property Insurance уровнем **10%**, повышение лимита покрытия с **1 млн до 1,5 млн долларов** и отмену обязательного страхования от наводнений для объектов вне зон затопления. Другие приоритеты: направлять больше поступлений налога на развитие туризма на общественную безопасность и объекты, связанные с туризмом; запросить **20 млн долларов** на проекты по качеству воды и **5 млн долларов** через программу Florida Forever; получить финансирование штата на устойчивость и защиту от наводнений, доступное жильё и транспорт. В сфере транспорта округ поддерживает передачу права собственности и обслуживания дороги Card Sound Road, которую он называет ключевым маршрутом эвакуации при ураганах, Департаменту транспорта Флориды.',
          why:
            'Это просьбы к легислатуре, а не принятые изменения, но домовладельцам и бизнесу во Флорида-Кис с полисами Citizens или страховкой от наводнения стоит следить, станут ли какие-либо из них законопроектами на сессии 2027 года. См. [Citizens Property Insurance и местный агент](/ru/blog/citizens-property-insurance-local-agent) и [требование Citizens о страховании от наводнения на 2027 год](/ru/blog/citizens-flood-insurance-requirement-2027).',
          sources: MONROE,
        },
      ],
      extra: [
        {
          type: 'callout',
          title: 'Даты, которые стоит запомнить',
          text: '**Воскресенье, 27 декабря:** Национальная метеослужба в Майами ожидает максимумы около 25–26 °C, небольшую вероятность дождя (в Юго-Восточной Флориде — в основном с 16:00 до 20:00) перед холодным фронтом сегодня ночью и повышенный риск отбойных течений на пляжах восточного побережья. **Понедельник, 28 декабря:** фронт уйдёт рано утром; станет прохладнее и суше; для акватории Атлантики с 1:00 до 10:00 EST действует предупреждение для малых судов. **До следующих выходных:** в основном сухая, сезонно прохладная погода до Нового года. **31 декабря:** вступает в силу Строительный кодекс Флориды 2026 года (девятая редакция). **31 декабря — 1 января:** офисы Citizens закрыты (заявления о страховых случаях — через myPolicy или круглосуточную линию). **1 января 2027 года:** начинает действовать требование Citizens о страховании от наводнения для полисов с ветровым покрытием. **4 января:** A1A в районе Норт-Бич в Голливуде закрывают для сквозного движения. **2 марта — 30 апреля 2027 года:** сессия легислатуры Флориды. **19 марта 2027 года:** заканчивается текущая авторизация NFIP.',
        },
      ],
      extraSources: [NWS_AFD],
    },
  },
};
