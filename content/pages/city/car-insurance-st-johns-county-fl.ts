import type { CityPage } from './types';
import { sources } from './sources';

// /car-insurance-st-johns-county-fl. Facts checked 2026-12-30.
// County pop 306,934; Slavic 3,734. St. Augustine page covers Ponte Vedra. Nocatee 2020 census 22,503.
const SRC = ['flhsmv', 'pip', 'pip2026', 'um', 'iiiUm', 'hb837', 'crashReport', 'acsStJohns', 'acsStAugustine', 'acsNocatee', 'nhcMatthew', 'nhcIrma', 'sjcNoreaster', 'fbcHvhz', 'flhsmvNew', 'flhsmvHandbook', 'flhsmvVisit'] as const;

export const CAR_ST_JOHNS: CityPage = {
  path: "/car-insurance-st-johns-county-fl",
  line: "auto",
  kind: "county",
  area: "st-johns",
  heroImage: "auto-06",
  published: '2026-12-30',
  modified: '2026-12-30',
  served: [
    { name: "St. Augustine", path: "/car-insurance-st-augustine-fl" },
    { name: "Ponte Vedra Beach", path: "/car-insurance-st-augustine-fl" },
    { name: "St. Augustine Beach" },
    { name: "Nocatee" },
    { name: "Fruit Cove" },
    { name: "Hastings" },
  ],
  areaServed: [
    { '@type': "AdministrativeArea", name: "St. Johns County, FL" },
  ],
  copy: {
    en: {
      metaTitle: "Car Insurance in St. Johns County, FL | M&K Agency",
      metaDesc: "Car insurance in St. Johns County: St. Augustine has a page that also covers Ponte Vedra. Matthew, Irma and nor’easters. From Florida City.",
      breadcrumb: "St. Johns County",
      kicker: "Auto insurance · St. Johns County",
      h1a: "Car insurance in St. Johns County,",
      h1b: "served remotely from Florida City.",
      sub: "St. Augustine and Ponte Vedra share one city page. The rest of the county is listed here. Send the policy.",
      serviceType: "Auto insurance",
      intro: [
        { type: 'h2', text: "A growing county, and a city page that is honest about Ponte Vedra" },
        { type: 'p', text: "St. Johns County had about 307,000 residents in the 2020–2024 Census estimates. About 21% are 65 or older. About 9% were born outside the United States. The Slavic-language line is about 3,700 people, about 1.3%. The City of St. Augustine’s line is only about 150. The county line is the one that supports a county statement. It is not Russian alone. Nocatee’s 2020 Census count was 22,503, up from 4,524 in 2010. The 2020–2024 estimate is about 27,400. That growth is a county fact. Nocatee does not have its own page." },
        { type: 'p', text: "I-95 is the interstate. US-1 and A1A are the older north–south roads. The average county commute is about 27 minutes. St. Augustine City Hall is about 340 miles and about 6 hours 25 minutes from Florida City. The Ponte Vedra point we computed is about 370 miles and about 7 hours." },
        { type: 'p', text: "We serve the county remotely. There is no office in St. Johns County. The St. Augustine page explains why Ponte Vedra is on that page: Ponte Vedra Beach is not a city, and the Census does not publish it as a place." }
      ],
      checklistTitle: "Coverage gaps we check for St. Johns County drivers",
      checklist: [
        "**Bodily injury liability.** I-95 is the high-speed road.",
        "**Uninsured motorist coverage at the same limits as BI.**",
        "**The garaging address.** St. Augustine, St. Augustine Beach and unincorporated Ponte Vedra are different communities.",
        "**Comprehensive** for surge. Matthew put water in St. Augustine and cut dunes in Ponte Vedra Beach.",
        "**A collision deductible you can pay.**",
        "**Medical payments** on top of PIP.",
        "**Every licensed driver in the household.**",
        "**Work use** on I-95 and A1A."
      ],
      body: [
        { type: 'h2', text: "The Florida minimum is the same in Nocatee and in the historic city" },
        { type: 'p', text: "Every registered car needs $10,000 of Personal Injury Protection (PIP) and $10,000 of Property Damage Liability (PDL), kept in force with no lapse. PIP is no-fault coverage for your own injuries: 80% of reasonable medical bills and 60% of lost income. It generally also covers you and relatives who live with you if a car hits you while you are walking or cycling. Initial treatment has to start within 14 days, and benefits above $2,500 generally require a physician to find an emergency medical condition. Bills to repeal PIP died in committee in March 2026, so the system is unchanged for now. What the law does not require of most drivers is bodily injury liability. The Insurance Research Council estimated that about 20.6% of Florida drivers were uninsured in 2023, about one in five. When that driver hurts you, uninsured motorist coverage (UM) is what responds above PIP. Insurers must offer UM at your BI limits. You can lower it or reject it only in writing. Without BI you generally cannot buy UM. Since March 24, 2023, Florida’s modified comparative negligence rule has barred recovery when you are found more than 50% at fault for your own injuries, and most negligence lawsuits now have a two-year deadline instead of four. After a crash with injuries, a death, or apparent damage of at least $2,000, Florida requires a report to the police, the sheriff or the Florida Highway Patrol." },
        { type: 'h2', text: "Matthew, Irma, and a nor’easter that is not a hurricane" },
        { type: 'p', text: "The county is not in the High-Velocity Hurricane Zone. Matthew’s inundation along the St. Johns coast was 5 to 7 feet, with up to 4 feet in the city of St. Augustine. Irma later produced 3 to 5 feet from Cape Canaveral to the Georgia line. On October 23, 2026, the county warned of tidal flooding from northeast winds and high tides. St. Augustine Beach, Nocatee, Fruit Cove and Hastings are listed here without their own page. M&K Agency is a family-owned agency with a team of 12 and more than 5,000 clients across Florida. Send us your policy and we’ll check your coverage." }
      ],
      officeTitle: "St. Johns County, served from Florida City",
      office: [
        { type: 'p', text: "Our only office is at **33550 S Dixie Hwy, Suite 102, Florida City, FL 33034**. We do not have an office in the county. The work is by phone, WhatsApp, text and email. A visit is by appointment." },
        { type: 'p', text: "Hours are Monday to Friday, 9 to 6, and Saturday by appointment. Call (305) 859-3953 or WhatsApp (971) 998-7313. During business hours an agent calls back within an hour." }
      ],
      faqTitle: "Car insurance in St. Johns County: common questions",
      faq: [
        { q: "Which place has its own page?", a: "St. Augustine. That page also covers Ponte Vedra, and it says why. St. Augustine Beach, Nocatee, Fruit Cove and Hastings are listed here without a page." },
        { q: "Do you have an office in the county?", a: "No. St. Augustine City Hall is about 6 hours 25 minutes from Florida City in light traffic." },
        { q: "Is the county in the HVHZ?", a: "No. Only Miami-Dade and Broward are." },
        { q: "Is UM required?", a: "No. It is offered with BI and rejected only in writing." },
        { q: "Can you work remotely?", a: "Yes. Send the policy by WhatsApp or email." }
      ],
      sources: sources("en", [...SRC]),
    },
    es: {
      metaTitle: "Seguro de Auto en el condado St. Johns | M&K Agency",
      metaDesc: "Seguro de auto en el condado de St. Johns: St. Augustine tiene una página que también cubre Ponte Vedra. Matthew, Irma y nor’easters. Desde Florida City.",
      breadcrumb: "Condado St. Johns",
      kicker: "Seguro de auto · Condado St. Johns",
      h1a: "Seguro de auto en el condado de St. Johns,",
      h1b: "atendido a distancia desde Florida City.",
      sub: "St. Augustine y Ponte Vedra comparten una página. El resto del condado figura aquí. Envíe la póliza.",
      serviceType: "Seguro de auto",
      intro: [
        { type: 'h2', text: "Un condado que crece, y una página de ciudad que es honesta sobre Ponte Vedra" },
        { type: 'p', text: "El condado de St. Johns tenía unos 307,000 residentes en las estimaciones del Censo de 2020–2024. Cerca del 21% tiene 65 años o más. Cerca del 9% nació fuera de Estados Unidos. La línea eslava es de unas 3,700 personas, cerca del 1.3%. La línea de la ciudad de St. Augustine es de solo unas 150. La del condado es la que sostiene una frase de condado. No es solo ruso. El Censo de 2020 contó 22,503 residentes en Nocatee, frente a 4,524 en 2010. La estimación 2020–2024 es de unas 27,400. Ese crecimiento es un hecho del condado. Nocatee no tiene página propia." },
        { type: 'p', text: "La I-95 es la interestatal. La US-1 y la A1A son las vías norte–sur más viejas. El viaje promedio del condado dura unos 27 minutos. El ayuntamiento de St. Augustine queda a unas 340 millas y unas 6 horas y 25 minutos de Florida City. El punto de Ponte Vedra que calculamos queda a unas 370 millas y unas 7 horas." },
        { type: 'p', text: "Atendemos el condado a distancia. No hay oficina en el condado de St. Johns. La página de St. Augustine explica por qué Ponte Vedra está en esa página: Ponte Vedra Beach no es una ciudad, y el Censo no la publica como lugar." }
      ],
      checklistTitle: "Lo que revisamos en las pólizas de auto del condado de St. Johns",
      checklist: [
        "**Responsabilidad por lesiones (BI).** La I-95 es la vía rápida.",
        "**Conductor sin seguro (UM) con los mismos límites que la BI.**",
        "**La dirección del garaje.** St. Augustine, St. Augustine Beach y Ponte Vedra no incorporada son comunidades distintas.",
        "**Cobertura integral** para la marejada. Matthew metió agua en St. Augustine y cortó dunas en Ponte Vedra Beach.",
        "**Un deducible de choque que pueda pagar.**",
        "**Pagos médicos** además del PIP.",
        "**Todos los conductores con licencia de la casa.**",
        "**Uso de trabajo** en la I-95 y la A1A."
      ],
      body: [
        { type: 'h2', text: "El mínimo de Florida es el mismo en Nocatee y en la ciudad histórica" },
        { type: 'p', text: "Todo carro registrado necesita $10,000 de Protección contra Lesiones Personales (PIP) y $10,000 de Responsabilidad por Daños a la Propiedad (PDL), sin interrupciones. El PIP es cobertura sin culpa para sus propias lesiones: 80% de los gastos médicos razonables y 60% del ingreso perdido. Por lo general también cubre a usted y a los familiares que viven con usted si un carro los atropella caminando o en bicicleta. La primera atención tiene que empezar dentro de 14 días, y por encima de $2,500 normalmente hace falta que un médico determine una condición de emergencia. Los proyectos para eliminar el PIP murieron en comité en marzo de 2026, así que el sistema sigue igual. Lo que la ley no exige a la mayoría es la responsabilidad por lesiones corporales. El Insurance Research Council estimó que en 2023 cerca del 20.6% de los conductores de Florida no tenía seguro, más o menos uno de cada cinco. Si ese conductor le lesiona, lo que responde por encima del PIP es la cobertura de conductor sin seguro (UM). La aseguradora debe ofrecerla con los límites de su BI. Solo se puede bajar o rechazar por escrito. Sin BI, normalmente no se puede comprar UM. Desde el 24 de marzo de 2023, la regla de negligencia comparativa modificada impide cobrar cuando a usted lo encuentran responsable en más del 50% de sus propias lesiones, y la mayoría de las demandas por negligencia tienen ahora un plazo de dos años en vez de cuatro. Después de un choque con heridos, una muerte o daños aparentes de al menos $2,000, Florida exige reportarlo a la policía, al alguacil o a la Patrulla de Carreteras." },
        { type: 'h2', text: "Matthew, Irma, y un nor’easter que no es un huracán" },
        { type: 'p', text: "El condado no está en la High-Velocity Hurricane Zone. La inundación de Matthew en la costa de St. Johns fue de 5 a 7 pies, con hasta 4 pies en la ciudad de St. Augustine. Irma después produjo de 3 a 5 pies desde Cabo Cañaveral hasta la línea de Georgia. El 23 de octubre de 2026 el condado advirtió inundación mareal por vientos del noreste y mareas altas. St. Augustine Beach, Nocatee, Fruit Cove y Hastings figuran aquí sin página propia. M&K Agency es una agencia familiar con un equipo de 12 personas y más de 5,000 clientes en toda Florida. Envíenos su póliza y la revisamos." }
      ],
      officeTitle: "Condado St. Johns, desde Florida City",
      office: [
        { type: 'p', text: "Nuestra única oficina está en **33550 S Dixie Hwy, Suite 102, Florida City, FL 33034**. No tenemos oficina en el condado. El trabajo es por teléfono, WhatsApp, texto y correo. La visita es con cita." },
        { type: 'p', text: "Horario: lunes a viernes de 9 a 6, sábados con cita. Llame al (305) 859-3953 o escriba por WhatsApp al (971) 998-7313. Si la solicitud llega en horario de oficina, un agente devuelve la llamada en menos de una hora." }
      ],
      faqTitle: "Seguro de auto en el condado de St. Johns: preguntas",
      faq: [
        { q: "¿Qué lugar tiene su propia página?", a: "St. Augustine. Esa página también cubre Ponte Vedra, y dice por qué. St. Augustine Beach, Nocatee, Fruit Cove y Hastings figuran aquí sin página." },
        { q: "¿Tienen oficina en el condado?", a: "No. El ayuntamiento de St. Augustine queda a unas 6 horas y 25 minutos de Florida City sin tráfico pesado." },
        { q: "¿El condado está en la HVHZ?", a: "No. Solo Miami-Dade y Broward." },
        { q: "¿Es obligatoria la UM?", a: "No. Se ofrece con la BI y solo se rechaza por escrito." },
        { q: "¿Pueden trabajar a distancia?", a: "Sí. Envíe la póliza por WhatsApp o correo." }
      ],
      sources: sources("es", [...SRC]),
    },
    ru: {
      metaTitle: "Страховка автомобиля St. Johns County | M&K Agency",
      metaDesc: "Страховка автомобиля в округе St. Johns: у St. Augustine страница, которая покрывает и Ponte Vedra. Matthew, Irma и норд-осты. Из Florida City.",
      breadcrumb: "Округ St. Johns",
      kicker: "Автостраховка · округ St. Johns",
      h1a: "Страховка автомобиля в округе St. Johns —",
      h1b: "удалённо из Florida City.",
      sub: "St. Augustine и Ponte Vedra делят одну городскую страницу. Остальной округ перечислен здесь. Пришлите полис.",
      serviceType: "Автострахование",
      intro: [
        { type: 'h2', text: "Растущий округ и городская страница, которая честно говорит о Ponte Vedra" },
        { type: 'p', text: "По оценке Census за 2020–2024 годы в округе St. Johns около 307 000 жителей. Около 21% старше 65 лет. Около 9% родились за пределами США. Славянская строка — около 3 700 человек, около 1,3%. Строка города St. Augustine — только около 150. Окружная строка — та, на которой можно строить фразу об округе. Это не «только русские». Перепись 2020 года насчитала в Nocatee 22 503 жителя против 4 524 в 2010 году. Оценка 2020–2024 годов — около 27 400. Этот рост — факт округа. Своей страницы у Nocatee нет." },
        { type: 'p', text: "I-95 — interstate. US-1 и A1A — более старые дороги север–юг. Средняя дорога на работу по округу около 27 минут. До мэрии St. Augustine около 340 миль и около 6 часов 25 минут от Florida City. Точка Ponte Vedra, которую мы посчитали, — около 370 миль и около 7 часов." },
        { type: 'p', text: "Округ мы ведём удалённо. Офиса в округе St. Johns нет. Страница St. Augustine объясняет, почему Ponte Vedra на той странице: Ponte Vedra Beach не город, и Census не публикует его как place." }
      ],
      checklistTitle: "Что мы проверяем у водителей округа St. Johns",
      checklist: [
        "**Bodily injury liability (BI).** I-95 — скоростная дорога.",
        "**UM с теми же лимитами, что и BI.**",
        "**Адрес гаража.** St. Augustine, St. Augustine Beach и неинкорпорированный Ponte Vedra — разные сообщества.",
        "**Comprehensive** на нагон. Matthew дал воду в St. Augustine и срезал дюны в Ponte Vedra Beach.",
        "**Франшиза collision, которую вы можете заплатить.**",
        "**Medical payments** сверху PIP.",
        "**Каждый водитель в доме с правами.**",
        "**Работа за рулём** на I-95 и A1A."
      ],
      body: [
        { type: 'h2', text: "Минимум Флориды в Nocatee и в историческом городе один" },
        { type: 'p', text: "Каждой зарегистрированной машине нужны $10 000 Personal Injury Protection (PIP) и $10 000 Property Damage Liability (PDL), без перерыва. PIP — это не ОСАГО. ОСАГО устроено как ответственность перед другими людьми. PIP во Флориде платит за ваши собственные травмы, независимо от вины: 80% разумных медицинских счетов и 60% потерянного дохода. Обычно он также покрывает вас и родственников, которые живут с вами, если машину собьёт пешехода или велосипедиста. Первое лечение нужно начать в течение 14 дней, а выплаты сверх $2 500, как правило, требуют, чтобы врач установил emergency medical condition. Законопроекты об отмене PIP не прошли комитет в марте 2026 года, поэтому порядок пока прежний. Чего закон не требует от большинства водителей — это bodily injury liability, ответственность за вред здоровью другого человека. Это ближе к той части, которую в ОСАГО ждут как обязательную, а во Флориде для большинства она не обязательна. Insurance Research Council оценил, что в 2023 году около 20,6% водителей Флориды были без страховки, примерно каждый пятый. Если такой водитель причинил вам вред, выше PIP отвечает UM, uninsured motorist. Страховая обязана предложить UM с лимитами вашей BI. Снизить или отказаться можно только письменно. Без BI UM, как правило, не купить. КАСКО ближе к паре comprehensive и collision: своя машина, стихия, угон, удар. Comprehensive, если он уже был на полисе, платит за воду и обломки. Collision воду не заменяет. С 24 марта 2023 года модифицированная сравнительная вина закрывает взыскание, если ваша вина в собственных травмах больше 50%, и срок большинства исков о небрежности теперь два года, а не четыре. После ДТП с пострадавшими, гибелью или видимым ущербом от $2 000 Флорида требует сообщить в полицию, шерифу или дорожному патрулю." },
        { type: 'h2', text: "Matthew, Irma и норд-ост, который не ураган" },
        { type: 'p', text: "Округ не входит в High-Velocity Hurricane Zone. Затопление Matthew на берегу St. Johns было 5–7 футов, до 4 футов в городе St. Augustine. Позже Irma дала 3–5 футов от Cape Canaveral до границы с Джорджией. 23 октября 2026 года округ предупредил о приливном затоплении из-за северо-восточного ветра и высокой воды. St. Augustine Beach, Nocatee, Fruit Cove и Hastings перечислены здесь без своей страницы. M&K Agency — семейное агентство: в команде 12 человек и больше 5 000 клиентов по всей Флориде. Пришлите нам свой полис — мы проверим покрытие." }
      ],
      officeTitle: "Округ St. Johns обслуживаем из Florida City",
      office: [
        { type: 'p', text: "Наш единственный офис — **33550 S Dixie Hwy, Suite 102, Florida City, FL 33034**. Офиса в округе нет. Работа — по телефону, в WhatsApp, по SMS и почте. Визит — по записи." },
        { type: 'p', text: "Часы: понедельник–пятница с 9 до 6, суббота по записи. Телефон (305) 859-3953, WhatsApp (971) 998-7313. В рабочее время агент перезванивает в течение часа." }
      ],
      faqTitle: "Страховка автомобиля в округе St. Johns: вопросы",
      faq: [
        { q: "У какого места есть своя страница?", a: "У St. Augustine. Эта страница покрывает и Ponte Vedra и говорит почему. St. Augustine Beach, Nocatee, Fruit Cove и Hastings перечислены здесь без страницы." },
        { q: "У вас есть офис в округе?", a: "Нет. До мэрии St. Augustine около 6 часов 25 минут от Florida City без плотного трафика." },
        { q: "Округ входит в HVHZ?", a: "Нет. Только Miami-Dade и Broward." },
        { q: "UM обязательна?", a: "Нет. Её предлагают вместе с BI, и отказ только письменный." },
        { q: "Можно работать удалённо?", a: "Да. Пришлите полис в WhatsApp или на почту." }
      ],
      sources: sources("ru", [...SRC]),
    },
  },
};
