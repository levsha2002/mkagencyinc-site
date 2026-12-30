import type { CityPage } from './types';
import { sources } from './sources';

// /homeowners-insurance-cape-coral-fl. Facts checked 2026-12-30.
// ACS: units 100,679; detached 79.4%; median 2000; owner 77.2%; seasonal 11.7%.
// FEMA: FIRM 11/17/2022, CRS class 5 eff. 05/01/2010. City page agrees on map date and 2010 class.
// Ian 6-9 ft AGL. Not HVHZ. No CRS percent.
const SRC = ['acsCapeCoral', 'fbcHvhz', 'femaCis', 'capeFlood', 'capeCanals', 'windForm', 'mitigation', 'roofAge', 'deductibles', 'claimDeadline', 'floodsmart', 'nhcIan', 'msfh'] as const;

export const HOME_CAPE_CORAL: CityPage = {
  path: "/homeowners-insurance-cape-coral-fl",
  line: "home",
  kind: "city",
  area: "cape-coral",
  parent: "/homeowners-insurance-lee-county-fl",
  heroImage: "home-06",
  published: '2026-12-30',
  modified: '2026-12-30',
  areaServed: [
    { '@type': "City", name: "Cape Coral, FL" },
    { '@type': "AdministrativeArea", name: "Lee County, FL" },
  ],
  copy: {
    en: {
      metaTitle: "Home Insurance in Cape Coral, FL | M&K Agency",
      metaDesc: "Home insurance in Cape Coral: 2022 flood maps, CRS Class 5, canal-front houses and Ian surge. Not the HVHZ. From Florida City.",
      breadcrumb: "Cape Coral",
      kicker: "Home & condo insurance · Cape Coral, FL",
      h1a: "Home insurance in Cape Coral,",
      h1b: "where most units are houses, and Ian’s water followed the canals.",
      sub: "A newer housing stock than the Pinellas cities, a 2022 flood map, and about three and a half hours from our office. Send the declarations.",
      serviceType: "Homeowners and condo insurance",
      intro: [
        { type: 'h2', text: "Mostly detached houses, and a median year of 2000" },
        { type: 'p', text: "The 2020–2024 Census estimates count about 101,000 housing units in Cape Coral and about 216,000 residents. About 79% of units are detached houses and about 4% are attached. About 2% are in buildings of 50 or more. Manufactured homes are about 760 units, under 1%. The median year built is 2000. About 35% of units were built before 1990, and about 51% were built in 2000 or later. Of occupied homes, about 77% are owner-occupied. About 12% of units were vacant for seasonal use. About 25% of residents are 65 or older. This is a house city. A canal-front house and a house several streets inland are still different flood files." },
        { type: 'p', text: "Cape Coral is not in the High-Velocity Hurricane Zone. FEMA’s status book gives the city a current map date of November 17, 2022, and CRS Class 5, class effective May 1, 2010. The city’s flood page says the Lee County maps became effective on November 17, 2022, and that the city reached Class 5 in 2010. Unincorporated Lee County uses the same map date and is also Class 5, class effective October 1, 2007. A Cape Coral address uses the city’s class. The city describes about 400 miles of canals. Canal-front does not by itself tell you the flood zone. The panel does." },
        { type: 'p', text: "We serve the city from Florida City. There is no office in Cape Coral. City Hall is about 183 miles and about 3 hours 30 minutes away in light traffic." }
      ],
      checklistTitle: "What we check on a Cape Coral home",
      checklist: [
        "**The form.** About 79% of units are detached houses, usually an HO-3. A condo is an HO-6. A manufactured home is neither.",
        "**The city’s CRS class.** Cape Coral is Class 5, class effective May 1, 2010. Unincorporated Lee County is also Class 5, with a different class date.",
        "**The November 17, 2022 flood-map date**, and the panel for the lot. A canal address is not automatically a high-risk zone, and an inland address is not automatically outside one.",
        "**Wind mitigation on form OIR-B1-1802.** Ian was wind as well as surge.",
        "**The hurricane deductible**, once per calendar year.",
        "**Roof age** on a median-year-2000 house. The 15-year roof rule still has to be read.",
        "**Flood on a separate policy.** Ian’s 6 to 9 feet of inundation is not inside a homeowners form.",
        "**Seasonal vacancy.** About 12% of units were vacant for seasonal use."
      ],
      body: [
        { type: 'h2', text: "A 2000 median year does not retire the roof rule" },
        { type: 'p', text: "A wind-mitigation inspection records roof covering, roof deck attachment, roof-to-wall connection, roof geometry, secondary water resistance and opening protection. Florida Statute 627.0629 requires insurers to reflect the credits for what the form actually documents. These cities are outside the High-Velocity Hurricane Zone, so this is not a Miami-Dade Notice of Acceptance. Hurricane deductibles are offered at $500 or at 2%, 5% or 10% of the dwelling limit and apply once per calendar year. For policies issued or renewed since July 1, 2022, an insurer cannot refuse coverage only because the roof is under 15 years old. An older roof can still be actual cash value. Law and ordinance coverage is the part that can pay to rebuild to the current code. No homeowners policy and no HO-6 covers flood, including storm surge. An NFIP policy usually takes 30 days to start unless it is tied to a loan closing. The program caps are $250,000 for the building and $100,000 for contents. Those caps are not a rebuilding estimate. Property claims have a clock: notice of a new claim is generally due within one year, supplemental claims within 18 months. Florida Statute 718.111(11) requires a condo association to insure the building and to exclude the interior of the unit. That interior is an HO-6. Statute 627.714 requires at least $2,000 of loss-assessment coverage. Buildings of three or more habitable stories need a milestone inspection, generally at 30 years and every 10 years after, plus a structural integrity reserve study at least every 10 years." },
        { type: 'p', text: "About half the housing stock was built in 2000 or later, so many roofs are newer than in St. Petersburg or Largo. The roof rule still applies to the share built before 1990, about 35%. A newer house can still have an actual-cash-value roof if the roof itself is old. Send the wind-mitigation form if you have it. The form is what documents the credits." },
        { type: 'h2', text: "The 2022 map, and surge the house policy does not cover" },
        { type: 'p', text: "FEMA’s status book lists November 17, 2022 as Cape Coral’s current map date and Class 5 as the rating, effective May 1, 2010. The class is not a coverage limit. We do not print a percentage next to it. Hurricane Ian’s inundation range for Cape Coral is 6 to 9 feet above ground, from the hurricane center’s report. The Cape Coral sensor was destroyed, so that range is an analysis, not a surviving gauge in the city. Surge and canal water are flood. Wind damage to the roof is a homeowners claim, subject to the hurricane deductible, if the policy was in force. M&K Agency is a family-owned agency with a team of 12 and more than 5,000 clients across Florida. Send us your policy and we’ll check your coverage." }
      ],
      officeTitle: "Cape Coral, served from Florida City",
      office: [
        { type: 'p', text: "We do not have an office in Cape Coral. The office is at **33550 S Dixie Hwy, Suite 102, Florida City, FL 33034**. City Hall is about 183 miles and about 3 hours 30 minutes in light traffic. Send the declarations and the wind-mitigation form by WhatsApp, text or email. A visit is by appointment." },
        { type: 'p', text: "Hours are Monday to Friday, 9 to 6, and Saturday by appointment. Call (305) 859-3953 or WhatsApp (971) 998-7313. During business hours an agent calls back within an hour." }
      ],
      faqTitle: "Home insurance in Cape Coral: common questions",
      faq: [
        { q: "Is Cape Coral in the High-Velocity Hurricane Zone?", a: "No. Only Miami-Dade and Broward are. Ian still brought surge of 6 to 9 feet above ground to the city and the mouth of the Caloosahatchee." },
        { q: "Which flood map and CRS class apply?", a: "The status book lists November 17, 2022 as the map date and Class 5, effective May 1, 2010. The class does not put flood on a homeowners policy." },
        { q: "Does a canal-front house automatically need flood insurance?", a: "The lender decides from the flood zone, not from the word canal. The panel for the lot is what we read. Flood is a separate policy either way if you buy it." },
        { q: "Can you read the file remotely?", a: "Yes. Send the declarations by WhatsApp or email. We do not promise a placement until we have read the file." },
        { q: "Did Ian’s surge belong on the homeowners policy?", a: "No. Storm surge is flood. Wind damage is a different claim, subject to the hurricane deductible." }
      ],
      sources: sources("en", [...SRC]),
    },
    es: {
      metaTitle: "Seguro de Casa en Cape Coral, FL | M&K Agency",
      metaDesc: "Seguro de casa en Cape Coral: mapas de 2022, CRS clase 5, casas frente al canal y marejada de Ian. Fuera de la HVHZ. Desde Florida City.",
      breadcrumb: "Cape Coral",
      kicker: "Seguro de casa y condominio · Cape Coral, FL",
      h1a: "Seguro de casa en Cape Coral,",
      h1b: "donde la mayoría de las viviendas son casas, y el agua de Ian siguió los canales.",
      sub: "Un parque más nuevo que el de las ciudades de Pinellas, un mapa de 2022 y unas tres horas y media desde nuestra oficina. Envíe las declaraciones.",
      serviceType: "Seguro de vivienda y condominio",
      intro: [
        { type: 'h2', text: "Sobre todo casas separadas, y un año mediano de 2000" },
        { type: 'p', text: "Las estimaciones del Censo de 2020–2024 cuentan unas 101,000 viviendas en Cape Coral y unos 216,000 residentes. Cerca del 79% son casas separadas y cerca del 4% son adosadas. Cerca del 2% está en edificios de 50 o más. Las casas manufacturadas son unas 760 unidades, menos del 1%. El año mediano es 2000. Cerca del 35% es anterior a 1990, y cerca del 51% se construyó en 2000 o después. De las viviendas ocupadas, cerca del 77% las ocupa el dueño. Cerca del 12% estaba vacío por uso de temporada. Cerca del 25% de los residentes tiene 65 años o más. Esta es una ciudad de casas. Una casa frente al canal y una casa varias calles tierra adentro siguen siendo expedientes de inundación distintos." },
        { type: 'p', text: "Cape Coral no está en la High-Velocity Hurricane Zone. El libro de FEMA da a la ciudad una fecha de mapa del 17 de noviembre de 2022 y la clase CRS 5, efectiva desde el 1 de mayo de 2010. La página de inundación de la ciudad dice que los mapas del condado de Lee entraron en vigor el 17 de noviembre de 2022, y que la ciudad llegó a la clase 5 en 2010. El condado de Lee no incorporado usa la misma fecha de mapa y también es clase 5, efectiva desde el 1 de octubre de 2007. Una dirección de Cape Coral usa la clase de la ciudad. La ciudad describe unas 400 millas de canales. Estar frente al canal no dice por sí solo la zona de inundación. La dice el panel." },
        { type: 'p', text: "Atendemos la ciudad desde Florida City. No hay oficina en Cape Coral. El ayuntamiento queda a unas 183 millas y unas 3 horas y 30 minutos sin tráfico pesado." }
      ],
      checklistTitle: "Lo que revisamos en una casa de Cape Coral",
      checklist: [
        "**La forma.** Cerca del 79% son casas separadas, por lo general un HO-3. Un condominio es un HO-6.",
        "**La clase CRS de la ciudad.** Cape Coral es clase 5, efectiva desde el 1 de mayo de 2010.",
        "**La fecha de mapa del 17 de noviembre de 2022**, y el panel del lote.",
        "**Mitigación de viento en el formulario OIR-B1-1802.** Ian fue viento además de marejada.",
        "**El deducible de huracán**, una vez por año calendario.",
        "**La edad del techo** en una casa de año mediano 2000.",
        "**Inundación en una póliza aparte.** Los 6 a 9 pies de Ian no están dentro de la forma de casa.",
        "**Vacancia de temporada.** Cerca del 12% de las unidades estaba vacío por temporada."
      ],
      body: [
        { type: 'h2', text: "Un año mediano de 2000 no retira la regla del techo" },
        { type: 'p', text: "Una inspección de mitigación de viento anota la cubierta, la sujeción del deck, la conexión techo-pared, la geometría del techo, la resistencia secundaria al agua y la protección de aberturas. El Estatuto 627.0629 exige que la aseguradora refleje los créditos de lo que el formulario documenta. Estas ciudades están fuera de la High-Velocity Hurricane Zone, así que esto no es un Notice of Acceptance de Miami-Dade. El deducible de huracán se ofrece en $500 o en 2%, 5% o 10% del límite de la vivienda y aplica una vez por año calendario. En pólizas emitidas o renovadas desde el 1 de julio de 2022, la aseguradora no puede negar cobertura solo porque el techo tenga menos de 15 años. Un techo más viejo igual puede quedar en valor actual. Law and ordinance es la parte que puede pagar reconstruir según el código vigente. Ninguna póliza de casa ni un HO-6 cubre inundación, incluida la marejada. Una póliza del NFIP suele tardar 30 días en empezar, salvo que vaya atada al cierre de un préstamo. Los topes del programa son $250,000 para el edificio y $100,000 para el contenido. Esos topes no son un estimado de reconstrucción. Los reclamos de propiedad tienen plazo: el aviso de un reclamo nuevo suele vencer en un año, y los suplementarios en 18 meses. El Estatuto 718.111(11) exige que la asociación asegure el edificio y excluya el interior de la unidad. Ese interior es un HO-6. El Estatuto 627.714 exige al menos $2,000 de loss assessment. Los edificios de tres pisos habitables o más necesitan inspección de hito, en general a los 30 años y cada 10 después, y un estudio de reservas estructurales al menos cada 10 años." },
        { type: 'p', text: "Cerca de la mitad del parque se construyó en 2000 o después, así que muchos techos son más nuevos que en St. Petersburg o en Largo. La regla del techo igual aplica a la parte anterior a 1990, cerca del 35%. Una casa más nueva igual puede tener el techo en valor actual si el techo mismo es viejo. Envíe el formulario de mitigación si lo tiene." },
        { type: 'h2', text: "El mapa de 2022, y una marejada que la póliza de casa no cubre" },
        { type: 'p', text: "El libro de FEMA lista el 17 de noviembre de 2022 como fecha de mapa de Cape Coral y la clase 5, efectiva desde el 1 de mayo de 2010. La clase no es un límite de cobertura. No imprimimos un porcentaje junto a ella. El rango de inundación de Ian para Cape Coral es de 6 a 9 pies sobre el terreno, según el informe del centro de huracanes. El sensor de Cape Coral quedó destruido, así que ese rango es un análisis, no un medidor de la ciudad que haya sobrevivido. La marejada y el agua del canal son inundación. El daño de viento al techo es un reclamo de casa, sujeto al deducible de huracán, si la póliza estaba vigente. M&K Agency es una agencia familiar con un equipo de 12 personas y más de 5,000 clientes en toda Florida. Envíenos su póliza y la revisamos." }
      ],
      officeTitle: "Cape Coral, desde Florida City",
      office: [
        { type: 'p', text: "No tenemos oficina en Cape Coral. La oficina está en **33550 S Dixie Hwy, Suite 102, Florida City, FL 33034**. El ayuntamiento queda a unas 183 millas y unas 3 horas y 30 minutos sin tráfico pesado. Envíe las declaraciones y el formulario de mitigación por WhatsApp, texto o correo. La visita es con cita." },
        { type: 'p', text: "Horario: lunes a viernes de 9 a 6, sábados con cita. Llame al (305) 859-3953 o escriba por WhatsApp al (971) 998-7313. Si la solicitud llega en horario de oficina, un agente devuelve la llamada en menos de una hora." }
      ],
      faqTitle: "Seguro de casa en Cape Coral: preguntas",
      faq: [
        { q: "¿Cape Coral está en la High-Velocity Hurricane Zone?", a: "No. Solo Miami-Dade y Broward. Ian igual trajo marejada de 6 a 9 pies sobre el terreno a la ciudad y a la boca del Caloosahatchee." },
        { q: "¿Qué mapa y qué clase CRS aplican?", a: "El libro lista el 17 de noviembre de 2022 y la clase 5, efectiva desde el 1 de mayo de 2010. La clase no mete la inundación en la póliza de casa." },
        { q: "¿Una casa frente al canal necesita seguro de inundación de forma automática?", a: "El prestamista decide por la zona, no por la palabra canal. El panel del lote es lo que leemos. La inundación es una póliza aparte si usted la compra." },
        { q: "¿Pueden leer el expediente a distancia?", a: "Sí. Envíe las declaraciones por WhatsApp o correo. No prometemos una colocación hasta leer el expediente." },
        { q: "¿La marejada de Ian correspondía a la póliza de casa?", a: "No. La marejada es inundación. El daño de viento es otro reclamo, sujeto al deducible de huracán." }
      ],
      sources: sources("es", [...SRC]),
    },
    ru: {
      metaTitle: "Страховка дома в Cape Coral, FL | M&K Agency",
      metaDesc: "Страховка дома в Cape Coral: карты 2022 года, CRS класс 5, дома у каналов и нагон Ian. Вне HVHZ. Из Florida City.",
      breadcrumb: "Cape Coral",
      kicker: "Страховка дома и кондо · Cape Coral, FL",
      h1a: "Страховка дома в Cape Coral —",
      h1b: "большинство жилья — дома, а вода Ian шла по каналам.",
      sub: "Фонд новее, чем в городах Pinellas, карта 2022 года и около трёх с половиной часов от нашего офиса. Пришлите declarations.",
      serviceType: "Страхование жилья и кондоминиума",
      intro: [
        { type: 'h2', text: "В основном отдельные дома, медианный год — 2000" },
        { type: 'p', text: "По оценке Census за 2020–2024 годы в Cape Coral около 101 000 единиц жилья и около 216 000 жителей. Около 79% — отдельные дома, около 4% — таунхаусы. Около 2% — в зданиях на 50 квартир и больше. Мобильных домов около 760, меньше 1%. Медианный год — 2000. Около 35% построено до 1990 года, около 51% — в 2000 году или позже. Среди занятого жилья около 77% живут владельцы. Около 12% единиц пустовали как сезонные. Около 25% жителей старше 65 лет. Это город домов. Дом у канала и дом через несколько улиц — всё равно разные дела по наводнению." },
        { type: 'p', text: "Cape Coral не входит в High-Velocity Hurricane Zone. Книга FEMA даёт городу дату карты 17 ноября 2022 года и CRS класс 5 с 1 мая 2010 года. Страница города пишет, что карты округа Lee вступили в силу 17 ноября 2022 года и что город дошёл до класса 5 в 2010 году. Неинкорпорированный округ Lee использует ту же дату карты и тоже класс 5, с 1 октября 2007 года. Адрес в Cape Coral берёт класс города. Город описывает около 400 миль каналов. Адрес у канала сам по себе не называет зону затопления. Её называет панель." },
        { type: 'p', text: "Город мы обслуживаем из Florida City. Офиса в Cape Coral нет. До мэрии без плотного трафика около 183 миль и около 3 часов 30 минут." }
      ],
      checklistTitle: "Что мы проверяем у дома в Cape Coral",
      checklist: [
        "**Форма.** Около 79% — отдельные дома, обычно HO-3. Кондо — HO-6.",
        "**Класс CRS города.** Cape Coral — класс 5 с 1 мая 2010 года.",
        "**Дата карты 17 ноября 2022 года** и панель участка.",
        "**Wind mitigation по форме OIR-B1-1802.** Ian был и ветром, и нагоном.",
        "**Ураганная франшиза**, один раз за календарный год.",
        "**Возраст крыши** у дома медианного 2000 года.",
        "**Наводнение отдельным полисом.** 6–9 футов Ian не входят в форму дома.",
        "**Сезонная пустота.** Около 12% единиц пустовали как сезонные."
      ],
      body: [
        { type: 'h2', text: "Медианный 2000 год не отменяет правило крыши" },
        { type: 'p', text: "Инспекция wind mitigation записывает покрытие крыши, крепление настила, связь крыши со стеной, форму крыши, вторичную защиту от воды и защиту проёмов. Статут 627.0629 требует, чтобы страховая отразила кредиты за то, что форма реально подтверждает. Эти города вне High-Velocity Hurricane Zone, поэтому это не Miami-Dade Notice of Acceptance. Ураганная франшиза предлагается как $500 либо 2%, 5% или 10% лимита жилища и применяется один раз за календарный год. По полисам, выданным или продлённым с 1 июля 2022 года, страховая не может отказать только потому, что крыше меньше 15 лет. Более старая крыша всё ещё может считаться по actual cash value. Law and ordinance — часть, которая может оплатить восстановление по действующему коду. Ни полис дома, ни HO-6 не покрывает наводнение, включая штормовой нагон. Полис NFIP обычно начинает действовать через 30 дней, если он не привязан к закрытию кредита. Потолки программы — $250 000 на здание и $100 000 на имущество. Это не смета восстановления. У имущественного клейма есть срок: уведомление о новом клейме обычно нужно подать в течение года, дополнительное — в течение 18 месяцев. Статут 718.111(11) требует, чтобы ассоциация страховала здание и исключала интерьер квартиры. Этот интерьер — HO-6. Статут 627.714 требует не меньше $2 000 покрытия loss assessment. Зданиям от трёх жилых этажей нужна milestone inspection, обычно в 30 лет и затем каждые 10 лет, и structural integrity reserve study не реже чем раз в 10 лет." },
        { type: 'p', text: "Около половины фонда построено в 2000 году или позже, поэтому многие крыши новее, чем в St. Petersburg или Largo. Правило крыши всё равно относится к доле до 1990 года, около 35%. Более новый дом всё ещё может иметь крышу по actual cash value, если сама крыша старая. Пришлите форму wind mitigation, если она есть." },
        { type: 'h2', text: "Карта 2022 года и нагон, который полис дома не покрывает" },
        { type: 'p', text: "Книга FEMA указывает 17 ноября 2022 года как дату карты Cape Coral и класс 5 с 1 мая 2010 года. Класс — не лимит покрытия. Процент рядом с ним мы не печатаем. Диапазон затопления Ian для Cape Coral — 6–9 футов над землёй, по отчёту центра ураганов. Датчик Cape Coral был разрушен, поэтому этот диапазон — анализ, а не уцелевший городской датчик. Нагон и вода канала — наводнение. Повреждение крыши ветром — клейм по полису дома, с ураганной франшизой, если полис действовал. M&K Agency — семейное агентство: в команде 12 человек и больше 5 000 клиентов по всей Флориде. Пришлите нам свой полис — мы проверим покрытие." }
      ],
      officeTitle: "Cape Coral обслуживаем из Florida City",
      office: [
        { type: 'p', text: "Офиса в Cape Coral нет. Офис — **33550 S Dixie Hwy, Suite 102, Florida City, FL 33034**. До мэрии без плотного трафика около 183 миль и около 3 часов 30 минут. Пришлите declarations и форму wind mitigation в WhatsApp, по SMS или почте. Визит — по записи." },
        { type: 'p', text: "Часы: понедельник–пятница с 9 до 6, суббота по записи. Телефон (305) 859-3953, WhatsApp (971) 998-7313. В рабочее время агент перезванивает в течение часа." }
      ],
      faqTitle: "Страховка дома в Cape Coral: вопросы",
      faq: [
        { q: "Cape Coral входит в High-Velocity Hurricane Zone?", a: "Нет. В неё входят только Miami-Dade и Broward. Ian всё равно принёс нагон 6–9 футов над землёй в город и к устью Caloosahatchee." },
        { q: "Какая карта и какой класс CRS действуют?", a: "Книга указывает 17 ноября 2022 года и класс 5 с 1 мая 2010 года. Класс не вкладывает наводнение в полис дома." },
        { q: "Дому у канала автоматически нужна страховка от наводнения?", a: "Кредитор решает по зоне, а не по слову «канал». Мы читаем панель участка. Наводнение в любом случае отдельный полис, если вы его покупаете." },
        { q: "Можно разобрать дело удалённо?", a: "Да. Пришлите declarations в WhatsApp или на почту. Размещение мы не обещаем, пока не прочитаем дело." },
        { q: "Нагон Ian относился к полису дома?", a: "Нет. Штормовой нагон — наводнение. Повреждение ветром — другой клейм, с ураганной франшизой." }
      ],
      sources: sources("ru", [...SRC]),
    },
  },
};
