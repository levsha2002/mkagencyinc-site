import type { CityPage } from './types';
import { sources } from './sources';

// /car-insurance-st-augustine-fl. Facts checked 2026-12-30.
// Page covers St. Augustine city and unincorporated Ponte Vedra. Census has no Ponte Vedra Beach place.
// Palm Valley CDP pop 19,796; Sawgrass CDP 4,929. City pop 15,351; Slavic city 150; county Slavic 3,734.
// OSRM City Hall 75 King St: 340.2 mi / 383.1 min. PGA Tour Blvd: 369.9 mi / 417.9 min.
// Matthew: up to 4 ft AGL in the city; Ponte Vedra dune loss. Irma Matanzas 4.8 ft MHHW. Not HVHZ.
const SRC = ['flhsmv', 'pip', 'pip2026', 'um', 'iiiUm', 'hb837', 'crashReport', 'acsStAugustine', 'acsStJohns', 'acsPalmValley', 'acsSawgrass', 'nhcMatthew', 'nhcIrma', 'sjcNoreaster', 'fbcHvhz', 'flhsmvNew', 'flhsmvHandbook', 'flhsmvVisit'] as const;

export const CAR_ST_AUGUSTINE: CityPage = {
  path: "/car-insurance-st-augustine-fl",
  line: "auto",
  kind: "city",
  area: "st-augustine",
  parent: "/car-insurance-st-johns-county-fl",
  heroImage: "auto-08",
  published: '2026-12-30',
  modified: '2026-12-30',
  areaServed: [
    { '@type': "City", name: "St. Augustine, FL" },
    { '@type': "Place", name: "Ponte Vedra Beach, FL" },
    { '@type': "AdministrativeArea", name: "St. Johns County, FL" },
  ],
  copy: {
    en: {
      metaTitle: "Car Insurance in St. Augustine, FL | M&K Agency",
      metaDesc: "Car insurance for St. Augustine and Ponte Vedra: Matthew and Irma surge, A1A and I-95. Remote service from Florida City.",
      breadcrumb: "St. Augustine",
      kicker: "Auto insurance · St. Augustine and Ponte Vedra",
      h1a: "Car insurance for St. Augustine and Ponte Vedra,",
      h1b: "one page, because Ponte Vedra is not a city.",
      sub: "The historic city, the unincorporated beach, and about six to seven hours from our only office. Send the policy. English, Spanish or Russian.",
      serviceType: "Auto insurance",
      intro: [
        { type: 'h2', text: "Two places, two flood communities, one page" },
        { type: 'p', text: "This page covers the City of St. Augustine and Ponte Vedra. The slug is st-augustine because that is the incorporated city. Ponte Vedra Beach is unincorporated St. Johns County. The Census Bureau does not publish a Ponte Vedra Beach city. It counts part of that area in the Palm Valley CDP, about 19,800 people, and part in the Sawgrass CDP, about 4,900. Those two places are not the whole of Ponte Vedra, and they are not the City of St. Augustine. A car that sleeps in Ponte Vedra should not be written as if it sleeps on King Street." },
        { type: 'p', text: "The City of St. Augustine had about 15,400 residents in the 2020–2024 Census estimates. About 27% are 65 or older. About 7% were born outside the United States. The Slavic-language line is about 150 people, about 1%. That is a small city count. St. Johns County’s Slavic line is about 3,700, about 1.3% of the county age group. The county line is the larger number. Neither line is a count of Russian alone. The average one-way commute in the city is about 20 minutes. I-95 is the interstate west of the historic city. US-1 runs through the city. A1A is the coastal road through St. Augustine Beach and north toward Ponte Vedra." },
        { type: 'p', text: "We do not have an office in St. Augustine or in Ponte Vedra. Light traffic from our Florida City office to St. Augustine City Hall, 75 King Street, is about 340 miles and about 6 hours 25 minutes. The same method to 100 PGA Tour Boulevard in Ponte Vedra Beach is about 370 miles and about 7 hours. The file moves by phone, WhatsApp, text and email." }
      ],
      checklistTitle: "Coverage gaps we check for St. Augustine and Ponte Vedra drivers",
      checklist: [
        "**Bodily injury liability.** Florida does not require it of most drivers. I-95 and A1A are different roads with different flood exposure.",
        "**Uninsured motorist coverage at the same limits as BI**, and any written rejection still in the file.",
        "**The garaging address.** St. Augustine, St. Augustine Beach and unincorporated Ponte Vedra are three flood communities.",
        "**Comprehensive** for surge and rain. Collision does not pay for rising water. Matthew put water in the historic city and cut dunes in Ponte Vedra Beach.",
        "**A collision deductible you can pay.**",
        "**Medical payments coverage** on top of PIP.",
        "**Every licensed driver in the household**, including someone here on a foreign license.",
        "**GAP only as an add-on to your auto policy.**",
        "**Work use.** A car used for tours or deliveries usually needs its own endorsement."
      ],
      body: [
        { type: 'h2', text: "The Florida minimum is the same on King Street and on A1A" },
        { type: 'p', text: "Every registered car needs $10,000 of Personal Injury Protection (PIP) and $10,000 of Property Damage Liability (PDL), kept in force with no lapse. PIP is no-fault coverage for your own injuries: 80% of reasonable medical bills and 60% of lost income. It generally also covers you and relatives who live with you if a car hits you while you are walking or cycling. Initial treatment has to start within 14 days, and benefits above $2,500 generally require a physician to find an emergency medical condition. Bills to repeal PIP died in committee in March 2026, so the system is unchanged for now. What the law does not require of most drivers is bodily injury liability. The Insurance Research Council estimated that about 20.6% of Florida drivers were uninsured in 2023, about one in five. When that driver hurts you, uninsured motorist coverage (UM) is what responds above PIP. Insurers must offer UM at your BI limits. You can lower it or reject it only in writing. Without BI you generally cannot buy UM. Since March 24, 2023, Florida’s modified comparative negligence rule has barred recovery when you are found more than 50% at fault for your own injuries, and most negligence lawsuits now have a two-year deadline instead of four. After a crash with injuries, a death, or apparent damage of at least $2,000, Florida requires a report to the police, the sheriff or the Florida Highway Patrol." },
        { type: 'h2', text: "Matthew flooded the bayfront. Irma came back a year later." },
        { type: 'p', text: "Neither St. Augustine nor Ponte Vedra is in the High-Velocity Hurricane Zone. Section 1620 limits that zone to Miami-Dade and Broward. Hurricane Matthew, on October 7, 2016, is the surge record the hurricane center writes for this coast. Inundation of 5 to 7 feet above ground occurred along the coasts of Flagler, St. Johns and Duval. In the city of St. Augustine, water heights up to 4 feet above ground occurred, especially near the bayfront and the San Sebastian River. Surge flooding was reported at the seawalls in St. Augustine Beach and at the Castillo de San Marcos. In Ponte Vedra Beach, surge moved the dune line back 30 to 40 feet, carved 12 to 16 foot cliffs, and undermined beachfront structures. Sand overwash reached roads in Ponte Vedra. A car in that water is comprehensive, and only if comprehensive was already on the policy." },
        { type: 'p', text: "Hurricane Irma, in September 2017, produced 3 to 5 feet of inundation from Cape Canaveral north to the Georgia line. A sensor on the Matanzas River south of St. Augustine recorded 4.8 feet above mean higher high water. The highest high-water mark the USGS surveyed in that area was 3.3 feet above ground near Vilano Beach. Vilano is not Ponte Vedra, and the Matanzas sensor is not a depth for every garage in the historic city. The hurricane center also records an EF-1 tornado in St. Augustine that damaged a cemetery. Nor’easters are a separate, non-hurricane flood. On October 23, 2026, St. Johns County Emergency Management warned that northeast winds and high tides could bring moderate to locally major tidal flooding along the Atlantic, the Intracoastal and the St. Johns River basin. A visitor who is still a nonresident may drive with a valid license from the country where they live, carried while they drive. An International Driving Permit is a translation, not a license by itself. You are treated as a Florida resident, and you then have 30 days to get a Florida license, if you take a job here, put a child in public school, register to vote, file for a homestead exemption, or live here more than six months in a row. The official handbook’s Class E waiver list is Canada, France, Taiwan and South Korea, with a narrower waiver for Germany. A license from a country that is not on that list means both the knowledge exam and the driving test. FLHSMV gives the knowledge exam in English only. To title and register a car you also need a Florida policy. A short U.S. credit history is underwriting. It does not erase the insurance requirement, and it does not produce a promise. M&K Agency is a family-owned agency with a team of 12 and more than 5,000 clients across Florida. Send us your policy and we’ll check your coverage." }
      ],
      officeTitle: "St. Augustine and Ponte Vedra, served from Florida City",
      office: [
        { type: 'p', text: "Our only office is at **33550 S Dixie Hwy, Suite 102, Florida City, FL 33034**. We do not have an office in St. Augustine, St. Augustine Beach or Ponte Vedra. City Hall is about 340 miles and about 6 hours 25 minutes in light traffic. The Ponte Vedra point we computed is about 370 miles and about 7 hours. A visit to Florida City is by appointment." },
        { type: 'p', text: "Hours are Monday to Friday, 9 to 6, and Saturday by appointment. Call (305) 859-3953 or WhatsApp (971) 998-7313. During business hours an agent calls back within an hour." }
      ],
      faqTitle: "Car insurance for St. Augustine and Ponte Vedra: common questions",
      faq: [
        { q: "Why does this page cover Ponte Vedra?", a: "Ponte Vedra Beach is not a city. The Census Bureau does not publish it as a place. This page uses the St. Augustine slug and says plainly that Ponte Vedra is unincorporated St. Johns County. The garaging address still has to be the place where the car sleeps." },
        { q: "Do you have an office here?", a: "No. The only office is in Florida City. City Hall is about 340 miles and about 6 hours 25 minutes away in light traffic. The work is by phone, WhatsApp, text and email." },
        { q: "Did Matthew flood downtown St. Augustine?", a: "The hurricane center reports water up to 4 feet above ground in the city, especially near the bayfront and the San Sebastian River, and dune loss in Ponte Vedra Beach. A car in that water needs comprehensive that was already on the policy." },
        { q: "Is uninsured motorist coverage required?", a: "No. It is offered with bodily injury liability and can be rejected only in writing. Without BI you generally cannot buy UM." },
        { q: "Can I insure a car with a foreign license?", a: "You may be able to. A nonresident may drive on a valid foreign license. A Florida resident has 30 days to get a Florida license and needs a Florida policy to register the car. We do not promise an approval." }
      ],
      sources: sources("en", [...SRC]),
    },
    es: {
      metaTitle: "Seguro de Auto en St. Augustine, FL | M&K Agency",
      metaDesc: "Seguro de auto para St. Augustine y Ponte Vedra: marejada de Matthew e Irma, la A1A y la I-95. Atención a distancia desde Florida City.",
      breadcrumb: "St. Augustine",
      kicker: "Seguro de auto · St. Augustine y Ponte Vedra",
      h1a: "Seguro de auto para St. Augustine y Ponte Vedra,",
      h1b: "una sola página, porque Ponte Vedra no es una ciudad.",
      sub: "La ciudad histórica, la playa no incorporada y unas seis a siete horas desde nuestra única oficina. Envíe la póliza. En español, inglés o ruso.",
      serviceType: "Seguro de auto",
      intro: [
        { type: 'h2', text: "Dos lugares, dos comunidades de inundación, una página" },
        { type: 'p', text: "Esta página cubre la ciudad de St. Augustine y Ponte Vedra. El slug es st-augustine porque esa es la ciudad incorporada. Ponte Vedra Beach no está incorporada: pertenece al condado de St. Johns. El Censo no publica una ciudad llamada Ponte Vedra Beach. Cuenta parte de esa zona en el CDP de Palm Valley, unas 19,800 personas, y parte en el CDP de Sawgrass, unas 4,900. Esos dos lugares no son todo Ponte Vedra, y no son la ciudad de St. Augustine. Un carro que duerme en Ponte Vedra no debería escribirse como si durmiera en King Street." },
        { type: 'p', text: "La ciudad de St. Augustine tenía unos 15,400 residentes en las estimaciones del Censo de 2020–2024. Cerca del 27% tiene 65 años o más. Cerca del 7% nació fuera de Estados Unidos. La línea de lenguas eslavas es de unas 150 personas, cerca del 1%. Es un conteo chico de ciudad. La línea eslava del condado de St. Johns es de unas 3,700, cerca del 1.3%. El número del condado es el más grande. Ninguna de las dos líneas es un conteo solo de ruso. El viaje promedio de ida en la ciudad dura unos 20 minutos. La I-95 es la interestatal al oeste de la ciudad histórica. La US-1 cruza la ciudad. La A1A es la vía costera por St. Augustine Beach y hacia el norte, hacia Ponte Vedra." },
        { type: 'p', text: "No tenemos oficina en St. Augustine ni en Ponte Vedra. Sin tráfico pesado, desde Florida City hasta el ayuntamiento, 75 King Street, son unas 340 millas y unas 6 horas y 25 minutos. El mismo método hasta 100 PGA Tour Boulevard, en Ponte Vedra Beach, da unas 370 millas y unas 7 horas. El expediente va por teléfono, WhatsApp, texto y correo." }
      ],
      checklistTitle: "Lo que revisamos en las pólizas de St. Augustine y Ponte Vedra",
      checklist: [
        "**Responsabilidad por lesiones (BI).** Florida no se la exige a la mayoría. La I-95 y la A1A son vías distintas, con distinta exposición al agua.",
        "**Conductor sin seguro (UM) con los mismos límites que la BI**, y cualquier rechazo firmado.",
        "**La dirección del garaje.** St. Augustine, St. Augustine Beach y Ponte Vedra no incorporada son tres comunidades de inundación.",
        "**Cobertura integral** para marejada y lluvia. El choque no paga por el agua que sube. Matthew metió agua en la ciudad histórica y cortó dunas en Ponte Vedra Beach.",
        "**Un deducible de choque que pueda pagar.**",
        "**Pagos médicos** además del PIP.",
        "**Todos los conductores con licencia de la casa**, incluida una persona con licencia extranjera.",
        "**GAP solo como un anexo de su póliza de auto.**",
        "**Uso de trabajo.** Un carro de tours o de entregas suele necesitar un endoso."
      ],
      body: [
        { type: 'h2', text: "El mínimo de Florida es el mismo en King Street y en la A1A" },
        { type: 'p', text: "Todo carro registrado necesita $10,000 de Protección contra Lesiones Personales (PIP) y $10,000 de Responsabilidad por Daños a la Propiedad (PDL), sin interrupciones. El PIP es cobertura sin culpa para sus propias lesiones: 80% de los gastos médicos razonables y 60% del ingreso perdido. Por lo general también cubre a usted y a los familiares que viven con usted si un carro los atropella caminando o en bicicleta. La primera atención tiene que empezar dentro de 14 días, y por encima de $2,500 normalmente hace falta que un médico determine una condición de emergencia. Los proyectos para eliminar el PIP murieron en comité en marzo de 2026, así que el sistema sigue igual. Lo que la ley no exige a la mayoría es la responsabilidad por lesiones corporales. El Insurance Research Council estimó que en 2023 cerca del 20.6% de los conductores de Florida no tenía seguro, más o menos uno de cada cinco. Si ese conductor le lesiona, lo que responde por encima del PIP es la cobertura de conductor sin seguro (UM). La aseguradora debe ofrecerla con los límites de su BI. Solo se puede bajar o rechazar por escrito. Sin BI, normalmente no se puede comprar UM. Desde el 24 de marzo de 2023, la regla de negligencia comparativa modificada impide cobrar cuando a usted lo encuentran responsable en más del 50% de sus propias lesiones, y la mayoría de las demandas por negligencia tienen ahora un plazo de dos años en vez de cuatro. Después de un choque con heridos, una muerte o daños aparentes de al menos $2,000, Florida exige reportarlo a la policía, al alguacil o a la Patrulla de Carreteras." },
        { type: 'h2', text: "Matthew inundó el frente de la bahía. Irma volvió al año siguiente." },
        { type: 'p', text: "Ni St. Augustine ni Ponte Vedra están en la High-Velocity Hurricane Zone. La sección 1620 limita esa zona a Miami-Dade y Broward. El huracán Matthew, el 7 de octubre de 2016, es el récord de marejada que el centro de huracanes escribe para esta costa. Hubo de 5 a 7 pies de inundación sobre el terreno en las costas de Flagler, St. Johns y Duval. En la ciudad de St. Augustine el agua llegó hasta 4 pies sobre el terreno, sobre todo cerca del frente de la bahía y del río San Sebastian. Hubo inundación de marejada en los malecones de St. Augustine Beach y en el Castillo de San Marcos. En Ponte Vedra Beach la marejada corrió la línea de duna 30 a 40 pies, abrió acantilados de 12 a 16 pies y socavó estructuras frente a la playa. La arena llegó a calles de Ponte Vedra. Un carro en esa agua es cobertura integral, y solo si la integral ya estaba en la póliza." },
        { type: 'p', text: "El huracán Irma, en septiembre de 2017, produjo de 3 a 5 pies de inundación desde Cabo Cañaveral hasta la línea de Georgia. Un sensor en el río Matanzas, al sur de St. Augustine, registró 4.8 pies por encima de la pleamar media más alta. La marca de agua más alta que midió el USGS en esa zona fue de 3.3 pies sobre el terreno cerca de Vilano Beach. Vilano no es Ponte Vedra, y el sensor del Matanzas no es una profundidad para cada garaje de la ciudad histórica. El centro también registra un tornado EF-1 en St. Augustine que dañó un cementerio. Los nor’easters son otra inundación, sin huracán. El 23 de octubre de 2026, el manejo de emergencias del condado de St. Johns advirtió que vientos del noreste y mareas altas podían traer inundación mareal moderada o localmente mayor en el Atlántico, el Intracoastal y la cuenca del río St. Johns. Un visitante que sigue siendo no residente puede manejar con una licencia vigente del país donde vive, llevándola consigo. El Permiso Internacional de Conducir es una traducción, no una licencia por sí solo. Se le considera residente de Florida, y entonces tiene 30 días para sacar la licencia del estado, si acepta un empleo aquí, inscribe a un hijo en la escuela pública, se registra para votar, pide la exención homestead o vive aquí más de seis meses seguidos. La lista de exención de la Clase E en el manual oficial es Canadá, Francia, Taiwán y Corea del Sur, con una exención más estrecha para Alemania. Una licencia de un país que no está en esa lista significa el examen de conocimientos y el examen práctico. El FLHSMV da el examen de conocimientos solo en inglés. Para titular y registrar un carro también necesita una póliza de Florida. Un historial de crédito corto en Estados Unidos es suscripción. No borra el requisito del seguro y no produce una promesa. M&K Agency es una agencia familiar con un equipo de 12 personas y más de 5,000 clientes en toda Florida. Envíenos su póliza y la revisamos." }
      ],
      officeTitle: "St. Augustine y Ponte Vedra, desde Florida City",
      office: [
        { type: 'p', text: "Nuestra única oficina está en **33550 S Dixie Hwy, Suite 102, Florida City, FL 33034**. No tenemos oficina en St. Augustine, St. Augustine Beach ni Ponte Vedra. El ayuntamiento queda a unas 340 millas y unas 6 horas y 25 minutos sin tráfico pesado. El punto de Ponte Vedra que calculamos queda a unas 370 millas y unas 7 horas. La visita a Florida City es con cita." },
        { type: 'p', text: "Horario: lunes a viernes de 9 a 6, sábados con cita. Llame al (305) 859-3953 o escriba por WhatsApp al (971) 998-7313. Si la solicitud llega en horario de oficina, un agente devuelve la llamada en menos de una hora." }
      ],
      faqTitle: "Seguro de auto en St. Augustine y Ponte Vedra: preguntas",
      faq: [
        { q: "¿Por qué esta página cubre Ponte Vedra?", a: "Ponte Vedra Beach no es una ciudad. El Censo no la publica como lugar. Esta página usa el slug de St. Augustine y dice con claridad que Ponte Vedra pertenece al condado de St. Johns no incorporado. La dirección del garaje igual tiene que ser el lugar donde duerme el carro." },
        { q: "¿Tienen oficina aquí?", a: "No. La única oficina está en Florida City. El ayuntamiento queda a unas 340 millas y unas 6 horas y 25 minutos sin tráfico pesado. El trabajo es por teléfono, WhatsApp, texto y correo." },
        { q: "¿Matthew inundó el centro de St. Augustine?", a: "El centro de huracanes informa agua de hasta 4 pies sobre el terreno en la ciudad, sobre todo cerca del frente de la bahía y del río San Sebastian, y pérdida de duna en Ponte Vedra Beach. Un carro en esa agua necesita cobertura integral que ya estuviera en la póliza." },
        { q: "¿Es obligatoria la cobertura de conductor sin seguro?", a: "No. Se ofrece con la responsabilidad por lesiones y solo se rechaza por escrito. Sin BI, normalmente no se puede comprar UM." },
        { q: "¿Puedo asegurar un carro con licencia extranjera?", a: "Puede ser. Un no residente puede manejar con licencia extranjera vigente. Un residente de Florida tiene 30 días para sacar la licencia del estado y necesita una póliza de Florida para registrar el carro. No prometemos una aprobación." }
      ],
      sources: sources("es", [...SRC]),
    },
    ru: {
      metaTitle: "Страховка автомобиля St. Augustine, FL | M&K Agency",
      metaDesc: "Страховка автомобиля для St. Augustine и Ponte Vedra: нагон Matthew и Irma, A1A и I-95. Удалённо из Florida City.",
      breadcrumb: "St. Augustine",
      kicker: "Автостраховка · St. Augustine и Ponte Vedra",
      h1a: "Страховка автомобиля для St. Augustine и Ponte Vedra —",
      h1b: "одна страница, потому что Ponte Vedra не город.",
      sub: "Исторический город, неинкорпорированный пляж и около шести–семи часов от нашего единственного офиса. Пришлите полис. По-русски, по-английски или по-испански.",
      serviceType: "Автострахование",
      intro: [
        { type: 'h2', text: "Два места, два сообщества по наводнению, одна страница" },
        { type: 'p', text: "Эта страница покрывает город St. Augustine и Ponte Vedra. Slug — st-augustine, потому что это инкорпорированный город. Ponte Vedra Beach не инкорпорирован: это округ St. Johns. Census не публикует город Ponte Vedra Beach. Часть этой территории он считает в Palm Valley CDP, около 19 800 человек, и часть в Sawgrass CDP, около 4 900. Эти два пункта — не весь Ponte Vedra и не город St. Augustine. Машину, которая ночует в Ponte Vedra, нельзя записывать так, будто она ночует на King Street." },
        { type: 'p', text: "По оценке Census за 2020–2024 годы в городе St. Augustine около 15 400 жителей. Около 27% старше 65 лет. Около 7% родились за пределами США. Славянская строка — около 150 человек, около 1%. Это маленький городской счёт. Славянская строка округа St. Johns — около 3 700, около 1,3%. Число округа больше. Ни одна строка не равна «только русским». Дорога на работу в городе в среднем около 20 минут. I-95 — interstate к западу от исторического города. US-1 идёт через город. A1A — береговая дорога через St. Augustine Beach и дальше на север, к Ponte Vedra." },
        { type: 'p', text: "Офиса в St. Augustine и в Ponte Vedra у нас нет. Без плотного трафика от Florida City до мэрии, 75 King Street, около 340 миль и около 6 часов 25 минут. Тем же способом до 100 PGA Tour Boulevard в Ponte Vedra Beach — около 370 миль и около 7 часов. Дело идёт по телефону, в WhatsApp, по SMS и почте." }
      ],
      checklistTitle: "Что мы проверяем у водителей St. Augustine и Ponte Vedra",
      checklist: [
        "**Bodily injury liability (BI).** Для большинства водителей Флориды она не обязательна. I-95 и A1A — разные дороги с разной водой.",
        "**UM с теми же лимитами, что и BI**, и письменный отказ, если он ещё в деле.",
        "**Адрес гаража.** St. Augustine, St. Augustine Beach и неинкорпорированный Ponte Vedra — три сообщества по наводнению.",
        "**Comprehensive** на нагон и дождь. Collision не платит за подъём воды. Matthew дал воду в историческом городе и срезал дюны в Ponte Vedra Beach.",
        "**Франшиза collision, которую вы можете заплатить.**",
        "**Medical payments** сверху PIP.",
        "**Каждый водитель в доме с правами**, включая человека с иностранными правами.",
        "**GAP только как дополнение к автополису.**",
        "**Работа за рулём.** Машина для экскурсий или доставки обычно требует отдельного endorsement."
      ],
      body: [
        { type: 'h2', text: "Минимум Флориды на King Street и на A1A один" },
        { type: 'p', text: "Каждой зарегистрированной машине нужны $10 000 Personal Injury Protection (PIP) и $10 000 Property Damage Liability (PDL), без перерыва. PIP — это не ОСАГО. ОСАГО устроено как ответственность перед другими людьми. PIP во Флориде платит за ваши собственные травмы, независимо от вины: 80% разумных медицинских счетов и 60% потерянного дохода. Обычно он также покрывает вас и родственников, которые живут с вами, если машину собьёт пешехода или велосипедиста. Первое лечение нужно начать в течение 14 дней, а выплаты сверх $2 500, как правило, требуют, чтобы врач установил emergency medical condition. Законопроекты об отмене PIP не прошли комитет в марте 2026 года, поэтому порядок пока прежний. Чего закон не требует от большинства водителей — это bodily injury liability, ответственность за вред здоровью другого человека. Это ближе к той части, которую в ОСАГО ждут как обязательную, а во Флориде для большинства она не обязательна. Insurance Research Council оценил, что в 2023 году около 20,6% водителей Флориды были без страховки, примерно каждый пятый. Если такой водитель причинил вам вред, выше PIP отвечает UM, uninsured motorist. Страховая обязана предложить UM с лимитами вашей BI. Снизить или отказаться можно только письменно. Без BI UM, как правило, не купить. КАСКО ближе к паре comprehensive и collision: своя машина, стихия, угон, удар. Comprehensive, если он уже был на полисе, платит за воду и обломки. Collision воду не заменяет. С 24 марта 2023 года модифицированная сравнительная вина закрывает взыскание, если ваша вина в собственных травмах больше 50%, и срок большинства исков о небрежности теперь два года, а не четыре. После ДТП с пострадавшими, гибелью или видимым ущербом от $2 000 Флорида требует сообщить в полицию, шерифу или дорожному патрулю." },
        { type: 'h2', text: "Matthew затопил набережную бухты. Irma вернулась через год." },
        { type: 'p', text: "Ни St. Augustine, ни Ponte Vedra не входят в High-Velocity Hurricane Zone. Раздел 1620 ограничивает эту зону округами Miami-Dade и Broward. Ураган Matthew 7 октября 2016 года — рекорд нагона, который центр ураганов пишет для этого берега. Затопление 5–7 футов над землёй было на берегах Flagler, St. Johns и Duval. В городе St. Augustine вода доходила до 4 футов над землёй, особенно у набережной бухты и реки San Sebastian. Нагон отмечали у волноломов St. Augustine Beach и у Castillo de San Marcos. В Ponte Vedra Beach нагон отодвинул линию дюны на 30–40 футов, вырезал обрывы 12–16 футов и подмыл дома у пляжа. Песок вынесло на дороги Ponte Vedra. Машина в этой воде — comprehensive, и только если comprehensive уже был на полисе." },
        { type: 'p', text: "Ураган Irma в сентябре 2017 года дал затопление 3–5 футов от Cape Canaveral до границы с Джорджией. Датчик на реке Matanzas южнее St. Augustine показал 4,8 фута выше средней высшей полной воды. Самая высокая отметка USGS в той зоне — 3,3 фута над землёй у Vilano Beach. Vilano — не Ponte Vedra, а датчик Matanzas — не глубина для каждого гаража исторического города. Центр также записывает торнадо EF-1 в St. Augustine, повредившее кладбище. Норд-осты — отдельное затопление, без урагана. 23 октября 2026 года управление чрезвычайными ситуациями округа St. Johns предупредило, что северо-восточный ветер и высокая вода могут дать умеренное или местами сильное приливное затопление на Атлантике, Intracoastal и в бассейне реки St. Johns. Гость, который ещё не резидент, может ездить с действующими правами страны, где он живёт, если права при нём. International Driving Permit — перевод прав, а не права сами по себе. Резидентом Флориды вас считают, и тогда на права штата есть 30 дней, если вы выходите здесь на работу, отдаёте ребёнка в государственную школу, регистрируетесь для голосования, подаёте на homestead exemption или живёте здесь больше шести месяцев подряд. В официальном справочнике список Class E, где экзамены могут снять, — Канада, Франция, Тайвань и Южная Корея, плюс более узкое послабление для Германии. Права страны, которой в этом списке нет, означают и теоретический экзамен, и экзамен по вождению. Теорию FLHSMV принимает только на английском. Чтобы поставить машину на учёт, нужен полис Флориды. Короткая кредитная история в США — вопрос андеррайтинга. Она не отменяет страховку и не даёт обещания. M&K Agency — семейное агентство: в команде 12 человек и больше 5 000 клиентов по всей Флориде. Пришлите нам свой полис — мы проверим покрытие." }
      ],
      officeTitle: "St. Augustine и Ponte Vedra обслуживаем из Florida City",
      office: [
        { type: 'p', text: "Наш единственный офис — **33550 S Dixie Hwy, Suite 102, Florida City, FL 33034**. Офиса в St. Augustine, St. Augustine Beach и Ponte Vedra нет. До мэрии без плотного трафика около 340 миль и около 6 часов 25 минут. Точка Ponte Vedra, которую мы посчитали, — около 370 миль и около 7 часов. Визит во Florida City — по записи." },
        { type: 'p', text: "Часы: понедельник–пятница с 9 до 6, суббота по записи. Телефон (305) 859-3953, WhatsApp (971) 998-7313. В рабочее время агент перезванивает в течение часа." }
      ],
      faqTitle: "Страховка автомобиля в St. Augustine и Ponte Vedra: вопросы",
      faq: [
        { q: "Почему эта страница покрывает Ponte Vedra?", a: "Ponte Vedra Beach — не город. Census не публикует его как place. Страница использует slug St. Augustine и прямо говорит, что Ponte Vedra — неинкорпорированный округ St. Johns. Адрес гаража всё равно должен быть местом, где машина ночует." },
        { q: "У вас есть офис здесь?", a: "Нет. Единственный офис во Florida City. До мэрии около 340 миль и около 6 часов 25 минут без плотного трафика. Работа — по телефону, в WhatsApp, по SMS и почте." },
        { q: "Matthew затопил центр St. Augustine?", a: "Центр ураганов пишет о воде до 4 футов над землёй в городе, особенно у набережной и реки San Sebastian, и о потере дюны в Ponte Vedra Beach. Машине в этой воде нужен comprehensive, который уже был на полисе." },
        { q: "UM обязательна?", a: "Нет. Её предлагают вместе с BI, и отказ только письменный. Без BI UM, как правило, не купить." },
        { q: "Можно застраховать машину с иностранными правами?", a: "Иногда можно. Нерезидент может ездить с действующими иностранными правами. Резиденту Флориды на права штата есть 30 дней, и для регистрации нужен полис Флориды. Одобрение мы не обещаем." }
      ],
      sources: sources("ru", [...SRC]),
    },
  },
};
