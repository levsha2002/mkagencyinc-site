import type { NewsEdition, NewsSource } from '../types';

// Edition for Saturday, Dec. 26, 2026 (ET). Facts checked against linked sources.
// No private insurer is named.

const NWS_AFD: NewsSource = {
  name: 'National Weather Service Miami',
  date: '2026-12-26',
  url: 'https://forecast.weather.gov/product.php?site=MFL&issuedby=MFL&product=AFD&format=txt&version=1&glossary=0',
  title: 'Area Forecast Discussion, NWS Miami, 7:50 a.m. EST Sat Dec. 26, 2026',
};

const FOX_PLAN: NewsSource = {
  name: 'FOX 13 Tampa Bay',
  date: '2026-12-23',
  url: 'https://www.fox13news.com/news/byron-donalds-insurance-plan-florida-governor-elect-backs-tort-reforms-building-permit-changes',
  title: 'Byron Donalds insurance plan: Florida governor-elect backs tort reforms and building permit changes, Dec. 23, 2026',
};

const FOX_RENEWAL: NewsSource = {
  name: 'FOX 13 Tampa Bay',
  date: '2026-12-23',
  url: 'https://www.fox13news.com/news/attorneys-warn-florida-homeowners-shrinking-coverage-actual-cash-value-payouts',
  title: 'Attorneys warn Florida homeowners of shrinking coverage and actual cash value payouts, Dec. 23, 2026',
};

const WEATHER = [NWS_AFD];
const PLAN = [FOX_PLAN];
const RENEWAL = [FOX_RENEWAL];

export const edition: NewsEdition = {
  slug: '2026-12-26-rip-currents-2027-insurance-plan-renewal-coverage-check',
  datePublished: '2026-12-26',
  translations: {
    en: {
      title:
        'Florida insurance news, Dec. 26, 2026: dangerous rip currents today, then a cool, mostly dry week into New Year’s; the governor-elect outlines 2027 property insurance proposals; a renewal check for actual cash value, deductibles and exclusions',
      metaTitle: 'Insurance News Dec. 26, 2026: Rip Currents | M&K',
      description:
        'NWS Miami warns of rip currents today, the governor-elect outlines 2027 property insurance proposals, and attorneys urge a line-by-line renewal check.',
      ogAlt:
        'Coastal waves beside a red beach flag, a Florida home with a prominent roof, and a policy checklist clipboard',
      intro:
        'Three items for South Florida homeowners, boaters and beachgoers this Saturday. Each one is summarized in our own words, with a link to the original source.',
      items: [
        {
          headline: 'Dangerous rip currents and rough seas today, then a cool, mostly dry stretch into New Year’s',
          summary:
            'In its forecast discussion issued at **7:50 a.m. Saturday**, the National Weather Service in Miami said Saturday morning was chilly: lows reached the **low 40s** inland in Southwest Florida, the **upper 40s** along coastal Collier County, and the **low 50s** across most of metro Southeast Florida. Northeast-to-east onshore winds are bringing milder air today, with highs near **70°F**, about **12 to 18 degrees** warmer than Christmas Day. A high rip current risk remains in effect through **7:00 p.m. EST Saturday** for coastal Miami-Dade, Broward and Palm Beach counties. Gusty **20–25 knot** winds and seas of **7 feet or more** on local Atlantic waters, with smaller but still elevated seas on the Gulf, are expected to ease gradually on Sunday. A cold front late Sunday into Monday brings brief rain chances, followed by a reinforcing front Tuesday and a mostly dry, seasonably cool week — under **half an inch** of rain through Friday — into New Year’s Eve and New Year’s Day.',
          why:
            'Boaters should check dock lines, fenders and bilge pumps in today’s rough surf and gusty winds; beachgoers should stay out of the water while the rip current alert is in effect; and homeowners can use next week’s dry stretch to inspect roofs, gutters and yards. See [a hurricane plan for your boat](/en/blog/hurricane-plan-for-your-boat-florida), [Florida boat insurance](/en/boat-insurance-florida) and [homeowners insurance in Miami-Dade County](/en/homeowners-insurance-miami-dade-county-fl).',
          sources: WEATHER,
        },
        {
          headline: 'Governor-elect outlines 2027 property insurance proposals on reinsurance, permits and home-hardening grants',
          summary:
            'FOX 13 Tampa Bay reported on **Dec. 23** that Governor-elect Byron Donalds outlined a multi-part property insurance proposal. It focuses on restructuring Florida Hurricane Catastrophe Fund reinsurance rules — he said state law currently requires insurers to pay **25% more** into the fund than needed — reforming building permits, and refocusing My Safe Florida Home grants on wind-mitigation upgrades for older homes. He also proposed keeping state-backed Citizens Property Insurance Corp. small to reduce statewide surcharge risk, preserving existing litigation reforms, and launching a public insurer scorecard showing claims approval and denial rates alongside pricing. Consumer advocates, including the American Policyholder Association, urged additional steps such as state-backed deductible assistance loans and limits on out-of-state financial transfers.',
          why:
            'Any change to Hurricane Catastrophe Fund rules, building permits or My Safe Florida Home grants would require legislative action in 2027, so homeowners with older roofs or openings should keep wind-mitigation inspection records organized and up to date. See [My Safe Florida Home](/en/blog/my-safe-florida-home-2026), [wind mitigation inspections](/en/blog/wind-mitigation-inspection-florida) and [Citizens property insurance and a local agent](/en/blog/citizens-property-insurance-local-agent).',
          sources: PLAN,
        },
        {
          headline: 'Renewal check: watch for actual cash value payouts, higher deductibles and added exclusions',
          summary:
            'In a separate FOX 13 Tampa Bay report on **Dec. 23**, consumer advocates and property insurance attorneys urged Florida homeowners to read renewal packets line by line. They warned that some policies now carry higher deductibles, added exclusions, or actual cash value payouts instead of replacement cost. The report also noted that approved private-market home insurance rate filings averaged **-1.5%** statewide since summer 2025, though changes take effect only at renewal and vary widely by home and region. A University of North Florida survey of **1,500** homeowners found **69%** felt recent state reforms mostly benefited the insurance industry, compared with **16%** who said they mostly benefited consumers.',
          why:
            'Before your next renewal, compare the new declarations page with your current policy — especially hurricane and all-other-perils deductibles, water-damage sublimits, and whether the roof is covered at replacement cost or actual cash value. See [the year-end homeowners renewal checklist](/en/blog/year-end-homeowners-renewal-checklist-florida), [Florida hurricane deductibles](/en/florida-home-insurance-wind-deductible) and [roof age and home insurance](/en/blog/roof-age-home-insurance-florida).',
          sources: RENEWAL,
        },
      ],
      extra: [
        {
          type: 'callout',
          title: 'Dates to remember',
          text: '**Saturday, Dec. 26:** high rip current risk for coastal Miami-Dade, Broward and Palm Beach through 7:00 p.m. EST; gusty winds and rough seas. **Sunday, Dec. 27:** winds and seas expected to ease. **Late Sunday into Monday, Dec. 27–28:** cold front with brief rain chances. **Tuesday, Dec. 29:** reinforcing cold front. **Through Friday, Jan. 1:** mostly dry, seasonably cool weather, with under half an inch of rain expected, into New Year’s Eve and New Year’s Day. **2027 legislative session:** any change to Hurricane Catastrophe Fund rules, building permits or My Safe Florida Home grants would need action by lawmakers.',
        },
      ],
      extraSources: [NWS_AFD],
    },
    es: {
      title:
        'Noticias de seguros en Florida, 26 de diciembre de 2026: corrientes de resaca peligrosas hoy y una semana fresca y mayormente seca hasta Año Nuevo; el gobernador electo presenta propuestas de seguros de propiedad para 2027; revisión de renovación por valor real, deducibles y exclusiones',
      metaTitle: 'Noticias 26 dic. 2026: corrientes de resaca | M&K',
      description:
        'El Servicio Meteorológico alerta de corrientes de resaca hoy, el gobernador electo presenta propuestas de seguros para 2027 y se pide revisar la renovación.',
      ogAlt:
        'Olas costeras junto a una bandera roja de playa, una casa de Florida con techo destacado y un portapapeles con lista de verificación de la póliza',
      intro:
        'Tres noticias para propietarios de vivienda, navegantes y bañistas del sur de Florida este sábado. Cada una está resumida con nuestras propias palabras y enlaza a la fuente original.',
      items: [
        {
          headline: 'Corrientes de resaca peligrosas y mar agitado hoy; luego, una semana fresca y mayormente seca hasta Año Nuevo',
          summary:
            'En su análisis del pronóstico emitido a las **7:50 a.m. del sábado**, el Servicio Nacional de Meteorología en Miami indicó que la mañana del sábado fue fría: las mínimas bajaron a los **40 bajos** tierra adentro en el suroeste de Florida, a los **40 altos** en la costa del condado de Collier y a los **50 bajos** en la mayor parte del área metropolitana del sureste de Florida. Los vientos del noreste al este, desde el mar, traen hoy aire más templado, con máximas cerca de **70 °F**, unos **12 a 18 grados** más que el día de Navidad. El riesgo alto de corrientes de resaca sigue vigente hasta las **7:00 p.m. EST del sábado** en la costa de los condados de Miami-Dade, Broward y Palm Beach. Se esperan ráfagas de **20 a 25 nudos** y olas de **7 pies o más** en las aguas atlánticas locales, con oleaje menor pero aún elevado en el Golfo; ambas condiciones deberían ir calmándose el domingo. Un frente frío entre el final del domingo y el lunes traerá chances breves de lluvia, seguido de un frente de refuerzo el martes y una semana mayormente seca y fresca para la época —menos de **media pulgada** de lluvia hasta el viernes— hasta la víspera y el Día de Año Nuevo.',
          why:
            'Los navegantes deben revisar amarras, defensas y bombas de achique ante el oleaje y el viento de hoy; los bañistas deben permanecer fuera del agua mientras rija la alerta de corrientes de resaca; y los propietarios pueden aprovechar los días secos de la próxima semana para revisar techos, canaletas y patios. Vea [un plan de huracán para su bote](/es/blog/hurricane-plan-for-your-boat-florida), [seguro de bote en Florida](/es/boat-insurance-florida) y [seguro de vivienda en el condado de Miami-Dade](/es/homeowners-insurance-miami-dade-county-fl).',
          sources: WEATHER,
        },
        {
          headline: 'El gobernador electo presenta propuestas de seguros de propiedad para 2027 sobre reaseguro, permisos y subvenciones',
          summary:
            'FOX 13 Tampa Bay informó el **23 de diciembre** que el gobernador electo Byron Donalds presentó una propuesta de seguros de propiedad en varias partes. El plan se centra en reestructurar las reglas de reaseguro del Fondo de Catástrofes por Huracanes de Florida —dijo que la ley estatal hoy exige a las aseguradoras aportar al fondo un **25 % más** de lo necesario—, reformar los permisos de construcción y reorientar las subvenciones de My Safe Florida Home hacia mejoras de mitigación del viento en viviendas más antiguas. También propuso mantener pequeña a Citizens Property Insurance Corp., la aseguradora respaldada por el estado, para reducir el riesgo de recargos estatales, conservar las reformas procesales vigentes y crear un tablero público de aseguradoras con tasas de aprobación y denegación de reclamos junto con los precios. Defensores del consumidor, incluida la American Policyholder Association, pidieron medidas adicionales, como préstamos estatales de ayuda para pagar deducibles y límites a las transferencias financieras fuera del estado.',
          why:
            'Cualquier cambio a las reglas del Fondo de Catástrofes por Huracanes, a los permisos de construcción o a las subvenciones de My Safe Florida Home requeriría acción legislativa en 2027, así que los propietarios con techos o aberturas más antiguos deben mantener ordenados y al día los informes de inspección de mitigación del viento. Vea [My Safe Florida Home](/es/blog/my-safe-florida-home-2026), [inspecciones de mitigación del viento](/es/blog/wind-mitigation-inspection-florida) y [seguro de propiedad de Citizens y un agente local](/es/blog/citizens-property-insurance-local-agent).',
          sources: PLAN,
        },
        {
          headline: 'Revisión de renovación: preste atención al valor real en efectivo, a deducibles más altos y a nuevas exclusiones',
          summary:
            'En otro reportaje de FOX 13 Tampa Bay del **23 de diciembre**, defensores del consumidor y abogados de seguros de propiedad pidieron a los propietarios de Florida que lean el paquete de renovación línea por línea. Advirtieron que algunas pólizas ahora tienen deducibles más altos, exclusiones añadidas o pagos según el valor real en efectivo (actual cash value) en lugar del costo de reposición. El reportaje también señaló que las tarifas de seguro de vivienda aprobadas en el mercado privado promediaron un **-1,5 %** en todo el estado desde el verano de 2025, aunque los cambios solo entran en vigor al renovar y varían mucho según la vivienda y la región. Una encuesta de la University of North Florida a **1.500** propietarios encontró que el **69 %** consideró que las reformas estatales recientes beneficiaron sobre todo a la industria de seguros, frente al **16 %** que dijo que beneficiaron sobre todo a los consumidores.',
          why:
            'Antes de su próxima renovación, compare la nueva página de declaraciones con su póliza actual, en especial los deducibles de huracán y de otros riesgos, los sublímites por daño de agua y si el techo está cubierto a costo de reposición o a valor real en efectivo. Vea [la lista de renovación de fin de año](/es/blog/year-end-homeowners-renewal-checklist-florida), [deducibles de huracán en Florida](/es/florida-home-insurance-wind-deductible) y [edad del techo y seguro de vivienda](/es/blog/roof-age-home-insurance-florida).',
          sources: RENEWAL,
        },
      ],
      extra: [
        {
          type: 'callout',
          title: 'Fechas para recordar',
          text: '**Sábado 26 de diciembre:** riesgo alto de corrientes de resaca en la costa de Miami-Dade, Broward y Palm Beach hasta las 7:00 p.m. EST; viento racheado y mar agitado. **Domingo 27 de diciembre:** se espera que el viento y el oleaje se calmen. **Final del domingo y lunes, 27–28 de diciembre:** frente frío con chances breves de lluvia. **Martes 29 de diciembre:** frente frío de refuerzo. **Hasta el viernes 1 de enero:** tiempo mayormente seco y fresco para la época, con menos de media pulgada de lluvia prevista, hasta la víspera y el Día de Año Nuevo. **Sesión legislativa de 2027:** cualquier cambio a las reglas del Fondo de Catástrofes por Huracanes, a los permisos de construcción o a las subvenciones de My Safe Florida Home necesitaría la acción de los legisladores.',
        },
      ],
      extraSources: [NWS_AFD],
    },
    ru: {
      title:
        'Новости страхования во Флориде, 26 декабря 2026 года: опасные отбойные течения сегодня, затем прохладная и в основном сухая неделя до Нового года; избранный губернатор излагает предложения по страхованию жилья на 2027 год; проверка продления на фактическую стоимость, франшизы и исключения',
      metaTitle: 'Новости 26 дек. 2026: отбойные течения | M&K',
      description:
        'Синоптики предупреждают об отбойных течениях, избранный губернатор излагает страховые предложения на 2027 год, юристы советуют проверить продление.',
      ogAlt:
        'Прибрежные волны рядом с красным пляжным флагом, дом во Флориде с заметной крышей и планшет со списком проверки полиса',
      intro:
        'Три новости для владельцев жилья, владельцев лодок и отдыхающих на пляже Южной Флориды в эту субботу. Каждая изложена своими словами, со ссылкой на первоисточник.',
      items: [
        {
          headline: 'Опасные отбойные течения и сильное волнение сегодня, затем прохладная и в основном сухая погода до Нового года',
          summary:
            'В прогнозной сводке, выпущенной в **7:50 утра в субботу**, Национальная метеослужба в Майами сообщила, что субботнее утро было холодным: минимумы опустились до **нижних 40-х °F** во внутренних районах юго-запада Флориды, до **верхних 40-х** на побережье округа Коллиер и до **нижних 50-х** на большей части агломерации юго-востока Флориды. Северо-восточный и восточный ветер с моря сегодня приносит более мягкий воздух, максимумы около **70 °F** — примерно на **12–18 градусов** теплее, чем в Рождество. Высокий риск отбойных течений сохраняется до **19:00 EST в субботу** на побережье округов Майами-Дейд, Броуард и Палм-Бич. Порывистый ветер **20–25 узлов** и волны **от 7 футов** на местных атлантических водах, при меньшем, но всё ещё повышенном волнении в Мексиканском заливе, должны постепенно стихнуть в воскресенье. Холодный фронт поздно вечером в воскресенье или в понедельник принесёт краткие шансы дождя, затем во вторник подойдёт повторный фронт, а дальше до кануна Нового года и самого Нового года ожидается в основном сухая, сезонно прохладная неделя — менее **полудюйма** осадков до пятницы.',
          why:
            'Владельцам лодок стоит проверить швартовы, кранцы и трюмные помпы из-за сегодняшнего волнения и порывистого ветра; купающимся лучше не заходить в воду, пока действует предупреждение об отбойных течениях; владельцы домов могут использовать сухие дни следующей недели, чтобы осмотреть крыши, водостоки и дворы. См. [план подготовки лодки к урагану](/ru/blog/hurricane-plan-for-your-boat-florida), [страхование лодок во Флориде](/ru/boat-insurance-florida) и [страхование жилья в округе Майами-Дейд](/ru/homeowners-insurance-miami-dade-county-fl).',
          sources: WEATHER,
        },
        {
          headline: 'Избранный губернатор излагает предложения по страхованию жилья на 2027 год: перестрахование, разрешения и гранты на укрепление домов',
          summary:
            'FOX 13 Tampa Bay сообщил **23 декабря**, что избранный губернатор Байрон Дональдс изложил многосоставное предложение по страхованию имущества. В центре — пересмотр правил перестрахования Флоридского фонда помощи при ураганах: по его словам, закон штата сейчас требует, чтобы страховщики вносили в фонд на **25 % больше**, чем нужно. Также предлагается реформировать строительные разрешения и переориентировать гранты My Safe Florida Home на меры защиты от ветра для более старых домов. Кроме того, он предложил сохранять небольшой объём портфеля Citizens Property Insurance Corp., страховщика с государственной поддержкой, чтобы снизить риск общештатных доначислений, сохранить действующие ограничения на судебные иски и запустить публичную таблицу страховщиков с долей одобренных и отклонённых страховых случаев рядом с ценами. Защитники прав потребителей, включая American Policyholder Association, призвали к дополнительным шагам, таким как государственные займы на оплату франшизы и ограничения на перевод средств за пределы штата.',
          why:
            'Любые изменения правил фонда помощи при ураганах, строительных разрешений или грантов My Safe Florida Home потребуют решения законодателей в 2027 году, поэтому владельцам домов со старыми крышами или проёмами стоит держать в порядке и в актуальном виде отчёты инспекции по защите от ветра. См. [программу My Safe Florida Home](/ru/blog/my-safe-florida-home-2026), [инспекцию по защите от ветра](/ru/blog/wind-mitigation-inspection-florida) и [страхование имущества Citizens и местный агент](/ru/blog/citizens-property-insurance-local-agent).',
          sources: PLAN,
        },
        {
          headline: 'Проверка продления: следите за выплатой по фактической стоимости, более высокими франшизами и исключениями',
          summary:
            'В отдельном материале FOX 13 Tampa Bay от **23 декабря** защитники прав потребителей и юристы по страхованию имущества призвали владельцев жилья во Флориде читать пакет документов о продлении строка за строкой. Они предупредили, что в некоторых полисах теперь выше франшизы, добавлены исключения или выплата идёт по фактической денежной стоимости, а не по стоимости восстановления. В материале также отмечено, что одобренные тарифы страхования жилья на частном рынке в среднем изменились на **-1,5 %** по штату с лета 2025 года, однако изменения вступают в силу только при продлении и сильно различаются в зависимости от дома и региона. Опрос University of North Florida среди **1 500** домовладельцев показал: **69 %** считают, что недавние реформы штата в основном помогли страховой отрасли, тогда как **16 %** сказали, что они в основном помогли потребителям.',
          why:
            'Перед следующим продлением сравните новую страницу деклараций с текущим полисом — особенно франшизы на ураган и на прочие риски, сублимиты по ущербу от воды и то, покрыта ли крыша по стоимости восстановления или по фактической денежной стоимости. См. [чек-лист продления страхования жилья в конце года](/ru/blog/year-end-homeowners-renewal-checklist-florida), [ураганные франшизы во Флориде](/ru/florida-home-insurance-wind-deductible) и [возраст крыши и страхование дома](/ru/blog/roof-age-home-insurance-florida).',
          sources: RENEWAL,
        },
      ],
      extra: [
        {
          type: 'callout',
          title: 'Даты, которые стоит запомнить',
          text: '**Суббота, 26 декабря:** высокий риск отбойных течений на побережье Майами-Дейд, Броуарда и Палм-Бич до 19:00 EST; порывистый ветер и сильное волнение. **Воскресенье, 27 декабря:** ветер и волнение должны ослабеть. **Поздно вечером в воскресенье и в понедельник, 27–28 декабря:** холодный фронт с краткими шансами дождя. **Вторник, 29 декабря:** повторный холодный фронт. **До пятницы, 1 января:** в основном сухая, сезонно прохладная погода, менее полудюйма осадков, до кануна Нового года и Нового года. **Сессия законодательного собрания 2027 года:** любые изменения правил фонда помощи при ураганах, строительных разрешений или грантов My Safe Florida Home потребуют решения законодателей.',
        },
      ],
      extraSources: [NWS_AFD],
    },
  },
};
