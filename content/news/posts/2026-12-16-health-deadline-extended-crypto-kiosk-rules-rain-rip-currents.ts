import type { NewsEdition, NewsSource } from '../types';

// Edition for Wednesday, Dec. 16, 2026 (ET). Facts checked against linked sources.
// Items also logged in /workspace/articles/news_log.md.

const HC_DATES: NewsSource = {
  name: 'HealthCare.gov',
  date: '2026-12-16',
  url: 'https://www.healthcare.gov/quick-guide/dates-and-deadlines/',
  title: 'Dates and deadlines for 2027 health insurance (page checked Dec. 16, 2026)',
};

const WUSF: NewsSource = {
  name: 'WUSF / Health News Florida',
  date: '2026-12-16',
  url: 'https://www.wusf.org/health-news-florida/2026-12-16/aca-enrollment-deadline-extended-dec-22-coverage-beginning-jan-1',
  title: 'ACA enrollment deadline extended to Dec. 22 for coverage beginning Jan. 1',
};

const USAT_LAWS: NewsSource = {
  name: 'USA TODAY Network – Florida (Tallahassee Democrat)',
  date: '2026-12-16',
  url: 'https://www.tallahassee.com/story/news/politics/2026/12/16/florida-laws-2027-property-taxes-voting-spending/93049678007/',
  title: 'Amendment 3, new Florida laws take effect Jan. 1. How they affect you',
};

const HB505: NewsSource = {
  name: 'The Florida Senate',
  date: '2026-06-29',
  url: 'https://www.flsenate.gov/Session/Bill/2026/505',
  title: 'CS/HB 505 (2026), Virtual Currency Kiosks, Chapter 2026-178',
};

const NWS_AFD: NewsSource = {
  name: 'National Weather Service Miami',
  date: '2026-12-16',
  url: 'https://forecast.weather.gov/product.php?site=MFL&issuedby=MFL&product=AFD&format=txt&version=1&glossary=0',
  title: 'Area Forecast Discussion, NWS Miami, 6:52 a.m. EST Wed Dec. 16, 2026',
};

const HEALTH = [HC_DATES, WUSF];
const KIOSK = [USAT_LAWS, HB505];
const WEATHER = [NWS_AFD];

export const edition: NewsEdition = {
  slug: '2026-12-16-health-deadline-extended-crypto-kiosk-rules-rain-rip-currents',
  datePublished: '2026-12-16',
  translations: {
    en: {
      title:
        'Florida insurance news, Dec. 16, 2026: the HealthCare.gov deadline for Jan. 1 coverage moves to Dec. 22; new crypto kiosk rules start Jan. 1; more rain Thursday and rough surf',
      metaTitle: 'Insurance News Dec. 16, 2026: Health Deadline, Crypto Kiosks | M&K',
      description:
        'The HealthCare.gov deadline for Jan. 1 coverage moves to Dec. 22, new Florida crypto kiosk protections start Jan. 1, and more rain and rough surf arrive Thursday.',
      ogAlt:
        'A calendar with a highlighted day next to a document with a green medical cross, a kiosk screen with a warning triangle and a shield, and a gray rain cloud over a house with waves and a red beach flag',
      intro:
        'Three items for South Florida homeowners, drivers and small businesses this Wednesday. Each one is summarized in our own words, with a link to the original source.',
      items: [
        {
          headline: 'Update: you now have until Dec. 22 to pick a HealthCare.gov plan that starts Jan. 1',
          summary:
            'Yesterday’s Dec. 15 deadline has been pushed back. The Centers for Medicare & Medicaid Services announced Tuesday that people using HealthCare.gov now have until **Tuesday, Dec. 22** to enroll in or change a plan for coverage starting **Jan. 1, 2027**, WUSF reported, after brokers, insurers and lawmakers complained that new identity-verification steps were slowing sign-ups. A notice at the top of HealthCare.gov’s dates page now shows the new date and says open enrollment ends **Jan. 31** this year, although the older timeline lower on that page still lists Jan. 15; either way, coverage begins only once the first premium is paid.',
          why: 'If you are self-employed, a 1099 worker or a small-business owner buying your own coverage and got stuck on the identity checks, use this extra week to finish, and compare deductibles and doctor networks, not only the monthly premium. Drivers: Florida’s required PIP pays only up to $10,000 for crash injuries, so health coverage still matters after an accident. See [Florida minimum car insurance](/en/blog/florida-minimum-car-insurance-requirements).',
          sources: HEALTH,
        },
        {
          headline: 'New Florida rules for cryptocurrency kiosks start Jan. 1, aimed at scams that push victims to “crypto ATMs”',
          summary:
            'A 2026 law (HB 505, Chapter 2026-178) that takes effect **Jan. 1, 2027** puts new limits on cryptocurrency kiosks, the USA TODAY Network noted on Dec. 16 in its list of new laws. Under the enrolled bill, a kiosk business may not let a **new customer** move more than **$2,000 a day**, or an existing customer more than $10,000 a day, and the screen must show a fraud warning telling people to stop if a stranger, a supposed government agent, bill collector or officer sent them to the machine. Customers must get a receipt, and a new customer’s first transaction must be **fully refunded within 72 hours** if, within 60 days, they report the fraud to the kiosk business and to law enforcement or a government agency and provide proof such as a police report; kiosk businesses must also register with the Office of Financial Regulation from March 1, 2027.',
          why: 'No insurance company, government office or utility will ask you to pay a bill, a premium or a “claim fee” at a crypto kiosk, and money you send to a scammer yourself is usually very hard to get back through any policy. If someone pressures you to do it, hang up and call your agent or the company at a number you already have; if it already happened, file a police report right away to keep the refund window open. See our [protection check](/en/protect).',
          sources: KIOSK,
        },
        {
          headline: 'Update: a short dry break today, then another 1 to 2 inches of rain possible late tonight into Thursday, with dangerous rip currents',
          summary:
            'After Tuesday’s front, the National Weather Service in Miami expected the rain to end by early afternoon **today**, with highs only in the low 70s on the east coast, before a new batch of light to moderate rain moves in **late tonight through Thursday**. Its 6:52 a.m. discussion put typical totals at about half an inch to 2 inches, with a reasonable worst case of **2 to 3 inches** in scattered spots across the eastern half of South Florida; severe weather is not expected, and the rain should end Thursday night. A **high rip current risk** runs from 4 p.m. today through late Thursday night for the Palm Beach, Broward and Miami-Dade beaches, a small craft advisory covers Atlantic waters until 7 p.m. Thursday, and the forecaster expects mostly seasonable, low-impact weather into early next week.',
          why: 'Clear gutters and yard drains while it is dry this afternoon, and on Thursday avoid driving through standing water; flood damage to a car is generally covered only if you carry comprehensive, and homeowners and renters policies do not cover rising floodwater. Stay out of the surf where red flags fly, and check boat lines and bilge pumps before the next round. See [flood insurance](/en/flood-insurance-homestead-fl), [water backup vs. flood](/en/blog/water-backup-vs-flood-insurance-florida) and [boat insurance](/en/boat-insurance-florida).',
          sources: WEATHER,
        },
      ],
      extra: [
        {
          type: 'callout',
          title: 'Dates to remember',
          text: '**Wednesday, Dec. 16:** dry break this afternoon; rain returns late tonight; high rip current risk from 4 p.m. **Thursday, Dec. 17:** rainy, small craft advisory until 7 p.m., high rip current risk through late night; NOAA’s next seasonal outlook is expected. **Tuesday, Dec. 22:** last day to enroll on HealthCare.gov for Jan. 1 coverage. **Dec. 30:** first 2027 Citizens takeout packets. **Jan. 1, 2027:** Citizens’ flood requirement reaches all wind policies at renewal; crypto kiosk limits take effect. **Jan. 7, 2027:** Citizens board meets on 2027 rate recommendations. **Jan. 31, 2027:** HealthCare.gov open enrollment ends. **March 19, 2027:** next NFIP deadline.',
        },
      ],
    },
    es: {
      title:
        'Noticias de seguros en Florida, 16 de diciembre de 2026: el plazo de HealthCare.gov para cobertura desde el 1 de enero pasa al 22 de diciembre; nuevas reglas para quioscos de criptomonedas desde el 1 de enero; más lluvia el jueves y oleaje peligroso',
      metaTitle: 'Noticias 16 dic. 2026: plazo de salud y cripto | M&K',
      description:
        'El plazo de HealthCare.gov para cobertura desde el 1 de enero pasa al 22 de diciembre, llegan protecciones en quioscos de cripto y vuelve la lluvia el jueves.',
      ogAlt:
        'Un calendario con un día resaltado junto a un documento con una cruz médica verde, la pantalla de un quiosco con un triángulo de advertencia y un escudo, y una nube gris de lluvia sobre una casa con olas y una bandera roja de playa',
      intro:
        'Tres noticias para propietarios, conductores y pequeños negocios del sur de Florida este miércoles. Cada una está resumida con nuestras propias palabras y enlaza a la fuente original.',
      items: [
        {
          headline: 'Actualización: ahora tiene hasta el 22 de diciembre para elegir un plan de HealthCare.gov que empiece el 1 de enero',
          summary:
            'El plazo de ayer, 15 de diciembre, se amplió. Los Centros de Servicios de Medicare y Medicaid anunciaron el martes que quienes usan HealthCare.gov tienen ahora hasta el **martes 22 de diciembre** para inscribirse o cambiar de plan con cobertura desde el **1 de enero de 2027**, informó WUSF, después de quejas de agentes, aseguradoras y legisladores porque los nuevos pasos de verificación de identidad estaban frenando las inscripciones. Un aviso arriba en la página de fechas de HealthCare.gov ya muestra la nueva fecha e indica que la inscripción abierta termina este año el **31 de enero**, aunque el calendario más antiguo que aparece más abajo en esa misma página todavía dice 15 de enero; en cualquier caso, la cobertura solo comienza cuando se paga la primera prima.',
          why: 'Si trabaja por cuenta propia, cobra con formulario 1099 o tiene un pequeño negocio y compra su propio seguro, y se quedó atascado en la verificación de identidad, aproveche esta semana extra para terminar, y compare deducibles y redes de médicos, no solo la prima mensual. Para conductores: el PIP obligatorio en Florida paga solo hasta $10,000 por lesiones en un choque, así que el seguro médico sigue siendo importante después de un accidente. Vea [el seguro de auto mínimo en Florida](/es/blog/florida-minimum-car-insurance-requirements).',
          sources: HEALTH,
        },
        {
          headline: 'Desde el 1 de enero rigen nuevas reglas para los quioscos de criptomonedas, pensadas contra las estafas que empujan a las víctimas a los “cajeros cripto”',
          summary:
            'Una ley de 2026 (HB 505, capítulo 2026-178) que entra en vigor el **1 de enero de 2027** pone nuevos límites a los quioscos de criptomonedas, recordó la red USA TODAY el 16 de diciembre en su lista de leyes nuevas. Según el texto final, el negocio del quiosco no puede permitir que un **cliente nuevo** mueva más de **$2,000 al día**, ni un cliente existente más de $10,000 al día, y la pantalla debe mostrar una advertencia de fraude que pide detenerse si un desconocido, un supuesto agente del gobierno, un cobrador o un policía lo mandó a la máquina. El cliente debe recibir un recibo, y la primera transacción de un cliente nuevo debe **reembolsarse por completo en 72 horas** si, dentro de 60 días, denuncia el fraude ante el negocio y ante la policía o una agencia del gobierno y presenta pruebas, como un informe policial; además, desde el 1 de marzo de 2027 estos negocios deberán registrarse ante la Oficina de Regulación Financiera.',
          why: 'Ninguna aseguradora, oficina del gobierno ni compañía de servicios le pedirá pagar una factura, una prima o una “tarifa de reclamo” en un quiosco de cripto, y el dinero que usted mismo envía a un estafador suele ser muy difícil de recuperar a través de cualquier póliza. Si alguien lo presiona para hacerlo, cuelgue y llame a su agente o a la compañía a un número que ya tenga; si ya ocurrió, presente cuanto antes un informe policial para no perder el plazo del reembolso. Vea nuestra [revisión de protección](/es/protect).',
          sources: KIOSK,
        },
        {
          headline: 'Actualización: breve pausa seca hoy y luego otras 1 a 2 pulgadas de lluvia posibles desde esta noche hasta el jueves, con corrientes de resaca peligrosas',
          summary:
            'Tras el frente del martes, el Servicio Nacional de Meteorología en Miami esperaba que la lluvia terminara a primera hora de la tarde de **hoy**, con máximas apenas en los 70 bajos (°F) en la costa este, antes de que llegue otra tanda de lluvia ligera a moderada **desde tarde esta noche hasta el jueves**. Su discusión de las 6:52 a.m. estimaba acumulados típicos de media pulgada a 2 pulgadas, y en el peor escenario razonable **2 a 3 pulgadas** en puntos aislados de la mitad este del sur de Florida; no se esperan tormentas severas y la lluvia debería terminar el jueves por la noche. Rige un **riesgo alto de corrientes de resaca** desde las 4 p.m. de hoy hasta tarde el jueves por la noche en las playas de Palm Beach, Broward y Miami-Dade, un aviso para embarcaciones pequeñas cubre las aguas del Atlántico hasta las 7 p.m. del jueves, y el pronóstico prevé un tiempo mayormente normal para la época y sin mayores impactos hasta inicios de la próxima semana.',
          why: 'Limpie canaletas y desagües del patio mientras esté seco esta tarde, y el jueves evite manejar por agua estancada; los daños por inundación a un auto generalmente solo están cubiertos si tiene cobertura amplia (comprehensive), y las pólizas de vivienda e inquilinos no cubren el agua de inundación que sube desde afuera. No se meta al mar donde haya bandera roja, y revise amarras y bombas de achique de su bote antes de la próxima ronda. Vea [seguro de inundación](/es/flood-insurance-homestead-fl), [filtración de alcantarillado vs. inundación](/es/blog/water-backup-vs-flood-insurance-florida) y [seguro de bote](/es/boat-insurance-florida).',
          sources: WEATHER,
        },
      ],
      extra: [
        {
          type: 'callout',
          title: 'Fechas para recordar',
          text: '**Miércoles 16 de diciembre:** pausa seca esta tarde; la lluvia vuelve tarde esta noche; riesgo alto de corrientes de resaca desde las 4 p.m. **Jueves 17 de diciembre:** lluvioso, aviso para embarcaciones pequeñas hasta las 7 p.m., riesgo alto de corrientes de resaca hasta tarde en la noche; se espera el próximo pronóstico estacional de NOAA. **Martes 22 de diciembre:** último día para inscribirse en HealthCare.gov con cobertura desde el 1 de enero. **30 de diciembre:** primeros paquetes de traspaso de Citizens de 2027. **1 de enero de 2027:** el requisito de seguro de inundación de Citizens llega a todas las pólizas con viento al renovar; entran en vigor los límites para quioscos de cripto. **7 de enero de 2027:** la junta de Citizens trata las tarifas recomendadas para 2027. **31 de enero de 2027:** termina la inscripción abierta de HealthCare.gov. **19 de marzo de 2027:** próximo plazo del NFIP.',
        },
      ],
    },
    ru: {
      title:
        'Страховые новости Флориды, 16 декабря 2026 года: срок записи на HealthCare.gov с покрытием с 1 января перенесён на 22 декабря; с 1 января — новые правила для криптоматов; в четверг снова дождь и опасный прибой',
      metaTitle: 'Новости 16.12.2026: срок медстраховки и криптоматы | M&K',
      description:
        'Срок записи на HealthCare.gov с покрытием с 1 января перенесён на 22 декабря, с 1 января — защита у криптоматов, а в четверг снова дождь и опасный прибой.',
      ogAlt:
        'Календарь с выделенным днём рядом с документом с зелёным медицинским крестом, экран терминала с предупреждающим треугольником и щитом, и серая дождевая туча над домом с волнами и красным пляжным флагом',
      intro:
        'Три новости для владельцев домов, водителей и малого бизнеса Южной Флориды в эту среду. Каждая пересказана своими словами со ссылкой на первоисточник.',
      items: [
        {
          headline: 'Обновление: выбрать план на HealthCare.gov с покрытием с 1 января теперь можно до 22 декабря',
          summary:
            'Вчерашний срок, 15 декабря, сдвинули. Как сообщила WUSF, во вторник Центры услуг Medicare и Medicaid объявили, что на HealthCare.gov оформить или сменить план с покрытием с **1 января 2027 года** теперь можно до **вторника, 22 декабря**: брокеры, страховщики и законодатели жаловались, что новые шаги проверки личности тормозят запись. В объявлении вверху страницы сроков HealthCare.gov уже указана новая дата и сказано, что открытая регистрация в этом году заканчивается **31 января**, хотя в старом графике ниже на той же странице пока значится 15 января; в любом случае покрытие начинается только после оплаты первого взноса.',
          why: 'Если вы работаете на себя, получаете оплату по форме 1099 или владеете малым бизнесом и сами покупаете страховку, а запись застряла на проверке личности, используйте эту дополнительную неделю, чтобы её завершить, и сравнивайте франшизы и сети врачей, а не только ежемесячный взнос. Водителям: обязательный во Флориде PIP оплачивает травмы в ДТП лишь до $10 000, так что медицинская страховка важна и после аварии. См. [минимальное автострахование во Флориде](/ru/blog/florida-minimum-car-insurance-requirements).',
          sources: HEALTH,
        },
        {
          headline: 'С 1 января во Флориде действуют новые правила для криптоматов — против мошенников, которые отправляют жертв к «крипто-банкоматам»',
          summary:
            'Закон 2026 года (HB 505, глава 2026-178), который вступает в силу **1 января 2027 года**, вводит новые ограничения для терминалов по продаже криптовалюты, напомнила сеть USA TODAY 16 декабря в обзоре новых законов. По окончательному тексту закона компания-владелец терминала не может позволить **новому клиенту** провести больше **$2 000 в день**, а постоянному — больше $10 000 в день, а на экране должно быть предупреждение о мошенничестве: остановитесь, если к автомату вас направил незнакомец, якобы госслужащий, коллектор или полицейский. Клиент получает квитанцию, а первую операцию нового клиента обязаны **полностью вернуть в течение 72 часов**, если в течение 60 дней он сообщит о мошенничестве компании и в полицию или госорган и предоставит доказательства, например полицейский протокол; кроме того, с 1 марта 2027 года такие компании должны регистрироваться в Управлении финансового регулирования штата.',
          why: 'Ни страховая компания, ни госучреждение, ни коммунальная служба не попросят оплатить счёт, страховой взнос или «сбор за страховой случай» через криптомат, а деньги, которые вы сами перевели мошеннику, по любому полису обычно вернуть очень трудно. Если вас торопят это сделать, положите трубку и позвоните своему агенту или в компанию по номеру, который у вас уже есть; если это уже случилось, сразу подайте заявление в полицию, чтобы не упустить срок на возврат. См. нашу [проверку защиты](/ru/protect).',
          sources: KIOSK,
        },
        {
          headline: 'Обновление: сегодня короткая передышка, а с ночи до четверга возможно ещё 1–2 дюйма дождя и опасные обратные течения',
          summary:
            'После вторничного фронта Национальная метеослужба в Майами ожидала, что **сегодня** дождь закончится к началу второй половины дня, а максимум на восточном побережье будет лишь около 21–23 °C (низкие 70-е по Фаренгейту); затем **поздно ночью и в четверг** придёт новая полоса слабого и умеренного дождя. В обсуждении прогноза в 6:52 утра типичные суммы оценивались примерно от полудюйма до 2 дюймов, а при разумно худшем сценарии — **2–3 дюйма** местами в восточной половине Южной Флориды; сильных гроз не ожидается, а дождь должен закончиться в ночь на пятницу. С 16:00 сегодня до поздней ночи четверга на пляжах Палм-Бич, Бровард и Майами-Дейд действует **высокий риск обратных течений**, для малых судов в Атлантике предупреждение до 19:00 четверга, а до начала следующей недели синоптик ждёт обычную для сезона погоду без серьёзных последствий.',
          why: 'Пока сухо, сегодня днём прочистите водостоки и дренаж во дворе, а в четверг не въезжайте в стоячую воду: ущерб машине от наводнения обычно покрывается, только если у вас есть каско (comprehensive), а полисы на дом и для арендаторов не покрывают поднявшуюся паводковую воду. Не заходите в море там, где висит красный флаг, и проверьте швартовы и трюмные помпы лодки до следующей волны дождей. См. [страхование от наводнений](/ru/flood-insurance-homestead-fl), [обратный подпор канализации и наводнение](/ru/blog/water-backup-vs-flood-insurance-florida) и [страхование лодок](/ru/boat-insurance-florida).',
          sources: WEATHER,
        },
      ],
      extra: [
        {
          type: 'callout',
          title: 'Даты, которые стоит запомнить',
          text: '**Среда, 16 декабря:** днём сухо; поздно ночью дождь возвращается; с 16:00 высокий риск обратных течений. **Четверг, 17 декабря:** дождливо, предупреждение для малых судов до 19:00, высокий риск обратных течений до поздней ночи; ожидается новый сезонный прогноз NOAA. **Вторник, 22 декабря:** последний день записи на HealthCare.gov с покрытием с 1 января. **30 декабря:** первые пакеты Citizens о передаче полисов на 2027 год. **1 января 2027 года:** требование Citizens о полисе от наводнений распространяется на все полисы с покрытием от ветра при продлении; вступают в силу лимиты для криптоматов. **7 января 2027 года:** совет Citizens обсуждает рекомендуемые тарифы на 2027 год. **31 января 2027 года:** заканчивается открытая регистрация на HealthCare.gov. **19 марта 2027 года:** следующий срок NFIP.',
        },
      ],
    },
  },
};
