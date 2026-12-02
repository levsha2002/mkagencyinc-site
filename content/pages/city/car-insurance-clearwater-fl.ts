import type { CityPage } from './types';
import { sources } from './sources';

// /[lang]/car-insurance-clearwater-fl. Facts checked 2026-12-02.
// ACS: pop 117,247; age 65+ 24.1%; foreign-born 17.2%; Slavic 3,185 / 111,706 (2.9%);
// English less than very well 1,444 (45.3% of that line).
// Mean commute 22.7 min; 60+ 3.6%.
// OSRM Census geocode 112 S Osceola Ave: 303.7 mi / 344.7 min.
// Clearwater Beach is inside the City of Clearwater (one NFIP community). Not every mainland lot.
// Helene NHC: USGS 7.23 ft Fred Howard Park, 6.75 ft Clearwater Beach, waves on top;
// NOS Clearwater Beach inundation 6.67 ft MHHW, station record to 1973, above the March 1993 mark.
// Narrative typo “Clearwater Bach” read as Clearwater Beach, matching station CWBF1.
// Table gust 62 kt at Clearwater (KPIE).
// Milton: Clearwater Beach inundation column 1.30 ft. Bay narrative 1–2 ft. Blowout sentence not used.
// Courtney Campbell is SR 60. No separate FDOT project page cited. Not HVHZ.
const SRC = ['flhsmv', 'pip', 'pip2026', 'um', 'iiiUm', 'hb837', 'crashReport', 'acsClearwater', 'nhcHelenePinellas', 'nhcMiltonNorth', 'fdotHfb', 'fbcHvhz', 'flhsmvNew', 'flhsmvHandbook', 'flhsmvVisit'] as const;

export const CAR_CLEARWATER: CityPage = {
  path: '/car-insurance-clearwater-fl',
  line: 'auto',
  kind: 'city',
  area: 'clearwater',
  parent: '/car-insurance-pinellas-county-fl',
  heroImage: 'auto-07',
  published: '2026-12-02',
  modified: '2026-12-02',
  areaServed: [
    { '@type': 'City', name: 'Clearwater, FL' },
    { '@type': 'AdministrativeArea', name: 'Pinellas County, FL' },
  ],
  copy: {
    en: {
      metaTitle: 'Car Insurance in Clearwater, FL | M&K Agency',
      metaDesc: 'Car insurance in Clearwater: the Courtney Campbell Causeway, Clearwater Beach surge, Florida PIP. Remote service from our Florida City office.',
      breadcrumb: 'Clearwater',
      kicker: 'Auto insurance · Clearwater, FL',
      h1a: 'Car insurance in Clearwater, FL,',
      h1b: 'for a city whose beach is inside the city and whose gauge is not every lot.',
      sub: 'A shorter local commute than St. Petersburg, a barrier beach in the same city, and about six hours from our only office. Send the policy. English, Spanish or Russian.',
      serviceType: 'Auto insurance',
      intro: [
        { type: 'h2', text: 'Clearwater Beach is this city. The mainland is not the beach sensor.' },
        { type: 'p', text: 'Clearwater had about 117,000 residents in the 2020–2024 Census estimates. About 24% are 65 or older. About 17% were born outside the United States, a higher share than St. Petersburg. Census table C16001 counts Russian, Polish and other Slavic languages as one line: about 3,200 people age 5 and older, about 2.9% of that age group. About 1,400 of the people on that line speak English less than “very well.” The line is not a count of Russian alone. We work with Russian-speaking clients. We do not describe the city as a Russian-speaking place on the strength of 2.9%. The garaging address matters inside the city. Clearwater Beach is part of the City of Clearwater. FEMA does not list it as a separate flood community. A car that sleeps on the beach is still a Clearwater car, and it is not the same exposure as a car that sleeps miles inland on the mainland. It is also not a car in Dunedin, Largo or St. Petersburg.' },
        { type: 'p', text: 'The **Courtney Campbell Causeway** is the SR 60 crossing from Clearwater to Tampa. This page names that crossing and does not cite a separate construction page for it. The causeway to Clearwater Beach stays inside the city. **US 19** is the north–south commercial road on the mainland. I-275 and the Howard Frankland Bridge are the St. Petersburg crossing, south of here. FDOT’s account of that bridge, including the southbound span that opened in 2025, is a fact for drivers who use it. It is not the causeway at the end of SR 60. The average one-way commute in Clearwater is about 23 minutes, and about 4% of workers who leave home for work travel 60 minutes or more. That is a shorter tail than St. Petersburg’s. It is not the drive to Florida City.' },
        { type: 'p', text: 'We do not have an office in Clearwater. The light-traffic route from our Florida City office to City Hall, 112 South Osceola Avenue, is about 304 miles and about 5 hours 45 minutes. Quotes, changes and claim calls are by phone, WhatsApp, text and email.' },
      ],
      checklistTitle: 'Coverage gaps we check for Clearwater drivers',
      checklist: [
        '**Bodily injury liability.** Florida does not require it of most drivers. SR 60 and US 19 are high-speed roads.',
        '**Uninsured motorist coverage at the same limits as BI**, and any written rejection still in the file.',
        '**The garaging address.** A car on Clearwater Beach and a car on the mainland are both in the city, and they are not the same place to write down. Neither is an address in Dunedin or Largo.',
        '**Comprehensive** for surge and wind debris. Collision does not pay for rising water. The beach gauges are not a depth for every mainland driveway.',
        '**A collision deductible you can pay.**',
        '**Medical payments coverage** on top of PIP, which pays 80% of medical bills, not the whole bill.',
        '**Every licensed driver in the household**, including someone here on a foreign license.',
        '**GAP only as an add-on to your auto policy**, when a loan balance can sit above the value of the car.',
        '**Work use.** Delivery and rideshare driving usually needs its own endorsement.',
      ],
      body: [
        { type: 'h2', text: 'The Florida minimum is the same on the causeway' },
        { type: 'p', text: 'Every registered car needs **$10,000 of Personal Injury Protection (PIP)** and **$10,000 of Property Damage Liability (PDL)**, kept in force with no lapse. PIP is no-fault coverage for your own injuries: 80% of reasonable medical bills and 60% of lost income. It generally also covers you and relatives who live with you if a car hits you while you are walking or cycling. Initial treatment has to start within 14 days, and benefits above $2,500 generally require a physician to find an emergency medical condition. Bills to repeal PIP died in committee in March 2026, so the system is unchanged for now.' },
        { type: 'p', text: 'What the law does not require of most drivers is bodily injury liability. The Insurance Research Council estimated that about 20.6% of Florida drivers were uninsured in 2023, about one in five. When that driver hurts you, **uninsured motorist coverage (UM)** is what responds above PIP. Insurers must offer UM at your BI limits. You can lower it or reject it only in writing. Without BI you generally cannot buy UM. If the household has two or more cars, ask whether UM is stacked. Since March 24, 2023, Florida’s modified comparative negligence rule has barred recovery from the other driver when you are found more than 50% at fault for your own injuries, and most negligence lawsuits now have a two-year deadline instead of four.' },
        { type: 'h2', text: 'Two instruments on the beach, and neither one is the whole city' },
        { type: 'p', text: 'Clearwater is not in the High-Velocity Hurricane Zone. Florida Building Code section 1620 limits that zone to Miami-Dade and Broward. The building line does not change an auto policy. Hurricane Helene made landfall in the Big Bend as a Category 4 on the night of September 26, 2024. The National Hurricane Center found 5 to 7 feet of inundation above ground from the Anclote River southward to Longboat Key. In Pinellas it lists USGS sensors on exposed barrier islands: 7.23 feet at Fred Howard Park, 6.75 feet at Clearwater Beach and 7.26 feet at Madeira Beach, above mean higher high water, with significant waves on top. Fred Howard Park and Clearwater Beach are on this city’s barrier side. Madeira Beach is not. Nearby, the NOS tide gauge at Clearwater Beach, with a station record back to 1973, measured 6.67 feet above mean higher high water and passed the previous record from the March 1993 storm. The center’s table also lists a 62-knot gust at Clearwater (KPIE). Those beach readings are the right context for a car left on the island. They are not a water depth we assign to a driveway miles inland. A car in that water is a comprehensive claim, and only if comprehensive was already on the policy. Collision does not substitute.' },
        { type: 'p', text: 'Two weeks later, Milton came ashore at Siesta Key. The hurricane center described about 1 to 2 feet of inundation in Tampa Bay, where the winds north of landfall were mostly offshore. The Clearwater Beach gauge’s inundation column for Milton is 1.30 feet. That is not a second Helene, and this page does not add a sentence that the bay was below normal tide. After a crash with injuries, a death, or apparent damage of at least $2,000, Florida requires a report to the police, the sheriff or the Florida Highway Patrol. Photograph the cars, get medical care inside 14 days so PIP is not lost, and call us with the claim number.' },
        { type: 'h2', text: 'A foreign license, and a beach address that has to be named' },
        { type: 'p', text: 'A visitor who is still a nonresident may drive with a valid license from the country where they live, carried while they drive. Current Florida law asks for that license. An International Driving Permit is a translation, not a license by itself. You are treated as a Florida resident, and you then have 30 days to get a Florida license, if you take a job here, put a child in public school, register to vote, file for a homestead exemption, or live here more than six months in a row. The official handbook’s Class E waiver list is Canada, France, Taiwan and South Korea, with a narrower waiver for Germany. A license from a country that is not on that list means both exams, and FLHSMV gives the knowledge exam in English only. To title and register a car you need a policy from an agent licensed in Florida, generally within 10 days of becoming a resident. A short U.S. credit history is underwriting. It is not a promise. Send the license and say whether the car sleeps on Clearwater Beach or on the mainland. Both can be inside the city. They are not the same note on the file. We will tell you what we can place. We do not promise a policy. M&K Agency is a family-owned agency with a team of 12 and more than 5,000 clients across Florida. **Send us your policy and we’ll check your coverage.**' },
      ],
      officeTitle: 'Clearwater, served from Florida City',
      office: [
        { type: 'p', text: 'Our only office is at **33550 S Dixie Hwy, Suite 102, Florida City, FL 33034**. We do not have an office in Clearwater or anywhere else in Pinellas County. The light-traffic drive to City Hall, 112 South Osceola Avenue, is about 304 miles and about 5 hours 45 minutes. That distance is why the file moves by phone, WhatsApp, text and email. A visit to Florida City is by appointment.' },
        { type: 'p', text: 'Hours are Monday to Friday, 9 to 6, and Saturday by appointment. Call (305) 859-3953 or WhatsApp (971) 998-7313. On requests that arrive during business hours, an agent calls back within an hour.' },
      ],
      faqTitle: 'Car insurance in Clearwater: common questions',
      faq: [
        { q: 'Do you have an office in Clearwater?', a: 'No. The only office is in Florida City, about 304 miles and about 5 hours 45 minutes from City Hall at 112 South Osceola Avenue in light traffic. The work is by phone, WhatsApp, text and email. A visit is by appointment.' },
        { q: 'Is Clearwater Beach a different city?', a: 'No. Clearwater Beach is part of the City of Clearwater. FEMA lists one Clearwater community, not a separate beach city. The garaging address still has to say whether the car sleeps on the beach or on the mainland. The beach gauges from Helene are not a depth for every mainland driveway.' },
        { q: 'What did the Clearwater Beach gauge show in Helene and in Milton?', a: 'During Helene the National Hurricane Center reports 6.67 feet of inundation above mean higher high water at the NOS gauge, above that station’s March 1993 record, and 6.75 feet at a USGS sensor on Clearwater Beach, with waves on top. Fred Howard Park, also on this city’s barrier side, measured 7.23 feet. During Milton the gauge’s inundation column is 1.30 feet. That is not a second Helene. Comprehensive had to be on the policy before either storm was threatening.' },
        { q: 'Is uninsured motorist coverage required?', a: 'No. Insurers must offer it when you buy bodily injury liability, at the same limits, and you can reject it only in writing. About one in five Florida drivers was uninsured in the 2023 estimate. Without BI you generally cannot buy UM.' },
        { q: 'Can I insure a car with a foreign license and little U.S. credit history?', a: 'You may be able to. A nonresident may drive on a valid foreign license. Once you are a Florida resident you have 30 days to get a Florida license, and you need a Florida policy to register the car. If your country is not on the handbook’s waiver list, plan on both exams. The knowledge exam is in English only. Send the license by WhatsApp and say whether the car sleeps on the beach or on the mainland. We do not promise an approval.' },
      ],
      sources: sources('en', [...SRC]),
    },
    es: {
      metaTitle: 'Seguro de Auto en Clearwater, FL | M&K Agency',
      metaDesc: 'Seguro de auto en Clearwater: la calzada Courtney Campbell, la marejada en Clearwater Beach y el PIP. Atención a distancia desde Florida City.',
      breadcrumb: 'Clearwater',
      kicker: 'Seguro de auto · Clearwater, FL',
      h1a: 'Seguro de auto en Clearwater, FL,',
      h1b: 'para una ciudad cuya playa está dentro de la ciudad y cuyo medidor no es cada lote.',
      sub: 'Un traslado local más corto que el de St. Petersburg, una playa barrera en la misma ciudad y unas seis horas desde nuestra única oficina. Envíe la póliza. En español, inglés o ruso.',
      serviceType: 'Seguro de auto',
      intro: [
        { type: 'h2', text: 'Clearwater Beach es esta ciudad. El continente no es el sensor de la playa.' },
        { type: 'p', text: 'Clearwater tenía unos 117,000 residentes en las estimaciones del Censo de 2020–2024. Cerca del 24% tiene 65 años o más. Cerca del 17% nació fuera de Estados Unidos, una parte mayor que la de St. Petersburg. La tabla C16001 junta ruso, polaco y otras lenguas eslavas en una sola línea: unas 3,200 personas de 5 años o más, cerca del 2.9% de ese grupo. Unas 1,400 personas de esa línea hablan inglés menos que «muy bien». No es un conteo solo de ruso. Trabajamos con clientes de habla rusa. No describimos la ciudad como un lugar de habla rusa apoyados en el 2.9%. La dirección del garaje importa dentro de la ciudad. Clearwater Beach forma parte de la ciudad de Clearwater. FEMA no la lista como una comunidad de inundación aparte. Un carro que duerme en la playa sigue siendo un carro de Clearwater, y no es la misma exposición que un carro que duerme millas tierra adentro. Tampoco es un carro en Dunedin, Largo o St. Petersburg.' },
        { type: 'p', text: 'La **calzada Courtney Campbell** es el cruce de la SR 60 de Clearwater a Tampa. Esta página nombra ese cruce y no cita una obra aparte. La calzada hacia Clearwater Beach se queda dentro de la ciudad. La **US 19** es la vía comercial norte–sur del lado continental. La I-275 y el puente Howard Frankland son el cruce de St. Petersburg, al sur de aquí. El relato del FDOT sobre ese puente, incluido el tramo en dirección sur que abrió en 2025, es un hecho para quien lo usa. No es la calzada al final de la SR 60. El viaje promedio de ida en Clearwater dura unos 23 minutos, y cerca del 4% de quienes salen de casa a trabajar tarda 60 minutos o más. Es una cola más corta que la de St. Petersburg. No es el viaje hasta Florida City.' },
        { type: 'p', text: 'No tenemos oficina en Clearwater. El trayecto sin tráfico pesado desde nuestra oficina en Florida City hasta el ayuntamiento, 112 South Osceola Avenue, es de unas 304 millas y unas 5 horas y 45 minutos. Cotizaciones, cambios y reclamos van por teléfono, WhatsApp, texto y correo.' },
      ],
      checklistTitle: 'Lo que revisamos en las pólizas de auto de Clearwater',
      checklist: [
        '**Responsabilidad por lesiones (BI).** Florida no se la exige a la mayoría. La SR 60 y la US 19 son vías rápidas.',
        '**Conductor sin seguro (UM) con los mismos límites que la BI**, y cualquier rechazo firmado que siga en el expediente.',
        '**La dirección del garaje.** Un carro en Clearwater Beach y un carro en el continente están los dos en la ciudad, y no son el mismo lugar para anotar. Ninguno es una dirección en Dunedin o Largo.',
        '**Cobertura integral** para la marejada y los escombros de viento. El choque no paga por el agua que sube. Los medidores de la playa no son una profundidad para cada entrada del continente.',
        '**Un deducible de choque que pueda pagar.**',
        '**Pagos médicos (MedPay)** además del PIP, que paga el 80% de las facturas, no la factura completa.',
        '**Todos los conductores con licencia de la casa**, incluida una persona que está aquí con licencia extranjera.',
        '**GAP solo como un anexo de su póliza de auto**, cuando el saldo del préstamo puede quedar por encima del valor del carro.',
        '**Uso de trabajo.** Manejar para entregas o para una app suele necesitar un endoso.',
      ],
      body: [
        { type: 'h2', text: 'El mínimo de Florida es el mismo en la calzada' },
        { type: 'p', text: 'Todo carro registrado necesita **$10,000 de Protección contra Lesiones Personales (PIP)** y **$10,000 de Responsabilidad por Daños a la Propiedad (PDL)**, sin interrupciones. El PIP es cobertura sin culpa para sus propias lesiones: 80% de los gastos médicos razonables y 60% del ingreso perdido. Por lo general también cubre a usted y a los familiares que viven con usted si un carro los atropella caminando o en bicicleta. La primera atención tiene que empezar dentro de 14 días, y por encima de $2,500 normalmente hace falta que un médico determine una condición de emergencia. Los proyectos para eliminar el PIP murieron en comité en marzo de 2026, así que el sistema sigue igual.' },
        { type: 'p', text: 'Lo que la ley no exige a la mayoría es la responsabilidad por lesiones corporales. El Insurance Research Council estimó que en 2023 cerca del 20.6% de los conductores de Florida no tenía seguro, más o menos uno de cada cinco. Si ese conductor le lesiona, lo que responde por encima del PIP es la **cobertura de conductor sin seguro (UM)**. La aseguradora debe ofrecerla con los límites de su BI. Solo se puede bajar o rechazar por escrito. Sin BI, normalmente no se puede comprar UM. Si en la casa hay dos carros o más, pregunte si la UM es acumulable. Desde el 24 de marzo de 2023, la regla de negligencia comparativa modificada impide cobrarle al otro conductor cuando a usted lo encuentran responsable en más del 50% de sus propias lesiones, y la mayoría de las demandas por negligencia tienen ahora un plazo de dos años en vez de cuatro.' },
        { type: 'h2', text: 'Dos instrumentos en la playa, y ninguno es toda la ciudad' },
        { type: 'p', text: 'Clearwater no está en la High-Velocity Hurricane Zone. La sección 1620 del Código de Construcción de Florida limita esa zona a Miami-Dade y Broward. Esa línea de construcción no cambia una póliza de auto. El huracán Helene tocó tierra en Big Bend como categoría 4 en la noche del 26 de septiembre de 2024. El Centro Nacional de Huracanes encontró de 5 a 7 pies de inundación sobre el terreno desde el río Anclote hacia el sur hasta Longboat Key. En Pinellas lista sensores del USGS en islas barrera expuestas: 7.23 pies en Fred Howard Park, 6.75 pies en Clearwater Beach y 7.26 pies en Madeira Beach, por encima de la pleamar media más alta, con olas significativas encima. Fred Howard Park y Clearwater Beach están del lado barrera de esta ciudad. Madeira Beach no. Cerca, el mareógrafo del NOS en Clearwater Beach, con registro de la estación desde 1973, midió 6.67 pies por encima de la pleamar media más alta y superó el récord anterior de la tormenta de marzo de 1993. La tabla del centro también lista una ráfaga de 62 nudos en Clearwater (KPIE). Esas lecturas de playa son el contexto correcto para un carro dejado en la isla. No son una profundidad de agua que asignemos a una entrada millas tierra adentro. Un carro en esa agua es un reclamo de cobertura integral, y solo si la integral ya estaba en la póliza. El choque no la reemplaza.' },
        { type: 'p', text: 'Dos semanas después, Milton entró a tierra en Siesta Key. El centro de huracanes describió cerca de 1 a 2 pies de inundación en Tampa Bay, donde el viento al norte de la entrada a tierra soplaba sobre todo hacia el mar. La columna de inundación del medidor de Clearwater Beach para Milton es de 1.30 pies. Eso no es un segundo Helene, y esta página no agrega una frase de que la bahía quedó por debajo de la marea normal. Después de un choque con heridos, una muerte o daños aparentes de al menos $2,000, Florida exige reportarlo a la policía, al alguacil o a la Patrulla de Carreteras. Fotografíe los carros, atienda las lesiones dentro de 14 días para no perder el PIP y llámenos con el número de reclamo.' },
        { type: 'h2', text: 'Licencia extranjera, y una dirección de playa que hay que nombrar' },
        { type: 'p', text: 'Un visitante que sigue siendo no residente puede manejar con una licencia vigente del país donde vive, llevándola consigo. La ley vigente de Florida pide esa licencia. El Permiso Internacional de Conducir es una traducción, no una licencia por sí solo. Se le considera residente de Florida, y entonces tiene 30 días para sacar la licencia del estado, si acepta un empleo aquí, inscribe a un hijo en la escuela pública, se registra para votar, pide la exención homestead o vive aquí más de seis meses seguidos. La lista de exención de la Clase E en el manual oficial es Canadá, Francia, Taiwán y Corea del Sur, con una exención más estrecha para Alemania. Una licencia de un país que no está en esa lista significa los dos exámenes, y el FLHSMV da el de conocimientos solo en inglés. Para titular y registrar un carro necesita una póliza de un agente licenciado en Florida, en general dentro de 10 días de hacerse residente. Un historial de crédito corto en Estados Unidos es suscripción. No es una promesa. Envíenos la licencia y diga si el carro duerme en Clearwater Beach o en el continente. Los dos pueden estar dentro de la ciudad. No son la misma nota en el expediente. Le diremos qué podemos colocar. No prometemos una póliza. M&K Agency es una agencia familiar con un equipo de 12 personas y más de 5,000 clientes en toda Florida. **Envíenos su póliza y la revisamos.**' },
      ],
      officeTitle: 'Clearwater, desde Florida City',
      office: [
        { type: 'p', text: 'Nuestra única oficina está en **33550 S Dixie Hwy, Suite 102, Florida City, FL 33034**. No tenemos oficina en Clearwater ni en ningún otro punto del condado de Pinellas. El trayecto sin tráfico pesado hasta el ayuntamiento, 112 South Osceola Avenue, es de unas 304 millas y unas 5 horas y 45 minutos. Por esa distancia el expediente se mueve por teléfono, WhatsApp, texto y correo. La visita a Florida City es con cita.' },
        { type: 'p', text: 'Horario: lunes a viernes de 9 a 6, sábados con cita. Llame al (305) 859-3953 o escriba por WhatsApp al (971) 998-7313. Si la solicitud llega en horario de oficina, un agente devuelve la llamada en menos de una hora.' },
      ],
      faqTitle: 'Seguro de auto en Clearwater: preguntas',
      faq: [
        { q: '¿Tienen oficina en Clearwater?', a: 'No. La única oficina está en Florida City, a unas 304 millas y unas 5 horas y 45 minutos del ayuntamiento en 112 South Osceola Avenue sin tráfico pesado. El trabajo es por teléfono, WhatsApp, texto y correo. La visita es con cita.' },
        { q: '¿Clearwater Beach es otra ciudad?', a: 'No. Clearwater Beach forma parte de la ciudad de Clearwater. FEMA lista una comunidad de Clearwater, no una ciudad de playa aparte. La dirección del garaje igual tiene que decir si el carro duerme en la playa o en el continente. Los medidores de la playa en Helene no son una profundidad para cada entrada del continente.' },
        { q: '¿Qué mostró el medidor de Clearwater Beach en Helene y en Milton?', a: 'Durante Helene el Centro Nacional de Huracanes reporta 6.67 pies de inundación por encima de la pleamar media más alta en el medidor del NOS, por encima del récord de marzo de 1993 de esa estación, y 6.75 pies en un sensor del USGS en Clearwater Beach, con olas encima. Fred Howard Park, también del lado barrera de esta ciudad, midió 7.23 pies. Durante Milton la columna de inundación del medidor es de 1.30 pies. Eso no es un segundo Helene. La cobertura integral tenía que estar en la póliza antes de que cualquiera de las dos tormentas estuviera encima.' },
        { q: '¿Es obligatoria la cobertura de conductor sin seguro?', a: 'No. La aseguradora debe ofrecerla cuando usted compra responsabilidad por lesiones, con los mismos límites, y solo se rechaza por escrito. En la estimación de 2023, cerca de uno de cada cinco conductores de Florida no tenía seguro. Sin BI, normalmente no se puede comprar UM.' },
        { q: '¿Puedo asegurar un carro con licencia extranjera y poco historial de crédito en Estados Unidos?', a: 'Puede ser. Un no residente puede manejar con una licencia extranjera vigente. Cuando usted es residente de Florida tiene 30 días para obtener la licencia del estado, y necesita una póliza de Florida para registrar el carro. Si su país no está en la lista de exención del manual, cuente con los dos exámenes. El de conocimientos es solo en inglés. Envíe la licencia por WhatsApp y diga si el carro duerme en la playa o en el continente. No prometemos una aprobación.' },
      ],
      sources: sources('es', [...SRC]),
    },
    ru: {
      metaTitle: 'Страховка автомобиля Clearwater, FL | M&K Agency',
      metaDesc: 'Страховка автомобиля в Clearwater: дамба Courtney Campbell, нагон на Clearwater Beach и PIP. Работаем удалённо из офиса во Florida City.',
      breadcrumb: 'Clearwater',
      kicker: 'Автостраховка · Clearwater, FL',
      h1a: 'Страховка автомобиля в Clearwater —',
      h1b: 'пляж внутри города, а датчик — не каждый участок.',
      sub: 'Местная дорога на работу короче, чем в St. Petersburg, барьерный пляж в том же городе и около шести часов от нашего единственного офиса. Пришлите полис. По-русски, по-английски или по-испански.',
      serviceType: 'Автострахование',
      intro: [
        { type: 'h2', text: 'Clearwater Beach — это этот город. Материк — не пляжный датчик.' },
        { type: 'p', text: 'По оценке Census за 2020–2024 годы в Clearwater около 117 000 жителей. Около 24% старше 65 лет. Около 17% родились за пределами США — доля выше, чем в St. Petersburg. В таблице C16001 русский, польский и другие славянские языки идут одной строкой: около 3 200 человек от 5 лет, около 2,9% этой группы. Около 1 400 человек на этой строке говорят по-английски хуже, чем «очень хорошо». Это не число «только русских». Мы работаем с русскоязычными клиентами. По 2,9% мы не называем город русскоязычным. Адрес гаража важен внутри города. Clearwater Beach входит в город Clearwater. FEMA не ведёт его отдельным сообществом по наводнению. Машина, которая ночует на пляже, всё равно машина Clearwater, и это не та же экспозиция, что у машины в нескольких милях от воды. Это также не машина в Dunedin, Largo или St. Petersburg.' },
        { type: 'p', text: '**Дамба Courtney Campbell** — переход SR 60 из Clearwater в Tampa. На этой странице мы называем этот переход и не цитируем отдельную стройку. Дамба к Clearwater Beach остаётся внутри города. **US 19** — торговая дорога север–юг на материке. I-275 и мост Howard Frankland — переход St. Petersburg, южнее. Рассказ FDOT об этом мосте, включая пролёт на юг, открытый в 2025 году, — факт для тех, кто по нему ездит. Это не дамба в конце SR 60. Дорога на работу в Clearwater в одну сторону в среднем около 23 минут, и около 4% тех, кто ездит не из дома, тратят 60 минут и больше. Хвост короче, чем в St. Petersburg. Это не путь до Florida City.' },
        { type: 'p', text: 'Офиса в Clearwater у нас нет. Без плотного трафика путь от офиса во Florida City до мэрии, 112 South Osceola Avenue, — около 304 миль и около 5 часов 45 минут. Расчёты, изменения и звонки по клейму идут по телефону, в WhatsApp, по SMS и почте.' },
      ],
      checklistTitle: 'Что мы проверяем у водителей Clearwater',
      checklist: [
        '**Bodily injury liability (BI), ответственность за вред здоровью.** Для большинства водителей Флориды она не обязательна. SR 60 и US 19 — скоростные.',
        '**UM (uninsured motorist) с теми же лимитами, что и BI**, и письменный отказ, если он ещё лежит в деле.',
        '**Адрес гаража.** Машина на Clearwater Beach и машина на материке обе в городе, и это не одно и то же место для записи. Ни та ни другая — не адрес в Dunedin или Largo.',
        '**Comprehensive** на нагон и обломки ветра. Collision не платит за подъём воды. Пляжные датчики — не глубина для каждого подъезда на материке.',
        '**Франшиза collision, которую вы можете заплатить.**',
        '**Medical payments** сверху PIP: PIP платит 80% медицинских счетов, не весь счёт.',
        '**Каждый водитель в доме с правами**, включая человека с иностранными правами.',
        '**GAP только как дополнение к автополису**, если остаток кредита может быть выше стоимости машины.',
        '**Работа за рулём.** Доставка и поездки через приложение обычно требуют отдельного endorsement.',
      ],
      body: [
        { type: 'h2', text: 'Минимум Флориды на дамбе тот же' },
        { type: 'p', text: 'Каждой зарегистрированной машине нужны **$10 000 Personal Injury Protection (PIP)** и **$10 000 Property Damage Liability (PDL)**, без перерыва. PIP — это не ОСАГО. ОСАГО устроено как ответственность перед другими. PIP платит за ваши собственные травмы, независимо от вины: 80% разумных медицинских счетов и 60% потерянного дохода. Обычно он также покрывает вас и родственников, которые живут с вами, если машину собьёт пешехода или велосипедиста. Первое лечение нужно начать в течение 14 дней, а выплаты сверх $2 500, как правило, требуют, чтобы врач установил emergency medical condition. Законопроекты об отмене PIP не прошли комитет в марте 2026 года, поэтому порядок пока прежний.' },
        { type: 'p', text: 'Чего закон не требует от большинства — это BI, ответственность за вред здоровью другого человека. Во Флориде для большинства она не обязательна. Insurance Research Council оценил, что в 2023 году около 20,6% водителей Флориды были без страховки, примерно каждый пятый. Если такой водитель причинил вам вред, выше PIP отвечает **UM**. Страховая обязана предложить UM с лимитами вашей BI. Снизить или отказаться можно только письменно. Без BI UM, как правило, не купить. Если в доме две машины или больше, спросите, stacked ли UM. КАСКО ближе к паре comprehensive и collision. Comprehensive, если он уже был на полисе, — это про воду и мусор. Collision воду не заменяет. С 24 марта 2023 года модифицированная сравнительная вина закрывает взыскание с другого водителя, если ваша вина в собственных травмах больше 50%, и срок большинства исков о небрежности теперь два года, а не четыре.' },
        { type: 'h2', text: 'Два прибора на пляже, и ни один не есть весь город' },
        { type: 'p', text: 'Clearwater не входит в High-Velocity Hurricane Zone. Раздел 1620 Florida Building Code ограничивает эту зону округами Miami-Dade и Broward. Строительная линия не меняет автополис. Ураган Helene вышел на сушу в Big Bend как ураган 4-й категории в ночь на 26 сентября 2024 года. Национальный центр ураганов нашёл затопление 5–7 футов над землёй от реки Anclote на юг до Longboat Key. По Pinellas он перечисляет датчики USGS на открытых барьерных островах: 7,23 фута в Fred Howard Park, 6,75 фута на Clearwater Beach и 7,26 фута на Madeira Beach выше средней высшей полной воды, со значительной волной сверху. Fred Howard Park и Clearwater Beach — на барьерной стороне этого города. Madeira Beach — нет. Рядом мареограф NOS на Clearwater Beach, с записью станции с 1973 года, показал 6,67 фута выше средней высшей полной воды и прошёл предыдущий рекорд шторма марта 1993 года. В таблице центра также указан порыв 62 узла в Clearwater (KPIE). Эти пляжные показания — правильный контекст для машины, оставленной на острове. Это не глубина, которую мы назначаем подъезду в нескольких милях от воды. Машина в этой воде — клейм comprehensive, и только если comprehensive уже был на полисе.' },
        { type: 'p', text: 'Через две недели Milton вышел на сушу у Siesta Key. Центр ураганов описал около 1–2 футов затопления в Tampa Bay, где ветер к северу от выхода дул в основном с берега. Колонка затопления датчика Clearwater Beach для Milton — 1,30 фута. Это не второй Helene, и на этой странице нет фразы, что залив был ниже обычной воды. После ДТП с пострадавшими, гибелью или видимым ущербом от $2 000 Флорида требует сообщить в полицию, шерифу или дорожному патрулю. Сфотографируйте машины, получите помощь в течение 14 дней, чтобы не потерять PIP, и позвоните нам с номером клейма.' },
        { type: 'h2', text: 'Иностранные права и пляжный адрес, который надо назвать' },
        { type: 'p', text: 'Гость, который ещё не резидент, может ездить с действующими правами страны, где он живёт, если права при нём. Действующий закон Флориды просит именно эти права. International Driving Permit — перевод, а не права. Резидентом вас считают, и тогда на права штата есть 30 дней, если вы выходите здесь на работу, отдаёте ребёнка в государственную школу, регистрируетесь для голосования, подаёте на homestead exemption или живёте здесь больше шести месяцев подряд. В официальном справочнике список Class E, где экзамены могут снять, — Канада, Франция, Тайвань и Южная Корея, плюс более узкое послабление для Германии. Права страны, которой в списке нет, означают оба экзамена, и теорию FLHSMV принимает только на английском. Чтобы поставить машину на учёт, нужен полис агента с лицензией Флориды, как правило в течение 10 дней после того, как вы стали резидентом. Короткая кредитная история в США — андеррайтинг. Это не обещание. Пришлите права и напишите, ночует ли машина на Clearwater Beach или на материке. И то и другое может быть внутри города. Это не одна пометка в деле. Мы скажем, что можем разместить. Полис мы не обещаем. M&K Agency — семейное агентство: в команде 12 человек и больше 5 000 клиентов по всей Флориде. **Пришлите нам свой полис — мы проверим покрытие.**' },
      ],
      officeTitle: 'Clearwater обслуживаем из Florida City',
      office: [
        { type: 'p', text: 'Наш единственный офис — **33550 S Dixie Hwy, Suite 102, Florida City, FL 33034**. Офиса в Clearwater и в любой другой точке округа Pinellas нет. До мэрии, 112 South Osceola Avenue, без плотного трафика около 304 миль и около 5 часов 45 минут. Поэтому дело идёт по телефону, в WhatsApp, по SMS и почте. Визит во Florida City — по записи.' },
        { type: 'p', text: 'Часы: понедельник–пятница с 9 до 6, суббота по записи. Телефон (305) 859-3953, WhatsApp (971) 998-7313. В рабочее время агент перезванивает в течение часа.' },
      ],
      faqTitle: 'Страховка автомобиля в Clearwater: вопросы',
      faq: [
        { q: 'У вас есть офис в Clearwater?', a: 'Нет. Единственный офис во Florida City, около 304 миль и около 5 часов 45 минут от мэрии на 112 South Osceola Avenue без плотного трафика. Работа — по телефону, в WhatsApp, по SMS и почте. Визит — по записи.' },
        { q: 'Clearwater Beach — другой город?', a: 'Нет. Clearwater Beach входит в город Clearwater. FEMA ведёт одно сообщество Clearwater, а не отдельный пляжный город. Адрес гаража всё равно должен сказать, ночует ли машина на пляже или на материке. Пляжные датчики Helene — не глубина для каждого подъезда на материке.' },
        { q: 'Что показал датчик Clearwater Beach при Helene и при Milton?', a: 'При Helene Национальный центр ураганов указывает 6,67 фута затопления выше средней высшей полной воды на датчике NOS, выше мартовского рекорда 1993 года этой станции, и 6,75 фута на датчике USGS на Clearwater Beach, с волной сверху. Fred Howard Park, тоже на барьерной стороне этого города, показал 7,23 фута. При Milton колонка затопления датчика — 1,30 фута. Это не второй Helene. Comprehensive должен был уже стоять на полисе, пока любой из штормов ещё не угрожал.' },
        { q: 'UM обязательна?', a: 'Нет. Страховая обязана предложить её, когда вы покупаете BI, с теми же лимитами, и отказ только письменный. По оценке 2023 года примерно каждый пятый водитель Флориды был без страховки. Без BI UM, как правило, не купить.' },
        { q: 'Можно застраховать машину с иностранными правами и короткой кредитной историей в США?', a: 'Иногда можно. Нерезидент может ездить с действующими иностранными правами. Когда вы резидент Флориды, на права штата есть 30 дней, а для регистрации нужен полис Флориды. Если вашей страны нет в списке послаблений справочника, готовьтесь к обоим экзаменам. Теория — только на английском. Пришлите права в WhatsApp и напишите, ночует ли машина на пляже или на материке. Одобрение мы не обещаем.' },
      ],
      sources: sources('ru', [...SRC]),
    },
  },
};
