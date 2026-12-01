import type { NewsEdition, NewsSource } from '../types';

// Edition for Tuesday, Dec. 1, 2026 (ET). Facts checked against linked sources.
// Items also logged in /workspace/articles/news_log.md.

const NWS_CLM_FLL: NewsSource = {
  name: 'National Weather Service Miami',
  date: '2026-12-01',
  url: 'https://forecast.weather.gov/product.php?site=MFL&issuedby=FLL&product=CLM&format=txt&version=1&glossary=0',
  title: 'Fort Lauderdale Climate Summary for the Month of November 2026',
};

const NWS_CLM_MIA: NewsSource = {
  name: 'National Weather Service Miami',
  date: '2026-12-01',
  url: 'https://forecast.weather.gov/product.php?site=MFL&issuedby=MIA&product=CLM&format=txt&version=1&glossary=0',
  title: 'Miami Climate Summary for the Month of November 2026',
};

const NWS_MFL_AFD: NewsSource = {
  name: 'National Weather Service Miami',
  date: '2026-12-01',
  url: 'https://forecast.weather.gov/product.php?site=MFL&issuedby=MFL&product=AFD&format=txt&version=1&glossary=0',
  title: 'Area Forecast Discussion, NWS Miami, 5:48 a.m. EST Tue Dec. 1, 2026',
};

const FS_627_70132: NewsSource = {
  name: 'The Florida Senate (2026 Florida Statutes)',
  date: '2026-12-01',
  url: 'https://www.flsenate.gov/Laws/Statutes/2026/627.70132',
  title: 'Section 627.70132, Florida Statutes: Notice of property insurance claim',
};

const WUSF_CITIZENS_FLOOD: NewsSource = {
  name: 'WUSF',
  date: '2026-12-01',
  url: 'https://www.wusf.org/politics-issues/2026-12-01/citizens-policyholders-also-have-to-get-private-flood-insurance',
  title: "Citizens' policyholders will also have to get private flood insurance",
};

const CITIZENS_FLOOD: NewsSource = {
  name: 'Citizens Property Insurance Corporation',
  date: '2026-12-01',
  url: 'https://www.citizensfla.com/flood',
  title: 'Citizens’ Flood Insurance Requirements',
};

const PHOENIX_AMEND3: NewsSource = {
  name: 'Florida Phoenix',
  date: '2026-11-30',
  url: 'https://floridaphoenix.com/2026/11/30/governor-hints-hell-call-a-special-session-on-property-taxes/',
  title: 'Governor hints he’ll call a special session on property taxes',
};

const CITIZENS_FORMS: NewsSource = {
  name: 'Citizens Property Insurance Corporation',
  date: '2026-10-01',
  url: 'https://www.citizensfla.com/-/20261001-2026-form-changes-1',
  title: 'Personal Lines: 2026 Form Changes',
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

const MDC_FBC9: NewsSource = {
  name: 'Miami-Dade County Permitting and Inspection Center',
  date: '2026-09-16',
  url: 'https://www.miamidade.gov/resources/economy/building/documents/fbc-ninth-code-change.pdf',
  title: 'Florida Building Code 9th Edition Code Change',
};

const RAIN = [NWS_CLM_FLL, NWS_CLM_MIA, NWS_MFL_AFD, FS_627_70132];
const FLOOD = [WUSF_CITIZENS_FLOOD, CITIZENS_FLOOD];
const TAX = [PHOENIX_AMEND3];
const BOX = [CITIZENS_FORMS, CITIZENS_BOG, FEMA_REAUTH, MDC_FBC9];

export const edition: NewsEdition = {
  slug: '2026-12-01-record-wet-november-citizens-flood-rule-property-tax-session',
  datePublished: '2026-12-01',
  translations: {
    en: {
      title:
        'Florida insurance news, Dec. 1, 2026: Fort Lauderdale’s wettest November on record, one month left before Citizens’ flood rule reaches every home, and talk of a property tax special session',
      metaTitle: 'Insurance News Dec. 1, 2026: Record-Wet November, Citizens Flood Rule | M&K',
      description:
        'Fort Lauderdale’s record-wet November, Citizens’ flood insurance rule for all homes from Jan. 1, 2027, and a possible special session on the property tax amendment.',
      ogAlt:
        'A full rain gauge under a rain cloud beside a calendar page with one highlighted day, a house with a water line next to a document with a green check mark, and a columned government building with a palm tree',
      intro:
        'Three updates for South Florida homeowners, drivers and small-business owners on the first day of December. Each item is summarized in our own words, with a link to the original source.',
      items: [
        {
          headline:
            'New: Fort Lauderdale’s 19.07 inches of rain made this its wettest November on record, and Miami got more than four times its normal amount',
          summary:
            'The National Weather Service’s monthly summary, issued Tuesday morning, puts Fort Lauderdale at **19.07 inches** for November, against a normal of 3.69 inches. The November record listed in that same report is **14.60 inches, set in 1994**, with records going back to 1912, and the station’s wettest single stretch was **9.11 inches in 24 hours on Nov. 17–18**. Miami finished with **15.11 inches** (normal 3.53), short of its 1925 record of 17.72 inches. Today’s forecast calls for scattered showers with up to about an inch of rain ahead of a weakening front; forecasters say **flooding is not a concern**, and rain chances drop later in the week while temperatures stay above normal.',
          why: 'After a month this wet, check ceilings, attic, window frames and baseboards for slow leaks or mold, and photograph anything you find with the date. Under Florida law, a new property insurance claim must be reported **within 1 year of the date of loss** (18 months for a supplemental claim), and remember that water rising from outside at ground level is a flood loss that needs a flood policy. See [water backup vs. flood](/en/blog/water-backup-vs-flood-insurance-florida), [the storm claim checklist](/en/blog/hurricane-claim-checklist-florida) and [homeowners insurance in Broward County](/en/homeowners-insurance-broward-county-fl).',
          sources: RAIN,
        },
        {
          headline:
            'Update: one month to go before Citizens requires flood insurance on every home policy with wind coverage, whatever the flood zone or home value',
          summary:
            'Starting **Jan. 1, 2027**, new and renewing Citizens home policies that include wind coverage must also carry flood insurance, **regardless of flood zone or dwelling value**; condo unit-owner policies, renters’ contents policies and policies without wind coverage are exempt. In a WUSF interview published Tuesday, Citizens spokesman Michael Peltier said the Legislature required the phase-in, and that Citizens had seen many policyholders outside mapped flood zones suffer flood damage in the hurricanes of the early 2020s; he also noted that Citizens doesn’t sell flood insurance itself. Citizens’ flood page says the flood limit should match the policy’s dwelling coverage (or the most the NFIP offers, $250,000 in the regular program), and that a copy of a submitted flood application plus proof of payment counts as initial proof. WUSF put Citizens at about **200,000 policies**.',
          why: 'If your Citizens policy renews in January or later and you don’t have flood insurance yet, start now: a new NFIP policy usually has a 30-day wait, and the program’s authority currently runs only through Dec. 11. Ask your agent to compare NFIP and private flood options and to send the proof Citizens asks for. See [the Citizens flood requirement for 2027](/en/blog/citizens-flood-insurance-requirement-2027) and [flood insurance in Homestead](/en/flood-insurance-homestead-fl).',
          sources: FLOOD,
        },
        {
          headline:
            'Update: the governor hints at a special session on the property tax amendment before he leaves office',
          summary:
            'At a Monday event, Gov. Ron DeSantis said he may call lawmakers back to carry out **Amendment 3**, the property tax measure voters approved on Nov. 3, which takes effect **Jan. 1**; he said he would be “doing some stuff on this this week.” Spokespeople for the Senate and House told the Florida Phoenix there was nothing new beyond what legislative leaders said in mid-November, when Senate President Jim Boyd said the regular session leaves time to handle it. Among the changes the governor floated are help for small, “fiscally constrained” counties and more flexibility in how the amendment treats people who move to Florida later. Gov.-elect Byron Donalds called it a decision for the governor and the Legislature.',
          why: 'Nothing changes in your insurance coverage because of this. If you bought a home this year, confirm with your county property appraiser that your homestead exemption is on file, and if your mortgage has an escrow account, watch the yearly escrow statement, since it pays both property taxes and insurance. Questions about your home policy? [Get a quote or review](/en/quote).',
          sources: TAX,
        },
      ],
      extra: [
        {
          type: 'callout',
          title: 'Coming up',
          text: 'Citizens’ new **12-26 policy forms** apply to new and renewal policies starting **today, Dec. 1**. Citizens’ Board of Governors meets **Wednesday, Dec. 9**. The National Flood Insurance Program is authorized through **11:59 p.m. Friday, Dec. 11**. The **9th edition of the Florida Building Code** takes effect **Dec. 31**; Miami-Dade says permit applications submitted online after 4 p.m. on Dec. 30 must follow the new edition, which matters if you are planning flood or storm repairs. The 2026 hurricane season ended Nov. 30.',
        },
      ],
      extraSources: BOX,
    },
    es: {
      title:
        'Noticias de seguros en Florida, 1 de diciembre de 2026: el noviembre más lluvioso registrado en Fort Lauderdale, falta un mes para que la regla de inundación de Citizens alcance a todas las casas y se habla de una sesión especial sobre impuestos a la propiedad',
      metaTitle: 'Noticias 1 dic. 2026: noviembre récord de lluvia y Citizens | M&K',
      description:
        'Noviembre récord de lluvia en Fort Lauderdale, la regla de seguro de inundación de Citizens para todas las casas desde el 1 de enero de 2027 y una posible sesión especial.',
      ogAlt:
        'Un pluviómetro lleno bajo una nube de lluvia junto a una hoja de calendario con un día resaltado, una casa con una línea de agua junto a un documento con una marca verde, y un edificio de gobierno con columnas y una palmera',
      intro:
        'Tres novedades para propietarios, conductores y dueños de pequeños negocios del sur de Florida en el primer día de diciembre. Cada noticia está resumida con nuestras propias palabras, con enlace a la fuente original.',
      items: [
        {
          headline:
            'Nuevo: con 19.07 pulgadas de lluvia, Fort Lauderdale tuvo el noviembre más lluvioso de su registro, y Miami recibió más de cuatro veces lo normal',
          summary:
            'El resumen mensual del Servicio Nacional de Meteorología, publicado el martes por la mañana, da a Fort Lauderdale **19.07 pulgadas** en noviembre, frente a un promedio de 3.69. El récord de noviembre que aparece en ese mismo informe es de **14.60 pulgadas, de 1994**, con registros desde 1912, y el peor tramo fue de **9.11 pulgadas en 24 horas entre el 17 y el 18 de noviembre**. Miami cerró con **15.11 pulgadas** (lo normal es 3.53), por debajo de su récord de 17.72 pulgadas de 1925. Para hoy se esperan aguaceros dispersos, con hasta una pulgada de lluvia antes de un frente débil; los meteorólogos dicen que **no se esperan inundaciones**, y hacia el final de la semana bajan las probabilidades de lluvia, con temperaturas por encima de lo normal.',
          why: 'Después de un mes así, revise techos, ático, marcos de ventanas y zócalos en busca de filtraciones lentas o moho, y tome fotos con fecha de lo que encuentre. Según la ley de Florida, un reclamo nuevo de seguro de propiedad debe reportarse **dentro de 1 año desde la fecha de la pérdida** (18 meses si es un reclamo suplementario), y el agua que sube desde afuera a nivel del suelo es una pérdida por inundación que requiere póliza de inundación. Vea [desbordamiento de drenaje vs. inundación](/es/blog/water-backup-vs-flood-insurance-florida), [la lista para reclamos por tormenta](/es/blog/hurricane-claim-checklist-florida) y [seguro de vivienda en el condado de Broward](/es/homeowners-insurance-broward-county-fl).',
          sources: RAIN,
        },
        {
          headline:
            'Actualización: falta un mes para que Citizens exija seguro de inundación en toda póliza de vivienda con cobertura de viento, sin importar la zona ni el valor de la casa',
          summary:
            'Desde el **1 de enero de 2027**, las pólizas de vivienda de Citizens nuevas o que se renueven y que incluyan cobertura de viento deberán tener también seguro de inundación, **sin importar la zona de inundación ni el valor de la vivienda**; quedan exentas las pólizas de dueños de unidades de condominio, las de contenido para inquilinos y las que no cubren viento. En una entrevista con WUSF publicada el martes, el portavoz de Citizens, Michael Peltier, explicó que la Legislatura impuso la exigencia gradual y que Citizens vio cómo muchos asegurados fuera de las zonas de inundación sufrían daños por inundación en los huracanes de principios de la década de 2020; también recordó que Citizens no vende seguro de inundación. Según la página de Citizens, el límite de inundación debe igualar la cobertura de la vivienda (o el máximo que ofrece el NFIP, $250,000 en el programa regular), y una copia de la solicitud presentada con el comprobante de pago sirve como prueba inicial. WUSF cifró la cartera de Citizens en unas **200,000 pólizas**.',
          why: 'Si su póliza de Citizens se renueva en enero o después y todavía no tiene seguro de inundación, empiece ya: una póliza nueva del NFIP suele tener 30 días de espera, y la autorización del programa por ahora llega solo hasta el 11 de diciembre. Pida a su agente que compare opciones del NFIP y privadas y que envíe la prueba que Citizens solicita. Vea [el requisito de inundación de Citizens para 2027](/es/blog/citizens-flood-insurance-requirement-2027) y [seguro de inundación en Homestead](/es/flood-insurance-homestead-fl).',
          sources: FLOOD,
        },
        {
          headline:
            'Actualización: el gobernador insinúa una sesión especial sobre la enmienda de impuestos a la propiedad antes de dejar el cargo',
          summary:
            'En un acto el lunes, el gobernador Ron DeSantis dijo que podría convocar a los legisladores para poner en marcha la **Enmienda 3**, la medida de impuestos a la propiedad aprobada por los votantes el 3 de noviembre, que entra en vigor el **1 de enero**, y adelantó que haría algo al respecto esta misma semana. Los voceros del Senado y de la Cámara dijeron al Florida Phoenix que no había novedades más allá de lo que dijeron sus líderes a mediados de noviembre, cuando el presidente del Senado, Jim Boyd, señaló que hay tiempo para tratarlo en la sesión ordinaria. Entre los cambios que mencionó el gobernador están ayudar a los condados pequeños con pocos recursos («fiscally constrained») y dar más flexibilidad en cómo la enmienda trata a quienes se muden a Florida más adelante. El gobernador electo Byron Donalds dijo que es una decisión del gobernador y la Legislatura.',
          why: 'Esto no cambia la cobertura de su seguro. Si compró casa este año, confirme con el tasador de propiedades (property appraiser) de su condado que su exención de homestead esté registrada, y si su hipoteca tiene cuenta escrow, revise el estado de cuenta anual, porque de ahí se pagan tanto los impuestos como el seguro. ¿Dudas sobre su póliza de vivienda? [Pida una cotización o revisión](/es/quote).',
          sources: TAX,
        },
      ],
      extra: [
        {
          type: 'callout',
          title: 'Próximas fechas',
          text: 'Los nuevos **formularios 12-26 de Citizens** se aplican a pólizas nuevas y renovaciones desde **hoy, 1 de diciembre**. La Junta de Gobernadores de Citizens se reúne el **miércoles 9 de diciembre**. El Programa Nacional de Seguro contra Inundaciones está autorizado **hasta las 11:59 p.m. del viernes 11 de diciembre**. La **9.ª edición del Código de Construcción de Florida** entra en vigor el **31 de diciembre**; Miami-Dade indica que las solicitudes de permiso enviadas en línea después de las 4 p.m. del 30 de diciembre deberán cumplir la nueva edición, algo a tener en cuenta si planea reparaciones por inundación o tormenta. La temporada de huracanes 2026 terminó el 30 de noviembre.',
        },
      ],
      extraSources: BOX,
    },
    ru: {
      title:
        'Новости страхования во Флориде, 1 декабря 2026 года: самый дождливый ноябрь в истории наблюдений в Форт-Лодердейле, месяц до того, как правило Citizens о страховке от наводнения коснётся всех домов, и разговоры о внеочередной сессии по налогу на недвижимость',
      metaTitle: 'Новости 1 декабря 2026: рекордный ноябрь и правило Citizens | M&K',
      description:
        'Рекордно дождливый ноябрь в Форт-Лодердейле, требование Citizens о страховке от наводнения для всех домов с 1 января 2027 года и возможная внеочередная сессия.',
      ogAlt:
        'Полный дождемер под дождевой тучей рядом с листком календаря с выделенным днём, дом с отметкой уровня воды рядом с документом с зелёной галочкой и здание с колоннами и пальмой',
      intro:
        'Три новости для домовладельцев, водителей и владельцев малого бизнеса Южной Флориды в первый день декабря. Каждая новость пересказана своими словами, со ссылкой на первоисточник.',
      items: [
        {
          headline:
            'Новое: 19,07 дюйма осадков — самый дождливый ноябрь в Форт-Лодердейле за всю историю наблюдений, а в Майами выпало более чем в четыре раза больше нормы',
          summary:
            'По месячной сводке Национальной метеослужбы, опубликованной во вторник утром, в Форт-Лодердейле за ноябрь выпало **19,07 дюйма** осадков при норме 3,69. Рекорд для ноября, указанный в той же сводке, — **14,60 дюйма в 1994 году**, а наблюдения ведутся с 1912 года; самые сильные дожди пришлись на **17–18 ноября: 9,11 дюйма за сутки**. В Майами месяц закончился с **15,11 дюйма** (норма 3,53), что не дотягивает до рекорда 1925 года — 17,72 дюйма. На сегодня ожидаются местами ливни, до дюйма осадков перед ослабевающим фронтом; синоптики пишут, что **угрозы подтоплений нет**, а к концу недели вероятность дождей снизится при температуре выше нормы.',
          why: 'После такого месяца осмотрите потолки, чердак, оконные рамы и плинтусы — нет ли медленных протечек или плесени, и сфотографируйте всё найденное с датой. По закону Флориды о новом страховом случае по имуществу нужно сообщить **в течение 1 года с даты ущерба** (для дополнительного требования — 18 месяцев), а вода, поднявшаяся снаружи на уровне земли, считается наводнением и покрывается только отдельным полисом от наводнения. См. [обратный поток канализации и наводнение](/ru/blog/water-backup-vs-flood-insurance-florida), [чек-лист по страховому случаю после шторма](/ru/blog/hurricane-claim-checklist-florida) и [страхование дома в округе Бровард](/ru/homeowners-insurance-broward-county-fl).',
          sources: RAIN,
        },
        {
          headline:
            'Обновление: через месяц Citizens начнёт требовать страховку от наводнения для всех полисов на дом с покрытием от ветра — независимо от зоны и стоимости дома',
          summary:
            'С **1 января 2027 года** новые и продлеваемые полисы Citizens на жильё с покрытием от ветра должны сопровождаться страховкой от наводнения **независимо от зоны затопления и стоимости дома**; исключение — полисы владельцев квартир в кондоминиумах, полисы арендаторов на имущество и полисы без покрытия от ветра. В интервью WUSF, опубликованном во вторник, представитель Citizens Майкл Пелтье пояснил, что поэтапное требование ввело Законодательное собрание и что в ураганы начала 2020-х годов Citizens видела, как многие клиенты вне зон затопления страдали от наводнений; он также напомнил, что сама Citizens страховку от наводнения не продаёт. По данным сайта Citizens, лимит по наводнению должен соответствовать страховой сумме дома (или максимуму NFIP — $250 000 в обычной программе), а копия поданной заявки с подтверждением оплаты принимается как первичное доказательство. По данным WUSF, у Citizens сейчас около **200 000 полисов**.',
          why: 'Если ваш полис Citizens продлевается в январе или позже, а страховки от наводнения ещё нет, займитесь этим сейчас: у нового полиса NFIP обычно 30 дней ожидания, а полномочия программы пока продлены только до 11 декабря. Попросите агента сравнить варианты NFIP и частных страховщиков и отправить в Citizens нужное подтверждение. См. [требование Citizens о страховке от наводнения на 2027 год](/ru/blog/citizens-flood-insurance-requirement-2027) и [страхование от наводнения в Хомстеде](/ru/flood-insurance-homestead-fl).',
          sources: FLOOD,
        },
        {
          headline:
            'Обновление: губернатор намекает на внеочередную сессию по поправке о налоге на недвижимость до ухода с поста',
          summary:
            'В понедельник губернатор Рон Десантис заявил, что может созвать законодателей, чтобы реализовать **Поправку 3** — меру по налогу на недвижимость, одобренную избирателями 3 ноября и вступающую в силу **1 января**; по его словам, он займётся этим уже на этой неделе. Пресс-секретари Сената и Палаты представителей сообщили Florida Phoenix, что ничего нового сверх сказанного руководством в середине ноября нет — тогда председатель Сената Джим Бойд говорил, что время решить вопрос будет в ходе очередной сессии. Среди изменений, которые предложил губернатор, — помощь небольшим округам с ограниченными бюджетами («fiscally constrained») и больше гибкости в том, как поправка применяется к тем, кто переедет во Флориду позже. Избранный губернатор Байрон Доналдс назвал это решением губернатора и законодателей.',
          why: 'На ваше страховое покрытие это не влияет. Если вы купили дом в этом году, уточните у оценщика недвижимости (property appraiser) своего округа, что льгота homestead оформлена, а если у ипотеки есть счёт escrow, следите за ежегодной выпиской: с него оплачиваются и налоги, и страховка. Вопросы по полису на дом? [Запросите расчёт или проверку](/ru/quote).',
          sources: TAX,
        },
      ],
      extra: [
        {
          type: 'callout',
          title: 'Ближайшие даты',
          text: 'Новые **формы полисов Citizens редакции 12-26** применяются к новым и продлеваемым полисам **с сегодняшнего дня, 1 декабря**. Совет управляющих Citizens собирается в **среду, 9 декабря**. Национальная программа страхования от наводнений действует **до 23:59 в пятницу, 11 декабря**. **9-я редакция Строительного кодекса Флориды** вступает в силу **31 декабря**; в Майами-Дейд заявки на разрешения, поданные онлайн после 16:00 30 декабря, должны соответствовать новой редакции — это важно, если вы планируете ремонт после наводнения или шторма. Сезон ураганов 2026 года завершился 30 ноября.',
        },
      ],
      extraSources: BOX,
    },
  },
};
