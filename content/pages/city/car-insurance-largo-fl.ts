import type { CityPage } from './types';
import { sources } from './sources';

// /car-insurance-largo-fl. Facts checked 2026-12-30.
// ACS: pop 82,617; Slavic 1,447 (1.8%). County Slavic 16,217.
// OSRM City Hall 440 W Bay Dr: 300.0 mi / 337.7 min.
// Helene gauges are Clearwater Beach and St. Petersburg, not Largo. Milton: Largo McKay Creek 16.88 in; FRS 41 gust 57 kt.
// Not HVHZ. Distinct from St. Petersburg and Clearwater pages.
const SRC = ['flhsmv', 'pip', 'pip2026', 'um', 'iiiUm', 'hb837', 'crashReport', 'acsLargo', 'acsPinellas', 'nhcHelenePinellas', 'nhcMiltonNorth', 'fdotLargo', 'largoPlan', 'largoHall', 'fbcHvhz', 'flhsmvNew', 'flhsmvHandbook', 'flhsmvVisit'] as const;

export const CAR_LARGO: CityPage = {
  path: "/car-insurance-largo-fl",
  line: "auto",
  kind: "city",
  area: "largo",
  parent: "/car-insurance-pinellas-county-fl",
  heroImage: "auto-11",
  published: '2026-12-30',
  modified: '2026-12-30',
  areaServed: [
    { '@type': "City", name: "Largo, FL" },
    { '@type': "AdministrativeArea", name: "Pinellas County, FL" },
  ],
  copy: {
    en: {
      metaTitle: "Car Insurance in Largo, FL | M&K Agency",
      metaDesc: "Car insurance in Largo: US 19, Ulmerton Road, East Bay Drive, and Helene’s bay surge. Remote service from Florida City.",
      breadcrumb: "Largo",
      kicker: "Auto insurance · Largo, FL",
      h1a: "Car insurance in Largo, FL,",
      h1b: "between Clearwater and St. Petersburg, and not either of those pages.",
      sub: "An older city with a large manufactured-home share, and about 5 hours 40 minutes from our office. Send the policy.",
      serviceType: "Auto insurance",
      intro: [
        { type: 'h2', text: "The third Pinellas city, with its own roads and its own shoreline" },
        { type: 'p', text: "Largo had about 82,600 residents in the 2020–2024 Census estimates. About 28% are 65 or older. About 13% were born outside the United States. The Slavic-language line is about 1,400 people, about 1.8%. Pinellas County’s line is about 16,200. Largo’s share is close to the county share, and it is not St. Petersburg’s count or Clearwater’s count. We work with Russian-speaking clients. We do not describe Largo as a Russian-speaking city. The average one-way commute is about 25 minutes, and about 6% of workers travel 60 minutes or more." },
        { type: 'p', text: "FDOT’s Largo project list names Alternate US 19, SR 686 East Bay Drive, and SR 688 Ulmerton Road and Walsingham Road. The city’s special-area plan is centered on the intersection of US 19 and Roosevelt Boulevard / East Bay Drive. Those are Largo roads. They are not the Howard Frankland Bridge, and they are not Clearwater Beach. The city’s comprehensive plan says the city limits run from Tampa Bay to the Gulf, with more than 3.5 miles of shoreline. A car on the bay side of Largo is not a car on Clearwater Beach, and it is not a car in St. Petersburg." },
        { type: 'p', text: "We do not have an office in Largo. City Hall is now at 440 West Bay Drive. Light traffic from Florida City is about 300 miles and about 5 hours 40 minutes. The file moves by phone, WhatsApp, text and email." }
      ],
      checklistTitle: "Coverage gaps we check for Largo drivers",
      checklist: [
        "**Bodily injury liability.** US 19, Ulmerton Road and East Bay Drive are the local high-volume roads.",
        "**Uninsured motorist coverage at the same limits as BI**, and any written rejection still in the file.",
        "**The garaging address.** Largo is not Clearwater and not St. Petersburg. A manufactured home’s car still needs the Largo address.",
        "**Comprehensive** for surge and rain. Helene’s barrier-island sensors are not a depth for a Largo driveway. Milton’s table lists 16.88 inches at Largo McKay Creek.",
        "**A collision deductible you can pay.**",
        "**Medical payments coverage** on top of PIP.",
        "**Every licensed driver in the household.**",
        "**GAP only as an add-on to your auto policy.**",
        "**Work use** on the US 19 corridor."
      ],
      body: [
        { type: 'h2', text: "The state minimum is the same in Largo as in the beach cities" },
        { type: 'p', text: "Every registered car needs $10,000 of Personal Injury Protection (PIP) and $10,000 of Property Damage Liability (PDL), kept in force with no lapse. PIP is no-fault coverage for your own injuries: 80% of reasonable medical bills and 60% of lost income. It generally also covers you and relatives who live with you if a car hits you while you are walking or cycling. Initial treatment has to start within 14 days, and benefits above $2,500 generally require a physician to find an emergency medical condition. Bills to repeal PIP died in committee in March 2026, so the system is unchanged for now. What the law does not require of most drivers is bodily injury liability. The Insurance Research Council estimated that about 20.6% of Florida drivers were uninsured in 2023, about one in five. When that driver hurts you, uninsured motorist coverage (UM) is what responds above PIP. Insurers must offer UM at your BI limits. You can lower it or reject it only in writing. Without BI you generally cannot buy UM. Since March 24, 2023, Florida’s modified comparative negligence rule has barred recovery when you are found more than 50% at fault for your own injuries, and most negligence lawsuits now have a two-year deadline instead of four. After a crash with injuries, a death, or apparent damage of at least $2,000, Florida requires a report to the police, the sheriff or the Florida Highway Patrol." },
        { type: 'h2', text: "Helene’s gauges are nearby. They are not Largo’s depth." },
        { type: 'p', text: "Largo is not in the High-Velocity Hurricane Zone. Hurricane Helene, on September 26, 2024, produced 5 to 7 feet of inundation from the Anclote River to Longboat Key and inside Tampa Bay, on the hurricane center’s analysis. The Clearwater Beach gauge showed 6.67 feet of inundation, and the St. Petersburg gauge showed 6.31 feet. Those gauges are not in Largo. Largo’s plan says the city has shoreline on Tampa Bay and on the Gulf side, so bay water is a Largo fact. The gauge numbers from the neighboring cities are not. Hurricane Milton’s rainfall table lists 16.88 inches at Largo McKay Creek and a gust of 57 kt at Largo Fire Rescue Station 41. Rain and wind are not the Helene surge depths. A visitor who is still a nonresident may drive with a valid license from the country where they live, carried while they drive. An International Driving Permit is a translation, not a license by itself. You are treated as a Florida resident, and you then have 30 days to get a Florida license, if you take a job here, put a child in public school, register to vote, file for a homestead exemption, or live here more than six months in a row. The official handbook’s Class E waiver list is Canada, France, Taiwan and South Korea, with a narrower waiver for Germany. A license from a country that is not on that list means both the knowledge exam and the driving test. FLHSMV gives the knowledge exam in English only. To title and register a car you also need a Florida policy. A short U.S. credit history is underwriting. It does not erase the insurance requirement, and it does not produce a promise. M&K Agency is a family-owned agency with a team of 12 and more than 5,000 clients across Florida. Send us your policy and we’ll check your coverage." }
      ],
      officeTitle: "Largo, served from Florida City",
      office: [
        { type: 'p', text: "Our only office is at **33550 S Dixie Hwy, Suite 102, Florida City, FL 33034**. We do not have an office in Largo. City Hall, 440 West Bay Drive, is about 300 miles and about 5 hours 40 minutes in light traffic. A visit to Florida City is by appointment." },
        { type: 'p', text: "Hours are Monday to Friday, 9 to 6, and Saturday by appointment. Call (305) 859-3953 or WhatsApp (971) 998-7313. During business hours an agent calls back within an hour." }
      ],
      faqTitle: "Car insurance in Largo: common questions",
      faq: [
        { q: "Do you have an office in Largo?", a: "No. The only office is in Florida City, about 300 miles and about 5 hours 40 minutes from City Hall in light traffic. The work is by phone, WhatsApp, text and email." },
        { q: "Is this the same page as Clearwater or St. Petersburg?", a: "No. Those cities have their own pages. Largo sits between them, with US 19, Ulmerton Road and East Bay Drive, and with its own shoreline." },
        { q: "Does the Clearwater Beach gauge apply to a car in Largo?", a: "No. That gauge is Clearwater’s barrier side. Helene’s bay analysis is a regional fact. It is not a depth for a Largo driveway." },
        { q: "Is uninsured motorist coverage required?", a: "No. It is offered with bodily injury liability and can be rejected only in writing." },
        { q: "Can I insure a car with a foreign license?", a: "You may be able to. A Florida resident has 30 days to get a Florida license and needs a Florida policy to register the car. We do not promise an approval." }
      ],
      sources: sources("en", [...SRC]),
    },
    es: {
      metaTitle: "Seguro de Auto en Largo, FL | M&K Agency",
      metaDesc: "Seguro de auto en Largo: la US 19, Ulmerton Road, East Bay Drive y la marejada de Helene. Atención a distancia desde Florida City.",
      breadcrumb: "Largo",
      kicker: "Seguro de auto · Largo, FL",
      h1a: "Seguro de auto en Largo, FL,",
      h1b: "entre Clearwater y St. Petersburg, y no es la página de ninguna de las dos.",
      sub: "Una ciudad más vieja, con una parte grande de casas manufacturadas, y unas 5 horas y 40 minutos desde nuestra oficina. Envíe la póliza.",
      serviceType: "Seguro de auto",
      intro: [
        { type: 'h2', text: "La tercera ciudad de Pinellas, con sus propias vías y su propia costa" },
        { type: 'p', text: "Largo tenía unos 82,600 residentes en las estimaciones del Censo de 2020–2024. Cerca del 28% tiene 65 años o más. Cerca del 13% nació fuera de Estados Unidos. La línea de lenguas eslavas es de unas 1,400 personas, cerca del 1.8%. La línea del condado de Pinellas es de unas 16,200. La parte de Largo se parece a la del condado, y no es el conteo de St. Petersburg ni el de Clearwater. Trabajamos con clientes de habla rusa. No describimos a Largo como una ciudad de habla rusa. El viaje promedio de ida dura unos 25 minutos, y cerca del 6% tarda 60 minutos o más." },
        { type: 'p', text: "La lista de proyectos del FDOT en Largo nombra la Alternate US 19, la SR 686 East Bay Drive, y la SR 688 Ulmerton Road y Walsingham Road. El plan de área especial de la ciudad se centra en el cruce de la US 19 y Roosevelt Boulevard / East Bay Drive. Son vías de Largo. No son el puente Howard Frankland, y no son Clearwater Beach. El plan integral dice que los límites van de Tampa Bay al Golfo, con más de 3.5 millas de costa. Un carro del lado de la bahía en Largo no es un carro en Clearwater Beach, y no es un carro en St. Petersburg." },
        { type: 'p', text: "No tenemos oficina en Largo. El ayuntamiento está ahora en 440 West Bay Drive. Sin tráfico pesado desde Florida City son unas 300 millas y unas 5 horas y 40 minutos. El expediente va por teléfono, WhatsApp, texto y correo." }
      ],
      checklistTitle: "Lo que revisamos en las pólizas de auto de Largo",
      checklist: [
        "**Responsabilidad por lesiones (BI).** La US 19, Ulmerton Road y East Bay Drive son las vías locales de más tráfico.",
        "**Conductor sin seguro (UM) con los mismos límites que la BI.**",
        "**La dirección del garaje.** Largo no es Clearwater y no es St. Petersburg.",
        "**Cobertura integral** para marejada y lluvia. Los sensores de Helene en las islas barrera no son una profundidad para una entrada de Largo. La tabla de Milton lista 16.88 pulgadas en Largo McKay Creek.",
        "**Un deducible de choque que pueda pagar.**",
        "**Pagos médicos** además del PIP.",
        "**Todos los conductores con licencia de la casa.**",
        "**GAP solo como un anexo de su póliza de auto.**",
        "**Uso de trabajo** en el corredor de la US 19."
      ],
      body: [
        { type: 'h2', text: "El mínimo del estado es el mismo en Largo que en las ciudades de playa" },
        { type: 'p', text: "Todo carro registrado necesita $10,000 de Protección contra Lesiones Personales (PIP) y $10,000 de Responsabilidad por Daños a la Propiedad (PDL), sin interrupciones. El PIP es cobertura sin culpa para sus propias lesiones: 80% de los gastos médicos razonables y 60% del ingreso perdido. Por lo general también cubre a usted y a los familiares que viven con usted si un carro los atropella caminando o en bicicleta. La primera atención tiene que empezar dentro de 14 días, y por encima de $2,500 normalmente hace falta que un médico determine una condición de emergencia. Los proyectos para eliminar el PIP murieron en comité en marzo de 2026, así que el sistema sigue igual. Lo que la ley no exige a la mayoría es la responsabilidad por lesiones corporales. El Insurance Research Council estimó que en 2023 cerca del 20.6% de los conductores de Florida no tenía seguro, más o menos uno de cada cinco. Si ese conductor le lesiona, lo que responde por encima del PIP es la cobertura de conductor sin seguro (UM). La aseguradora debe ofrecerla con los límites de su BI. Solo se puede bajar o rechazar por escrito. Sin BI, normalmente no se puede comprar UM. Desde el 24 de marzo de 2023, la regla de negligencia comparativa modificada impide cobrar cuando a usted lo encuentran responsable en más del 50% de sus propias lesiones, y la mayoría de las demandas por negligencia tienen ahora un plazo de dos años en vez de cuatro. Después de un choque con heridos, una muerte o daños aparentes de al menos $2,000, Florida exige reportarlo a la policía, al alguacil o a la Patrulla de Carreteras." },
        { type: 'h2', text: "Los medidores de Helene están cerca. No son la profundidad de Largo." },
        { type: 'p', text: "Largo no está en la High-Velocity Hurricane Zone. El huracán Helene, el 26 de septiembre de 2024, produjo de 5 a 7 pies de inundación desde el río Anclote hasta Longboat Key y dentro de Tampa Bay, en el análisis del centro de huracanes. El medidor de Clearwater Beach mostró 6.67 pies de inundación, y el de St. Petersburg mostró 6.31. Esos medidores no están en Largo. El plan de la ciudad dice que Largo tiene costa en Tampa Bay y del lado del Golfo, así que el agua de la bahía es un hecho de Largo. Las cifras de los medidores de las ciudades vecinas, no. La tabla de lluvia de Milton lista 16.88 pulgadas en Largo McKay Creek y una ráfaga de 57 nudos en la estación 41 de bomberos de Largo. La lluvia y el viento no son las profundidades de marejada de Helene. Un visitante que sigue siendo no residente puede manejar con una licencia vigente del país donde vive, llevándola consigo. El Permiso Internacional de Conducir es una traducción, no una licencia por sí solo. Se le considera residente de Florida, y entonces tiene 30 días para sacar la licencia del estado, si acepta un empleo aquí, inscribe a un hijo en la escuela pública, se registra para votar, pide la exención homestead o vive aquí más de seis meses seguidos. La lista de exención de la Clase E en el manual oficial es Canadá, Francia, Taiwán y Corea del Sur, con una exención más estrecha para Alemania. Una licencia de un país que no está en esa lista significa el examen de conocimientos y el examen práctico. El FLHSMV da el examen de conocimientos solo en inglés. Para titular y registrar un carro también necesita una póliza de Florida. Un historial de crédito corto en Estados Unidos es suscripción. No borra el requisito del seguro y no produce una promesa. M&K Agency es una agencia familiar con un equipo de 12 personas y más de 5,000 clientes en toda Florida. Envíenos su póliza y la revisamos." }
      ],
      officeTitle: "Largo, desde Florida City",
      office: [
        { type: 'p', text: "Nuestra única oficina está en **33550 S Dixie Hwy, Suite 102, Florida City, FL 33034**. No tenemos oficina en Largo. El ayuntamiento, 440 West Bay Drive, queda a unas 300 millas y unas 5 horas y 40 minutos sin tráfico pesado. La visita a Florida City es con cita." },
        { type: 'p', text: "Horario: lunes a viernes de 9 a 6, sábados con cita. Llame al (305) 859-3953 o escriba por WhatsApp al (971) 998-7313. Si la solicitud llega en horario de oficina, un agente devuelve la llamada en menos de una hora." }
      ],
      faqTitle: "Seguro de auto en Largo: preguntas",
      faq: [
        { q: "¿Tienen oficina en Largo?", a: "No. La única oficina está en Florida City, a unas 300 millas y unas 5 horas y 40 minutos del ayuntamiento sin tráfico pesado. El trabajo es por teléfono, WhatsApp, texto y correo." },
        { q: "¿Es la misma página que Clearwater o St. Petersburg?", a: "No. Esas ciudades tienen sus propias páginas. Largo queda entre las dos, con la US 19, Ulmerton Road y East Bay Drive, y con su propia costa." },
        { q: "¿El medidor de Clearwater Beach aplica a un carro en Largo?", a: "No. Ese medidor es el lado barrera de Clearwater. El análisis de Helene en la bahía es un hecho regional. No es una profundidad para una entrada de Largo." },
        { q: "¿Es obligatoria la cobertura de conductor sin seguro?", a: "No. Se ofrece con la responsabilidad por lesiones y solo se rechaza por escrito." },
        { q: "¿Puedo asegurar un carro con licencia extranjera?", a: "Puede ser. Un residente de Florida tiene 30 días para sacar la licencia del estado y necesita una póliza de Florida. No prometemos una aprobación." }
      ],
      sources: sources("es", [...SRC]),
    },
    ru: {
      metaTitle: "Страховка автомобиля Largo, FL | M&K Agency",
      metaDesc: "Страховка автомобиля в Largo: US 19, Ulmerton Road, East Bay Drive и нагон Helene. Удалённо из Florida City.",
      breadcrumb: "Largo",
      kicker: "Автостраховка · Largo, FL",
      h1a: "Страховка автомобиля в Largo —",
      h1b: "между Clearwater и St. Petersburg, и это не страница ни одного из них.",
      sub: "Более старый город с большой долей мобильных домов и около 5 часов 40 минут от нашего офиса. Пришлите полис.",
      serviceType: "Автострахование",
      intro: [
        { type: 'h2', text: "Третий город Pinellas, со своими дорогами и своим берегом" },
        { type: 'p', text: "По оценке Census за 2020–2024 годы в Largo около 82 600 жителей. Около 28% старше 65 лет. Около 13% родились за пределами США. Славянская строка — около 1 400 человек, около 1,8%. Строка округа Pinellas — около 16 200. Доля Largo близка к доле округа и не равна счёту St. Petersburg или Clearwater. Мы работаем с русскоязычными клиентами. Мы не называем Largo русскоязычным городом. Дорога на работу в среднем около 25 минут, и около 6% тратят 60 минут и больше." },
        { type: 'p', text: "В списке проектов FDOT по Largo названы Alternate US 19, SR 686 East Bay Drive и SR 688 Ulmerton Road и Walsingham Road. План особой зоны города стоит на пересечении US 19 и Roosevelt Boulevard / East Bay Drive. Это дороги Largo. Это не мост Howard Frankland и не Clearwater Beach. Комплексный план пишет, что границы города идут от Tampa Bay до залива, больше 3,5 мили берега. Машина на стороне залива в Largo — не машина на Clearwater Beach и не машина в St. Petersburg." },
        { type: 'p', text: "Офиса в Largo у нас нет. Мэрия теперь по адресу 440 West Bay Drive. Без плотного трафика от Florida City около 300 миль и около 5 часов 40 минут. Дело идёт по телефону, в WhatsApp, по SMS и почте." }
      ],
      checklistTitle: "Что мы проверяем у водителей Largo",
      checklist: [
        "**Bodily injury liability (BI).** US 19, Ulmerton Road и East Bay Drive — местные дороги с большим потоком.",
        "**UM с теми же лимитами, что и BI.**",
        "**Адрес гаража.** Largo — не Clearwater и не St. Petersburg.",
        "**Comprehensive** на нагон и дождь. Датчики Helene на барьерных островах — не глубина для двора в Largo. В таблице Milton у Largo McKay Creek 16,88 дюйма.",
        "**Франшиза collision, которую вы можете заплатить.**",
        "**Medical payments** сверху PIP.",
        "**Каждый водитель в доме с правами.**",
        "**GAP только как дополнение к автополису.**",
        "**Работа за рулём** на коридоре US 19."
      ],
      body: [
        { type: 'h2', text: "Минимум штата в Largo тот же, что в пляжных городах" },
        { type: 'p', text: "Каждой зарегистрированной машине нужны $10 000 Personal Injury Protection (PIP) и $10 000 Property Damage Liability (PDL), без перерыва. PIP — это не ОСАГО. ОСАГО устроено как ответственность перед другими людьми. PIP во Флориде платит за ваши собственные травмы, независимо от вины: 80% разумных медицинских счетов и 60% потерянного дохода. Обычно он также покрывает вас и родственников, которые живут с вами, если машину собьёт пешехода или велосипедиста. Первое лечение нужно начать в течение 14 дней, а выплаты сверх $2 500, как правило, требуют, чтобы врач установил emergency medical condition. Законопроекты об отмене PIP не прошли комитет в марте 2026 года, поэтому порядок пока прежний. Чего закон не требует от большинства водителей — это bodily injury liability, ответственность за вред здоровью другого человека. Это ближе к той части, которую в ОСАГО ждут как обязательную, а во Флориде для большинства она не обязательна. Insurance Research Council оценил, что в 2023 году около 20,6% водителей Флориды были без страховки, примерно каждый пятый. Если такой водитель причинил вам вред, выше PIP отвечает UM, uninsured motorist. Страховая обязана предложить UM с лимитами вашей BI. Снизить или отказаться можно только письменно. Без BI UM, как правило, не купить. КАСКО ближе к паре comprehensive и collision: своя машина, стихия, угон, удар. Comprehensive, если он уже был на полисе, платит за воду и обломки. Collision воду не заменяет. С 24 марта 2023 года модифицированная сравнительная вина закрывает взыскание, если ваша вина в собственных травмах больше 50%, и срок большинства исков о небрежности теперь два года, а не четыре. После ДТП с пострадавшими, гибелью или видимым ущербом от $2 000 Флорида требует сообщить в полицию, шерифу или дорожному патрулю." },
        { type: 'h2', text: "Датчики Helene рядом. Это не глубина Largo." },
        { type: 'p', text: "Largo не входит в High-Velocity Hurricane Zone. Ураган Helene 26 сентября 2024 года дал затопление 5–7 футов от реки Anclote до Longboat Key и внутри Tampa Bay, по анализу центра ураганов. Датчик Clearwater Beach показал 6,67 фута затопления, датчик St. Petersburg — 6,31. Эти датчики не в Largo. План города пишет, что у Largo есть берег на Tampa Bay и со стороны залива, поэтому вода залива — факт Largo. Цифры датчиков соседних городов — нет. В таблице осадков Milton у Largo McKay Creek 16,88 дюйма, а порыв 57 узлов — на станции Largo Fire Rescue 41. Дождь и ветер — не глубины нагона Helene. Гость, который ещё не резидент, может ездить с действующими правами страны, где он живёт, если права при нём. International Driving Permit — перевод прав, а не права сами по себе. Резидентом Флориды вас считают, и тогда на права штата есть 30 дней, если вы выходите здесь на работу, отдаёте ребёнка в государственную школу, регистрируетесь для голосования, подаёте на homestead exemption или живёте здесь больше шести месяцев подряд. В официальном справочнике список Class E, где экзамены могут снять, — Канада, Франция, Тайвань и Южная Корея, плюс более узкое послабление для Германии. Права страны, которой в этом списке нет, означают и теоретический экзамен, и экзамен по вождению. Теорию FLHSMV принимает только на английском. Чтобы поставить машину на учёт, нужен полис Флориды. Короткая кредитная история в США — вопрос андеррайтинга. Она не отменяет страховку и не даёт обещания. M&K Agency — семейное агентство: в команде 12 человек и больше 5 000 клиентов по всей Флориде. Пришлите нам свой полис — мы проверим покрытие." }
      ],
      officeTitle: "Largo обслуживаем из Florida City",
      office: [
        { type: 'p', text: "Наш единственный офис — **33550 S Dixie Hwy, Suite 102, Florida City, FL 33034**. Офиса в Largo нет. До мэрии, 440 West Bay Drive, без плотного трафика около 300 миль и около 5 часов 40 минут. Визит во Florida City — по записи." },
        { type: 'p', text: "Часы: понедельник–пятница с 9 до 6, суббота по записи. Телефон (305) 859-3953, WhatsApp (971) 998-7313. В рабочее время агент перезванивает в течение часа." }
      ],
      faqTitle: "Страховка автомобиля в Largo: вопросы",
      faq: [
        { q: "У вас есть офис в Largo?", a: "Нет. Единственный офис во Florida City, около 300 миль и около 5 часов 40 минут от мэрии без плотного трафика. Работа — по телефону, в WhatsApp, по SMS и почте." },
        { q: "Это та же страница, что Clearwater или St. Petersburg?", a: "Нет. У тех городов свои страницы. Largo стоит между ними, с US 19, Ulmerton Road и East Bay Drive и со своим берегом." },
        { q: "Датчик Clearwater Beach относится к машине в Largo?", a: "Нет. Этот датчик — барьерная сторона Clearwater. Анализ Helene по заливу — региональный факт. Это не глубина для двора в Largo." },
        { q: "UM обязательна?", a: "Нет. Её предлагают вместе с BI, и отказ только письменный." },
        { q: "Можно застраховать машину с иностранными правами?", a: "Иногда можно. Резиденту Флориды на права штата есть 30 дней, и нужен полис Флориды. Одобрение мы не обещаем." }
      ],
      sources: sources("ru", [...SRC]),
    },
  },
};
