import type { CityPage } from './types';
import { sources } from './sources';

// /car-insurance-lee-county-fl. Facts checked 2026-12-30.
// County pop 817,666; Slavic 3,881. Cape Coral linked. Ian ranges differ by community. Not HVHZ.
const SRC = ['flhsmv', 'pip', 'pip2026', 'um', 'iiiUm', 'hb837', 'crashReport', 'acsLee', 'acsCapeCoral', 'nhcIan', 'leeBridges', 'fbcHvhz', 'flhsmvNew', 'flhsmvHandbook', 'flhsmvVisit'] as const;

export const CAR_LEE: CityPage = {
  path: "/car-insurance-lee-county-fl",
  line: "auto",
  kind: "county",
  area: "lee",
  heroImage: "auto-12",
  published: '2026-12-30',
  modified: '2026-12-30',
  served: [
    { name: "Cape Coral", path: "/car-insurance-cape-coral-fl" },
    { name: "Fort Myers" },
    { name: "Bonita Springs" },
    { name: "Sanibel" },
    { name: "Fort Myers Beach" },
    { name: "Estero" },
  ],
  areaServed: [
    { '@type': "AdministrativeArea", name: "Lee County, FL" },
  ],
  copy: {
    en: {
      metaTitle: "Car Insurance in Lee County, FL | M&K Agency",
      metaDesc: "Car insurance in Lee County: Cape Coral has its own page. Ian surge and the Caloosahatchee bridges. Remote service from Florida City.",
      breadcrumb: "Lee County",
      kicker: "Auto insurance · Lee County",
      h1a: "Car insurance in Lee County,",
      h1b: "served remotely from Florida City.",
      sub: "Cape Coral has its own page. Fort Myers and the barrier islands do not, yet. Send the policy.",
      serviceType: "Auto insurance",
      intro: [
        { type: 'h2', text: "A county Ian hit on the coast, and a city page for Cape Coral" },
        { type: 'p', text: "Lee County had about 818,000 residents in the 2020–2024 Census estimates. About 29% are 65 or older. About 19% were born outside the United States. The Slavic-language line is about 3,900 people, under 1%. About 20% speak Spanish at home. Cape Coral’s Slavic line is about 1,400. We do not invent a larger count. The average county commute is about 29 minutes, and about 10% of workers travel 60 minutes or more." },
        { type: 'p', text: "Cape Coral reaches Fort Myers on two county toll bridges, the Cape Coral Bridge and the Midpoint Memorial Bridge. A car in Cape Coral is not a car in Fort Myers, and neither is a car on Sanibel or Fort Myers Beach. Those barrier communities took the deepest surge in Ian’s report." },
        { type: 'p', text: "We serve the county remotely. Cape Coral City Hall is about 183 miles and about 3 hours 30 minutes from Florida City. We have not published a separate time for Fort Myers or the islands." }
      ],
      checklistTitle: "Coverage gaps we check for Lee County drivers",
      checklist: [
        "**Bodily injury liability.**",
        "**Uninsured motorist coverage at the same limits as BI.**",
        "**The garaging address.** Cape Coral, Fort Myers, Sanibel and Fort Myers Beach are different cities.",
        "**Comprehensive** for surge. Ian’s Cape Coral range was 6 to 9 feet. Fort Myers Beach was 10 to 15 feet.",
        "**A collision deductible you can pay.**",
        "**Medical payments** on top of PIP.",
        "**Every licensed driver in the household.**",
        "**Work use** across the river bridges."
      ],
      body: [
        { type: 'h2', text: "The Florida minimum is the same on both sides of the Caloosahatchee" },
        { type: 'p', text: "Every registered car needs $10,000 of Personal Injury Protection (PIP) and $10,000 of Property Damage Liability (PDL), kept in force with no lapse. PIP is no-fault coverage for your own injuries: 80% of reasonable medical bills and 60% of lost income. It generally also covers you and relatives who live with you if a car hits you while you are walking or cycling. Initial treatment has to start within 14 days, and benefits above $2,500 generally require a physician to find an emergency medical condition. Bills to repeal PIP died in committee in March 2026, so the system is unchanged for now. What the law does not require of most drivers is bodily injury liability. The Insurance Research Council estimated that about 20.6% of Florida drivers were uninsured in 2023, about one in five. When that driver hurts you, uninsured motorist coverage (UM) is what responds above PIP. Insurers must offer UM at your BI limits. You can lower it or reject it only in writing. Without BI you generally cannot buy UM. Since March 24, 2023, Florida’s modified comparative negligence rule has barred recovery when you are found more than 50% at fault for your own injuries, and most negligence lawsuits now have a two-year deadline instead of four. After a crash with injuries, a death, or apparent damage of at least $2,000, Florida requires a report to the police, the sheriff or the Florida Highway Patrol." },
        { type: 'h2', text: "Ian’s surge was not one depth for the whole county" },
        { type: 'p', text: "Lee County is not in the High-Velocity Hurricane Zone. Ian’s report puts 6 to 9 feet of inundation in Cape Coral and at the mouth of the river, 5 to 8 feet in Fort Myers, and 10 to 15 feet on Fort Myers Beach. The Cape Coral sensor was destroyed. Cape Coral has its own car page. Fort Myers, Bonita Springs, Sanibel, Fort Myers Beach and Estero are listed here without a page. M&K Agency is a family-owned agency with a team of 12 and more than 5,000 clients across Florida. Send us your policy and we’ll check your coverage." }
      ],
      officeTitle: "Lee County, served from Florida City",
      office: [
        { type: 'p', text: "Our only office is at **33550 S Dixie Hwy, Suite 102, Florida City, FL 33034**. We do not have an office in Lee County. The work is by phone, WhatsApp, text and email. A visit is by appointment." },
        { type: 'p', text: "Hours are Monday to Friday, 9 to 6, and Saturday by appointment. Call (305) 859-3953 or WhatsApp (971) 998-7313. During business hours an agent calls back within an hour." }
      ],
      faqTitle: "Car insurance in Lee County: common questions",
      faq: [
        { q: "Which place has its own page?", a: "Cape Coral. The other cities are listed here without a page." },
        { q: "Do you have an office in Lee County?", a: "No. Cape Coral City Hall is about 3 hours 30 minutes from Florida City in light traffic." },
        { q: "Is the county in the HVHZ?", a: "No." },
        { q: "Does the Fort Myers Beach depth apply to Cape Coral?", a: "No. The hurricane center gives those communities different ranges." },
        { q: "Can you work remotely?", a: "Yes. Send the policy by WhatsApp or email." }
      ],
      sources: sources("en", [...SRC]),
    },
    es: {
      metaTitle: "Seguro de Auto en el condado Lee, FL | M&K Agency",
      metaDesc: "Seguro de auto en el condado de Lee: Cape Coral tiene su página. Marejada de Ian y los puentes del Caloosahatchee. Desde Florida City.",
      breadcrumb: "Condado Lee",
      kicker: "Seguro de auto · Condado Lee",
      h1a: "Seguro de auto en el condado de Lee,",
      h1b: "atendido a distancia desde Florida City.",
      sub: "Cape Coral tiene su propia página. Fort Myers y las islas barrera, todavía no. Envíe la póliza.",
      serviceType: "Seguro de auto",
      intro: [
        { type: 'h2', text: "Un condado que Ian golpeó en la costa, y una página de ciudad para Cape Coral" },
        { type: 'p', text: "El condado de Lee tenía unos 818,000 residentes en las estimaciones del Censo de 2020–2024. Cerca del 29% tiene 65 años o más. Cerca del 19% nació fuera de Estados Unidos. La línea eslava es de unas 3,900 personas, menos del 1%. Cerca del 20% habla español en casa. La línea eslava de Cape Coral es de unas 1,400. No inventamos un conteo mayor. El viaje promedio del condado dura unos 29 minutos, y cerca del 10% tarda 60 minutos o más." },
        { type: 'p', text: "Cape Coral llega a Fort Myers por dos puentes de peaje del condado, el Cape Coral Bridge y el Midpoint Memorial Bridge. Un carro en Cape Coral no es un carro en Fort Myers, y ninguno de los dos es un carro en Sanibel o en Fort Myers Beach. Esas comunidades barrera recibieron la marejada más honda del informe de Ian." },
        { type: 'p', text: "Atendemos el condado a distancia. El ayuntamiento de Cape Coral queda a unas 183 millas y unas 3 horas y 30 minutos de Florida City. No publicamos un tiempo distinto para Fort Myers o las islas." }
      ],
      checklistTitle: "Lo que revisamos en las pólizas de auto del condado de Lee",
      checklist: [
        "**Responsabilidad por lesiones (BI).**",
        "**Conductor sin seguro (UM) con los mismos límites que la BI.**",
        "**La dirección del garaje.** Cape Coral, Fort Myers, Sanibel y Fort Myers Beach son ciudades distintas.",
        "**Cobertura integral** para la marejada. El rango de Ian en Cape Coral fue de 6 a 9 pies. En Fort Myers Beach fue de 10 a 15 pies.",
        "**Un deducible de choque que pueda pagar.**",
        "**Pagos médicos** además del PIP.",
        "**Todos los conductores con licencia de la casa.**",
        "**Uso de trabajo** al cruzar los puentes del río."
      ],
      body: [
        { type: 'h2', text: "El mínimo de Florida es el mismo a ambos lados del Caloosahatchee" },
        { type: 'p', text: "Todo carro registrado necesita $10,000 de Protección contra Lesiones Personales (PIP) y $10,000 de Responsabilidad por Daños a la Propiedad (PDL), sin interrupciones. El PIP es cobertura sin culpa para sus propias lesiones: 80% de los gastos médicos razonables y 60% del ingreso perdido. Por lo general también cubre a usted y a los familiares que viven con usted si un carro los atropella caminando o en bicicleta. La primera atención tiene que empezar dentro de 14 días, y por encima de $2,500 normalmente hace falta que un médico determine una condición de emergencia. Los proyectos para eliminar el PIP murieron en comité en marzo de 2026, así que el sistema sigue igual. Lo que la ley no exige a la mayoría es la responsabilidad por lesiones corporales. El Insurance Research Council estimó que en 2023 cerca del 20.6% de los conductores de Florida no tenía seguro, más o menos uno de cada cinco. Si ese conductor le lesiona, lo que responde por encima del PIP es la cobertura de conductor sin seguro (UM). La aseguradora debe ofrecerla con los límites de su BI. Solo se puede bajar o rechazar por escrito. Sin BI, normalmente no se puede comprar UM. Desde el 24 de marzo de 2023, la regla de negligencia comparativa modificada impide cobrar cuando a usted lo encuentran responsable en más del 50% de sus propias lesiones, y la mayoría de las demandas por negligencia tienen ahora un plazo de dos años en vez de cuatro. Después de un choque con heridos, una muerte o daños aparentes de al menos $2,000, Florida exige reportarlo a la policía, al alguacil o a la Patrulla de Carreteras." },
        { type: 'h2', text: "La marejada de Ian no fue una sola profundidad para todo el condado" },
        { type: 'p', text: "El condado de Lee no está en la High-Velocity Hurricane Zone. El informe de Ian pone de 6 a 9 pies de inundación en Cape Coral y en la boca del río, de 5 a 8 pies en Fort Myers, y de 10 a 15 pies en Fort Myers Beach. El sensor de Cape Coral quedó destruido. Cape Coral tiene su propia página de auto. Fort Myers, Bonita Springs, Sanibel, Fort Myers Beach y Estero figuran aquí sin página. M&K Agency es una agencia familiar con un equipo de 12 personas y más de 5,000 clientes en toda Florida. Envíenos su póliza y la revisamos." }
      ],
      officeTitle: "Condado Lee, desde Florida City",
      office: [
        { type: 'p', text: "Nuestra única oficina está en **33550 S Dixie Hwy, Suite 102, Florida City, FL 33034**. No tenemos oficina en el condado de Lee. El trabajo es por teléfono, WhatsApp, texto y correo. La visita es con cita." },
        { type: 'p', text: "Horario: lunes a viernes de 9 a 6, sábados con cita. Llame al (305) 859-3953 o escriba por WhatsApp al (971) 998-7313. Si la solicitud llega en horario de oficina, un agente devuelve la llamada en menos de una hora." }
      ],
      faqTitle: "Seguro de auto en el condado de Lee: preguntas",
      faq: [
        { q: "¿Qué lugar tiene su propia página?", a: "Cape Coral. Las otras ciudades figuran aquí sin página." },
        { q: "¿Tienen oficina en el condado de Lee?", a: "No. El ayuntamiento de Cape Coral queda a unas 3 horas y 30 minutos de Florida City sin tráfico pesado." },
        { q: "¿El condado está en la HVHZ?", a: "No." },
        { q: "¿La profundidad de Fort Myers Beach aplica a Cape Coral?", a: "No. El centro de huracanes da a esas comunidades rangos distintos." },
        { q: "¿Pueden trabajar a distancia?", a: "Sí. Envíe la póliza por WhatsApp o correo." }
      ],
      sources: sources("es", [...SRC]),
    },
    ru: {
      metaTitle: "Страховка автомобиля Lee County, FL | M&K Agency",
      metaDesc: "Страховка автомобиля в округе Lee: у Cape Coral своя страница. Нагон Ian и мосты через Caloosahatchee. Удалённо из Florida City.",
      breadcrumb: "Округ Lee",
      kicker: "Автостраховка · округ Lee",
      h1a: "Страховка автомобиля в округе Lee —",
      h1b: "удалённо из Florida City.",
      sub: "У Cape Coral своя страница. У Fort Myers и барьерных островов пока нет. Пришлите полис.",
      serviceType: "Автострахование",
      intro: [
        { type: 'h2', text: "Округ, который Ian ударил по берегу, и городская страница Cape Coral" },
        { type: 'p', text: "По оценке Census за 2020–2024 годы в округе Lee около 818 000 жителей. Около 29% старше 65 лет. Около 19% родились за пределами США. Славянская строка — около 3 900 человек, меньше 1%. Около 20% говорят дома по-испански. Славянская строка Cape Coral — около 1 400. Больший счёт мы не выдумываем. Средняя дорога на работу по округу около 29 минут, и около 10% тратят 60 минут и больше." },
        { type: 'p', text: "Cape Coral связан с Fort Myers двумя платными мостами округа: Cape Coral Bridge и Midpoint Memorial Bridge. Машина в Cape Coral — не машина в Fort Myers, и ни та ни другая не машина на Sanibel или Fort Myers Beach. Эти барьерные сообщества получили самый глубокий нагон в отчёте Ian." },
        { type: 'p', text: "Округ мы ведём удалённо. До мэрии Cape Coral около 183 миль и около 3 часов 30 минут от Florida City. Отдельное время для Fort Myers и островов мы не публикуем." }
      ],
      checklistTitle: "Что мы проверяем у водителей округа Lee",
      checklist: [
        "**Bodily injury liability (BI).**",
        "**UM с теми же лимитами, что и BI.**",
        "**Адрес гаража.** Cape Coral, Fort Myers, Sanibel и Fort Myers Beach — разные города.",
        "**Comprehensive** на нагон. Диапазон Ian в Cape Coral — 6–9 футов. На Fort Myers Beach — 10–15 футов.",
        "**Франшиза collision, которую вы можете заплатить.**",
        "**Medical payments** сверху PIP.",
        "**Каждый водитель в доме с правами.**",
        "**Работа за рулём** через мосты реки."
      ],
      body: [
        { type: 'h2', text: "Минимум Флориды по обе стороны Caloosahatchee один" },
        { type: 'p', text: "Каждой зарегистрированной машине нужны $10 000 Personal Injury Protection (PIP) и $10 000 Property Damage Liability (PDL), без перерыва. PIP — это не ОСАГО. ОСАГО устроено как ответственность перед другими людьми. PIP во Флориде платит за ваши собственные травмы, независимо от вины: 80% разумных медицинских счетов и 60% потерянного дохода. Обычно он также покрывает вас и родственников, которые живут с вами, если машину собьёт пешехода или велосипедиста. Первое лечение нужно начать в течение 14 дней, а выплаты сверх $2 500, как правило, требуют, чтобы врач установил emergency medical condition. Законопроекты об отмене PIP не прошли комитет в марте 2026 года, поэтому порядок пока прежний. Чего закон не требует от большинства водителей — это bodily injury liability, ответственность за вред здоровью другого человека. Это ближе к той части, которую в ОСАГО ждут как обязательную, а во Флориде для большинства она не обязательна. Insurance Research Council оценил, что в 2023 году около 20,6% водителей Флориды были без страховки, примерно каждый пятый. Если такой водитель причинил вам вред, выше PIP отвечает UM, uninsured motorist. Страховая обязана предложить UM с лимитами вашей BI. Снизить или отказаться можно только письменно. Без BI UM, как правило, не купить. КАСКО ближе к паре comprehensive и collision: своя машина, стихия, угон, удар. Comprehensive, если он уже был на полисе, платит за воду и обломки. Collision воду не заменяет. С 24 марта 2023 года модифицированная сравнительная вина закрывает взыскание, если ваша вина в собственных травмах больше 50%, и срок большинства исков о небрежности теперь два года, а не четыре. После ДТП с пострадавшими, гибелью или видимым ущербом от $2 000 Флорида требует сообщить в полицию, шерифу или дорожному патрулю." },
        { type: 'h2', text: "Нагон Ian не был одной глубиной на весь округ" },
        { type: 'p', text: "Округ Lee не входит в High-Velocity Hurricane Zone. Отчёт Ian даёт затопление 6–9 футов в Cape Coral и у устья реки, 5–8 футов в Fort Myers и 10–15 футов на Fort Myers Beach. Датчик Cape Coral был разрушен. У Cape Coral есть своя страница авто. Fort Myers, Bonita Springs, Sanibel, Fort Myers Beach и Estero перечислены здесь без страницы. Мост Cape Coral Bridge и мост Midpoint Memorial Bridge — два платных перехода округа через Caloosahatchee, и адрес гаража должен называть город, а не только мост. M&K Agency — семейное агентство: в команде 12 человек и больше 5 000 клиентов по всей Флориде. Пришлите нам свой полис — мы проверим покрытие." }
      ],
      officeTitle: "Округ Lee обслуживаем из Florida City",
      office: [
        { type: 'p', text: "Наш единственный офис — **33550 S Dixie Hwy, Suite 102, Florida City, FL 33034**. Офиса в округе Lee нет. Работа — по телефону, в WhatsApp, по SMS и почте. Визит — по записи." },
        { type: 'p', text: "Часы: понедельник–пятница с 9 до 6, суббота по записи. Телефон (305) 859-3953, WhatsApp (971) 998-7313. В рабочее время агент перезванивает в течение часа." }
      ],
      faqTitle: "Страховка автомобиля в округе Lee: вопросы",
      faq: [
        { q: "У какого места есть своя страница?", a: "У Cape Coral. Другие города перечислены здесь без страницы." },
        { q: "У вас есть офис в округе Lee?", a: "Нет. До мэрии Cape Coral около 3 часов 30 минут от Florida City без плотного трафика." },
        { q: "Округ входит в HVHZ?", a: "Нет." },
        { q: "Глубина Fort Myers Beach относится к Cape Coral?", a: "Нет. Центр ураганов даёт этим сообществам разные диапазоны." },
        { q: "Можно работать удалённо?", a: "Да. Пришлите полис в WhatsApp или на почту." }
      ],
      sources: sources("ru", [...SRC]),
    },
  },
};
