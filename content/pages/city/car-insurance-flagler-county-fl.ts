import type { CityPage } from './types';
import { sources } from './sources';

// /[lang]/car-insurance-flagler-county-fl. Facts checked 2026-12-02.
// ACS: pop 126,528; age 65+ 31.3%; foreign-born 12.8%; Slavic 2,357 / 122,059 (1.9%).
// Palm Coast is 98,258 people and 2,239 of the language line.
// Mean commute 27.4 min; 60+ 8.5%.
// OSRM only to Palm Coast City Hall, 160 Lake Ave: 311.5 mi / 347.8 min.
// No separate time for Bunnell, Flagler Beach, Beverly Beach or Marineland.
// Flagler Beach is listed by FEMA under Volusia and Flagler.
// Matthew and Ian erosion are the Atlantic shore. Interior canal streets are not that beach.
// Conflicting tide numbers omitted. Not HVHZ.
const SRC = ['flhsmv', 'pip', 'pip2026', 'um', 'iiiUm', 'hb837', 'crashReport', 'acsFlagler', 'acsPalmCoast', 'palmCoastCharter', 'fdepMatthew', 'fdepIan', 'nhcIanEast', 'fbcHvhz', 'flhsmvNew', 'flhsmvHandbook', 'flhsmvVisit'] as const;

export const CAR_FLAGLER: CityPage = {
  path: '/car-insurance-flagler-county-fl',
  line: 'auto',
  kind: 'county',
  area: 'flagler',
  heroImage: 'auto-10',
  published: '2026-12-02',
  modified: '2026-12-02',
  served: [
    { name: 'Palm Coast', path: '/car-insurance-palm-coast-fl' },
    { name: 'Bunnell' },
    { name: 'Flagler Beach' },
    { name: 'Beverly Beach' },
    { name: 'Marineland' },
  ],
  areaServed: [
    { '@type': 'AdministrativeArea', name: 'Flagler County, FL' },
  ],
  copy: {
    en: {
      metaTitle: 'Car Insurance in Flagler County, FL | M&K Agency',
      metaDesc: 'Car insurance in Flagler County: Palm Coast, I-95, US-1 and verified Atlantic erosion. Florida PIP rules. Remote service from Florida City.',
      breadcrumb: 'Flagler County',
      kicker: 'Auto insurance · Flagler County',
      h1a: 'Car insurance in Flagler County,',
      h1b: 'served remotely from Florida City.',
      sub: 'Palm Coast has its own page. Bunnell, Flagler Beach and the small shore towns do not, yet. The ocean and a canal street are not the same garage. Send the policy. English, Spanish or Russian.',
      serviceType: 'Auto insurance',
      intro: [
        { type: 'h2', text: 'Most of the county is one city that did not exist in 1998' },
        { type: 'p', text: 'Flagler County had about 127,000 residents in the 2020–2024 Census estimates. About 31% are 65 or older. About 13% were born outside the United States. Census table C16001 counts Russian, Polish and other Slavic languages as one line: about 2,400 people age 5 and older, about 1.9% of that age group. Palm Coast, created effective December 31, 1999, holds about 98,000 of the county’s residents and about 2,200 of that language line. The line is not a count of Russian alone. We work with Russian-speaking clients. We do not describe the county as a Russian-speaking place on the strength of 1.9%. The garaging address is the city. Palm Coast, Bunnell, Flagler Beach, Beverly Beach and Marineland are not one label. FEMA lists Flagler Beach under both Flagler and Volusia.' },
        { type: 'p', text: '**I-95** is the freeway through the west of the urban county. **US-1** is the older north–south road closer to the Intracoastal. The Atlantic beach is a third geography, east of the waterway. The average one-way commute in the county is about 27 minutes, and about 8.5% of workers who leave home for work travel 60 minutes or more. Palm Coast’s average is about 27 minutes as well. Neither figure is the drive to Florida City.' },
        { type: 'p', text: 'We serve the county remotely. We do not have an office in Flagler County. The only drive time we computed is to Palm Coast City Hall, 160 Lake Avenue: about 312 miles and about 5 hours 50 minutes in light traffic. We have not published a separate time for Bunnell, Flagler Beach, Beverly Beach or Marineland. Phone, WhatsApp, text and email are how the file moves.' },
      ],
      checklistTitle: 'Coverage gaps we check for Flagler County drivers',
      checklist: [
        '**Bodily injury liability.** Florida does not require it of most drivers. I-95 and US-1 are the fast roads.',
        '**Uninsured motorist coverage at the same limits as BI**, and any written rejection still in the file.',
        '**The garaging address.** A canal lot in Palm Coast is not Flagler Beach, and Flagler Beach is not Bunnell.',
        '**Comprehensive** for wind debris and for water that reaches a car. Collision does not pay for rising water. Beach erosion is not a depth for every interior street.',
        '**A collision deductible you can pay.**',
        '**Medical payments coverage** on top of PIP, which pays 80% of medical bills, not the whole bill.',
        '**Every licensed driver in the household**, including someone here on a foreign license.',
        '**GAP only as an add-on to your auto policy**, when a loan balance can sit above the value of the car.',
        '**Work use.** Delivery and rideshare driving usually needs its own endorsement.',
      ],
      body: [
        { type: 'h2', text: 'The state minimum does not change between Bunnell and the beach' },
        { type: 'p', text: 'Every registered car needs **$10,000 of Personal Injury Protection (PIP)** and **$10,000 of Property Damage Liability (PDL)**, kept in force with no lapse. PIP is no-fault coverage for your own injuries: 80% of reasonable medical bills and 60% of lost income. It generally also covers you and relatives who live with you if a car hits you while you are walking or cycling. Initial treatment has to start within 14 days, and benefits above $2,500 generally require a physician to find an emergency medical condition. Bills to repeal PIP died in committee in March 2026, so the system is unchanged for now. What the law does not require of most drivers is bodily injury liability. The Insurance Research Council estimated that about 20.6% of Florida drivers were uninsured in 2023, about one in five. When that driver hurts you, **uninsured motorist coverage (UM)** is what responds above PIP. Insurers must offer UM at your BI limits. You can lower it or reject it only in writing. Without BI you generally cannot buy UM. Since March 24, 2023, Florida’s modified comparative negligence rule has barred recovery when you are found more than 50% at fault for your own injuries, and most negligence lawsuits now have a two-year deadline instead of four.' },
        { type: 'h2', text: 'The erosion the state recorded is the Atlantic shore' },
        { type: 'p', text: 'Flagler County is not in the High-Velocity Hurricane Zone. Florida Building Code section 1620 limits that zone to Miami-Dade and Broward. That line did not spare the beach. The state’s 2016 assessment says Hurricane Matthew tracked just offshore on October 6 and 7 and was the hardest hit on this stretch since Hurricane Dora in 1964. It records a dune breach at Washington Oaks State Park and says surge and waves overtopping the dunes caused inland flooding along most of northern Flagler County, with major structural damage generally limited to the Atlantic front. Hurricane Ian, in 2022, is the second erosion. The National Hurricane Center describes 3 to 5 feet of inundation above ground from Volusia County to the Georgia line, extensive beach erosion from large waves, and inland and Intracoastal flooding in Flagler that was largely rainfall. The state’s later beach report describes moderate to major dune erosion along the county’s Atlantic shore, including the Palm Coast ocean frontage it lists, and the loss of dune work built after Matthew and Irma. We do not print the state’s tide range next to the hurricane center’s inundation range. An interior canal street in Palm Coast, or a lot in Bunnell, is not that beach. Comprehensive had to be on the policy before the storm was threatening.' },
        { type: 'p', text: 'After a crash with injuries, a death, or apparent damage of at least $2,000, Florida requires a report to the police, the sheriff or the Florida Highway Patrol. Photograph the cars, get medical care inside 14 days so PIP is not lost, and call us with the claim number. Name the city. Palm Coast has its own page. The other communities on this page do not. A nonresident may drive on a valid foreign license. An International Driving Permit is a translation, not a substitute. Once you are a Florida resident you have 30 days to get a Florida license, and you need a Florida policy to register the car. The handbook’s Class E waiver list is Canada, France, Taiwan and South Korea, with a narrower waiver for Germany. Other countries mean both exams, and the knowledge exam is in English only. A short U.S. credit history is underwriting. Send the license and the city. We do not promise a placement. M&K Agency is a family-owned agency with a team of 12 and more than 5,000 clients across Florida. **Send us your policy and we’ll check your coverage.**' },
      ],
      officeTitle: 'Flagler County, served from Florida City',
      office: [
        { type: 'p', text: 'Our only office is at **33550 S Dixie Hwy, Suite 102, Florida City, FL 33034**. We do not have an office in Palm Coast, Bunnell, Flagler Beach or anywhere else in the county. The light-traffic drive we computed, to Palm Coast City Hall, is about 312 miles and about 5 hours 50 minutes. Quotes, reviews, changes and claims are handled by phone, WhatsApp, text and email. A visit to Florida City is by appointment.' },
        { type: 'p', text: 'Hours are Monday to Friday, 9 to 6, and Saturday by appointment. Call (305) 859-3953 or WhatsApp (971) 998-7313. On requests that arrive during business hours, an agent calls back within an hour.' },
      ],
      faqTitle: 'Car insurance in Flagler County: common questions',
      faq: [
        { q: 'Do you have an office in Flagler County?', a: 'No. The only office is in Florida City. Palm Coast City Hall is about 312 miles and about 5 hours 50 minutes away in light traffic. We have not published a separate drive time for Bunnell, Flagler Beach or the smaller shore towns. The county is served by phone, WhatsApp, text and email.' },
        { q: 'Which places have their own page?', a: 'Palm Coast has a car page and a homeowners page. Bunnell, Flagler Beach, Beverly Beach and Marineland are listed here without a page. Flagler Beach is also listed by FEMA under Volusia. The garaging address should still be the place where the car sleeps.' },
        { q: 'Does the beach erosion apply to every lot in the county?', a: 'No. The state assessments and the hurricane center describe the Atlantic shore: Matthew in 2016 and Ian in 2022. An interior canal street in Palm Coast, or a lot in Bunnell, is not that beach. Comprehensive still has to be on the policy before a storm is threatening, wherever the car is garaged.' },
        { q: 'Is the county in the High-Velocity Hurricane Zone?', a: 'No. Only Miami-Dade and Broward are. That is a building-code fact. It is not a statement that the Atlantic shore was spared.' },
        { q: 'Can I insure a car with a foreign license?', a: 'You may be able to. A nonresident may drive on a valid foreign license. Once you are a Florida resident you have 30 days to get a Florida license, and you need a Florida policy to register the car. If your country is not on the handbook’s waiver list, plan on both exams. Send a photo of the license by WhatsApp and name the city. We do not promise an approval.' },
      ],
      sources: sources('en', [...SRC]),
    },
    es: {
      metaTitle: 'Seguro de Auto en el condado Flagler | M&K Agency',
      metaDesc: 'Seguro de auto en el condado de Flagler: Palm Coast, la I-95, la US-1 y la erosión atlántica verificada. Reglas de PIP. A distancia desde Florida City.',
      breadcrumb: 'Condado Flagler',
      kicker: 'Seguro de auto · condado de Flagler',
      h1a: 'Seguro de auto en el condado de Flagler,',
      h1b: 'atendido a distancia desde Florida City.',
      sub: 'Palm Coast tiene su propia página. Bunnell, Flagler Beach y los pueblos chicos de la costa, todavía no. El océano y una calle de canal no son el mismo garaje. Envíe la póliza. En español, inglés o ruso.',
      serviceType: 'Seguro de auto',
      intro: [
        { type: 'h2', text: 'Casi todo el condado es una ciudad que en 1998 no existía' },
        { type: 'p', text: 'El condado de Flagler tenía unos 127,000 residentes en las estimaciones del Censo de 2020–2024. Cerca del 31% tiene 65 años o más. Cerca del 13% nació fuera de Estados Unidos. La tabla C16001 junta ruso, polaco y otras lenguas eslavas en una sola línea: unas 2,400 personas de 5 años o más, cerca del 1.9% de ese grupo. Palm Coast, creada con efecto el 31 de diciembre de 1999, concentra unos 98,000 residentes del condado y unas 2,200 de esa línea de idioma. La línea no es un conteo solo de ruso. Trabajamos con clientes de habla rusa. No describimos el condado como un lugar de habla rusa apoyados en el 1.9%. La dirección del garaje es la ciudad. Palm Coast, Bunnell, Flagler Beach, Beverly Beach y Marineland no son una sola etiqueta. FEMA lista Flagler Beach tanto en Flagler como en Volusia.' },
        { type: 'p', text: 'La **I-95** es la autopista por el oeste del condado urbano. La **US-1** es la vía norte–sur más vieja, más cerca del Intracoastal. La playa atlántica es una tercera geografía, al este de la vía de agua. El viaje promedio de ida en el condado dura unos 27 minutos, y cerca del 8.5% de quienes salen de casa a trabajar tarda 60 minutos o más. El promedio de Palm Coast también es de unos 27 minutos. Ninguna de las dos cifras es el viaje hasta Florida City.' },
        { type: 'p', text: 'Atendemos el condado a distancia. No tenemos oficina en el condado de Flagler. El único tiempo que calculamos es hasta el ayuntamiento de Palm Coast, 160 Lake Avenue: unas 312 millas y unas 5 horas y 50 minutos sin tráfico pesado. No publicamos un tiempo distinto para Bunnell, Flagler Beach, Beverly Beach o Marineland. El expediente se mueve por teléfono, WhatsApp, texto y correo.' },
      ],
      checklistTitle: 'Lo que revisamos en las pólizas de auto del condado de Flagler',
      checklist: [
        '**Responsabilidad por lesiones (BI).** Florida no se la exige a la mayoría. La I-95 y la US-1 son las vías rápidas.',
        '**Conductor sin seguro (UM) con los mismos límites que la BI**, y cualquier rechazo firmado que siga en el expediente.',
        '**La dirección del garaje.** Un lote de canal en Palm Coast no es Flagler Beach, y Flagler Beach no es Bunnell.',
        '**Cobertura integral** para escombros de viento y para el agua que llega al carro. El choque no paga por el agua que sube. La erosión de la playa no es una profundidad para cada calle interior.',
        '**Un deducible de choque que pueda pagar.**',
        '**Pagos médicos (MedPay)** además del PIP, que paga el 80% de las facturas, no la factura completa.',
        '**Todos los conductores con licencia de la casa**, incluida una persona que está aquí con licencia extranjera.',
        '**GAP solo como un anexo de su póliza de auto**, cuando el saldo del préstamo puede quedar por encima del valor del carro.',
        '**Uso de trabajo.** Manejar para entregas o para una app suele necesitar un endoso.',
      ],
      body: [
        { type: 'h2', text: 'El mínimo del estado no cambia entre Bunnell y la playa' },
        { type: 'p', text: 'Todo carro registrado necesita **$10,000 de Protección contra Lesiones Personales (PIP)** y **$10,000 de Responsabilidad por Daños a la Propiedad (PDL)**, sin interrupciones. El PIP es cobertura sin culpa para sus propias lesiones: 80% de los gastos médicos razonables y 60% del ingreso perdido. Por lo general también cubre a usted y a los familiares que viven con usted si un carro los atropella caminando o en bicicleta. La primera atención tiene que empezar dentro de 14 días, y por encima de $2,500 normalmente hace falta que un médico determine una condición de emergencia. Los proyectos para eliminar el PIP murieron en comité en marzo de 2026, así que el sistema sigue igual. Lo que la ley no exige a la mayoría es la responsabilidad por lesiones corporales. El Insurance Research Council estimó que en 2023 cerca del 20.6% de los conductores de Florida no tenía seguro, más o menos uno de cada cinco. Si ese conductor le lesiona, lo que responde por encima del PIP es la **cobertura de conductor sin seguro (UM)**. La aseguradora debe ofrecerla con los límites de su BI. Solo se puede bajar o rechazar por escrito. Sin BI, normalmente no se puede comprar UM. Desde el 24 de marzo de 2023, la regla de negligencia comparativa modificada impide cobrar cuando a usted lo encuentran responsable en más del 50% de sus propias lesiones, y la mayoría de las demandas por negligencia tienen ahora un plazo de dos años en vez de cuatro.' },
        { type: 'h2', text: 'La erosión que registró el estado es la costa atlántica' },
        { type: 'p', text: 'El condado de Flagler no está en la High-Velocity Hurricane Zone. La sección 1620 del Código de Construcción de Florida limita esa zona a Miami-Dade y Broward. Esa línea no salvó la playa. La evaluación estatal de 2016 dice que el huracán Matthew pasó justo frente a la costa el 6 y el 7 de octubre y fue el golpe más fuerte en este tramo desde el huracán Dora en 1964. Registra una rotura de duna en Washington Oaks State Park y dice que la marejada y las olas que pasaron las dunas causaron inundación tierra adentro en la mayor parte del norte del condado de Flagler, con el daño estructural mayor en general limitado al frente atlántico. El huracán Ian, en 2022, es la segunda erosión. El Centro Nacional de Huracanes describe de 3 a 5 pies de inundación sobre el terreno desde el condado de Volusia hasta la línea de Georgia, erosión extensa de playa por olas grandes, e inundación interior y del Intracoastal en Flagler que vino en gran parte de la lluvia. El informe posterior del estado describe erosión moderada a mayor de dunas en la costa atlántica del condado, incluido el frente oceánico de Palm Coast que lista, y la pérdida del trabajo de dunas hecho después de Matthew e Irma. No imprimimos el rango de marea del estado junto al rango de inundación del centro de huracanes. Una calle de canal interior en Palm Coast, o un lote en Bunnell, no es esa playa. La cobertura integral tenía que estar en la póliza antes de que la tormenta estuviera encima.' },
        { type: 'p', text: 'Después de un choque con heridos, una muerte o daños aparentes de al menos $2,000, Florida exige reportarlo a la policía, al alguacil o a la Patrulla de Carreteras. Fotografíe los carros, atienda las lesiones dentro de 14 días para no perder el PIP y llámenos con el número de reclamo. Nombre la ciudad. Palm Coast tiene su propia página. Las otras comunidades de esta página, no. Un no residente puede manejar con una licencia extranjera vigente. El Permiso Internacional de Conducir es una traducción, no un sustituto. Cuando usted es residente de Florida tiene 30 días para obtener la licencia del estado, y necesita una póliza de Florida para registrar el carro. La lista de exención de la Clase E en el manual es Canadá, Francia, Taiwán y Corea del Sur, con una exención más estrecha para Alemania. Los demás países significan los dos exámenes, y el de conocimientos es solo en inglés. Un historial de crédito corto en Estados Unidos es suscripción. Envíenos la licencia y la ciudad. No prometemos colocar una póliza. M&K Agency es una agencia familiar con un equipo de 12 personas y más de 5,000 clientes en toda Florida. **Envíenos su póliza y la revisamos.**' },
      ],
      officeTitle: 'Condado de Flagler, desde Florida City',
      office: [
        { type: 'p', text: 'Nuestra única oficina está en **33550 S Dixie Hwy, Suite 102, Florida City, FL 33034**. No tenemos oficina en Palm Coast, Bunnell, Flagler Beach ni en ningún otro punto del condado. El trayecto que calculamos, hasta el ayuntamiento de Palm Coast, es de unas 312 millas y unas 5 horas y 50 minutos sin tráfico pesado. Cotizaciones, revisiones, cambios y reclamos van por teléfono, WhatsApp, texto y correo. La visita a Florida City es con cita.' },
        { type: 'p', text: 'Horario: lunes a viernes de 9 a 6, sábados con cita. Llame al (305) 859-3953 o escriba por WhatsApp al (971) 998-7313. Si la solicitud llega en horario de oficina, un agente devuelve la llamada en menos de una hora.' },
      ],
      faqTitle: 'Seguro de auto en el condado de Flagler: preguntas',
      faq: [
        { q: '¿Tienen oficina en el condado de Flagler?', a: 'No. La única oficina está en Florida City. El ayuntamiento de Palm Coast queda a unas 312 millas y unas 5 horas y 50 minutos sin tráfico pesado. No publicamos un tiempo de manejo distinto para Bunnell, Flagler Beach ni los pueblos chicos de la costa. El condado se atiende por teléfono, WhatsApp, texto y correo.' },
        { q: '¿Qué lugares tienen su propia página?', a: 'Palm Coast tiene una página de auto y una de casa. Bunnell, Flagler Beach, Beverly Beach y Marineland figuran aquí sin página. FEMA también lista Flagler Beach en Volusia. La dirección del garaje igual debe ser el lugar donde duerme el carro.' },
        { q: '¿La erosión de la playa aplica a cada lote del condado?', a: 'No. Las evaluaciones del estado y el centro de huracanes describen la costa atlántica: Matthew en 2016 e Ian en 2022. Una calle de canal interior en Palm Coast, o un lote en Bunnell, no es esa playa. La cobertura integral igual tiene que estar en la póliza antes de que una tormenta esté encima, dondequiera que esté guardado el carro.' },
        { q: '¿El condado está en la High-Velocity Hurricane Zone?', a: 'No. Solo Miami-Dade y Broward lo están. Eso es un hecho del código de construcción. No es una frase de que la costa atlántica haya quedado intacta.' },
        { q: '¿Puedo asegurar un carro con licencia extranjera?', a: 'Puede ser. Un no residente puede manejar con una licencia extranjera vigente. Cuando usted es residente de Florida tiene 30 días para obtener la licencia del estado, y necesita una póliza de Florida para registrar el carro. Si su país no está en la lista de exención del manual, cuente con los dos exámenes. Envíe una foto de la licencia por WhatsApp y nombre la ciudad. No prometemos una aprobación.' },
      ],
      sources: sources('es', [...SRC]),
    },
    ru: {
      metaTitle: 'Автостраховка округа Flagler, FL | M&K Agency',
      metaDesc: 'Страховка автомобиля в округе Flagler: Palm Coast, I-95, US-1 и подтверждённый размыв Атлантики. Правила PIP. Удалённо из Florida City.',
      breadcrumb: 'Округ Flagler',
      kicker: 'Автостраховка · округ Flagler',
      h1a: 'Страховка автомобиля в округе Flagler —',
      h1b: 'ведём удалённо из Florida City.',
      sub: 'У Palm Coast есть своя страница. У Bunnell, Flagler Beach и маленьких береговых городов — пока нет. Океан и канальная улица — не один гараж. Пришлите полис. По-русски, по-английски или по-испански.',
      serviceType: 'Автострахование',
      intro: [
        { type: 'h2', text: 'Большая часть округа — город, которого в 1998 году не было' },
        { type: 'p', text: 'По оценке Census за 2020–2024 годы в округе Flagler около 127 000 жителей. Около 31% старше 65 лет. Около 13% родились за пределами США. В таблице C16001 русский, польский и другие славянские языки идут одной строкой: около 2 400 человек от 5 лет, около 1,9% этой группы. Palm Coast, созданный с 31 декабря 1999 года, держит около 98 000 жителей округа и около 2 200 человек этой языковой строки. Строка — не число «только русских». Мы работаем с русскоязычными клиентами. По 1,9% мы не называем округ русскоязычным. Адрес гаража — город. Palm Coast, Bunnell, Flagler Beach, Beverly Beach и Marineland — не один ярлык. FEMA указывает Flagler Beach и в Flagler, и в Volusia.' },
        { type: 'p', text: '**I-95** — автомагистраль по западу городской части округа. **US-1** — более старая дорога север–юг, ближе к Intracoastal. Атлантический пляж — третья география, к востоку от водного пути. Дорога на работу в округе в одну сторону в среднем около 27 минут, и около 8,5% тех, кто ездит не из дома, тратят 60 минут и больше. Средняя Palm Coast тоже около 27 минут. Ни та ни другая цифра — не путь до Florida City.' },
        { type: 'p', text: 'Округ мы ведём удалённо. Офиса в округе Flagler нет. Единственное время, которое мы посчитали, — до мэрии Palm Coast, 160 Lake Avenue: около 312 миль и около 5 часов 50 минут без плотного трафика. Отдельное время для Bunnell, Flagler Beach, Beverly Beach и Marineland мы не публикуем. Дело идёт по телефону, в WhatsApp, по SMS и почте.' },
      ],
      checklistTitle: 'Что мы проверяем у водителей округа Flagler',
      checklist: [
        '**Bodily injury liability (BI).** Для большинства водителей Флориды она не обязательна. I-95 и US-1 — быстрые дороги.',
        '**UM с теми же лимитами, что и BI**, и письменный отказ, если он ещё лежит в деле.',
        '**Адрес гаража.** Участок у канала в Palm Coast — не Flagler Beach, а Flagler Beach — не Bunnell.',
        '**Comprehensive** на обломки ветра и на воду, которая дошла до машины. Collision не платит за подъём воды. Размыв пляжа — не глубина для каждой внутренней улицы.',
        '**Франшиза collision, которую вы можете заплатить.**',
        '**Medical payments** сверху PIP: PIP платит 80% медицинских счетов, не весь счёт.',
        '**Каждый водитель в доме с правами**, включая человека с иностранными правами.',
        '**GAP только как дополнение к автополису**, если остаток кредита может быть выше стоимости машины.',
        '**Работа за рулём.** Доставка и поездки через приложение обычно требуют отдельного endorsement.',
      ],
      body: [
        { type: 'h2', text: 'Минимум штата между Bunnell и пляжем не меняется' },
        { type: 'p', text: 'Каждой зарегистрированной машине нужны **$10 000 PIP** и **$10 000 PDL**, без перерыва. PIP — это не ОСАГО. Он платит за ваши собственные травмы: 80% разумных медицинских счетов и 60% потерянного дохода. Первое лечение — в течение 14 дней. BI для большинства не обязательна. По оценке Insurance Research Council, в 2023 году около 20,6% водителей Флориды были без страховки. Выше PIP отвечает **UM**, если она куплена с BI. Без BI UM, как правило, не купить. КАСКО ближе к comprehensive и collision. С 24 марта 2023 года модифицированная сравнительная вина закрывает взыскание, если ваша вина в собственных травмах больше 50%, и срок большинства исков — два года. Законопроекты об отмене PIP не прошли комитет в марте 2026 года.' },
        { type: 'h2', text: 'Размыв, который записал штат, — атлантический берег' },
        { type: 'p', text: 'Округ Flagler не входит в High-Velocity Hurricane Zone. Раздел 1620 ограничивает эту зону округами Miami-Dade и Broward. Эта линия пляж не пощадила. Оценка штата за 2016 год пишет, что ураган Matthew прошёл сразу у берега 6 и 7 октября и был самым сильным ударом по этому отрезку со времён урагана Dora в 1964 году. Она фиксирует прорыв дюны в Washington Oaks State Park и пишет, что нагон и волны, перехлестнувшие дюны, дали затопление вглубь суши на большей части севера округа Flagler; крупный ущерб конструкциям в целом остался на атлантическом фронте. Ураган Ian в 2022 году — второй размыв. Национальный центр ураганов описывает затопление 3–5 футов над землёй от округа Volusia до границы с Джорджией, обширный размыв пляжа от крупных волн и внутреннее затопление и затопление Intracoastal в Flagler, которое в основном пришло от дождя. Поздний отчёт штата описывает умеренный и сильный размыв дюн вдоль атлантического берега округа, включая океанский фронт Palm Coast, и потерю работ по дюнам после Matthew и Irma. Диапазон прилива штата рядом с диапазоном затопления центра ураганов мы не печатаем. Внутренняя канальная улица в Palm Coast или участок в Bunnell — не этот пляж. Comprehensive должен был уже стоять на полисе.' },
        { type: 'p', text: 'После ДТП с пострадавшими, гибелью или видимым ущербом от $2 000 нужно сообщить в полицию, шерифу или патрулю, получить помощь в течение 14 дней и позвонить нам. Назовите город. У Palm Coast есть своя страница. У остальных сообществ на этой странице — нет. Нерезидент может ездить с действующими иностранными правами. International Driving Permit — перевод, а не замена. Когда вы резидент Флориды, на права штата есть 30 дней, а для регистрации нужен полис Флориды. Список Class E — Канада, Франция, Тайвань и Южная Корея, плюс более узкое послабление для Германии. Остальные страны — оба экзамена, теория только на английском. Короткая кредитная история — андеррайтинг. Пришлите права и город. Полис мы не обещаем. M&K Agency — семейное агентство: в команде 12 человек и больше 5 000 клиентов по всей Флориде. **Пришлите нам свой полис — мы проверим покрытие.**' },
        { type: 'p', text: 'Адрес всё равно называется отдельно. Palm Coast держит большую часть населения округа и большую часть славянской строки, но машина в Bunnell, на берегу в Flagler Beach или в Beverly Beach — не та же запись в полисе. Flagler Beach в книге FEMA указан сразу в двух округах, Flagler и Volusia, поэтому ярлык округа не заменяет город. I-95 уводит на западную сторону, US-1 ближе к Intracoastal, а атлантический фронт — третья география. Средние 27 минут дороги на работу не описывают ни путь до Florida City, ни разницу между канальной улицей и пляжем. Когда присылаете полис, назовите город, где машина ночует.' },
      ],
      officeTitle: 'Округ Flagler обслуживаем из Florida City',
      office: [
        { type: 'p', text: 'Наш единственный офис — **33550 S Dixie Hwy, Suite 102, Florida City, FL 33034**. Офиса в Palm Coast, Bunnell, Flagler Beach и в любой другой точке округа нет. Посчитанный путь, до мэрии Palm Coast, — около 312 миль и около 5 часов 50 минут без плотного трафика. Расчёты, проверка, изменения и клеймы идут по телефону, в WhatsApp, по SMS и почте. Визит во Florida City — по записи.' },
        { type: 'p', text: 'Часы: понедельник–пятница с 9 до 6, суббота по записи. Телефон (305) 859-3953, WhatsApp (971) 998-7313. В рабочее время агент перезванивает в течение часа.' },
      ],
      faqTitle: 'Страховка автомобиля в округе Flagler: вопросы',
      faq: [
        { q: 'У вас есть офис в округе Flagler?', a: 'Нет. Единственный офис во Florida City. До мэрии Palm Coast около 312 миль и около 5 часов 50 минут без плотного трафика. Отдельное время для Bunnell, Flagler Beach и маленьких береговых городов мы не публикуем. Округ ведём по телефону, в WhatsApp, по SMS и почте.' },
        { q: 'У каких мест есть своя страница?', a: 'У Palm Coast есть страница авто и страница дома. Bunnell, Flagler Beach, Beverly Beach и Marineland перечислены здесь без страницы. FEMA указывает Flagler Beach ещё и в Volusia. Адрес гаража всё равно должен быть местом, где машина ночует.' },
        { q: 'Размыв пляжа относится к каждому участку округа?', a: 'Нет. Оценки штата и центр ураганов описывают атлантический берег: Matthew в 2016 году и Ian в 2022-м. Внутренняя канальная улица в Palm Coast или участок в Bunnell — не этот пляж. Comprehensive всё равно должен был уже стоять на полисе, где бы машина ни ночевала.' },
        { q: 'Округ входит в High-Velocity Hurricane Zone?', a: 'Нет. Туда входят только Miami-Dade и Broward. Это факт строительного кода. Это не фраза о том, что атлантический берег остался цел.' },
        { q: 'Можно застраховать машину с иностранными правами?', a: 'Иногда можно. Нерезидент может ездить с действующими иностранными правами. Когда вы резидент Флориды, на права штата есть 30 дней, а для регистрации нужен полис Флориды. Если вашей страны нет в списке послаблений справочника, готовьтесь к обоим экзаменам. Пришлите фото прав в WhatsApp и назовите город. Одобрение мы не обещаем.' },
      ],
      sources: sources('ru', [...SRC]),
    },
  },
};
