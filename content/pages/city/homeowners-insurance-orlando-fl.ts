import type { CityPage } from './types';
import { sources } from './sources';

// /homeowners-insurance-orlando-fl. Facts checked 2026-12-30.
// ACS: units 148,754; detached 31.6%; 50+ 20,581 (13.8%); mobile 364; median 1992; owner 39.5%.
// FEMA: Orlando FIRM 09/24/2021, CRS class 6 eff. 05/01/2008. Unincorporated Orange class 5 same dates.
// Winter Park and several cities still 09/25/2009. Not HVHZ. No CRS percent.
const SRC = ['acsOrlando', 'fbcHvhz', 'femaCis', 'orangeFirm', 'orlandoFlood', 'windForm', 'mitigation', 'roofAge', 'deductibles', 'claimDeadline', 'condoMaster', 'lossAssessment', 'condoInspections', 'floodsmart', 'nhcCharley', 'nhcIan', 'nhcMilton', 'msfh'] as const;

export const HOME_ORLANDO: CityPage = {
  path: "/homeowners-insurance-orlando-fl",
  line: "home",
  kind: "city",
  area: "orlando",
  parent: "/homeowners-insurance-orange-county-fl",
  heroImage: "home-12",
  published: '2026-12-30',
  modified: '2026-12-30',
  areaServed: [
    { '@type': "City", name: "Orlando, FL" },
    { '@type': "AdministrativeArea", name: "Orange County, FL" },
  ],
  copy: {
    en: {
      metaTitle: "Home Insurance in Orlando, FL | M&K Agency",
      metaDesc: "Home and condo insurance in Orlando: 2021 flood maps, CRS Class 6, Ian rain and Charley wind. Not the HVHZ. From Florida City.",
      breadcrumb: "Orlando",
      kicker: "Home & condo insurance · Orlando, FL",
      h1a: "Home and condo insurance in Orlando,",
      h1b: "where the flood is rain and lake water, and the house policy still excludes it.",
      sub: "More renters than owners, a real share of larger buildings, and about five hours from our office. Send the declarations. English, Spanish or Russian.",
      serviceType: "Homeowners and condo insurance",
      intro: [
        { type: 'h2', text: "A city of apartments and houses, not a beach condo strip" },
        { type: 'p', text: "The 2020–2024 Census estimates count about 149,000 housing units in Orlando and about 320,000 residents. About 32% of units are detached houses and about 10% are attached. About 14%, roughly 21,000 units, are in buildings with 50 or more units. Manufactured homes are about 360 units, under 1%. The median year built is 1992, and about 47% of units were built before 1990. About 41% were built in 2000 or later. Of the occupied homes, about 40% are owner-occupied. About 5,000 units, roughly 3%, were vacant for seasonal use. About 11% of residents are 65 or older. A rented house, an owner-occupied house, and a unit in a larger building are different contracts. Census table C16001 counts about 1,900 people on the Slavic-language line, under 1%, and about 84,000 people who speak Spanish at home, about 28%. We write the file in English, Spanish or Russian." },
        { type: 'p', text: "Orlando is not in the High-Velocity Hurricane Zone. Section 1620 limits that zone to Miami-Dade and Broward. We do not print one design wind speed for every lake and every subdivision. FEMA’s status book gives the City of Orlando a current map date of September 24, 2021, and CRS Class 6, with that class effective May 1, 2008. Unincorporated Orange County uses the same map date and is Class 5, class effective May 1, 2008. Winter Park, Maitland, Belle Isle, Eatonville and Edgewood still show September 25, 2009 as the map date. An Orlando address uses the city’s class and the city’s map. It does not borrow the county class, and it does not use Winter Park’s older map date." },
        { type: 'p', text: "We serve the city from Florida City. There is no office in Orlando. The light-traffic drive to City Hall, 400 South Orange Avenue, is about 266 miles and about 5 hours." }
      ],
      checklistTitle: "What we check on an Orlando home or condo",
      checklist: [
        "**The form.** A detached house is usually an HO-3. A rented house is often a landlord form, not an HO-3 in the tenant’s name. A unit in a larger building is an HO-6. About 14% of the city’s units are in buildings of 50 or more.",
        "**The city’s NFIP community.** Orlando is CRS Class 6, class effective May 1, 2008. Unincorporated Orange County is Class 5. An Orlando address uses the city’s class.",
        "**The September 24, 2021 flood-map date** on the FEMA status book, and the panel for the lot. Winter Park’s status-book date is still September 25, 2009.",
        "**Wind mitigation on form OIR-B1-1802.** Outside the HVHZ, credits follow the form. Charley is the wind record for this city.",
        "**The hurricane deductible**, $500 or 2%, 5% or 10% of the dwelling limit, once per calendar year.",
        "**Roof age** on a median-year-1992 house, and on the share built before 1990.",
        "**On a condo, the master policy’s exclusions**, the HO-6, and loss assessment above the $2,000 floor.",
        "**Flood on a separate policy.** Ian and Milton rain, and the city’s lakes, are not inside a homeowners form.",
        "**An association, if the declarations show one.** We read the certificate. We do not assume every Orlando house is in an association."
      ],
      body: [
        { type: 'h2', text: "The roof rule, the renter majority, and the larger buildings" },
        { type: 'p', text: "A wind-mitigation inspection records roof covering, roof deck attachment, roof-to-wall connection, roof geometry, secondary water resistance and opening protection. Florida Statute 627.0629 requires insurers to reflect the credits for what the form actually documents. These cities are outside the High-Velocity Hurricane Zone, so this is not a Miami-Dade Notice of Acceptance. Hurricane deductibles are offered at $500 or at 2%, 5% or 10% of the dwelling limit and apply once per calendar year. For policies issued or renewed since July 1, 2022, an insurer cannot refuse coverage only because the roof is under 15 years old. An older roof can still be actual cash value. Law and ordinance coverage is the part that can pay to rebuild to the current code. No homeowners policy and no HO-6 covers flood, including storm surge. An NFIP policy usually takes 30 days to start unless it is tied to a loan closing. The program caps are $250,000 for the building and $100,000 for contents. Those caps are not a rebuilding estimate. Property claims have a clock: notice of a new claim is generally due within one year, supplemental claims within 18 months. Florida Statute 718.111(11) requires a condo association to insure the building and to exclude the interior of the unit. That interior is an HO-6. Statute 627.714 requires at least $2,000 of loss-assessment coverage. Buildings of three or more habitable stories need a milestone inspection, generally at 30 years and every 10 years after, plus a structural integrity reserve study at least every 10 years." },
        { type: 'p', text: "About 21,000 units are in a building of 50 or more. That is a real share, and it is not the majority. The majority of occupied homes in the city are rented, so the first question is whose name is on the policy. A tenant’s belongings are not the landlord’s building. About 360 manufactured homes are a third contract. If the declarations show a homeowners association, we read what the association insures and what the owner still insures. We do not print a count of associations, because we did not verify one. Send the contract, the association certificate if there is one, and the declarations if you already have a policy." },
        { type: 'h2', text: "The 2021 map, and rain the house policy does not cover" },
        { type: 'p', text: "FEMA’s Community Status Book lists September 24, 2021 as the current flood-map date for the City of Orlando and rates the city CRS Class 6, class effective May 1, 2008. Orange County’s own code adopts the Flood Insurance Study and the maps dated September 24, 2021. The class rates the floodplain program. It is not a coverage limit, and it does not add flood to the house policy. We do not print a percentage next to the class. A lot still needs its own panel. Two houses near the same lake can sit in different zones. The city says development in a special flood hazard area has to be elevated one foot above the base flood elevation, and that substantial improvement can force an older building up to that standard. That is a building rule. It is not flood coverage." },
        { type: 'p', text: "Hurricane Charley, on August 14, 2004, is the wind record. The hurricane center’s table lists 69 kt sustained and a 91 kt gust at Orlando International Airport, with the station marked as failed. Wind and rain entering through a wind-created opening can be a homeowners claim, subject to the hurricane deductible. Water that rises from a lake, a drain or a street is flood, and flood is a separate policy. Ian’s report names Orange County among the counties hit by 10 to 20 inches of rain and by floods on the Little Wekiva and on Shingle Creek, and the center’s caption shows floodwater in Orlando. Milton’s table lists 14.83 inches at Orlando West. The city publishes lake levels and tells owners to check whether the lot is in a special flood hazard area. M&K Agency is a family-owned agency with a team of 12 and more than 5,000 clients across Florida. Send us your policy and we’ll check your coverage." }
      ],
      officeTitle: "Orlando, served from Florida City",
      office: [
        { type: 'p', text: "We do not have an office in Orlando. The office is at **33550 S Dixie Hwy, Suite 102, Florida City, FL 33034**. City Hall is about 266 miles and about 5 hours in light traffic. Clients send the declarations, the wind-mitigation form and, for a condo, the association certificate by WhatsApp, text or email. A visit is by appointment. Remote review is how the city is served." },
        { type: 'p', text: "Hours are Monday to Friday, 9 to 6, and Saturday by appointment. Call (305) 859-3953 or WhatsApp (971) 998-7313. During business hours an agent calls back within an hour." }
      ],
      faqTitle: "Home insurance in Orlando: common questions",
      faq: [
        { q: "Is Orlando in the High-Velocity Hurricane Zone?", a: "No. Only Miami-Dade and Broward are. We do not quote one design wind speed for the city. Charley still put hurricane-force readings on the airport stations in 2004." },
        { q: "Which flood map and which CRS class apply in the city?", a: "FEMA’s status book lists September 24, 2021 as Orlando’s current map date and Class 6, effective May 1, 2008. Unincorporated Orange County is Class 5 on the same map date. Winter Park still shows September 25, 2009. Neither class puts flood on a homeowners policy." },
        { q: "Does the association policy cover a condo interior?", a: "No. Flooring, cabinets, appliances, the water heater, fixtures and belongings are excluded from the master policy and belong on an HO-6. About 21,000 of the city’s units are in buildings of 50 or more. A rented house is a different contract from an owner-occupied house." },
        { q: "Can you read the file without a trip to Florida City?", a: "Yes. Send the declarations, the wind-mitigation form and any association certificate by WhatsApp or email. The distance to City Hall is about 266 miles and about 5 hours. We do not have an office in the city, and we do not promise a placement until we have read the file." },
        { q: "Did Ian’s rain mean the house policy should have paid?", a: "Only for damage the homeowners form actually covers, such as rain entering through a wind-created opening, and subject to the deductible. Water that rose from the street, a drain or a lake is flood. Flood is a separate policy, if one was in force." }
      ],
      sources: sources("en", [...SRC]),
    },
    es: {
      metaTitle: "Seguro de Casa en Orlando, FL | M&K Agency",
      metaDesc: "Seguro de casa y condominio en Orlando: mapas de 2021, CRS clase 6, lluvia de Ian y viento de Charley. Fuera de la HVHZ. Desde Florida City.",
      breadcrumb: "Orlando",
      kicker: "Seguro de casa y condominio · Orlando, FL",
      h1a: "Seguro de casa y condominio en Orlando,",
      h1b: "donde la inundación es lluvia y agua de lago, y la póliza de casa sigue sin cubrirla.",
      sub: "Más inquilinos que dueños, una parte real de edificios grandes y unas cinco horas desde nuestra oficina. Envíe las declaraciones. En español, inglés o ruso.",
      serviceType: "Seguro de vivienda y condominio",
      intro: [
        { type: 'h2', text: "Una ciudad de apartamentos y casas, no una franja de condominios de playa" },
        { type: 'p', text: "Las estimaciones del Censo de 2020–2024 cuentan unas 149,000 viviendas en Orlando y unos 320,000 residentes. Cerca del 32% son casas separadas y cerca del 10% son adosadas. Cerca del 14%, unas 21,000 unidades, están en edificios de 50 unidades o más. Las casas manufacturadas son unas 360 unidades, menos del 1%. El año mediano es 1992, y cerca del 47% es anterior a 1990. Cerca del 41% se construyó en 2000 o después. De las viviendas ocupadas, cerca del 40% las ocupa el dueño. Unas 5,000 unidades, cerca del 3%, estaban vacías por uso de temporada. Cerca del 11% de los residentes tiene 65 años o más. Una casa alquilada, una casa ocupada por el dueño y una unidad en un edificio grande son contratos distintos. La tabla C16001 cuenta unas 1,900 personas en la línea eslava, menos del 1%, y unas 84,000 que hablan español en casa, cerca del 28%. El expediente se puede leer en español, inglés o ruso." },
        { type: 'p', text: "Orlando no está en la High-Velocity Hurricane Zone. La sección 1620 limita esa zona a Miami-Dade y Broward. No imprimimos una sola velocidad de viento de diseño para cada lago y cada urbanización. El libro de FEMA da a la ciudad de Orlando una fecha de mapa del 24 de septiembre de 2021 y la clase CRS 6, efectiva desde el 1 de mayo de 2008. El condado de Orange no incorporado usa la misma fecha de mapa y es clase 5, efectiva desde el 1 de mayo de 2008. Winter Park, Maitland, Belle Isle, Eatonville y Edgewood siguen mostrando el 25 de septiembre de 2009. Una dirección de Orlando usa la clase y el mapa de la ciudad. No toma la clase del condado, y no usa la fecha más vieja de Winter Park." },
        { type: 'p', text: "Atendemos la ciudad desde Florida City. No hay oficina en Orlando. El trayecto sin tráfico pesado hasta el ayuntamiento, 400 South Orange Avenue, es de unas 266 millas y unas 5 horas." }
      ],
      checklistTitle: "Lo que revisamos en una casa o un condominio de Orlando",
      checklist: [
        "**La forma.** Una casa separada suele ser un HO-3. Una casa alquilada suele ser una forma de arrendador, no un HO-3 a nombre del inquilino. Una unidad en un edificio grande es un HO-6. Cerca del 14% de las viviendas está en edificios de 50 o más.",
        "**La comunidad del NFIP de la ciudad.** Orlando es CRS clase 6, efectiva desde el 1 de mayo de 2008. El condado de Orange no incorporado es clase 5. Una dirección de Orlando usa la clase de la ciudad.",
        "**La fecha de mapa del 24 de septiembre de 2021** en el libro de FEMA, y el panel del lote. La fecha de Winter Park en ese libro sigue siendo el 25 de septiembre de 2009.",
        "**Mitigación de viento en el formulario OIR-B1-1802.** Fuera de la HVHZ, los créditos siguen el formulario. Charley es el récord de viento de esta ciudad.",
        "**El deducible de huracán**, $500 o 2%, 5% o 10% del límite de la vivienda, una vez por año calendario.",
        "**La edad del techo** en una casa de año mediano 1992, y en la parte construida antes de 1990.",
        "**En un condominio, las exclusiones de la póliza maestra**, el HO-6 y el loss assessment por encima del piso de $2,000.",
        "**Inundación en una póliza aparte.** La lluvia de Ian y de Milton, y los lagos de la ciudad, no están dentro de la forma de casa.",
        "**Una asociación, si las declaraciones la muestran.** Leemos el certificado. No asumimos que cada casa de Orlando está en una asociación."
      ],
      body: [
        { type: 'h2', text: "La regla del techo, la mayoría de inquilinos y los edificios grandes" },
        { type: 'p', text: "Una inspección de mitigación de viento anota la cubierta, la sujeción del deck, la conexión techo-pared, la geometría del techo, la resistencia secundaria al agua y la protección de aberturas. El Estatuto 627.0629 exige que la aseguradora refleje los créditos de lo que el formulario documenta. Estas ciudades están fuera de la High-Velocity Hurricane Zone, así que esto no es un Notice of Acceptance de Miami-Dade. El deducible de huracán se ofrece en $500 o en 2%, 5% o 10% del límite de la vivienda y aplica una vez por año calendario. En pólizas emitidas o renovadas desde el 1 de julio de 2022, la aseguradora no puede negar cobertura solo porque el techo tenga menos de 15 años. Un techo más viejo igual puede quedar en valor actual. Law and ordinance es la parte que puede pagar reconstruir según el código vigente. Ninguna póliza de casa ni un HO-6 cubre inundación, incluida la marejada. Una póliza del NFIP suele tardar 30 días en empezar, salvo que vaya atada al cierre de un préstamo. Los topes del programa son $250,000 para el edificio y $100,000 para el contenido. Esos topes no son un estimado de reconstrucción. Los reclamos de propiedad tienen plazo: el aviso de un reclamo nuevo suele vencer en un año, y los suplementarios en 18 meses. El Estatuto 718.111(11) exige que la asociación asegure el edificio y excluya el interior de la unidad. Ese interior es un HO-6. El Estatuto 627.714 exige al menos $2,000 de loss assessment. Los edificios de tres pisos habitables o más necesitan inspección de hito, en general a los 30 años y cada 10 después, y un estudio de reservas estructurales al menos cada 10 años." },
        { type: 'p', text: "Unas 21,000 unidades están en un edificio de 50 o más. Es una parte real, y no es la mayoría. La mayoría de las viviendas ocupadas de la ciudad están alquiladas, así que la primera pregunta es a nombre de quién está la póliza. Las pertenencias del inquilino no son el edificio del arrendador. Unas 360 casas manufacturadas son un tercer contrato. Si las declaraciones muestran una asociación de propietarios, leemos qué asegura la asociación y qué sigue asegurando el dueño. No imprimimos un conteo de asociaciones, porque no verificamos uno. Envíe el contrato, el certificado de la asociación si lo hay, y las declaraciones si ya tiene póliza." },
        { type: 'h2', text: "El mapa de 2021, y una lluvia que la póliza de casa no cubre" },
        { type: 'p', text: "El libro de FEMA lista el 24 de septiembre de 2021 como fecha de mapa vigente de la ciudad de Orlando y califica a la ciudad como CRS clase 6, efectiva desde el 1 de mayo de 2008. El código del condado de Orange adopta el estudio y los mapas del 24 de septiembre de 2021. La clase califica el programa de la llanura. No es un límite de cobertura, y no mete la inundación en la póliza de casa. No imprimimos un porcentaje junto a la clase. El lote igual necesita su propio panel. Dos casas cerca del mismo lago pueden estar en zonas distintas. La ciudad dice que lo que se construye en una zona especial de riesgo tiene que elevarse un pie por encima de la elevación base, y que una mejora sustancial puede obligar a subir un edificio viejo a esa norma. Eso es una regla de construcción. No es cobertura de inundación." },
        { type: 'p', text: "El huracán Charley, el 14 de agosto de 2004, es el récord de viento. La tabla del centro de huracanes lista 69 nudos sostenidos y una ráfaga de 91 en el aeropuerto internacional, con la estación marcada como fallida. El viento y la lluvia que entran por una abertura abierta por el viento pueden ser un reclamo de casa, sujeto al deducible de huracán. El agua que sube de un lago, de un drenaje o de una calle es inundación, y la inundación es una póliza aparte. El informe de Ian nombra al condado de Orange entre los afectados por 10 a 20 pulgadas de lluvia y por inundaciones en el Little Wekiva y en Shingle Creek, y el pie de figura muestra agua en Orlando. La tabla de Milton lista 14.83 pulgadas en Orlando West. La ciudad publica niveles de lagos y pide revisar si el lote está en una zona especial de riesgo. M&K Agency es una agencia familiar con un equipo de 12 personas y más de 5,000 clientes en toda Florida. Envíenos su póliza y la revisamos." }
      ],
      officeTitle: "Orlando, desde Florida City",
      office: [
        { type: 'p', text: "No tenemos oficina en Orlando. La oficina está en **33550 S Dixie Hwy, Suite 102, Florida City, FL 33034**. El ayuntamiento queda a unas 266 millas y unas 5 horas sin tráfico pesado. El cliente envía las declaraciones, el formulario de mitigación y, si es condominio, el certificado de la asociación, por WhatsApp, texto o correo. La visita es con cita. La revisión a distancia es la forma de atender la ciudad." },
        { type: 'p', text: "Horario: lunes a viernes de 9 a 6, sábados con cita. Llame al (305) 859-3953 o escriba por WhatsApp al (971) 998-7313. Si la solicitud llega en horario de oficina, un agente devuelve la llamada en menos de una hora." }
      ],
      faqTitle: "Seguro de casa en Orlando: preguntas",
      faq: [
        { q: "¿Orlando está en la High-Velocity Hurricane Zone?", a: "No. Solo Miami-Dade y Broward. No cotizamos una sola velocidad de viento de diseño para la ciudad. Charley igual dejó lecturas de fuerza de huracán en las estaciones del aeropuerto en 2004." },
        { q: "¿Qué mapa y qué clase CRS aplican en la ciudad?", a: "El libro de FEMA lista el 24 de septiembre de 2021 como fecha de mapa de Orlando y la clase 6, efectiva desde el 1 de mayo de 2008. El condado de Orange no incorporado es clase 5 con la misma fecha de mapa. Winter Park sigue mostrando el 25 de septiembre de 2009. Ninguna clase mete la inundación en la póliza de casa." },
        { q: "¿La póliza de la asociación cubre el interior del condominio?", a: "No. Pisos, gabinetes, electrodomésticos, el calentador, los artefactos y las pertenencias quedan fuera de la póliza maestra y van en un HO-6. Unas 21,000 unidades de la ciudad están en edificios de 50 o más. Una casa alquilada es un contrato distinto de una casa ocupada por el dueño." },
        { q: "¿Pueden leer el expediente sin un viaje a Florida City?", a: "Sí. Envíe las declaraciones, el formulario de mitigación y cualquier certificado de asociación por WhatsApp o correo. La distancia al ayuntamiento es de unas 266 millas y unas 5 horas. No tenemos oficina en la ciudad, y no prometemos una colocación hasta leer el expediente." },
        { q: "¿La lluvia de Ian significaba que la póliza de casa debía pagar?", a: "Solo el daño que la forma de casa sí cubre, como lluvia que entra por una abertura abierta por el viento, y sujeto al deducible. El agua que subió de la calle, de un drenaje o de un lago es inundación. La inundación es una póliza aparte, si había una vigente." }
      ],
      sources: sources("es", [...SRC]),
    },
    ru: {
      metaTitle: "Страховка дома в Orlando, FL | M&K Agency",
      metaDesc: "Страховка дома и кондо в Orlando: карты 2021 года, CRS класс 6, дождь Ian и ветер Charley. Вне HVHZ. Из Florida City.",
      breadcrumb: "Orlando",
      kicker: "Страховка дома и кондо · Orlando, FL",
      h1a: "Страховка дома и кондо в Orlando —",
      h1b: "затопление здесь от дождя и озёр, а полис дома его по-прежнему не покрывает.",
      sub: "Арендаторов больше, чем владельцев, заметная доля крупных зданий и около пяти часов от нашего офиса. Пришлите declarations. По-русски, по-английски или по-испански.",
      serviceType: "Страхование жилья и кондоминиума",
      intro: [
        { type: 'h2', text: "Город квартир и домов, а не пляжная полоса кондоминиумов" },
        { type: 'p', text: "По оценке Census за 2020–2024 годы в Orlando около 149 000 единиц жилья и около 320 000 жителей. Около 32% — отдельные дома, около 10% — таунхаусы. Около 14%, примерно 21 000 единиц, — в зданиях на 50 квартир и больше. Мобильных домов около 360, меньше 1%. Медианный год — 1992, и около 47% построено до 1990 года. Около 41% — в 2000 году или позже. Среди занятого жилья около 40% живут владельцы. Около 5 000 единиц, примерно 3%, пустовали как сезонные. Около 11% жителей старше 65 лет. Сданный дом, дом владельца и квартира в крупном здании — разные договоры. Таблица C16001 даёт около 1 900 человек по славянской строке, меньше 1%, и около 84 000 человек, которые говорят дома по-испански, около 28%. Дело можно вести по-русски, по-английски или по-испански." },
        { type: 'p', text: "Orlando не входит в High-Velocity Hurricane Zone. Раздел 1620 ограничивает эту зону округами Miami-Dade и Broward. Одну расчётную скорость ветра для каждого озера и каждого района мы не печатаем. Книга FEMA даёт городу Orlando дату карты 24 сентября 2021 года и CRS класс 6 с 1 мая 2008 года. Неинкорпорированный округ Orange использует ту же дату карты и класс 5 с 1 мая 2008 года. Winter Park, Maitland, Belle Isle, Eatonville и Edgewood по-прежнему показывают 25 сентября 2009 года. Адрес в Orlando берёт класс и карту города. Класс округа он не заимствует и старую дату Winter Park не использует." },
        { type: 'p', text: "Город мы обслуживаем из Florida City. Офиса в Orlando нет. Без плотного трафика до мэрии, 400 South Orange Avenue, около 266 миль и около 5 часов." }
      ],
      checklistTitle: "Что мы проверяем у дома или кондо в Orlando",
      checklist: [
        "**Форма.** Отдельный дом обычно HO-3. Сданный дом часто форма арендодателя, а не HO-3 на имя арендатора. Квартира в крупном здании — HO-6. Около 14% жилья города — в зданиях на 50 квартир и больше.",
        "**Сообщество NFIP города.** Orlando — CRS класс 6 с 1 мая 2008 года. Неинкорпорированный Orange — класс 5. Адрес в Orlando берёт класс города.",
        "**Дата карты 24 сентября 2021 года** в книге FEMA и панель участка. У Winter Park в этой книге по-прежнему 25 сентября 2009 года.",
        "**Wind mitigation по форме OIR-B1-1802.** Вне HVHZ кредиты идут по форме. Charley — ветровой рекорд этого города.",
        "**Ураганная франшиза**, $500 либо 2%, 5% или 10% лимита жилища, один раз за календарный год.",
        "**Возраст крыши** у дома медианного 1992 года и у доли, построенной до 1990 года.",
        "**В кондо — исключения мастер-полиса**, HO-6 и loss assessment выше пола $2 000.",
        "**Наводнение отдельным полисом.** Дождь Ian и Milton и озёра города не входят в форму дома.",
        "**Ассоциация, если declarations её показывают.** Мы читаем сертификат. Мы не считаем, что каждый дом в Orlando состоит в ассоциации."
      ],
      body: [
        { type: 'h2', text: "Правило крыши, большинство арендаторов и крупные здания" },
        { type: 'p', text: "Инспекция wind mitigation записывает покрытие крыши, крепление настила, связь крыши со стеной, форму крыши, вторичную защиту от воды и защиту проёмов. Статут 627.0629 требует, чтобы страховая отразила кредиты за то, что форма реально подтверждает. Эти города вне High-Velocity Hurricane Zone, поэтому это не Miami-Dade Notice of Acceptance. Ураганная франшиза предлагается как $500 либо 2%, 5% или 10% лимита жилища и применяется один раз за календарный год. По полисам, выданным или продлённым с 1 июля 2022 года, страховая не может отказать только потому, что крыше меньше 15 лет. Более старая крыша всё ещё может считаться по actual cash value. Law and ordinance — часть, которая может оплатить восстановление по действующему коду. Ни полис дома, ни HO-6 не покрывает наводнение, включая штормовой нагон. Полис NFIP обычно начинает действовать через 30 дней, если он не привязан к закрытию кредита. Потолки программы — $250 000 на здание и $100 000 на имущество. Это не смета восстановления. У имущественного клейма есть срок: уведомление о новом клейме обычно нужно подать в течение года, дополнительное — в течение 18 месяцев. Статут 718.111(11) требует, чтобы ассоциация страховала здание и исключала интерьер квартиры. Этот интерьер — HO-6. Статут 627.714 требует не меньше $2 000 покрытия loss assessment. Зданиям от трёх жилых этажей нужна milestone inspection, обычно в 30 лет и затем каждые 10 лет, и structural integrity reserve study не реже чем раз в 10 лет." },
        { type: 'p', text: "Около 21 000 единиц находятся в здании на 50 квартир и больше. Это заметная доля, но не большинство. Большинство занятого жилья в городе снимают, поэтому первый вопрос — на чьё имя полис. Вещи арендатора — не здание арендодателя. Около 360 мобильных домов — третий договор. Если declarations показывают ассоциацию собственников, мы читаем, что страхует ассоциация и что остаётся на владельце. Число ассоциаций мы не печатаем: мы его не проверяли. Пришлите договор, сертификат ассоциации, если он есть, и declarations, если полис уже есть." },
        { type: 'h2', text: "Карта 2021 года и дождь, который полис дома не покрывает" },
        { type: 'p', text: "Книга FEMA указывает 24 сентября 2021 года как действующую дату карты города Orlando и ставит городу CRS класс 6 с 1 мая 2008 года. Кодекс округа Orange принимает исследование и карты от 24 сентября 2021 года. Класс оценивает программу поймы. Это не лимит покрытия, и он не добавляет наводнение в полис дома. Процент рядом с классом мы не печатаем. Участку всё равно нужна своя панель. Два дома у одного озера могут быть в разных зонах. Город пишет, что застройка в специальной зоне риска должна быть поднята на один фут выше базовой отметки, и что существенное улучшение может заставить старое здание подняться до этой нормы. Это строительное правило. Это не покрытие наводнения." },
        { type: 'p', text: "Ураган Charley 14 августа 2004 года — ветровой рекорд. В таблице центра ураганов у международного аэропорта Orlando 69 узлов устойчивого ветра и порыв 91, станция отмечена как отказавшая. Ветер и дождь через проём, открытый ветром, могут быть клеймом по полису дома, с ураганной франшизой. Вода, поднявшаяся из озера, дренажа или с улицы, — наводнение, и наводнение — отдельный полис. Отчёт Ian называет округ Orange среди округов, где выпало 10–20 дюймов и где затопило Little Wekiva и Shingle Creek, а подпись центра показывает воду в Orlando. В таблице Milton у Orlando West 14,83 дюйма. Город публикует уровни озёр и просит проверить, стоит ли участок в специальной зоне риска. M&K Agency — семейное агентство: в команде 12 человек и больше 5 000 клиентов по всей Флориде. Пришлите нам свой полис — мы проверим покрытие." }
      ],
      officeTitle: "Orlando обслуживаем из Florida City",
      office: [
        { type: 'p', text: "Офиса в Orlando нет. Офис — **33550 S Dixie Hwy, Suite 102, Florida City, FL 33034**. До мэрии без плотного трафика около 266 миль и около 5 часов. Клиент присылает declarations, форму wind mitigation и, для кондо, сертификат ассоциации в WhatsApp, по SMS или почте. Визит — по записи. Удалённая проверка — способ обслуживания города." },
        { type: 'p', text: "Часы: понедельник–пятница с 9 до 6, суббота по записи. Телефон (305) 859-3953, WhatsApp (971) 998-7313. В рабочее время агент перезванивает в течение часа." }
      ],
      faqTitle: "Страховка дома в Orlando: вопросы",
      faq: [
        { q: "Orlando входит в High-Velocity Hurricane Zone?", a: "Нет. В неё входят только Miami-Dade и Broward. Одну расчётную скорость ветра для города мы не называем. Charley всё равно дал ураганные показания на станциях аэропорта в 2004 году." },
        { q: "Какая карта и какой класс CRS действуют в городе?", a: "Книга FEMA указывает 24 сентября 2021 года как дату карты Orlando и класс 6 с 1 мая 2008 года. Неинкорпорированный Orange — класс 5 с той же датой карты. Winter Park по-прежнему показывает 25 сентября 2009 года. Ни один класс не вкладывает наводнение в полис дома." },
        { q: "Полис ассоциации покрывает интерьер кондо?", a: "Нет. Полы, шкафы, техника, водонагреватель, сантехника и вещи исключены из мастер-полиса и относятся к HO-6. Около 21 000 единиц города — в зданиях на 50 квартир и больше. Сданный дом — другой договор, чем дом владельца." },
        { q: "Можно разобрать дело без поездки во Florida City?", a: "Да. Пришлите declarations, форму wind mitigation и сертификат ассоциации в WhatsApp или на почту. До мэрии около 266 миль и около 5 часов. Офиса в городе нет, и размещение мы не обещаем, пока не прочитаем дело." },
        { q: "Дождь Ian означал, что полис дома должен был заплатить?", a: "Только за ущерб, который форма дома действительно покрывает, например дождь через проём, открытый ветром, и с учётом франшизы. Вода, поднявшаяся с улицы, из дренажа или из озера, — наводнение. Наводнение — отдельный полис, если он действовал." }
      ],
      sources: sources("ru", [...SRC]),
    },
  },
};
