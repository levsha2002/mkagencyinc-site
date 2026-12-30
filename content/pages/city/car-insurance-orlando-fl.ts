import type { CityPage } from './types';
import { sources } from './sources';

// /car-insurance-orlando-fl. Facts checked 2026-12-30.
// ACS 2020-2024: pop 319,758; Slavic 1,921; Spanish 83,745; birthplace RU+UA+BY+KZ+UZ 1,673; Moldova 0.
// OSRM City Hall 400 S Orange Ave: 266.2 mi / 296.9 min.
// Charley KMCO 69/91 kt. Ian Orange County floods; KMCO rain 13.20 in supplemental. Milton Orlando West 14.83 in.
// Not HVHZ. Winter Park is a separate NFIP community with a 2009 map date.
const SRC = ['flhsmv', 'pip', 'pip2026', 'um', 'iiiUm', 'hb837', 'crashReport', 'acsOrlando', 'nhcCharley', 'nhcIan', 'ianSupplement', 'nhcMilton', 'orlandoFlood', 'cfx408', 'cfx417', 'fbcHvhz', 'flhsmvNew', 'flhsmvHandbook', 'flhsmvVisit'] as const;

export const CAR_ORLANDO: CityPage = {
  path: "/car-insurance-orlando-fl",
  line: "auto",
  kind: "city",
  area: "orlando",
  parent: "/car-insurance-orange-county-fl",
  heroImage: "auto-05",
  published: '2026-12-30',
  modified: '2026-12-30',
  areaServed: [
    { '@type': "City", name: "Orlando, FL" },
    { '@type': "AdministrativeArea", name: "Orange County, FL" },
  ],
  copy: {
    en: {
      metaTitle: "Car Insurance in Orlando, FL | M&K Agency",
      metaDesc: "Car insurance in Orlando: I-4, SR 408, Charley wind and Ian rain. Florida PIP rules. Remote service from Florida City.",
      breadcrumb: "Orlando",
      kicker: "Auto insurance · Orlando, FL",
      h1a: "Car insurance in Orlando, FL,",
      h1b: "an inland city that still takes hurricane wind and rain.",
      sub: "About five hours from our only office. Lakes, expressways and a renter majority. Send the policy. English, Spanish or Russian.",
      serviceType: "Auto insurance",
      intro: [
        { type: 'h2', text: "A large city, a short local commute, and a long drive to our office" },
        { type: 'p', text: "Orlando had about 320,000 residents in the 2020–2024 Census estimates. About 11% are 65 or older. About 25% were born outside the United States. Census table C16001 counts Russian, Polish and other Slavic languages as one line: about 1,900 people age 5 and older, under 1% of that age group. About 28% of that same age group speak Spanish at home. Those are two different lines. We work with Russian-speaking clients and with Spanish-speaking clients. We do not describe Orlando as a Russian-speaking city on the strength of the Slavic line. On the birthplace table, about 1,670 residents were born in Russia, Ukraine, Belarus, Kazakhstan or Uzbekistan. Moldova is zero on that table, so a six-country total is not printed. Birthplace is not a count of who speaks Russian at home." },
        { type: 'p', text: "The average one-way commute in the city is about 26 minutes, and about 6% of workers who leave home for work travel 60 minutes or more. That local average is not the drive to Florida City. I-4 crosses the city. The Central Florida Expressway Authority describes SR 408 as the East-West Expressway across Orlando, and SR 417 as the Central Florida GreeneWay on the east side. Florida’s Turnpike is the longer north–south toll road west of downtown. Visitor traffic uses the same roads as the commute. A crash on I-4 is still a Florida crash: the minimum policy does not change because the other driver was visiting." },
        { type: 'p', text: "We do not have an office in Orlando. The light-traffic route from our Florida City office to Orlando City Hall, 400 South Orange Avenue, is about 266 miles and about 5 hours. Quotes, changes and claim calls are by phone, WhatsApp, text and email." }
      ],
      checklistTitle: "Coverage gaps we check for Orlando drivers",
      checklist: [
        "**Bodily injury liability.** Florida does not require it of most drivers. I-4, SR 408 and SR 417 are high-speed roads.",
        "**Uninsured motorist coverage at the same limits as BI**, and any written rejection still in the file.",
        "**The garaging address.** A car in the City of Orlando is not a car in Winter Park, and Winter Park is a separate flood community.",
        "**Comprehensive** for rain flooding and wind debris. Collision does not pay for rising water. Ian flooded streets in this city.",
        "**A collision deductible you can pay**, including low-speed damage on a downtown street or in a garage.",
        "**Medical payments coverage** on top of PIP, which pays 80% of medical bills, not the whole bill.",
        "**Every licensed driver in the household**, including someone here on a foreign license.",
        "**GAP only as an add-on to your auto policy**, when a loan balance can sit above the value of the car.",
        "**Work use.** Delivery, rideshare and airport trips usually need their own endorsement."
      ],
      body: [
        { type: 'h2', text: "The state minimum does not change inland" },
        { type: 'p', text: "Every registered car needs $10,000 of Personal Injury Protection (PIP) and $10,000 of Property Damage Liability (PDL), kept in force with no lapse. PIP is no-fault coverage for your own injuries: 80% of reasonable medical bills and 60% of lost income. It generally also covers you and relatives who live with you if a car hits you while you are walking or cycling. Initial treatment has to start within 14 days, and benefits above $2,500 generally require a physician to find an emergency medical condition. Bills to repeal PIP died in committee in March 2026, so the system is unchanged for now. What the law does not require of most drivers is bodily injury liability. The Insurance Research Council estimated that about 20.6% of Florida drivers were uninsured in 2023, about one in five. When that driver hurts you, uninsured motorist coverage (UM) is what responds above PIP. Insurers must offer UM at your BI limits. You can lower it or reject it only in writing. Without BI you generally cannot buy UM. Since March 24, 2023, Florida’s modified comparative negligence rule has barred recovery when you are found more than 50% at fault for your own injuries, and most negligence lawsuits now have a two-year deadline instead of four. After a crash with injuries, a death, or apparent damage of at least $2,000, Florida requires a report to the police, the sheriff or the Florida Highway Patrol." },
        { type: 'h2', text: "Charley was wind. Ian and Milton were rain." },
        { type: 'p', text: "Orlando is not in the High-Velocity Hurricane Zone. Florida Building Code section 1620 limits that zone to Miami-Dade and Broward. Being inland did not keep Hurricane Charley off the city. The National Hurricane Center says the center passed near Kissimmee and Orlando around 1:30 a.m. UTC on August 14, 2004, with maximum sustained winds then around 75 kt. The same report’s table lists Orlando International Airport at 69 kt sustained and a gust of 91 kt, and Orlando Executive Airport at 57 kt sustained and a gust of 74 kt. Both airport stations are marked as having failed during the storm, so those readings are the highest found, not a complete record. A car damaged by wind or falling debris is a comprehensive claim, and only if comprehensive was already on the policy." },
        { type: 'p', text: "Hurricane Ian, in September 2022, is the rain event the hurricane center ties to Orange County. The report says rainfall totals of 10 to 20 inches caused major floods along the St. Johns River, the Little Wekiva River, and Dunns and Shingle Creek, affecting Orange County among others. The center’s figure caption shows rescue workers in floodwater in Orlando on September 29. The supplemental observation file lists 13.20 inches at Orlando International Airport. That airport total is not every neighborhood. Hurricane Milton, in October 2024, put 14.83 inches at the Orlando West cooperative station, on the hurricane center’s rainfall table. The City of Orlando says the city typically receives more than 53 inches of rain a year, and that a summer thunderstorm can drop one to three inches in a few hours. Lakes, overloaded drains and tropical rain are the flood paths. Collision does not pay for a car left in that water. Insurers can stop accepting changes once a storm is threatening." },
        { type: 'h2', text: "A foreign license, five hours from the file" },
        { type: 'p', text: "A visitor who is still a nonresident may drive with a valid license from the country where they live, carried while they drive. An International Driving Permit is a translation, not a license by itself. You are treated as a Florida resident, and you then have 30 days to get a Florida license, if you take a job here, put a child in public school, register to vote, file for a homestead exemption, or live here more than six months in a row. The official handbook’s Class E waiver list is Canada, France, Taiwan and South Korea, with a narrower waiver for Germany. A license from a country that is not on that list means both the knowledge exam and the driving test. FLHSMV gives the knowledge exam in English only. To title and register a car you also need a Florida policy. A short U.S. credit history is underwriting. It does not erase the insurance requirement, and it does not produce a promise. Send the license and the address where the car will sleep, by WhatsApp or email. We will tell you what we can place. We do not promise a policy. M&K Agency is a family-owned agency with a team of 12 and more than 5,000 clients across Florida. Send us your policy and we’ll check your coverage." }
      ],
      officeTitle: "Orlando, served from Florida City",
      office: [
        { type: 'p', text: "Our only office is at **33550 S Dixie Hwy, Suite 102, Florida City, FL 33034**. We do not have an office in Orlando or anywhere else in Orange County. The light-traffic drive to City Hall is about 266 miles and about 5 hours. That distance is why the file moves by phone, WhatsApp, text and email. A visit to the Florida City office is by appointment." },
        { type: 'p', text: "Hours are Monday to Friday, 9 to 6, and Saturday by appointment. Call (305) 859-3953 or WhatsApp (971) 998-7313. During business hours an agent calls back within an hour." }
      ],
      faqTitle: "Car insurance in Orlando: common questions",
      faq: [
        { q: "Do you have an office in Orlando?", a: "No. The only office is in Florida City, about 266 miles and about 5 hours from Orlando City Hall in light traffic. The work is by phone, WhatsApp, text and email. A visit is by appointment." },
        { q: "Did Charley bring hurricane wind into Orlando?", a: "Yes. The National Hurricane Center says the center passed near Orlando on August 14, 2004. Orlando International Airport recorded 69 kt sustained and a gust of 91 kt before the station failed. Inland is not the same as calm." },
        { q: "Does a homeowners policy, or collision, cover a flooded car?", a: "No. Rising water is comprehensive, and only if comprehensive was already on the policy. Ian’s rain flooded streets in Orlando. Milton later put 14.83 inches at the Orlando West station. Collision does not pay for flood." },
        { q: "Is uninsured motorist coverage required?", a: "No. Insurers must offer it when you buy bodily injury liability, at the same limits, and you can reject it only in writing. About one in five Florida drivers was uninsured in the 2023 estimate. Without BI you generally cannot buy UM." },
        { q: "Can I insure a car with a foreign license?", a: "You may be able to. A nonresident may drive on a valid foreign license. Once you are a Florida resident you have 30 days to get a Florida license, and you need a Florida policy to register the car. If your country is not on the handbook’s waiver list, plan on both exams, and the knowledge exam is in English only. Send a photo of the license by WhatsApp. We do not promise an approval." }
      ],
      sources: sources("en", [...SRC]),
    },
    es: {
      metaTitle: "Seguro de Auto en Orlando, FL | M&K Agency",
      metaDesc: "Seguro de auto en Orlando: la I-4, la SR 408, el viento de Charley y la lluvia de Ian. Reglas de PIP. Atención a distancia desde Florida City.",
      breadcrumb: "Orlando",
      kicker: "Seguro de auto · Orlando, FL",
      h1a: "Seguro de auto en Orlando, FL,",
      h1b: "una ciudad interior que igual recibe viento y lluvia de huracán.",
      sub: "Unas cinco horas desde nuestra única oficina. Lagos, autopistas y una mayoría de inquilinos. Envíe la póliza. En español, inglés o ruso.",
      serviceType: "Seguro de auto",
      intro: [
        { type: 'h2', text: "Una ciudad grande, un traslado local corto y un viaje largo hasta nuestra oficina" },
        { type: 'p', text: "Orlando tenía unos 320,000 residentes en las estimaciones del Censo de 2020–2024. Cerca del 11% tiene 65 años o más. Cerca del 25% nació fuera de Estados Unidos. La tabla C16001 junta ruso, polaco y otras lenguas eslavas en una sola línea: unas 1,900 personas de 5 años o más, menos del 1% de ese grupo. Cerca del 28% de ese mismo grupo habla español en casa. Son dos líneas distintas. Trabajamos con clientes de habla rusa y con clientes de habla hispana. No describimos a Orlando como una ciudad de habla rusa apoyados en la línea eslava. En la tabla de nacimiento, unas 1,670 personas nacieron en Rusia, Ucrania, Bielorrusia, Kazajistán o Uzbekistán. Moldavia figura en cero, así que no imprimimos un total de seis países. El lugar de nacimiento no dice quién habla ruso en casa. El español en casa sí es una línea grande en esta ciudad, y por eso esta página está escrita en español, no calcada del inglés." },
        { type: 'p', text: "El viaje promedio de ida dura unos 26 minutos, y cerca del 6% de quienes salen de casa a trabajar tarda 60 minutos o más. Ese promedio local no es el viaje hasta Florida City. La I-4 cruza la ciudad. La Central Florida Expressway Authority describe la SR 408 como la autopista este–oeste que cruza Orlando, y la SR 417 como la Central Florida GreeneWay, del lado este. El Turnpike de Florida es la vía de peaje norte–sur más larga, al oeste del centro. El tráfico de visitantes usa las mismas vías que el traslado al trabajo. Un choque en la I-4 sigue siendo un choque en Florida: el mínimo no cambia porque el otro conductor estuviera de visita." },
        { type: 'p', text: "No tenemos oficina en Orlando. El trayecto sin tráfico pesado desde nuestra oficina en Florida City hasta el ayuntamiento, 400 South Orange Avenue, es de unas 266 millas y unas 5 horas. Cotizaciones, cambios y reclamos van por teléfono, WhatsApp, texto y correo." }
      ],
      checklistTitle: "Lo que revisamos en las pólizas de auto de Orlando",
      checklist: [
        "**Responsabilidad por lesiones (BI).** Florida no se la exige a la mayoría. La I-4, la SR 408 y la SR 417 son vías rápidas.",
        "**Conductor sin seguro (UM) con los mismos límites que la BI**, y cualquier rechazo firmado que siga en el expediente.",
        "**La dirección del garaje.** Un carro en la ciudad de Orlando no es un carro en Winter Park, y Winter Park es otra comunidad de inundación.",
        "**Cobertura integral** para la inundación por lluvia y los escombros de viento. El choque no paga por el agua que sube. Ian inundó calles de esta ciudad.",
        "**Un deducible de choque que pueda pagar**, incluido el daño a baja velocidad en una calle del centro o en un garaje.",
        "**Pagos médicos (MedPay)** además del PIP, que paga el 80% de las facturas, no la factura completa.",
        "**Todos los conductores con licencia de la casa**, incluida una persona que está aquí con licencia extranjera.",
        "**GAP solo como un anexo de su póliza de auto**, cuando el saldo del préstamo puede quedar por encima del valor del carro.",
        "**Uso de trabajo.** Entregas, viajes por aplicación y viajes al aeropuerto suelen necesitar un endoso."
      ],
      body: [
        { type: 'h2', text: "El mínimo del estado no cambia tierra adentro" },
        { type: 'p', text: "Todo carro registrado necesita $10,000 de Protección contra Lesiones Personales (PIP) y $10,000 de Responsabilidad por Daños a la Propiedad (PDL), sin interrupciones. El PIP es cobertura sin culpa para sus propias lesiones: 80% de los gastos médicos razonables y 60% del ingreso perdido. Por lo general también cubre a usted y a los familiares que viven con usted si un carro los atropella caminando o en bicicleta. La primera atención tiene que empezar dentro de 14 días, y por encima de $2,500 normalmente hace falta que un médico determine una condición de emergencia. Los proyectos para eliminar el PIP murieron en comité en marzo de 2026, así que el sistema sigue igual. Lo que la ley no exige a la mayoría es la responsabilidad por lesiones corporales. El Insurance Research Council estimó que en 2023 cerca del 20.6% de los conductores de Florida no tenía seguro, más o menos uno de cada cinco. Si ese conductor le lesiona, lo que responde por encima del PIP es la cobertura de conductor sin seguro (UM). La aseguradora debe ofrecerla con los límites de su BI. Solo se puede bajar o rechazar por escrito. Sin BI, normalmente no se puede comprar UM. Desde el 24 de marzo de 2023, la regla de negligencia comparativa modificada impide cobrar cuando a usted lo encuentran responsable en más del 50% de sus propias lesiones, y la mayoría de las demandas por negligencia tienen ahora un plazo de dos años en vez de cuatro. Después de un choque con heridos, una muerte o daños aparentes de al menos $2,000, Florida exige reportarlo a la policía, al alguacil o a la Patrulla de Carreteras." },
        { type: 'h2', text: "Charley fue viento. Ian y Milton fueron lluvia." },
        { type: 'p', text: "Orlando no está en la High-Velocity Hurricane Zone. La sección 1620 del Código de Construcción de Florida limita esa zona a Miami-Dade y Broward. Estar tierra adentro no sacó al huracán Charley de la ciudad. El Centro Nacional de Huracanes dice que el centro pasó cerca de Kissimmee y Orlando cerca de la 1:30 a.m. UTC del 14 de agosto de 2004, con vientos máximos sostenidos entonces de unos 75 nudos. La tabla del mismo informe lista el aeropuerto internacional de Orlando en 69 nudos sostenidos y una ráfaga de 91, y el aeropuerto ejecutivo en 57 nudos sostenidos y una ráfaga de 74. Las dos estaciones están marcadas como fallidas durante la tormenta, así que esas lecturas son las más altas encontradas, no un registro completo. Un carro dañado por el viento o por escombros es un reclamo de cobertura integral, y solo si la integral ya estaba en la póliza." },
        { type: 'p', text: "El huracán Ian, en septiembre de 2022, es el evento de lluvia que el centro de huracanes ata al condado de Orange. El informe dice que totales de 10 a 20 pulgadas causaron inundaciones graves en el río St. Johns, el Little Wekiva y los arroyos Dunns y Shingle, y que el condado de Orange estuvo entre los afectados. El pie de figura del centro muestra a rescatistas en agua de inundación en Orlando el 29 de septiembre. El archivo suplementario de observaciones lista 13.20 pulgadas en el aeropuerto internacional. Ese total del aeropuerto no es cada barrio. El huracán Milton, en octubre de 2024, dejó 14.83 pulgadas en la estación cooperativa Orlando West, en la tabla de lluvia del centro. La ciudad de Orlando dice que suele recibir más de 53 pulgadas de lluvia al año, y que una tormenta de verano puede dejar de una a tres pulgadas en pocas horas. Los lagos, el drenaje sobrecargado y la lluvia tropical son los caminos del agua. El choque no paga un carro dejado en esa agua. Las aseguradoras pueden dejar de aceptar cambios cuando una tormenta está encima." },
        { type: 'h2', text: "Licencia extranjera, a cinco horas del expediente" },
        { type: 'p', text: "Un visitante que sigue siendo no residente puede manejar con una licencia vigente del país donde vive, llevándola consigo. El Permiso Internacional de Conducir es una traducción, no una licencia por sí solo. Se le considera residente de Florida, y entonces tiene 30 días para sacar la licencia del estado, si acepta un empleo aquí, inscribe a un hijo en la escuela pública, se registra para votar, pide la exención homestead o vive aquí más de seis meses seguidos. La lista de exención de la Clase E en el manual oficial es Canadá, Francia, Taiwán y Corea del Sur, con una exención más estrecha para Alemania. Una licencia de un país que no está en esa lista significa el examen de conocimientos y el examen práctico. El FLHSMV da el examen de conocimientos solo en inglés. Para titular y registrar un carro también necesita una póliza de Florida. Un historial de crédito corto en Estados Unidos es suscripción. No borra el requisito del seguro y no produce una promesa. Envíenos la licencia y la dirección donde el carro va a dormir, por WhatsApp o por correo. Le diremos qué podemos colocar. No prometemos una póliza. M&K Agency es una agencia familiar con un equipo de 12 personas y más de 5,000 clientes en toda Florida. Envíenos su póliza y la revisamos." }
      ],
      officeTitle: "Orlando, desde Florida City",
      office: [
        { type: 'p', text: "Nuestra única oficina está en **33550 S Dixie Hwy, Suite 102, Florida City, FL 33034**. No tenemos oficina en Orlando ni en ningún otro punto del condado de Orange. El trayecto sin tráfico pesado hasta el ayuntamiento es de unas 266 millas y unas 5 horas. Por esa distancia el expediente se mueve por teléfono, WhatsApp, texto y correo. La visita a la oficina de Florida City es con cita." },
        { type: 'p', text: "Horario: lunes a viernes de 9 a 6, sábados con cita. Llame al (305) 859-3953 o escriba por WhatsApp al (971) 998-7313. Si la solicitud llega en horario de oficina, un agente devuelve la llamada en menos de una hora." }
      ],
      faqTitle: "Seguro de auto en Orlando: preguntas",
      faq: [
        { q: "¿Tienen oficina en Orlando?", a: "No. La única oficina está en Florida City, a unas 266 millas y unas 5 horas del ayuntamiento de Orlando sin tráfico pesado. El trabajo es por teléfono, WhatsApp, texto y correo. La visita es con cita." },
        { q: "¿Charley metió viento de huracán en Orlando?", a: "Sí. El Centro Nacional de Huracanes dice que el centro pasó cerca de Orlando el 14 de agosto de 2004. El aeropuerto internacional registró 69 nudos sostenidos y una ráfaga de 91 antes de que la estación fallara. Tierra adentro no es lo mismo que calma." },
        { q: "¿La póliza de casa, o el choque, cubre un carro inundado?", a: "No. El agua que sube es cobertura integral, y solo si la integral ya estaba en la póliza. La lluvia de Ian inundó calles en Orlando. Milton después dejó 14.83 pulgadas en la estación Orlando West. El choque no paga inundación." },
        { q: "¿Es obligatoria la cobertura de conductor sin seguro?", a: "No. La aseguradora debe ofrecerla cuando usted compra responsabilidad por lesiones, con los mismos límites, y solo se rechaza por escrito. En la estimación de 2023, cerca de uno de cada cinco conductores de Florida no tenía seguro. Sin BI, normalmente no se puede comprar UM." },
        { q: "¿Puedo asegurar un carro con licencia extranjera?", a: "Puede ser. Un no residente puede manejar con una licencia extranjera vigente. Cuando usted es residente de Florida tiene 30 días para obtener la licencia del estado, y necesita una póliza de Florida para registrar el carro. Si su país no está en la lista de exención del manual, cuente con los dos exámenes, y el de conocimientos es solo en inglés. Envíe una foto de la licencia por WhatsApp. No prometemos una aprobación." }
      ],
      sources: sources("es", [...SRC]),
    },
    ru: {
      metaTitle: "Страховка автомобиля Orlando, FL | M&K Agency",
      metaDesc: "Страховка автомобиля в Orlando: I-4, SR 408, ветер Charley и дождь Ian. Правила PIP. Работаем удалённо из офиса во Florida City.",
      breadcrumb: "Orlando",
      kicker: "Автостраховка · Orlando, FL",
      h1a: "Страховка автомобиля в Orlando —",
      h1b: "город внутри штата, куда всё равно доходят ветер и дождь урагана.",
      sub: "Около пяти часов от нашего единственного офиса. Озёра, скоростные дороги и большинство арендаторов. Пришлите полис. По-русски, по-английски или по-испански.",
      serviceType: "Автострахование",
      intro: [
        { type: 'h2', text: "Большой город, короткая местная дорога и долгий путь до нашего офиса" },
        { type: 'p', text: "По оценке Census за 2020–2024 годы в Orlando около 320 000 жителей. Около 11% старше 65 лет. Около 25% родились за пределами США. В таблице C16001 русский, польский и другие славянские языки идут одной строкой: около 1 900 человек от 5 лет, меньше 1% этой группы. Около 28% той же группы говорят дома по-испански. Это две разные строки. Мы работаем с русскоязычными клиентами и с испаноязычными клиентами. По славянской строке мы не называем Orlando русскоязычным городом. Строка — не число «только русских»." },
        { type: 'p', text: "Дорога на работу в одну сторону в среднем около 26 минут, и около 6% тех, кто ездит не из дома, тратят 60 минут и больше. Эта местная средняя — не путь до Florida City. I-4 пересекает город. Central Florida Expressway Authority описывает SR 408 как дорогу восток–запад через Orlando, а SR 417 — как Central Florida GreeneWay с восточной стороны. Florida’s Turnpike — более длинная платная дорога север–юг к западу от центра. Туристический поток едет по тем же дорогам, что и местные. ДТП на I-4 остаётся ДТП во Флориде: минимум полиса не меняется от того, что другой водитель был в поездке." },
        { type: 'p', text: "Офиса в Orlando у нас нет. Без плотного трафика путь от офиса во Florida City до Orlando City Hall, 400 South Orange Avenue, — около 266 миль и около 5 часов. Расчёты, изменения и звонки по клейму идут по телефону, в WhatsApp, по SMS и почте." }
      ],
      checklistTitle: "Что мы проверяем у водителей Orlando",
      checklist: [
        "**Bodily injury liability (BI), ответственность за вред здоровью.** Для большинства водителей Флориды она не обязательна. I-4, SR 408 и SR 417 — скоростные.",
        "**UM (uninsured motorist) с теми же лимитами, что и BI**, и письменный отказ, если он ещё лежит в деле.",
        "**Адрес гаража.** Машина в городе Orlando — это не машина в Winter Park, а Winter Park — отдельное сообщество по наводнению.",
        "**Comprehensive** на дождевое затопление и обломки после ветра. Collision не платит за подъём воды. Ian затопил улицы этого города.",
        "**Франшиза collision, которую вы можете заплатить**, включая мелкий удар на улице центра или в гараже.",
        "**Medical payments** сверху PIP: PIP платит 80% медицинских счетов, не весь счёт.",
        "**Каждый водитель в доме с правами**, включая человека с иностранными правами.",
        "**GAP только как дополнение к автополису**, если остаток кредита может быть выше стоимости машины.",
        "**Работа за рулём.** Доставка, поездки через приложение и рейсы в аэропорт обычно требуют отдельного endorsement."
      ],
      body: [
        { type: 'h2', text: "Минимум штата внутри полуострова не меняется" },
        { type: 'p', text: "Каждой зарегистрированной машине нужны $10 000 Personal Injury Protection (PIP) и $10 000 Property Damage Liability (PDL), без перерыва. PIP — это не ОСАГО. ОСАГО устроено как ответственность перед другими людьми. PIP во Флориде платит за ваши собственные травмы, независимо от вины: 80% разумных медицинских счетов и 60% потерянного дохода. Обычно он также покрывает вас и родственников, которые живут с вами, если машину собьёт пешехода или велосипедиста. Первое лечение нужно начать в течение 14 дней, а выплаты сверх $2 500, как правило, требуют, чтобы врач установил emergency medical condition. Законопроекты об отмене PIP не прошли комитет в марте 2026 года, поэтому порядок пока прежний. Чего закон не требует от большинства водителей — это bodily injury liability, ответственность за вред здоровью другого человека. Это ближе к той части, которую в ОСАГО ждут как обязательную, а во Флориде для большинства она не обязательна. Insurance Research Council оценил, что в 2023 году около 20,6% водителей Флориды были без страховки, примерно каждый пятый. Если такой водитель причинил вам вред, выше PIP отвечает UM, uninsured motorist. Страховая обязана предложить UM с лимитами вашей BI. Снизить или отказаться можно только письменно. Без BI UM, как правило, не купить. КАСКО ближе к паре comprehensive и collision: своя машина, стихия, угон, удар. Comprehensive, если он уже был на полисе, платит за воду и обломки. Collision воду не заменяет. С 24 марта 2023 года модифицированная сравнительная вина закрывает взыскание, если ваша вина в собственных травмах больше 50%, и срок большинства исков о небрежности теперь два года, а не четыре. После ДТП с пострадавшими, гибелью или видимым ущербом от $2 000 Флорида требует сообщить в полицию, шерифу или дорожному патрулю." },
        { type: 'h2', text: "Charley был ветром. Ian и Milton были дождём." },
        { type: 'p', text: "Orlando не входит в High-Velocity Hurricane Zone. Раздел 1620 Florida Building Code ограничивает эту зону округами Miami-Dade и Broward. Удалённость от берега не убрала ураган Charley из города. Национальный центр ураганов пишет, что центр прошёл у Kissimmee и Orlando около 1:30 ночи UTC 14 августа 2004 года, и максимальный устойчивый ветер тогда был около 75 узлов. В таблице того же отчёта международный аэропорт Orlando — 69 узлов устойчивого ветра и порыв 91, исполнительный аэропорт — 57 узлов и порыв 74. Обе станции отмечены как отказавшие во время шторма, поэтому это самые высокие найденные значения, а не полная запись. Машина, повреждённая ветром или обломками, — клейм comprehensive, и только если comprehensive уже был на полисе." },
        { type: 'p', text: "Ураган Ian в сентябре 2022 года — дождевое событие, которое центр ураганов связывает с округом Orange. В отчёте сказано, что 10–20 дюймов осадков вызвали сильные паводки на реке St. Johns, Little Wekiva и ручьях Dunns и Shingle, и округ Orange был среди затронутых. Подпись к рисунку показывает спасателей в воде в Orlando 29 сентября. В дополнительном файле наблюдений у международного аэропорта Orlando — 13,20 дюйма. Эта цифра аэропорта — не каждый район. Ураган Milton в октябре 2024 года дал 14,83 дюйма на станции Orlando West, в таблице осадков центра. Город Orlando пишет, что обычно получает больше 53 дюймов дождя в год, а летняя гроза может дать от одного до трёх дюймов за несколько часов. Озёра, перегруженный дренаж и тропический дождь — пути воды. Collision не оплачивает машину, оставленную в этой воде. Когда шторм уже угрожает, страховая может перестать принимать изменения." },
        { type: 'h2', text: "Иностранные права, пять часов от дела" },
        { type: 'p', text: "Гость, который ещё не резидент, может ездить с действующими правами страны, где он живёт, если права при нём. International Driving Permit — перевод прав, а не права сами по себе. Резидентом Флориды вас считают, и тогда на права штата есть 30 дней, если вы выходите здесь на работу, отдаёте ребёнка в государственную школу, регистрируетесь для голосования, подаёте на homestead exemption или живёте здесь больше шести месяцев подряд. В официальном справочнике список Class E, где экзамены могут снять, — Канада, Франция, Тайвань и Южная Корея, плюс более узкое послабление для Германии. Права страны, которой в этом списке нет, означают и теоретический экзамен, и экзамен по вождению. Теорию FLHSMV принимает только на английском. Чтобы поставить машину на учёт, нужен полис Флориды. Короткая кредитная история в США — вопрос андеррайтинга. Она не отменяет страховку и не даёт обещания. Пришлите права и адрес, где машина будет ночевать, в WhatsApp или на почту. Мы скажем, что можем разместить. Полис мы не обещаем. M&K Agency — семейное агентство: в команде 12 человек и больше 5 000 клиентов по всей Флориде. Пришлите нам свой полис — мы проверим покрытие." }
      ],
      officeTitle: "Orlando обслуживаем из Florida City",
      office: [
        { type: 'p', text: "Наш единственный офис — **33550 S Dixie Hwy, Suite 102, Florida City, FL 33034**. Офиса в Orlando и в любой другой точке округа Orange нет. До мэрии без плотного трафика около 266 миль и около 5 часов. Поэтому дело идёт по телефону, в WhatsApp, по SMS и почте. Визит в офис во Florida City — по записи." },
        { type: 'p', text: "Часы: понедельник–пятница с 9 до 6, суббота по записи. Телефон (305) 859-3953, WhatsApp (971) 998-7313. В рабочее время агент перезванивает в течение часа." }
      ],
      faqTitle: "Страховка автомобиля в Orlando: вопросы",
      faq: [
        { q: "У вас есть офис в Orlando?", a: "Нет. Единственный офис во Florida City, около 266 миль и около 5 часов от Orlando City Hall без плотного трафика. Работа — по телефону, в WhatsApp, по SMS и почте. Визит — по записи." },
        { q: "Charley принёс ураганный ветер в Orlando?", a: "Да. Национальный центр ураганов пишет, что центр прошёл у Orlando 14 августа 2004 года. Международный аэропорт записал 69 узлов устойчивого ветра и порыв 91 до отказа станции. Внутри штата — не то же самое, что штиль." },
        { q: "Полис дома или collision покрывает затопленную машину?", a: "Нет. Подъём воды — это comprehensive, и только если comprehensive уже был на полисе. Дождь Ian затопил улицы Orlando. Позже Milton дал 14,83 дюйма на станции Orlando West. Collision наводнение не оплачивает." },
        { q: "UM обязательна?", a: "Нет. Страховая обязана предложить её, когда вы покупаете BI, с теми же лимитами, и отказ только письменный. По оценке 2023 года примерно каждый пятый водитель Флориды был без страховки. Без BI UM, как правило, не купить." },
        { q: "Можно застраховать машину с иностранными правами?", a: "Иногда можно. Нерезидент может ездить с действующими иностранными правами. Когда вы резидент Флориды, на права штата есть 30 дней, а для регистрации машины нужен полис Флориды. Если вашей страны нет в списке послаблений справочника, готовьтесь к обоим экзаменам, и теория — только на английском. Пришлите фото прав в WhatsApp. Одобрение мы не обещаем." }
      ],
      sources: sources("ru", [...SRC]),
    },
  },
};
