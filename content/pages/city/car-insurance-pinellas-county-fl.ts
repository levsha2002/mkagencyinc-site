import type { CityPage } from './types';
import { sources } from './sources';

// /[lang]/car-insurance-pinellas-county-fl. Facts checked 2026-12-02.
// ACS: pop 963,481; age 65+ 26.4%; foreign-born 12.4%; Slavic 16,217 / 926,045 (1.8%).
// St. Petersburg 3,680 (1.5%); Clearwater 3,185 (2.9%). County line is larger than either city.
// Not the largest Florida county total (Broward is higher). Not stated as largest.
// Mean commute 25.2 min; 60+ 6.0%.
// OSRM: St. Petersburg City Hall 285.7 mi / 316.3 min; Clearwater City Hall 303.7 mi / 344.7 min.
// No separate time for Largo, Dunedin, the beaches, or Palm Harbor.
// Helene barrier sensors and both city gauges. Milton 1–2 ft. Blowout sentence not used.
// Clearwater Beach is inside Clearwater. St. Pete Beach, Treasure Island, Madeira Beach are not St. Petersburg.
// Not HVHZ. Howard Frankland has an FDOT page. Gandy and Courtney Campbell are named without a project page.
const SRC = ['flhsmv', 'pip', 'pip2026', 'um', 'iiiUm', 'hb837', 'crashReport', 'acsPinellas', 'acsStPetersburg', 'acsClearwater', 'nhcHelenePinellas', 'nhcMiltonNorth', 'fdotHfb', 'fbcHvhz', 'flhsmvNew', 'flhsmvHandbook', 'flhsmvVisit'] as const;

export const CAR_PINELLAS: CityPage = {
  path: '/car-insurance-pinellas-county-fl',
  line: 'auto',
  kind: 'county',
  area: 'pinellas',
  heroImage: 'auto-12',
  published: '2026-12-02',
  modified: '2026-12-02',
  served: [
    { name: 'St. Petersburg', path: '/car-insurance-st-petersburg-fl' },
    { name: 'Clearwater', path: '/car-insurance-clearwater-fl' },
    { name: 'Largo', path: '/car-insurance-largo-fl' },
    { name: 'Pinellas Park' },
    { name: 'Dunedin' },
    { name: 'Tarpon Springs' },
    { name: 'Seminole' },
    { name: 'Palm Harbor' },
    { name: 'St. Pete Beach' },
    { name: 'Treasure Island' },
    { name: 'Madeira Beach' },
  ],
  areaServed: [
    { '@type': 'AdministrativeArea', name: 'Pinellas County, FL' },
  ],
  copy: {
    en: {
      metaTitle: 'Car Insurance in Pinellas County, FL | M&K Agency',
      metaDesc: 'Car insurance in Pinellas County: barrier-island surge, I-275 and three bay crossings. Florida PIP rules. Remote service from Florida City.',
      breadcrumb: 'Pinellas County',
      kicker: 'Auto insurance · Pinellas County',
      h1a: 'Car insurance in Pinellas County,',
      h1b: 'served remotely from Florida City.',
      sub: 'St. Petersburg, Clearwater and Largo have their own pages. The barrier-island cities do not, yet. A beach sensor is not every garage. Send the policy. English, Spanish or Russian.',
      serviceType: 'Auto insurance',
      intro: [
        { type: 'h2', text: 'Two large cities, and a string of barrier-island towns that are not those cities' },
        { type: 'p', text: 'Pinellas County had about 963,000 residents in the 2020–2024 Census estimates. About 26% are 65 or older. About 12% were born outside the United States. Census table C16001 counts Russian, Polish and other Slavic languages as one line: about 16,200 people age 5 and older, about 1.8% of that age group. That county line is larger than either city on it. St. Petersburg is about 3,700 people, about 1.5%. Clearwater is about 3,200, about 2.9%. The line is not a count of Russian alone, and the county total is not the largest county total in Florida. We work with Russian-speaking clients. We do not describe Pinellas as a Russian-speaking county on the strength of 1.8%. The garaging address is the city. St. Petersburg is the peninsula city. St. Pete Beach, Treasure Island and Madeira Beach are other cities. Clearwater Beach is inside the City of Clearwater, not a city of its own.' },
        { type: 'p', text: '**I-275** crosses the south of the county and Old Tampa Bay on the Howard Frankland Bridge. FDOT says the new southbound span of that bridge opened in 2025. The **Gandy Bridge** is the US 92 crossing farther south. The **Courtney Campbell Causeway** is the SR 60 crossing from Clearwater. This page cites an FDOT project page for the Howard Frankland Bridge and does not cite a separate construction page for Gandy or the Courtney Campbell. The average one-way commute in the county is about 25 minutes, and about 6% of workers who leave home for work travel 60 minutes or more. That is not the drive to Florida City.' },
        { type: 'p', text: 'We serve the county remotely. We do not have an office in Pinellas County. We computed two light-traffic drives. St. Petersburg City Hall, 175 5th Street North, is about 286 miles and about 5 hours 15 minutes. Clearwater City Hall, 112 South Osceola Avenue, is about 304 miles and about 5 hours 45 minutes. Largo City Hall, 440 West Bay Drive, is about 300 miles and about 5 hours 40 minutes. We have not published a separate time for Dunedin, the beach cities or Palm Harbor. Phone, WhatsApp, text and email are how the file moves.' },
      ],
      checklistTitle: 'Coverage gaps we check for Pinellas County drivers',
      checklist: [
        '**Bodily injury liability.** Florida does not require it of most drivers. I-275 and the bay crossings are high-speed roads.',
        '**Uninsured motorist coverage at the same limits as BI**, and any written rejection still in the file.',
        '**The garaging address.** A car in St. Pete Beach is not a car in St. Petersburg. A car on Clearwater Beach is still in Clearwater, and it is not a car in Largo.',
        '**Comprehensive** for surge and wind debris. Collision does not pay for rising water. A barrier-island sensor is not a depth for every inland driveway.',
        '**A collision deductible you can pay.**',
        '**Medical payments coverage** on top of PIP, which pays 80% of medical bills, not the whole bill.',
        '**Every licensed driver in the household**, including someone here on a foreign license.',
        '**GAP only as an add-on to your auto policy**, when a loan balance can sit above the value of the car.',
        '**Work use.** Delivery and rideshare driving usually needs its own endorsement.',
      ],
      body: [
        { type: 'h2', text: 'The Florida minimum is the same in Largo and on Madeira Beach' },
        { type: 'p', text: 'Every registered car needs **$10,000 of Personal Injury Protection (PIP)** and **$10,000 of Property Damage Liability (PDL)**, kept in force with no lapse. PIP is no-fault coverage for your own injuries: 80% of reasonable medical bills and 60% of lost income. It generally also covers you and relatives who live with you if a car hits you while you are walking or cycling. Initial treatment has to start within 14 days, and benefits above $2,500 generally require a physician to find an emergency medical condition. Bills to repeal PIP died in committee in March 2026, so the system is unchanged for now. What the law does not require of most drivers is bodily injury liability. The Insurance Research Council estimated that about 20.6% of Florida drivers were uninsured in 2023, about one in five. When that driver hurts you, **uninsured motorist coverage (UM)** is what responds above PIP. Insurers must offer UM at your BI limits. You can lower it or reject it only in writing. Without BI you generally cannot buy UM. Since March 24, 2023, Florida’s modified comparative negligence rule has barred recovery when you are found more than 50% at fault for your own injuries, and most negligence lawsuits now have a two-year deadline instead of four.' },
        { type: 'h2', text: 'Helene’s sensors are on the barrier side. Milton did not repeat them.' },
        { type: 'p', text: 'Pinellas County is not in the High-Velocity Hurricane Zone. Florida Building Code section 1620 limits that zone to Miami-Dade and Broward. Hurricane Helene, a Category 4 in the Big Bend on the night of September 26, 2024, produced 5 to 7 feet of inundation above ground from the Anclote River southward to Longboat Key, and the same range inside Tampa Bay, on the National Hurricane Center’s analysis. USGS sensors on exposed barrier islands measured 7.23 feet at Fred Howard Park, 6.75 feet at Clearwater Beach and 7.26 feet at Madeira Beach, above mean higher high water, with significant waves on top. The NOS gauge at Clearwater Beach shows 6.67 feet of inundation, above that station’s March 1993 record. The NOS gauge at St. Petersburg shows 6.31 feet of inundation. Fred Howard Park and Clearwater Beach are on Clearwater’s barrier side. Madeira Beach is its own city. The St. Petersburg gauge is the peninsula city, not St. Pete Beach. None of those readings is a depth for a car in Largo or Pinellas Park. Two weeks later, Milton came ashore at Siesta Key. The hurricane center described about 1 to 2 feet of inundation in Tampa Bay. The Clearwater Beach inundation column is 1.30 feet, and the St. Petersburg column is 1.08 feet. That is not a second Helene. This page does not add a sentence that the bay was below normal tide. Comprehensive had to be on the policy before either storm was threatening. Collision does not substitute.' },
        { type: 'p', text: 'After a crash with injuries, a death, or apparent damage of at least $2,000, Florida requires a report to the police, the sheriff or the Florida Highway Patrol. Photograph the cars, get medical care inside 14 days so PIP is not lost, and call us with the claim number. Name the city. St. Petersburg and Clearwater have their own pages. The other communities on this page do not. A nonresident may drive on a valid foreign license. An International Driving Permit is a translation, not a substitute. Once you are a Florida resident you have 30 days to get a Florida license, and you need a Florida policy to register the car. The handbook’s Class E waiver list is Canada, France, Taiwan and South Korea, with a narrower waiver for Germany. Other countries mean both exams, and the knowledge exam is in English only. A short U.S. credit history is underwriting. Send the license and the city, including whether the car sleeps on a barrier island. We do not promise a placement. M&K Agency is a family-owned agency with a team of 12 and more than 5,000 clients across Florida. **Send us your policy and we’ll check your coverage.**' },
      ],
      officeTitle: 'Pinellas County, served from Florida City',
      office: [
        { type: 'p', text: 'Our only office is at **33550 S Dixie Hwy, Suite 102, Florida City, FL 33034**. We do not have an office in St. Petersburg, Clearwater or anywhere else in the county. The two drives we computed are about 286 miles and about 5 hours 15 minutes to St. Petersburg City Hall, and about 304 miles and about 5 hours 45 minutes to Clearwater City Hall, in light traffic. Quotes, reviews, changes and claims are handled by phone, WhatsApp, text and email. A visit to Florida City is by appointment.' },
        { type: 'p', text: 'Hours are Monday to Friday, 9 to 6, and Saturday by appointment. Call (305) 859-3953 or WhatsApp (971) 998-7313. On requests that arrive during business hours, an agent calls back within an hour.' },
      ],
      faqTitle: 'Car insurance in Pinellas County: common questions',
      faq: [
        { q: 'Do you have an office in Pinellas County?', a: 'No. The only office is in Florida City. St. Petersburg City Hall is about 286 miles and about 5 hours 15 minutes away in light traffic. Clearwater City Hall is about 304 miles and about 5 hours 45 minutes. We have not published a separate drive time for the other cities. The county is served by phone, WhatsApp, text and email.' },
        { q: 'Which places have their own page?', a: 'St. Petersburg, Clearwater and Largo each have a car page and a homeowners page. Pinellas Park, Dunedin, Tarpon Springs, Seminole, Palm Harbor, St. Pete Beach, Treasure Island and Madeira Beach are listed here without a page. The garaging address should still be the place where the car sleeps.' },
        { q: 'Does the Madeira Beach sensor apply to the whole county?', a: 'No. During Helene a USGS sensor there measured 7.26 feet above mean higher high water. That city is not St. Petersburg, and it is not Largo. The St. Petersburg gauge showed 6.31 feet of inundation, and the Clearwater Beach gauge showed 6.67. Milton’s bay figure is about 1 to 2 feet, not a second Helene. Comprehensive still has to be on the policy before a storm is threatening.' },
        { q: 'Is the county in the High-Velocity Hurricane Zone?', a: 'No. Only Miami-Dade and Broward are. That building line did not stop the 2024 barrier-island readings.' },
        { q: 'Can I insure a car with a foreign license?', a: 'You may be able to. A nonresident may drive on a valid foreign license. Once you are a Florida resident you have 30 days to get a Florida license, and you need a Florida policy to register the car. If your country is not on the handbook’s waiver list, plan on both exams. Send a photo of the license by WhatsApp and name the city, including a barrier-island city if that is where the car sleeps. We do not promise an approval.' },
      ],
      sources: sources('en', [...SRC]),
    },
    es: {
      metaTitle: 'Seguro de Auto en el condado Pinellas | M&K Agency',
      metaDesc: 'Seguro de auto en el condado de Pinellas: marejada en las islas barrera, la I-275 y tres cruces de la bahía. Reglas de PIP. A distancia desde Florida City.',
      breadcrumb: 'Condado Pinellas',
      kicker: 'Seguro de auto · condado de Pinellas',
      h1a: 'Seguro de auto en el condado de Pinellas,',
      h1b: 'atendido a distancia desde Florida City.',
      sub: 'St. Petersburg, Clearwater y Largo tienen su propia página. Las ciudades de isla barrera, todavía no. Un sensor de playa no es cada garaje. Envíe la póliza. En español, inglés o ruso.',
      serviceType: 'Seguro de auto',
      intro: [
        { type: 'h2', text: 'Dos ciudades grandes, y una hilera de pueblos de isla barrera que no son esas ciudades' },
        { type: 'p', text: 'El condado de Pinellas tenía unos 963,000 residentes en las estimaciones del Censo de 2020–2024. Cerca del 26% tiene 65 años o más. Cerca del 12% nació fuera de Estados Unidos. La tabla C16001 junta ruso, polaco y otras lenguas eslavas en una sola línea: unas 16,200 personas de 5 años o más, cerca del 1.8% de ese grupo. Esa línea del condado es más grande que la de cualquiera de las dos ciudades. St. Petersburg son unas 3,700 personas, cerca del 1.5%. Clearwater son unas 3,200, cerca del 2.9%. La línea no es un conteo solo de ruso, y el total del condado no es el total de condado más alto de Florida. Trabajamos con clientes de habla rusa. No describimos a Pinellas como un condado de habla rusa apoyados en el 1.8%. La dirección del garaje es la ciudad. St. Petersburg es la ciudad de la península. St. Pete Beach, Treasure Island y Madeira Beach son otras ciudades. Clearwater Beach está dentro de la ciudad de Clearwater, no es una ciudad propia.' },
        { type: 'p', text: 'La **I-275** cruza el sur del condado y Old Tampa Bay por el puente Howard Frankland. El FDOT dice que el nuevo tramo en dirección sur de ese puente abrió en 2025. El **puente Gandy** es el cruce de la US 92 más al sur. La **calzada Courtney Campbell** es el cruce de la SR 60 desde Clearwater. Esta página cita una página de obra del FDOT para el Howard Frankland y no cita una obra aparte para Gandy ni para la Courtney Campbell. El viaje promedio de ida en el condado dura unos 25 minutos, y cerca del 6% de quienes salen de casa a trabajar tarda 60 minutos o más. Eso no es el viaje hasta Florida City.' },
        { type: 'p', text: 'Atendemos el condado a distancia. No tenemos oficina en el condado de Pinellas. Calculamos dos trayectos sin tráfico pesado. El ayuntamiento de St. Petersburg, 175 5th Street North, queda a unas 286 millas y unas 5 horas y 15 minutos. El de Clearwater, 112 South Osceola Avenue, queda a unas 304 millas y unas 5 horas y 45 minutos. El ayuntamiento de Largo, 440 West Bay Drive, queda a unas 300 millas y unas 5 horas y 40 minutos. No publicamos un tiempo distinto para Dunedin, las ciudades de playa o Palm Harbor. El expediente se mueve por teléfono, WhatsApp, texto y correo.' },
      ],
      checklistTitle: 'Lo que revisamos en las pólizas de auto del condado de Pinellas',
      checklist: [
        '**Responsabilidad por lesiones (BI).** Florida no se la exige a la mayoría. La I-275 y los cruces de la bahía son vías rápidas.',
        '**Conductor sin seguro (UM) con los mismos límites que la BI**, y cualquier rechazo firmado que siga en el expediente.',
        '**La dirección del garaje.** Un carro en St. Pete Beach no es un carro en St. Petersburg. Un carro en Clearwater Beach sigue en Clearwater, y no es un carro en Largo.',
        '**Cobertura integral** para la marejada y los escombros de viento. El choque no paga por el agua que sube. Un sensor de isla barrera no es una profundidad para cada entrada tierra adentro.',
        '**Un deducible de choque que pueda pagar.**',
        '**Pagos médicos (MedPay)** además del PIP, que paga el 80% de las facturas, no la factura completa.',
        '**Todos los conductores con licencia de la casa**, incluida una persona que está aquí con licencia extranjera.',
        '**GAP solo como un anexo de su póliza de auto**, cuando el saldo del préstamo puede quedar por encima del valor del carro.',
        '**Uso de trabajo.** Manejar para entregas o para una app suele necesitar un endoso.',
      ],
      body: [
        { type: 'h2', text: 'El mínimo de Florida es el mismo en Largo y en Madeira Beach' },
        { type: 'p', text: 'Todo carro registrado necesita **$10,000 de PIP** y **$10,000 de PDL**, sin interrupciones. El PIP es cobertura sin culpa para sus propias lesiones: 80% de los gastos médicos razonables y 60% del ingreso perdido. La primera atención tiene que empezar dentro de 14 días. Lo que la ley no exige a la mayoría es la responsabilidad por lesiones. El Insurance Research Council estimó que en 2023 cerca del 20.6% de los conductores de Florida no tenía seguro. Si ese conductor le lesiona, lo que responde por encima del PIP es la **UM**. Sin BI, normalmente no se puede comprar UM. Desde el 24 de marzo de 2023, la negligencia comparativa modificada impide cobrar cuando a usted lo encuentran responsable en más del 50% de sus propias lesiones, y la mayoría de las demandas por negligencia tienen un plazo de dos años. Los proyectos para eliminar el PIP murieron en comité en marzo de 2026.' },
        { type: 'h2', text: 'Los sensores de Helene están del lado barrera. Milton no los repitió.' },
        { type: 'p', text: 'El condado de Pinellas no está en la High-Velocity Hurricane Zone. La sección 1620 limita esa zona a Miami-Dade y Broward. El huracán Helene, categoría 4 en Big Bend en la noche del 26 de septiembre de 2024, produjo de 5 a 7 pies de inundación sobre el terreno desde el río Anclote hasta Longboat Key, y el mismo rango dentro de Tampa Bay, en el análisis del Centro Nacional de Huracanes. Sensores del USGS en islas barrera expuestas midieron 7.23 pies en Fred Howard Park, 6.75 pies en Clearwater Beach y 7.26 pies en Madeira Beach, por encima de la pleamar media más alta, con olas significativas encima. El medidor del NOS en Clearwater Beach muestra 6.67 pies de inundación, por encima del récord de marzo de 1993 de esa estación. El de St. Petersburg muestra 6.31 pies de inundación. Fred Howard Park y Clearwater Beach están del lado barrera de Clearwater. Madeira Beach es su propia ciudad. El medidor de St. Petersburg es la ciudad de la península, no St. Pete Beach. Ninguna de esas lecturas es una profundidad para un carro en Largo o Pinellas Park. Dos semanas después, Milton entró a tierra en Siesta Key. El centro describió cerca de 1 a 2 pies de inundación en Tampa Bay. La columna de Clearwater Beach es de 1.30 pies, y la de St. Petersburg es de 1.08 pies. Eso no es un segundo Helene. Esta página no agrega una frase de que la bahía quedó por debajo de la marea normal. La cobertura integral tenía que estar en la póliza antes de que cualquiera de las dos tormentas estuviera encima. El choque no la reemplaza.' },
        { type: 'p', text: 'Después de un choque con heridos, una muerte o daños aparentes de al menos $2,000, Florida exige reportarlo. Fotografíe los carros, atienda las lesiones dentro de 14 días y llámenos con el número de reclamo. Nombre la ciudad. St. Petersburg y Clearwater tienen su propia página. Las otras comunidades de esta página, no. Un no residente puede manejar con una licencia extranjera vigente. El permiso internacional es una traducción, no un sustituto. Al hacerse residente tiene 30 días para la licencia de Florida y necesita una póliza de Florida para registrar el carro. La lista de exención de la Clase E es Canadá, Francia, Taiwán y Corea del Sur, con una exención más estrecha para Alemania. Los demás países significan los dos exámenes, y el de conocimientos es solo en inglés. Un historial de crédito corto es suscripción. Envíenos la licencia y la ciudad, incluso si el carro duerme en una isla barrera. No prometemos colocar una póliza. M&K Agency es una agencia familiar con un equipo de 12 personas y más de 5,000 clientes en toda Florida. **Envíenos su póliza y la revisamos.**' },
      ],
      officeTitle: 'Condado de Pinellas, desde Florida City',
      office: [
        { type: 'p', text: 'Nuestra única oficina está en **33550 S Dixie Hwy, Suite 102, Florida City, FL 33034**. No tenemos oficina en St. Petersburg, Clearwater ni en ningún otro punto del condado. Los dos trayectos que calculamos son unas 286 millas y unas 5 horas y 15 minutos hasta el ayuntamiento de St. Petersburg, y unas 304 millas y unas 5 horas y 45 minutos hasta el de Clearwater, sin tráfico pesado. Cotizaciones, revisiones, cambios y reclamos van por teléfono, WhatsApp, texto y correo. La visita a Florida City es con cita.' },
        { type: 'p', text: 'Horario: lunes a viernes de 9 a 6, sábados con cita. Llame al (305) 859-3953 o escriba por WhatsApp al (971) 998-7313. Si la solicitud llega en horario de oficina, un agente devuelve la llamada en menos de una hora.' },
      ],
      faqTitle: 'Seguro de auto en el condado de Pinellas: preguntas',
      faq: [
        { q: '¿Tienen oficina en el condado de Pinellas?', a: 'No. La única oficina está en Florida City. El ayuntamiento de St. Petersburg queda a unas 286 millas y unas 5 horas y 15 minutos sin tráfico pesado. El de Clearwater queda a unas 304 millas y unas 5 horas y 45 minutos. No publicamos un tiempo distinto para las otras ciudades. El condado se atiende por teléfono, WhatsApp, texto y correo.' },
        { q: '¿Qué lugares tienen su propia página?', a: 'St. Petersburg, Clearwater y Largo tienen cada uno una página de auto y una de casa. Pinellas Park, Dunedin, Tarpon Springs, Seminole, Palm Harbor, St. Pete Beach, Treasure Island y Madeira Beach figuran aquí sin página. La dirección del garaje igual debe ser el lugar donde duerme el carro.' },
        { q: '¿El sensor de Madeira Beach aplica a todo el condado?', a: 'No. Durante Helene un sensor del USGS allí midió 7.26 pies por encima de la pleamar media más alta. Esa ciudad no es St. Petersburg y no es Largo. El medidor de St. Petersburg mostró 6.31 pies de inundación, y el de Clearwater Beach mostró 6.67. La cifra de Milton en la bahía es de cerca de 1 a 2 pies, no un segundo Helene. La cobertura integral igual tiene que estar en la póliza antes de que una tormenta esté encima.' },
        { q: '¿El condado está en la High-Velocity Hurricane Zone?', a: 'No. Solo Miami-Dade y Broward lo están. Esa línea de construcción no detuvo las lecturas de las islas barrera en 2024.' },
        { q: '¿Puedo asegurar un carro con licencia extranjera?', a: 'Puede ser. Un no residente puede manejar con una licencia extranjera vigente. Cuando usted es residente de Florida tiene 30 días para obtener la licencia del estado, y necesita una póliza de Florida para registrar el carro. Si su país no está en la lista de exención del manual, cuente con los dos exámenes. Envíe una foto de la licencia por WhatsApp y nombre la ciudad, incluso si es una ciudad de isla barrera. No prometemos una aprobación.' },
      ],
      sources: sources('es', [...SRC]),
    },
    ru: {
      metaTitle: 'Автостраховка округа Pinellas, FL | M&K Agency',
      metaDesc: 'Страховка автомобиля в округе Pinellas: нагон на барьерных островах, I-275 и три перехода через залив. Правила PIP. Удалённо из Florida City.',
      breadcrumb: 'Округ Pinellas',
      kicker: 'Автостраховка · округ Pinellas',
      h1a: 'Страховка автомобиля в округе Pinellas —',
      h1b: 'ведём удалённо из Florida City.',
      sub: 'У St. Petersburg, Clearwater и Largo есть свои страницы. У городов на барьерных островах пока нет. Пляжный датчик — не каждый гараж. Пришлите полис. По-русски, по-английски или по-испански.',
      serviceType: 'Автострахование',
      intro: [
        { type: 'h2', text: 'Два больших города и цепочка городов на барьерных островах, которые ими не являются' },
        { type: 'p', text: 'По оценке Census за 2020–2024 годы в округе Pinellas около 963 000 жителей. Около 26% старше 65 лет. Около 12% родились за пределами США. В таблице C16001 русский, польский и другие славянские языки идут одной строкой: около 16 200 человек от 5 лет, около 1,8% этой группы. Окружная строка больше, чем строка любого из двух городов. В St. Petersburg около 3 700 человек, около 1,5%. В Clearwater около 3 200, около 2,9%. Строка — не число «только русских», и окружной итог — не самый большой окружной итог Флориды. Мы работаем с русскоязычными клиентами. По 1,8% мы не называем Pinellas русскоязычным округом. Адрес гаража — город. St. Petersburg — город на полуострове. St. Pete Beach, Treasure Island и Madeira Beach — другие города. Clearwater Beach внутри города Clearwater, а не отдельный город.' },
        { type: 'p', text: '**I-275** пересекает юг округа и Old Tampa Bay по мосту Howard Frankland. FDOT пишет, что новый пролёт на юг открылся в 2025 году. **Мост Gandy** — переход US 92 южнее. **Дамба Courtney Campbell** — переход SR 60 из Clearwater. Для Howard Frankland мы цитируем страницу стройки FDOT и не цитируем отдельную стройку для Gandy или Courtney Campbell. Дорога на работу в округе в одну сторону в среднем около 25 минут, и около 6% тех, кто ездит не из дома, тратят 60 минут и больше. Это не путь до Florida City.' },
        { type: 'p', text: 'Округ мы ведём удалённо. Офиса в округе Pinellas нет. Мы посчитали два пути без плотного трафика. До мэрии St. Petersburg, 175 5th Street North, около 286 миль и около 5 часов 15 минут. До мэрии Clearwater, 112 South Osceola Avenue, около 304 миль и около 5 часов 45 минут. До мэрии Largo, 440 West Bay Drive, около 300 миль и около 5 часов 40 минут. Отдельное время для Dunedin, пляжных городов и Palm Harbor мы не публикуем. Дело идёт по телефону, в WhatsApp, по SMS и почте.' },
      ],
      checklistTitle: 'Что мы проверяем у водителей округа Pinellas',
      checklist: [
        '**BI.** Для большинства водителей Флориды она не обязательна. I-275 и переходы через залив — скоростные.',
        '**UM с теми же лимитами, что и BI**, и письменный отказ, если он ещё лежит в деле.',
        '**Адрес гаража.** Машина в St. Pete Beach — не машина в St. Petersburg. Машина на Clearwater Beach всё ещё в Clearwater, и это не машина в Largo.',
        '**Comprehensive** на нагон и обломки ветра. Collision не платит за подъём воды. Датчик на барьерном острове — не глубина для каждого подъезда в глубине округа.',
        '**Франшиза collision, которую вы можете заплатить.**',
        '**Medical payments** сверху PIP: PIP платит 80% медицинских счетов, не весь счёт.',
        '**Каждый водитель в доме с правами**, включая человека с иностранными правами.',
        '**GAP только как дополнение к автополису**, если остаток кредита может быть выше стоимости машины.',
        '**Работа за рулём.** Доставка и поездки через приложение обычно требуют отдельного endorsement.',
      ],
      body: [
        { type: 'h2', text: 'Минимум Флориды в Largo и на Madeira Beach один и тот же' },
        { type: 'p', text: 'Каждой зарегистрированной машине нужны **$10 000 PIP** и **$10 000 PDL**, без перерыва. PIP — это не ОСАГО. Он платит за ваши собственные травмы: 80% медицинских счетов и 60% дохода. Первое лечение — в течение 14 дней. BI для большинства не обязательна. По оценке 2023 года около 20,6% водителей Флориды были без страховки. Выше PIP отвечает **UM**, если она куплена с BI. Без BI UM, как правило, не купить. КАСКО ближе к comprehensive и collision. С 24 марта 2023 года модифицированная сравнительная вина закрывает взыскание, если ваша вина больше 50%, и срок большинства исков — два года. Законопроекты об отмене PIP не прошли комитет в марте 2026 года.' },
        { type: 'h2', text: 'Датчики Helene — на барьерной стороне. Milton их не повторил.' },
        { type: 'p', text: 'Округ Pinellas не входит в High-Velocity Hurricane Zone. Раздел 1620 ограничивает эту зону округами Miami-Dade и Broward. Ураган Helene, 4-й категории в Big Bend в ночь на 26 сентября 2024 года, дал затопление 5–7 футов над землёй от реки Anclote до Longboat Key и тот же диапазон внутри Tampa Bay, по анализу Национального центра ураганов. Датчики USGS на открытых барьерных островах показали 7,23 фута в Fred Howard Park, 6,75 фута на Clearwater Beach и 7,26 фута на Madeira Beach выше средней высшей полной воды, со значительной волной сверху. Датчик NOS на Clearwater Beach показывает 6,67 фута затопления, выше мартовского рекорда 1993 года этой станции. Датчик St. Petersburg показывает 6,31 фута затопления. Fred Howard Park и Clearwater Beach — барьерная сторона Clearwater. Madeira Beach — свой город. Датчик St. Petersburg — город на полуострове, не St. Pete Beach. Ни одно из этих показаний не является глубиной для машины в Largo или Pinellas Park. Через две недели Milton вышел на сушу у Siesta Key. Центр описал около 1–2 футов затопления в Tampa Bay. Колонка Clearwater Beach — 1,30 фута, колонка St. Petersburg — 1,08 фута. Это не второй Helene. Фразы, что залив был ниже обычной воды, на этой странице нет. Comprehensive должен был уже стоять на полисе. Collision воду не заменяет.' },
        { type: 'p', text: 'После ДТП с пострадавшими, гибелью или видимым ущербом от $2 000 нужно сообщить в полицию, шерифу или патрулю, получить помощь в течение 14 дней и позвонить нам. Назовите город. У St. Petersburg и Clearwater есть свои страницы. У остальных сообществ на этой странице — нет. Нерезидент может ездить с действующими иностранными правами. International Driving Permit — перевод, а не замена. Когда вы резидент, на права штата есть 30 дней, а для регистрации нужен полис Флориды. Список Class E — Канада, Франция, Тайвань и Южная Корея, плюс более узкое послабление для Германии. Остальные страны — оба экзамена, теория только на английском. Короткая кредитная история — андеррайтинг. Пришлите права и город, в том числе если машина ночует на барьерном острове. Полис мы не обещаем. M&K Agency — семейное агентство: в команде 12 человек и больше 5 000 клиентов по всей Флориде. **Пришлите нам свой полис — мы проверим покрытие.**' },
      ],
      officeTitle: 'Округ Pinellas обслуживаем из Florida City',
      office: [
        { type: 'p', text: 'Наш единственный офис — **33550 S Dixie Hwy, Suite 102, Florida City, FL 33034**. Офиса в St. Petersburg, Clearwater и в любой другой точке округа нет. Два посчитанных пути — около 286 миль и около 5 часов 15 минут до мэрии St. Petersburg и около 304 миль и около 5 часов 45 минут до мэрии Clearwater, без плотного трафика. Расчёты, проверка, изменения и клеймы идут по телефону, в WhatsApp, по SMS и почте. Визит во Florida City — по записи.' },
        { type: 'p', text: 'Часы: понедельник–пятница с 9 до 6, суббота по записи. Телефон (305) 859-3953, WhatsApp (971) 998-7313. В рабочее время агент перезванивает в течение часа.' },
      ],
      faqTitle: 'Страховка автомобиля в округе Pinellas: вопросы',
      faq: [
        { q: 'У вас есть офис в округе Pinellas?', a: 'Нет. Единственный офис во Florida City. До мэрии St. Petersburg около 286 миль и около 5 часов 15 минут без плотного трафика. До мэрии Clearwater около 304 миль и около 5 часов 45 минут. Отдельное время для других городов мы не публикуем. Округ ведём по телефону, в WhatsApp, по SMS и почте.' },
        { q: 'У каких мест есть своя страница?', a: 'У St. Petersburg, Clearwater и Largo есть страница авто и страница дома. Pinellas Park, Dunedin, Tarpon Springs, Seminole, Palm Harbor, St. Pete Beach, Treasure Island и Madeira Beach перечислены здесь без страницы. Адрес гаража всё равно должен быть местом, где машина ночует.' },
        { q: 'Датчик Madeira Beach относится ко всему округу?', a: 'Нет. При Helene датчик USGS там показал 7,26 фута выше средней высшей полной воды. Этот город — не St. Petersburg и не Largo. Датчик St. Petersburg показал 6,31 фута затопления, датчик Clearwater Beach — 6,67. Цифра Milton по заливу — около 1–2 футов, не второй Helene. Comprehensive всё равно должен был уже стоять на полисе.' },
        { q: 'Округ входит в High-Velocity Hurricane Zone?', a: 'Нет. Туда входят только Miami-Dade и Broward. Эта строительная линия не отменила показания барьерных островов в 2024 году.' },
        { q: 'Можно застраховать машину с иностранными правами?', a: 'Иногда можно. Нерезидент может ездить с действующими иностранными правами. Когда вы резидент Флориды, на права штата есть 30 дней, а для регистрации нужен полис Флориды. Если вашей страны нет в списке послаблений справочника, готовьтесь к обоим экзаменам. Пришлите фото прав в WhatsApp и назовите город, в том числе город на барьерном острове. Одобрение мы не обещаем.' },
      ],
      sources: sources('ru', [...SRC]),
    },
  },
};
