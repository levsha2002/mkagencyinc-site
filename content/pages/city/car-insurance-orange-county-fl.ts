import type { CityPage } from './types';
import { sources } from './sources';

// /car-insurance-orange-county-fl. Facts checked 2026-12-30.
// ACS county pop 1,471,937; Slavic 6,767; Spanish 364,351. Orlando linked. Not HVHZ.
// OSRM only to Orlando City Hall: 266.2 mi / 296.9 min.
const SRC = ['flhsmv', 'pip', 'pip2026', 'um', 'iiiUm', 'hb837', 'crashReport', 'acsOrange', 'acsOrlando', 'nhcCharley', 'nhcIan', 'nhcMilton', 'cfx408', 'cfx417', 'fbcHvhz', 'femaCis', 'flhsmvNew', 'flhsmvHandbook', 'flhsmvVisit'] as const;

export const CAR_ORANGE: CityPage = {
  path: "/car-insurance-orange-county-fl",
  line: "auto",
  kind: "county",
  area: "orange",
  heroImage: "legacy-sunset-highway",
  published: '2026-12-30',
  modified: '2026-12-30',
  served: [
    { name: "Orlando", path: "/car-insurance-orlando-fl" },
    { name: "Winter Park" },
    { name: "Apopka" },
    { name: "Ocoee" },
    { name: "Winter Garden" },
    { name: "Maitland" },
    { name: "Windermere" },
    { name: "Oakland" },
  ],
  areaServed: [
    { '@type': "AdministrativeArea", name: "Orange County, FL" },
  ],
  copy: {
    en: {
      metaTitle: "Car Insurance in Orange County, FL | M&K Agency",
      metaDesc: "Car insurance in Orange County: Orlando has its own page. I-4, SR 408, Charley wind and Ian rain. Remote service from Florida City.",
      breadcrumb: "Orange County",
      kicker: "Auto insurance · Orange County",
      h1a: "Car insurance in Orange County,",
      h1b: "served remotely from Florida City.",
      sub: "Orlando has its own page. The other cities do not, yet. Send the policy. English, Spanish or Russian.",
      serviceType: "Auto insurance",
      intro: [
        { type: 'h2', text: "One large city, and a county that is not only that city" },
        { type: 'p', text: "Orange County had about 1.47 million residents in the 2020–2024 Census estimates. About 13% are 65 or older. About 24% were born outside the United States. The Slavic-language line is about 6,800 people, under 1%. About 26% of the county age group speak Spanish at home. Orlando’s Slavic line is about 1,900. The county line is larger than the city line. Neither line is Russian alone. We work with Russian-speaking clients and with Spanish-speaking clients." },
        { type: 'p', text: "The average county commute is about 28 minutes, and about 7% of workers travel 60 minutes or more. I-4, SR 408 and SR 417 carry the Orlando trips. Florida’s Turnpike runs through the west of the county. A car garaged in Winter Park is not a car garaged in Orlando. Winter Park is a separate flood community, and its status-book map date is still September 25, 2009." },
        { type: 'p', text: "We serve the county remotely. We do not have an office in Orange County. Orlando City Hall is about 266 miles and about 5 hours from Florida City in light traffic. We have not published a separate time for Winter Park, Apopka or the other cities." }
      ],
      checklistTitle: "Coverage gaps we check for Orange County drivers",
      checklist: [
        "**Bodily injury liability.** I-4 and the expressways are high-speed roads.",
        "**Uninsured motorist coverage at the same limits as BI.**",
        "**The garaging address.** Orlando is not Winter Park, and Winter Park is not Apopka.",
        "**Comprehensive** for rain and wind. Ian flooded Orange County streets. Collision does not pay for rising water.",
        "**A collision deductible you can pay.**",
        "**Medical payments** on top of PIP.",
        "**Every licensed driver in the household.**",
        "**Work use and visitor traffic** on the same roads."
      ],
      body: [
        { type: 'h2', text: "The Florida minimum is the same in Orlando and in Winter Garden" },
        { type: 'p', text: "Every registered car needs $10,000 of Personal Injury Protection (PIP) and $10,000 of Property Damage Liability (PDL), kept in force with no lapse. PIP is no-fault coverage for your own injuries: 80% of reasonable medical bills and 60% of lost income. It generally also covers you and relatives who live with you if a car hits you while you are walking or cycling. Initial treatment has to start within 14 days, and benefits above $2,500 generally require a physician to find an emergency medical condition. Bills to repeal PIP died in committee in March 2026, so the system is unchanged for now. What the law does not require of most drivers is bodily injury liability. The Insurance Research Council estimated that about 20.6% of Florida drivers were uninsured in 2023, about one in five. When that driver hurts you, uninsured motorist coverage (UM) is what responds above PIP. Insurers must offer UM at your BI limits. You can lower it or reject it only in writing. Without BI you generally cannot buy UM. Since March 24, 2023, Florida’s modified comparative negligence rule has barred recovery when you are found more than 50% at fault for your own injuries, and most negligence lawsuits now have a two-year deadline instead of four. After a crash with injuries, a death, or apparent damage of at least $2,000, Florida requires a report to the police, the sheriff or the Florida Highway Patrol." },
        { type: 'h2', text: "Charley crossed the county. Ian and Milton flooded it." },
        { type: 'p', text: "Orange County is not in the High-Velocity Hurricane Zone. Charley’s center passed near Orlando on August 14, 2004, and the airport table lists 69 kt sustained and a 91 kt gust at Orlando International Airport. Ian’s report names Orange County among the counties hit by 10 to 20 inches of rain and by floods on the Little Wekiva and Shingle Creek. Milton’s table lists 14.83 inches at Orlando West. Orlando has its own car page. Winter Park, Apopka, Ocoee, Winter Garden, Maitland, Windermere and Oakland are listed on this hub without a page. M&K Agency is a family-owned agency with a team of 12 and more than 5,000 clients across Florida. Send us your policy and we’ll check your coverage." }
      ],
      officeTitle: "Orange County, served from Florida City",
      office: [
        { type: 'p', text: "Our only office is at **33550 S Dixie Hwy, Suite 102, Florida City, FL 33034**. We do not have an office in Orange County. The Orlando drive is about 266 miles and about 5 hours in light traffic. Quotes, changes and claims are by phone, WhatsApp, text and email. A visit is by appointment." },
        { type: 'p', text: "Hours are Monday to Friday, 9 to 6, and Saturday by appointment. Call (305) 859-3953 or WhatsApp (971) 998-7313. During business hours an agent calls back within an hour." }
      ],
      faqTitle: "Car insurance in Orange County: common questions",
      faq: [
        { q: "Which place has its own page?", a: "Orlando has a car page and a homeowners page. The other cities on this hub are listed without a page. The garaging address should still be the city where the car sleeps." },
        { q: "Do you have an office in Orange County?", a: "No. The only office is in Florida City. Orlando City Hall is about 5 hours away in light traffic." },
        { q: "Is the county in the High-Velocity Hurricane Zone?", a: "No. Only Miami-Dade and Broward are. Charley still brought hurricane wind to Orlando." },
        { q: "Is UM required?", a: "No. It is offered with BI and can be rejected only in writing." },
        { q: "Can you work remotely?", a: "Yes. Send the policy by WhatsApp or email. We do not promise a placement." }
      ],
      sources: sources("en", [...SRC]),
    },
    es: {
      metaTitle: "Seguro de Auto en el condado Orange | M&K Agency",
      metaDesc: "Seguro de auto en el condado de Orange: Orlando tiene su página. La I-4, la SR 408, el viento de Charley y la lluvia de Ian. Desde Florida City.",
      breadcrumb: "Condado Orange",
      kicker: "Seguro de auto · Condado Orange",
      h1a: "Seguro de auto en el condado de Orange,",
      h1b: "atendido a distancia desde Florida City.",
      sub: "Orlando tiene su propia página. Las otras ciudades, todavía no. Envíe la póliza. En español, inglés o ruso.",
      serviceType: "Seguro de auto",
      intro: [
        { type: 'h2', text: "Una ciudad grande, y un condado que no es solo esa ciudad" },
        { type: 'p', text: "El condado de Orange tenía unos 1.47 millones de residentes en las estimaciones del Censo de 2020–2024. Cerca del 13% tiene 65 años o más. Cerca del 24% nació fuera de Estados Unidos. La línea eslava es de unas 6,800 personas, menos del 1%. Cerca del 26% habla español en casa. La línea eslava de Orlando es de unas 1,900. La del condado es mayor. Ninguna es solo ruso. Trabajamos con clientes de habla rusa y de habla hispana." },
        { type: 'p', text: "El viaje promedio del condado dura unos 28 minutos, y cerca del 7% tarda 60 minutos o más. La I-4, la SR 408 y la SR 417 llevan los viajes de Orlando. El Turnpike cruza el oeste del condado. Un carro en Winter Park no es un carro en Orlando. Winter Park es otra comunidad de inundación, y su fecha de mapa en el libro sigue siendo el 25 de septiembre de 2009." },
        { type: 'p', text: "Atendemos el condado a distancia. No tenemos oficina en el condado de Orange. El ayuntamiento de Orlando queda a unas 266 millas y unas 5 horas sin tráfico pesado. No publicamos un tiempo distinto para Winter Park, Apopka o las otras ciudades." }
      ],
      checklistTitle: "Lo que revisamos en las pólizas de auto del condado de Orange",
      checklist: [
        "**Responsabilidad por lesiones (BI).** La I-4 y las autopistas son vías rápidas.",
        "**Conductor sin seguro (UM) con los mismos límites que la BI.**",
        "**La dirección del garaje.** Orlando no es Winter Park, y Winter Park no es Apopka.",
        "**Cobertura integral** para lluvia y viento. Ian inundó calles del condado. El choque no paga el agua que sube.",
        "**Un deducible de choque que pueda pagar.**",
        "**Pagos médicos** además del PIP.",
        "**Todos los conductores con licencia de la casa.**",
        "**Uso de trabajo y tráfico de visitantes** en las mismas vías."
      ],
      body: [
        { type: 'h2', text: "El mínimo de Florida es el mismo en Orlando y en Winter Garden" },
        { type: 'p', text: "Todo carro registrado necesita $10,000 de Protección contra Lesiones Personales (PIP) y $10,000 de Responsabilidad por Daños a la Propiedad (PDL), sin interrupciones. El PIP es cobertura sin culpa para sus propias lesiones: 80% de los gastos médicos razonables y 60% del ingreso perdido. Por lo general también cubre a usted y a los familiares que viven con usted si un carro los atropella caminando o en bicicleta. La primera atención tiene que empezar dentro de 14 días, y por encima de $2,500 normalmente hace falta que un médico determine una condición de emergencia. Los proyectos para eliminar el PIP murieron en comité en marzo de 2026, así que el sistema sigue igual. Lo que la ley no exige a la mayoría es la responsabilidad por lesiones corporales. El Insurance Research Council estimó que en 2023 cerca del 20.6% de los conductores de Florida no tenía seguro, más o menos uno de cada cinco. Si ese conductor le lesiona, lo que responde por encima del PIP es la cobertura de conductor sin seguro (UM). La aseguradora debe ofrecerla con los límites de su BI. Solo se puede bajar o rechazar por escrito. Sin BI, normalmente no se puede comprar UM. Desde el 24 de marzo de 2023, la regla de negligencia comparativa modificada impide cobrar cuando a usted lo encuentran responsable en más del 50% de sus propias lesiones, y la mayoría de las demandas por negligencia tienen ahora un plazo de dos años en vez de cuatro. Después de un choque con heridos, una muerte o daños aparentes de al menos $2,000, Florida exige reportarlo a la policía, al alguacil o a la Patrulla de Carreteras." },
        { type: 'h2', text: "Charley cruzó el condado. Ian y Milton lo inundaron." },
        { type: 'p', text: "El condado de Orange no está en la High-Velocity Hurricane Zone. El centro de Charley pasó cerca de Orlando el 14 de agosto de 2004, y la tabla del aeropuerto lista 69 nudos sostenidos y una ráfaga de 91 en el aeropuerto internacional. El informe de Ian nombra al condado de Orange entre los afectados por 10 a 20 pulgadas de lluvia y por inundaciones en el Little Wekiva y Shingle Creek. La tabla de Milton lista 14.83 pulgadas en Orlando West. Orlando tiene su propia página de auto. Winter Park, Apopka, Ocoee, Winter Garden, Maitland, Windermere y Oakland figuran en este hub sin página. M&K Agency es una agencia familiar con un equipo de 12 personas y más de 5,000 clientes en toda Florida. Envíenos su póliza y la revisamos." }
      ],
      officeTitle: "Condado Orange, desde Florida City",
      office: [
        { type: 'p', text: "Nuestra única oficina está en **33550 S Dixie Hwy, Suite 102, Florida City, FL 33034**. No tenemos oficina en el condado de Orange. El viaje a Orlando es de unas 266 millas y unas 5 horas sin tráfico pesado. Cotizaciones, cambios y reclamos van por teléfono, WhatsApp, texto y correo. La visita es con cita." },
        { type: 'p', text: "Horario: lunes a viernes de 9 a 6, sábados con cita. Llame al (305) 859-3953 o escriba por WhatsApp al (971) 998-7313. Si la solicitud llega en horario de oficina, un agente devuelve la llamada en menos de una hora." }
      ],
      faqTitle: "Seguro de auto en el condado de Orange: preguntas",
      faq: [
        { q: "¿Qué lugar tiene su propia página?", a: "Orlando tiene página de auto y de casa. Las otras ciudades de este hub figuran sin página. La dirección del garaje igual debe ser la ciudad donde duerme el carro." },
        { q: "¿Tienen oficina en el condado de Orange?", a: "No. La única oficina está en Florida City. El ayuntamiento de Orlando queda a unas 5 horas sin tráfico pesado." },
        { q: "¿El condado está en la High-Velocity Hurricane Zone?", a: "No. Solo Miami-Dade y Broward. Charley igual trajo viento de huracán a Orlando." },
        { q: "¿Es obligatoria la UM?", a: "No. Se ofrece con la BI y solo se rechaza por escrito." },
        { q: "¿Pueden trabajar a distancia?", a: "Sí. Envíe la póliza por WhatsApp o correo. No prometemos una colocación." }
      ],
      sources: sources("es", [...SRC]),
    },
    ru: {
      metaTitle: "Страховка автомобиля Orange County, FL | M&K Agency",
      metaDesc: "Страховка автомобиля в округе Orange: у Orlando своя страница. I-4, SR 408, ветер Charley и дождь Ian. Удалённо из Florida City.",
      breadcrumb: "Округ Orange",
      kicker: "Автостраховка · округ Orange",
      h1a: "Страховка автомобиля в округе Orange —",
      h1b: "удалённо из Florida City.",
      sub: "У Orlando своя страница. У других городов пока нет. Пришлите полис. По-русски, по-английски или по-испански.",
      serviceType: "Автострахование",
      intro: [
        { type: 'h2', text: "Один большой город и округ, который этим городом не исчерпывается" },
        { type: 'p', text: "По оценке Census за 2020–2024 годы в округе Orange около 1,47 миллиона жителей. Около 13% старше 65 лет. Около 24% родились за пределами США. Славянская строка — около 6 800 человек, меньше 1%. Около 26% говорят дома по-испански. Славянская строка Orlando — около 1 900. Строка округа больше. Ни одна не равна «только русским». Мы работаем с русскоязычными и испаноязычными клиентами." },
        { type: 'p', text: "Средняя дорога на работу по округу около 28 минут, и около 7% тратят 60 минут и больше. I-4, SR 408 и SR 417 несут поездки Orlando. Florida’s Turnpike идёт по западу округа. Машина в Winter Park — не машина в Orlando. Winter Park — отдельное сообщество по наводнению, и дата карты в книге по-прежнему 25 сентября 2009 года." },
        { type: 'p', text: "Округ мы ведём удалённо. Офиса в округе Orange нет. До мэрии Orlando около 266 миль и около 5 часов без плотного трафика. Отдельное время для Winter Park, Apopka и других городов мы не публикуем." }
      ],
      checklistTitle: "Что мы проверяем у водителей округа Orange",
      checklist: [
        "**Bodily injury liability (BI).** I-4 и скоростные дороги — быстрые.",
        "**UM с теми же лимитами, что и BI.**",
        "**Адрес гаража.** Orlando — не Winter Park, а Winter Park — не Apopka.",
        "**Comprehensive** на дождь и ветер. Ian затопил улицы округа. Collision подъём воды не оплачивает.",
        "**Франшиза collision, которую вы можете заплатить.**",
        "**Medical payments** сверху PIP.",
        "**Каждый водитель в доме с правами.**",
        "**Работа за рулём и туристический поток** на тех же дорогах."
      ],
      body: [
        { type: 'h2', text: "Минимум Флориды в Orlando и в Winter Garden один" },
        { type: 'p', text: "Каждой зарегистрированной машине нужны $10 000 Personal Injury Protection (PIP) и $10 000 Property Damage Liability (PDL), без перерыва. PIP — это не ОСАГО. ОСАГО устроено как ответственность перед другими людьми. PIP во Флориде платит за ваши собственные травмы, независимо от вины: 80% разумных медицинских счетов и 60% потерянного дохода. Обычно он также покрывает вас и родственников, которые живут с вами, если машину собьёт пешехода или велосипедиста. Первое лечение нужно начать в течение 14 дней, а выплаты сверх $2 500, как правило, требуют, чтобы врач установил emergency medical condition. Законопроекты об отмене PIP не прошли комитет в марте 2026 года, поэтому порядок пока прежний. Чего закон не требует от большинства водителей — это bodily injury liability, ответственность за вред здоровью другого человека. Это ближе к той части, которую в ОСАГО ждут как обязательную, а во Флориде для большинства она не обязательна. Insurance Research Council оценил, что в 2023 году около 20,6% водителей Флориды были без страховки, примерно каждый пятый. Если такой водитель причинил вам вред, выше PIP отвечает UM, uninsured motorist. Страховая обязана предложить UM с лимитами вашей BI. Снизить или отказаться можно только письменно. Без BI UM, как правило, не купить. КАСКО ближе к паре comprehensive и collision: своя машина, стихия, угон, удар. Comprehensive, если он уже был на полисе, платит за воду и обломки. Collision воду не заменяет. С 24 марта 2023 года модифицированная сравнительная вина закрывает взыскание, если ваша вина в собственных травмах больше 50%, и срок большинства исков о небрежности теперь два года, а не четыре. После ДТП с пострадавшими, гибелью или видимым ущербом от $2 000 Флорида требует сообщить в полицию, шерифу или дорожному патрулю." },
        { type: 'h2', text: "Charley пересёк округ. Ian и Milton его затопили." },
        { type: 'p', text: "Округ Orange не входит в High-Velocity Hurricane Zone. Центр Charley прошёл у Orlando 14 августа 2004 года, и в таблице аэропорта 69 узлов устойчивого ветра и порыв 91. Отчёт Ian называет округ Orange среди округов с 10–20 дюймами дождя и паводками на Little Wekiva и Shingle Creek. В таблице Milton у Orlando West 14,83 дюйма. У Orlando есть своя страница авто. Winter Park, Apopka, Ocoee, Winter Garden, Maitland, Windermere и Oakland перечислены на этом хабе без страницы. M&K Agency — семейное агентство: в команде 12 человек и больше 5 000 клиентов по всей Флориде. Пришлите нам свой полис — мы проверим покрытие." }
      ],
      officeTitle: "Округ Orange обслуживаем из Florida City",
      office: [
        { type: 'p', text: "Наш единственный офис — **33550 S Dixie Hwy, Suite 102, Florida City, FL 33034**. Офиса в округе Orange нет. До Orlando около 266 миль и около 5 часов без плотного трафика. Расчёты, изменения и клеймы — по телефону, в WhatsApp, по SMS и почте. Визит — по записи." },
        { type: 'p', text: "Часы: понедельник–пятница с 9 до 6, суббота по записи. Телефон (305) 859-3953, WhatsApp (971) 998-7313. В рабочее время агент перезванивает в течение часа." }
      ],
      faqTitle: "Страховка автомобиля в округе Orange: вопросы",
      faq: [
        { q: "У какого места есть своя страница?", a: "У Orlando есть страница авто и страница дома. Другие города этого хаба перечислены без страницы. Адрес гаража всё равно должен быть городом, где машина ночует." },
        { q: "У вас есть офис в округе Orange?", a: "Нет. Единственный офис во Florida City. До мэрии Orlando около 5 часов без плотного трафика." },
        { q: "Округ входит в High-Velocity Hurricane Zone?", a: "Нет. В неё входят только Miami-Dade и Broward. Charley всё равно принёс ураганный ветер в Orlando." },
        { q: "UM обязательна?", a: "Нет. Её предлагают вместе с BI, и отказ только письменный." },
        { q: "Можно работать удалённо?", a: "Да. Пришлите полис в WhatsApp или на почту. Размещение мы не обещаем." }
      ],
      sources: sources("ru", [...SRC]),
    },
  },
};
