import type { CityPage } from './types';
import { sources } from './sources';

// /car-insurance-cape-coral-fl. Facts checked 2026-12-30.
// ACS: pop 215,536; Slavic 1,427 (0.69%); Spanish 43,200. No invented Slavic count.
// OSRM City Hall 1015 Cultural Park Blvd: 182.5 mi / 208.8 min.
// Ian NHC: 6-9 ft AGL Cape Coral; Cape Coral USGS sensor destroyed. Not HVHZ.
const SRC = ['flhsmv', 'pip', 'pip2026', 'um', 'iiiUm', 'hb837', 'crashReport', 'acsCapeCoral', 'nhcIan', 'capeCanals', 'leeBridges', 'fbcHvhz', 'flhsmvNew', 'flhsmvHandbook', 'flhsmvVisit'] as const;

export const CAR_CAPE_CORAL: CityPage = {
  path: "/car-insurance-cape-coral-fl",
  line: "auto",
  kind: "city",
  area: "cape-coral",
  parent: "/car-insurance-lee-county-fl",
  heroImage: "auto-09",
  published: '2026-12-30',
  modified: '2026-12-30',
  areaServed: [
    { '@type': "City", name: "Cape Coral, FL" },
    { '@type': "AdministrativeArea", name: "Lee County, FL" },
  ],
  copy: {
    en: {
      metaTitle: "Car Insurance in Cape Coral, FL | M&K Agency",
      metaDesc: "Car insurance in Cape Coral: Ian surge, 400 miles of canals, and the Caloosahatchee bridges. Remote service from Florida City.",
      breadcrumb: "Cape Coral",
      kicker: "Auto insurance · Cape Coral, FL",
      h1a: "Car insurance in Cape Coral, FL,",
      h1b: "a canal city where Ian’s surge was measured in feet, not inches.",
      sub: "About three and a half hours from our only office. Send the policy. English, Spanish or Russian.",
      serviceType: "Auto insurance",
      intro: [
        { type: 'h2', text: "A large city of houses, and a commute that is already long" },
        { type: 'p', text: "Cape Coral had about 216,000 residents in the 2020–2024 Census estimates. About 25% are 65 or older. About 19% were born outside the United States. The Slavic-language line is about 1,400 people, under 1% of the age group. About 21% of that age group speak Spanish at home. We do not invent a larger Slavic count than the table supports, and we do not describe the city as a Russian-speaking city. The average one-way commute is about 30 minutes, and about 10% of workers who leave home for work travel 60 minutes or more. That is a long local commute. It is still not the drive to Florida City." },
        { type: 'p', text: "The city says its canal system is about 400 miles. Those canals are how many streets drain, and they are also how surge came inland in 2022. Two county toll bridges cross the Caloosahatchee River to Fort Myers. Lee County’s bond statement says the Cape Coral Bridge was completed in 1964, with a parallel span in 1989, and the Midpoint Memorial Bridge was completed in 1997. A car that sleeps on a canal street is not the same garaging fact as a car that sleeps inland of the bridges." },
        { type: 'p', text: "We do not have an office in Cape Coral. Light traffic from Florida City to Cape Coral City Hall, 1015 Cultural Park Boulevard, is about 183 miles and about 3 hours 30 minutes. The file moves by phone, WhatsApp, text and email." }
      ],
      checklistTitle: "Coverage gaps we check for Cape Coral drivers",
      checklist: [
        "**Bodily injury liability.** Florida does not require it of most drivers. The bridges and the city’s long arterials are where a serious crash happens.",
        "**Uninsured motorist coverage at the same limits as BI**, and any written rejection still in the file.",
        "**The garaging address.** Cape Coral is its own city. Fort Myers, across the river, is a different city.",
        "**Comprehensive** for surge. Collision does not pay for rising water. Ian’s inundation in Cape Coral was 6 to 9 feet above ground.",
        "**A collision deductible you can pay.**",
        "**Medical payments coverage** on top of PIP.",
        "**Every licensed driver in the household**, including someone here on a foreign license.",
        "**GAP only as an add-on to your auto policy.**",
        "**Work use**, including a long commute across the river."
      ],
      body: [
        { type: 'h2', text: "The state minimum does not change at the canal" },
        { type: 'p', text: "Every registered car needs $10,000 of Personal Injury Protection (PIP) and $10,000 of Property Damage Liability (PDL), kept in force with no lapse. PIP is no-fault coverage for your own injuries: 80% of reasonable medical bills and 60% of lost income. It generally also covers you and relatives who live with you if a car hits you while you are walking or cycling. Initial treatment has to start within 14 days, and benefits above $2,500 generally require a physician to find an emergency medical condition. Bills to repeal PIP died in committee in March 2026, so the system is unchanged for now. What the law does not require of most drivers is bodily injury liability. The Insurance Research Council estimated that about 20.6% of Florida drivers were uninsured in 2023, about one in five. When that driver hurts you, uninsured motorist coverage (UM) is what responds above PIP. Insurers must offer UM at your BI limits. You can lower it or reject it only in writing. Without BI you generally cannot buy UM. Since March 24, 2023, Florida’s modified comparative negligence rule has barred recovery when you are found more than 50% at fault for your own injuries, and most negligence lawsuits now have a two-year deadline instead of four. After a crash with injuries, a death, or apparent damage of at least $2,000, Florida requires a report to the police, the sheriff or the Florida Highway Patrol." },
        { type: 'h2', text: "Ian’s surge, and two sensors that did not survive it" },
        { type: 'p', text: "Cape Coral is not in the High-Velocity Hurricane Zone. Section 1620 limits that zone to Miami-Dade and Broward. Hurricane Ian made landfall on Cayo Costa on September 28, 2022, and a second landfall near Punta Gorda. The hurricane center’s report says maximum inundation of 6 to 9 feet above ground occurred in Pine Island, Cape Coral, and other communities at the mouth of the Caloosahatchee. A USGS sensor at Punta Rassa measured 8.37 feet above mean higher high water. Two other sensors, in Matlacha and in Cape Coral, were lost or destroyed. The report says only scattered high-water marks were collected there, and that the hindcast still shows significant inundation, especially along the immediate coast. The 6 to 9 foot range is the city’s range. It is not a depth for every inland canal. Up the river, Fort Myers saw 5 to 8 feet. Fort Myers Beach saw 10 to 15 feet. Those are other communities. The report also says 36 of the 41 direct surge deaths in the United States were in Lee County. We do not assign that county count to Cape Coral alone." },
        { type: 'p', text: "A car in surge water is a comprehensive claim, and only if comprehensive was already on the policy. Collision does not substitute. Insurers can stop accepting changes once a storm is threatening. A visitor who is still a nonresident may drive with a valid license from the country where they live, carried while they drive. An International Driving Permit is a translation, not a license by itself. You are treated as a Florida resident, and you then have 30 days to get a Florida license, if you take a job here, put a child in public school, register to vote, file for a homestead exemption, or live here more than six months in a row. The official handbook’s Class E waiver list is Canada, France, Taiwan and South Korea, with a narrower waiver for Germany. A license from a country that is not on that list means both the knowledge exam and the driving test. FLHSMV gives the knowledge exam in English only. To title and register a car you also need a Florida policy. A short U.S. credit history is underwriting. It does not erase the insurance requirement, and it does not produce a promise. M&K Agency is a family-owned agency with a team of 12 and more than 5,000 clients across Florida. Send us your policy and we’ll check your coverage." }
      ],
      officeTitle: "Cape Coral, served from Florida City",
      office: [
        { type: 'p', text: "Our only office is at **33550 S Dixie Hwy, Suite 102, Florida City, FL 33034**. We do not have an office in Cape Coral or anywhere else in Lee County. City Hall is about 183 miles and about 3 hours 30 minutes in light traffic. That is still a remote file. A visit to Florida City is by appointment." },
        { type: 'p', text: "Hours are Monday to Friday, 9 to 6, and Saturday by appointment. Call (305) 859-3953 or WhatsApp (971) 998-7313. During business hours an agent calls back within an hour." }
      ],
      faqTitle: "Car insurance in Cape Coral: common questions",
      faq: [
        { q: "Do you have an office in Cape Coral?", a: "No. The only office is in Florida City, about 183 miles and about 3 hours 30 minutes from City Hall in light traffic. The work is by phone, WhatsApp, text and email." },
        { q: "How deep was Ian’s water in Cape Coral?", a: "The hurricane center’s range for Cape Coral, Pine Island and the mouth of the Caloosahatchee is 6 to 9 feet above ground. The Cape Coral sensor was destroyed, so that range is not a reading from a surviving city gauge." },
        { q: "Does collision cover a car flooded by surge?", a: "No. Surge is comprehensive, and only if comprehensive was already on the policy." },
        { q: "Is uninsured motorist coverage required?", a: "No. It is offered with bodily injury liability and can be rejected only in writing." },
        { q: "Can I insure a car with a foreign license?", a: "You may be able to. A Florida resident has 30 days to get a Florida license and needs a Florida policy to register the car. We do not promise an approval." }
      ],
      sources: sources("en", [...SRC]),
    },
    es: {
      metaTitle: "Seguro de Auto en Cape Coral, FL | M&K Agency",
      metaDesc: "Seguro de auto en Cape Coral: marejada de Ian, 400 millas de canales y los puentes del Caloosahatchee. A distancia desde Florida City.",
      breadcrumb: "Cape Coral",
      kicker: "Seguro de auto · Cape Coral, FL",
      h1a: "Seguro de auto en Cape Coral, FL,",
      h1b: "una ciudad de canales donde la marejada de Ian se midió en pies, no en pulgadas.",
      sub: "Unas tres horas y media desde nuestra única oficina. Envíe la póliza. En español, inglés o ruso.",
      serviceType: "Seguro de auto",
      intro: [
        { type: 'h2', text: "Una ciudad grande de casas, y un traslado que ya es largo" },
        { type: 'p', text: "Cape Coral tenía unos 216,000 residentes en las estimaciones del Censo de 2020–2024. Cerca del 25% tiene 65 años o más. Cerca del 19% nació fuera de Estados Unidos. La línea de lenguas eslavas es de unas 1,400 personas, menos del 1%. Cerca del 21% de ese grupo habla español en casa. No inventamos un conteo eslavo mayor que el de la tabla, y no describimos la ciudad como una ciudad de habla rusa. El viaje promedio de ida dura unos 30 minutos, y cerca del 10% de quienes salen a trabajar tarda 60 minutos o más. Es un traslado local largo. Igual no es el viaje hasta Florida City." },
        { type: 'p', text: "La ciudad dice que su sistema de canales tiene unas 400 millas. Esos canales drenan muchas calles, y también fueron el camino de la marejada en 2022. Dos puentes de peaje del condado cruzan el río Caloosahatchee hacia Fort Myers. La declaración de bonos del condado de Lee dice que el Cape Coral Bridge se terminó en 1964, con un vano paralelo en 1989, y que el Midpoint Memorial Bridge se terminó en 1997. Un carro que duerme en una calle de canal no es el mismo hecho de garaje que un carro que duerme tierra adentro de los puentes." },
        { type: 'p', text: "No tenemos oficina en Cape Coral. Sin tráfico pesado, de Florida City al ayuntamiento, 1015 Cultural Park Boulevard, son unas 183 millas y unas 3 horas y 30 minutos. El expediente va por teléfono, WhatsApp, texto y correo." }
      ],
      checklistTitle: "Lo que revisamos en las pólizas de auto de Cape Coral",
      checklist: [
        "**Responsabilidad por lesiones (BI).** Florida no se la exige a la mayoría.",
        "**Conductor sin seguro (UM) con los mismos límites que la BI**, y cualquier rechazo firmado.",
        "**La dirección del garaje.** Cape Coral es su propia ciudad. Fort Myers, al otro lado del río, es otra ciudad.",
        "**Cobertura integral** para la marejada. El choque no paga por el agua que sube. La inundación de Ian en Cape Coral fue de 6 a 9 pies sobre el terreno.",
        "**Un deducible de choque que pueda pagar.**",
        "**Pagos médicos** además del PIP.",
        "**Todos los conductores con licencia de la casa.**",
        "**GAP solo como un anexo de su póliza de auto.**",
        "**Uso de trabajo**, incluido un traslado largo al otro lado del río."
      ],
      body: [
        { type: 'h2', text: "El mínimo del estado no cambia en el canal" },
        { type: 'p', text: "Todo carro registrado necesita $10,000 de Protección contra Lesiones Personales (PIP) y $10,000 de Responsabilidad por Daños a la Propiedad (PDL), sin interrupciones. El PIP es cobertura sin culpa para sus propias lesiones: 80% de los gastos médicos razonables y 60% del ingreso perdido. Por lo general también cubre a usted y a los familiares que viven con usted si un carro los atropella caminando o en bicicleta. La primera atención tiene que empezar dentro de 14 días, y por encima de $2,500 normalmente hace falta que un médico determine una condición de emergencia. Los proyectos para eliminar el PIP murieron en comité en marzo de 2026, así que el sistema sigue igual. Lo que la ley no exige a la mayoría es la responsabilidad por lesiones corporales. El Insurance Research Council estimó que en 2023 cerca del 20.6% de los conductores de Florida no tenía seguro, más o menos uno de cada cinco. Si ese conductor le lesiona, lo que responde por encima del PIP es la cobertura de conductor sin seguro (UM). La aseguradora debe ofrecerla con los límites de su BI. Solo se puede bajar o rechazar por escrito. Sin BI, normalmente no se puede comprar UM. Desde el 24 de marzo de 2023, la regla de negligencia comparativa modificada impide cobrar cuando a usted lo encuentran responsable en más del 50% de sus propias lesiones, y la mayoría de las demandas por negligencia tienen ahora un plazo de dos años en vez de cuatro. Después de un choque con heridos, una muerte o daños aparentes de al menos $2,000, Florida exige reportarlo a la policía, al alguacil o a la Patrulla de Carreteras." },
        { type: 'h2', text: "La marejada de Ian, y dos sensores que no sobrevivieron" },
        { type: 'p', text: "Cape Coral no está en la High-Velocity Hurricane Zone. La sección 1620 limita esa zona a Miami-Dade y Broward. El huracán Ian tocó tierra en Cayo Costa el 28 de septiembre de 2022 y volvió a tocar cerca de Punta Gorda. El informe del centro de huracanes dice que la inundación máxima de 6 a 9 pies sobre el terreno ocurrió en Pine Island, Cape Coral y otras comunidades en la boca del Caloosahatchee. Un sensor del USGS en Punta Rassa midió 8.37 pies por encima de la pleamar media más alta. Otros dos sensores, en Matlacha y en Cape Coral, se perdieron o quedaron destruidos. El informe dice que allí solo se recogieron marcas de agua dispersas, y que el cálculo posterior igual muestra inundación importante, sobre todo en la costa inmediata. El rango de 6 a 9 pies es el rango de la ciudad. No es una profundidad para cada canal interior. Río arriba, Fort Myers vio de 5 a 8 pies. Fort Myers Beach vio de 10 a 15 pies. Son otras comunidades. El informe también dice que 36 de las 41 muertes directas por marejada en Estados Unidos fueron en el condado de Lee. No asignamos ese conteo del condado solo a Cape Coral." },
        { type: 'p', text: "Un carro en agua de marejada es un reclamo de cobertura integral, y solo si la integral ya estaba en la póliza. El choque no la reemplaza. Las aseguradoras pueden dejar de aceptar cambios cuando una tormenta está encima. Un visitante que sigue siendo no residente puede manejar con una licencia vigente del país donde vive, llevándola consigo. El Permiso Internacional de Conducir es una traducción, no una licencia por sí solo. Se le considera residente de Florida, y entonces tiene 30 días para sacar la licencia del estado, si acepta un empleo aquí, inscribe a un hijo en la escuela pública, se registra para votar, pide la exención homestead o vive aquí más de seis meses seguidos. La lista de exención de la Clase E en el manual oficial es Canadá, Francia, Taiwán y Corea del Sur, con una exención más estrecha para Alemania. Una licencia de un país que no está en esa lista significa el examen de conocimientos y el examen práctico. El FLHSMV da el examen de conocimientos solo en inglés. Para titular y registrar un carro también necesita una póliza de Florida. Un historial de crédito corto en Estados Unidos es suscripción. No borra el requisito del seguro y no produce una promesa. M&K Agency es una agencia familiar con un equipo de 12 personas y más de 5,000 clientes en toda Florida. Envíenos su póliza y la revisamos." }
      ],
      officeTitle: "Cape Coral, desde Florida City",
      office: [
        { type: 'p', text: "Nuestra única oficina está en **33550 S Dixie Hwy, Suite 102, Florida City, FL 33034**. No tenemos oficina en Cape Coral ni en ningún otro punto del condado de Lee. El ayuntamiento queda a unas 183 millas y unas 3 horas y 30 minutos sin tráfico pesado. Sigue siendo un expediente a distancia. La visita a Florida City es con cita." },
        { type: 'p', text: "Horario: lunes a viernes de 9 a 6, sábados con cita. Llame al (305) 859-3953 o escriba por WhatsApp al (971) 998-7313. Si la solicitud llega en horario de oficina, un agente devuelve la llamada en menos de una hora." }
      ],
      faqTitle: "Seguro de auto en Cape Coral: preguntas",
      faq: [
        { q: "¿Tienen oficina en Cape Coral?", a: "No. La única oficina está en Florida City, a unas 183 millas y unas 3 horas y 30 minutos del ayuntamiento sin tráfico pesado. El trabajo es por teléfono, WhatsApp, texto y correo." },
        { q: "¿Qué tan alta fue el agua de Ian en Cape Coral?", a: "El rango del centro de huracanes para Cape Coral, Pine Island y la boca del Caloosahatchee es de 6 a 9 pies sobre el terreno. El sensor de Cape Coral quedó destruido, así que ese rango no es la lectura de un medidor de la ciudad que haya sobrevivido." },
        { q: "¿El choque cubre un carro inundado por marejada?", a: "No. La marejada es cobertura integral, y solo si la integral ya estaba en la póliza." },
        { q: "¿Es obligatoria la cobertura de conductor sin seguro?", a: "No. Se ofrece con la responsabilidad por lesiones y solo se rechaza por escrito." },
        { q: "¿Puedo asegurar un carro con licencia extranjera?", a: "Puede ser. Un residente de Florida tiene 30 días para sacar la licencia del estado y necesita una póliza de Florida para registrar el carro. No prometemos una aprobación." }
      ],
      sources: sources("es", [...SRC]),
    },
    ru: {
      metaTitle: "Страховка автомобиля Cape Coral, FL | M&K Agency",
      metaDesc: "Страховка автомобиля в Cape Coral: нагон Ian, 400 миль каналов и мосты через Caloosahatchee. Удалённо из Florida City.",
      breadcrumb: "Cape Coral",
      kicker: "Автостраховка · Cape Coral, FL",
      h1a: "Страховка автомобиля в Cape Coral —",
      h1b: "город каналов, где нагон Ian мерили в футах, а не в дюймах.",
      sub: "Около трёх с половиной часов от нашего единственного офиса. Пришлите полис. По-русски, по-английски или по-испански.",
      serviceType: "Автострахование",
      intro: [
        { type: 'h2', text: "Большой город домов и дорога на работу, которая уже длинная" },
        { type: 'p', text: "По оценке Census за 2020–2024 годы в Cape Coral около 216 000 жителей. Около 25% старше 65 лет. Около 19% родились за пределами США. Славянская строка — около 1 400 человек, меньше 1%. Около 21% этой группы говорят дома по-испански. Мы не выдумываем славянский счёт больше таблицы и не называем город русскоязычным. Дорога на работу в одну сторону в среднем около 30 минут, и около 10% тех, кто ездит не из дома, тратят 60 минут и больше. Это длинная местная дорога. Это всё равно не путь до Florida City." },
        { type: 'p', text: "Город пишет, что система каналов — около 400 миль. Эти каналы отводят воду со многих улиц, и в 2022 году по ним же зашёл нагон. Два платных моста округа пересекают реку Caloosahatchee к Fort Myers. В заявлении округа Lee сказано, что Cape Coral Bridge открыт в 1964 году, параллельный пролёт — в 1989-м, а Midpoint Memorial Bridge — в 1997 году. Машина, которая ночует на улице у канала, — не тот же факт гаража, что машина дальше от мостов." },
        { type: 'p', text: "Офиса в Cape Coral у нас нет. Без плотного трафика от Florida City до мэрии, 1015 Cultural Park Boulevard, около 183 миль и около 3 часов 30 минут. Дело идёт по телефону, в WhatsApp, по SMS и почте." }
      ],
      checklistTitle: "Что мы проверяем у водителей Cape Coral",
      checklist: [
        "**Bodily injury liability (BI).** Для большинства водителей Флориды она не обязательна.",
        "**UM с теми же лимитами, что и BI**, и письменный отказ, если он ещё в деле.",
        "**Адрес гаража.** Cape Coral — свой город. Fort Myers за рекой — другой город.",
        "**Comprehensive** на нагон. Collision не платит за подъём воды. Затопление Ian в Cape Coral было 6–9 футов над землёй.",
        "**Франшиза collision, которую вы можете заплатить.**",
        "**Medical payments** сверху PIP.",
        "**Каждый водитель в доме с правами.**",
        "**GAP только как дополнение к автополису.**",
        "**Работа за рулём**, включая длинную дорогу через реку."
      ],
      body: [
        { type: 'h2', text: "Минимум штата у канала не меняется" },
        { type: 'p', text: "Каждой зарегистрированной машине нужны $10 000 Personal Injury Protection (PIP) и $10 000 Property Damage Liability (PDL), без перерыва. PIP — это не ОСАГО. ОСАГО устроено как ответственность перед другими людьми. PIP во Флориде платит за ваши собственные травмы, независимо от вины: 80% разумных медицинских счетов и 60% потерянного дохода. Обычно он также покрывает вас и родственников, которые живут с вами, если машину собьёт пешехода или велосипедиста. Первое лечение нужно начать в течение 14 дней, а выплаты сверх $2 500, как правило, требуют, чтобы врач установил emergency medical condition. Законопроекты об отмене PIP не прошли комитет в марте 2026 года, поэтому порядок пока прежний. Чего закон не требует от большинства водителей — это bodily injury liability, ответственность за вред здоровью другого человека. Это ближе к той части, которую в ОСАГО ждут как обязательную, а во Флориде для большинства она не обязательна. Insurance Research Council оценил, что в 2023 году около 20,6% водителей Флориды были без страховки, примерно каждый пятый. Если такой водитель причинил вам вред, выше PIP отвечает UM, uninsured motorist. Страховая обязана предложить UM с лимитами вашей BI. Снизить или отказаться можно только письменно. Без BI UM, как правило, не купить. КАСКО ближе к паре comprehensive и collision: своя машина, стихия, угон, удар. Comprehensive, если он уже был на полисе, платит за воду и обломки. Collision воду не заменяет. С 24 марта 2023 года модифицированная сравнительная вина закрывает взыскание, если ваша вина в собственных травмах больше 50%, и срок большинства исков о небрежности теперь два года, а не четыре. После ДТП с пострадавшими, гибелью или видимым ущербом от $2 000 Флорида требует сообщить в полицию, шерифу или дорожному патрулю." },
        { type: 'h2', text: "Нагон Ian и два датчика, которые его не пережили" },
        { type: 'p', text: "Cape Coral не входит в High-Velocity Hurricane Zone. Раздел 1620 ограничивает эту зону округами Miami-Dade и Broward. Ураган Ian вышел на сушу у Cayo Costa 28 сентября 2022 года и ещё раз у Punta Gorda. В отчёте центра ураганов максимальное затопление 6–9 футов над землёй указано для Pine Island, Cape Coral и других сообществ у устья Caloosahatchee. Датчик USGS в Punta Rassa показал 8,37 фута выше средней высшей полной воды. Два других датчика, в Matlacha и в Cape Coral, были потеряны или разрушены. В отчёте сказано, что там собрали лишь разрозненные отметки воды и что последующий расчёт всё равно показывает значительное затопление, особенно у самого берега. Диапазон 6–9 футов — диапазон города. Это не глубина для каждого внутреннего канала. Выше по реке Fort Myers увидел 5–8 футов. Fort Myers Beach — 10–15 футов. Это другие сообщества. В отчёте также сказано, что 36 из 41 прямой гибели от нагона в США пришлись на округ Lee. Этот счёт округа мы не относим к одному Cape Coral." },
        { type: 'p', text: "Машина в воде нагона — клейм comprehensive, и только если comprehensive уже был на полисе. Collision его не заменяет. Когда шторм уже угрожает, страховая может перестать принимать изменения. Гость, который ещё не резидент, может ездить с действующими правами страны, где он живёт, если права при нём. International Driving Permit — перевод прав, а не права сами по себе. Резидентом Флориды вас считают, и тогда на права штата есть 30 дней, если вы выходите здесь на работу, отдаёте ребёнка в государственную школу, регистрируетесь для голосования, подаёте на homestead exemption или живёте здесь больше шести месяцев подряд. В официальном справочнике список Class E, где экзамены могут снять, — Канада, Франция, Тайвань и Южная Корея, плюс более узкое послабление для Германии. Права страны, которой в этом списке нет, означают и теоретический экзамен, и экзамен по вождению. Теорию FLHSMV принимает только на английском. Чтобы поставить машину на учёт, нужен полис Флориды. Короткая кредитная история в США — вопрос андеррайтинга. Она не отменяет страховку и не даёт обещания. M&K Agency — семейное агентство: в команде 12 человек и больше 5 000 клиентов по всей Флориде. Пришлите нам свой полис — мы проверим покрытие." }
      ],
      officeTitle: "Cape Coral обслуживаем из Florida City",
      office: [
        { type: 'p', text: "Наш единственный офис — **33550 S Dixie Hwy, Suite 102, Florida City, FL 33034**. Офиса в Cape Coral и в любой другой точке округа Lee нет. До мэрии без плотного трафика около 183 миль и около 3 часов 30 минут. Это всё равно удалённое дело. Визит во Florida City — по записи." },
        { type: 'p', text: "Часы: понедельник–пятница с 9 до 6, суббота по записи. Телефон (305) 859-3953, WhatsApp (971) 998-7313. В рабочее время агент перезванивает в течение часа." }
      ],
      faqTitle: "Страховка автомобиля в Cape Coral: вопросы",
      faq: [
        { q: "У вас есть офис в Cape Coral?", a: "Нет. Единственный офис во Florida City, около 183 миль и около 3 часов 30 минут от мэрии без плотного трафика. Работа — по телефону, в WhatsApp, по SMS и почте." },
        { q: "Насколько высокой была вода Ian в Cape Coral?", a: "Диапазон центра ураганов для Cape Coral, Pine Island и устья Caloosahatchee — 6–9 футов над землёй. Датчик Cape Coral был разрушен, поэтому этот диапазон — не показание уцелевшего городского датчика." },
        { q: "Collision покрывает машину, затопленную нагоном?", a: "Нет. Нагон — это comprehensive, и только если comprehensive уже был на полисе." },
        { q: "UM обязательна?", a: "Нет. Её предлагают вместе с BI, и отказ только письменный." },
        { q: "Можно застраховать машину с иностранными правами?", a: "Иногда можно. Резиденту Флориды на права штата есть 30 дней, и для регистрации нужен полис Флориды. Одобрение мы не обещаем." }
      ],
      sources: sources("ru", [...SRC]),
    },
  },
};
