import type { NewsEdition, NewsSource } from '../types';

// Edition for Monday, Dec. 28, 2026 (ET). Facts checked against the linked court opinions.
// No private insurer is named.

const PASCAL: NewsSource = {
  name: 'Florida Third District Court of Appeal',
  date: '2026-12-23',
  url: 'https://flcourts-media.flcourts.gov/content/download/2499955/opinion/Opinion_2025-1036.pdf',
  title: 'Yvette Pascal v. Citizens Property Insurance Corporation, No. 3D25-1036 (Fla. 3d DCA Dec. 23, 2026)',
};

const SOSA: NewsSource = {
  name: 'Florida Fourth District Court of Appeal',
  date: '2026-12-23',
  url: 'https://flcourts-media.flcourts.gov/content/download/2499921/opinion/Opinion_2026-2439.pdf',
  title: 'Home insurer v. David Sosa and Hailey Sosa, No. 4D2026-2439 (Fla. 4th DCA Dec. 23, 2026)',
};

const LASTRA: NewsSource = {
  name: 'Florida Third District Court of Appeal',
  date: '2026-12-23',
  url: 'https://flcourts-media.flcourts.gov/content/download/2499928/opinion/Opinion_2025-0257.pdf',
  title: 'Manuel Lastra, et al. v. home insurer, No. 3D25-0257 (Fla. 3d DCA Dec. 23, 2026)',
};

const PIERRE: NewsSource = {
  name: 'Florida Third District Court of Appeal',
  date: '2026-12-23',
  url: 'https://flcourts-media.flcourts.gov/content/download/2499908/opinion/Opinion_2025-1899.pdf',
  title: 'Kervin Pierre v. auto insurer, No. 3D25-1899 (Fla. 3d DCA Dec. 23, 2026)',
};

const NWS_AFD: NewsSource = {
  name: 'National Weather Service Miami',
  date: '2026-12-28',
  url: 'https://forecast.weather.gov/product.php?site=MFL&issuedby=MFL&product=AFD&format=txt&version=1&glossary=0',
  title: 'Area Forecast Discussion, NWS Miami, 6:48 a.m. EST Mon Dec. 28, 2026',
};

const LATE_NOTICE = [PASCAL];
const PRESUIT_REFILE = [SOSA];
const PRESUIT_OLDER = [LASTRA];
const APPLICATION = [PIERRE];

export const edition: NewsEdition = {
  slug: '2026-12-28-citizens-late-hurricane-notice-presuit-notice-rulings-auto-application',
  datePublished: '2026-12-28',
  translations: {
    en: {
      title:
        'Florida insurance news, Dec. 28, 2026: appeals court backs Citizens on late notice of a hurricane loss; two rulings on the presuit notice required before suing a home insurer; auto insurer may rescind a policy for a misstatement on an application signed without reading',
      metaTitle: 'Insurance News Dec. 28, 2026: Court Rulings | M&K',
      description:
        'Four Florida appeals court rulings from Dec. 23: late notice of a Citizens hurricane claim, presuit notice before suing a home insurer, and auto applications.',
      ogAlt:
        'A courthouse with columns beside a house with a wall clock, an envelope with a notice, and a car next to a signed application form',
      intro:
        'Four Florida appeals court decisions issued on Dec. 23 for South Florida homeowners and drivers. Each one is summarized in our own words, with a link to the opinion.',
      items: [
        {
          headline: 'Appeals court affirms Citizens win where a homeowner gave late notice of a hurricane loss',
          summary:
            'On **Dec. 23, 2026**, Florida’s Third District Court of Appeal affirmed a Miami-Dade County Circuit Court judgment for Citizens Property Insurance Corporation in a case brought by a policyholder, Yvette Pascal (No. 3D25-1036). In its short per curiam opinion, the court relied on its 2026 decision in Vanegas v. Citizens, which held that an insured who did not substantially comply with the policy’s post-loss duty to promptly notify Citizens of a hurricane loss, and who offered only a conclusory engineer’s report and affidavit, did not rebut the presumption that the late notice prejudiced Citizens. The opinion notes that it is not final until any timely motion for rehearing is decided.',
          why:
            'Report hurricane or storm damage to your insurer as soon as you can, and keep dated photos and records of when you reported it. See [the hurricane claim timeline in Florida](/en/blog/hurricane-claim-timeline-florida) and [the hurricane claim checklist](/en/blog/hurricane-claim-checklist-florida).',
          sources: LATE_NOTICE,
        },
        {
          headline: 'Refiling a home insurance lawsuit requires a new presuit notice, and a court must dismiss, not stay, a suit filed without one',
          summary:
            'On **Dec. 23, 2026**, Florida’s Fourth District Court of Appeal ruled in a Palm Beach County home insurance dispute (No. 4D2026-2439). The homeowners first sued their insurer after giving the presuit notice required by section 627.70152, Florida Statutes, then voluntarily dismissed that case and filed a second lawsuit over the same claim without giving a new presuit notice. Following its May 2026 decision in Moreno, which held that the notice requirement applies to each lawsuit rather than to each claim, the appeals court said the trial court should have dismissed the second suit without prejudice instead of staying it while the homeowners sent a new notice. The court explained that the notice is meant to give the insurer a chance to evaluate and resolve a claim before litigation begins, and that chance cannot be restored after the suit has been filed; the opinion is not final until any timely motion for rehearing is decided.',
          why:
            'If you are considering a lawsuit over a denied or underpaid home claim, or refiling one you dismissed, the presuit notice rules can decide whether the case goes forward, so talk to a qualified attorney; this is not legal advice. See [the hurricane claim timeline in Florida](/en/blog/hurricane-claim-timeline-florida).',
          sources: PRESUIT_REFILE,
        },
        {
          headline: 'Appeals court revives Hurricane Irma claim dismissed for missing presuit notice, applying Florida Supreme Court ruling on older policies',
          summary:
            'On **Dec. 23, 2026**, Florida’s Third District Court of Appeal reversed a Miami-Dade County order that had dismissed a lawsuit by homeowners Manuel and Aida Lastra over alleged Hurricane Irma damage to their home (No. 3D25-0257). The case had been dismissed because the homeowners did not comply with the presuit provisions of section 627.70152(3)(a), and the appeals court had affirmed that dismissal in April 2026. After the Florida Supreme Court held on Oct. 22, 2026, in a case between a home insurer and its policyholder, Hughes, that those presuit provisions do not apply retroactively to a policy issued before the statute took effect, the appeals court vacated its earlier opinion, reversed the dismissal and sent the case back for further proceedings. The opinion notes that it is not final until any timely motion for rehearing is decided.',
          why:
            'Homeowners with unresolved claims on policies issued before July 1, 2021, when the presuit notice law took effect, may want to ask an attorney whether this line of rulings affects their case; this is not legal advice. See [the hurricane claim timeline in Florida](/en/blog/hurricane-claim-timeline-florida) and [Citizens property insurance and a local agent](/en/blog/citizens-property-insurance-local-agent).',
          sources: PRESUIT_OLDER,
        },
        {
          headline: 'Signing an auto insurance application without reading it did not prevent rescission for a material misrepresentation',
          summary:
            'On **Dec. 23, 2026**, Florida’s Third District Court of Appeal affirmed a Miami-Dade County summary judgment for an auto insurer in its coverage case against a driver, Kervin Pierre (No. 3D25-1899). All parties agreed that the driver’s insurance application contained a material misrepresentation, and under section 627.409(1)(a), Florida Statutes, an insurer may rescind a policy if the application contains a misrepresentation that is material. The driver argued that he should not be bound because he signed the application without reading it, but the court said Florida law looks with great skepticism on that argument and found he had not shown the narrow circumstances that would excuse him. The opinion notes that it is not final until any timely motion for rehearing is decided.',
          why:
            'Read your auto insurance application before you sign it, and check that every answer, including drivers, vehicles and address, is accurate. See [Florida minimum car insurance requirements](/en/blog/florida-minimum-car-insurance-requirements) and [car insurance in Miami-Dade County](/en/car-insurance-miami-dade-county-fl).',
          sources: APPLICATION,
        },
      ],
      extra: [
        {
          type: 'callout',
          title: 'Dates to remember',
          text: '**Monday, Dec. 28:** NWS Miami (6:48 a.m. EST) expects mostly sunny, dry conditions behind the cold front, with highs in the upper 60s to lower 70s and a Small Craft Advisory for Atlantic waters until 10 a.m. EST; moderate rip current risk on all South Florida beaches. **Tuesday, Dec. 29:** another cool day, with Tuesday morning lows in the low to mid 50s across Southeast Florida. **Through the weekend:** mostly quiet, seasonably cool and dry weather into New Year’s. **Dec. 31:** 2026 Florida Building Code, Ninth Edition, takes effect. **Dec. 31–Jan. 1:** Citizens offices closed (claims via myPolicy or the 24/7 claims line). **Jan. 1, 2027:** Citizens flood insurance requirement begins for policies with wind coverage. **Jan. 4:** A1A in Hollywood’s North Beach closes to through traffic. **March 19, 2027:** current NFIP authorization ends.',
        },
      ],
      extraSources: [NWS_AFD],
    },
    es: {
      title:
        'Noticias de seguros de Florida, 28 de diciembre de 2026: un tribunal de apelaciones respalda a Citizens ante el aviso tardío de un daño por huracán; dos fallos sobre el aviso previo obligatorio antes de demandar a una aseguradora de vivienda; una aseguradora de autos puede rescindir la póliza por una declaración falsa en una solicitud firmada sin leerla',
      metaTitle: 'Noticias de seguros 28 dic 2026: fallos | M&K',
      description:
        'Cuatro fallos de apelación de Florida del 23 de diciembre: aviso tardío de un reclamo a Citizens, aviso previo antes de demandar y solicitudes de seguro de auto.',
      ogAlt:
        'Un tribunal con columnas junto a una casa con un reloj de pared, un sobre con un aviso y un auto al lado de un formulario de solicitud firmado',
      intro:
        'Cuatro decisiones de tribunales de apelaciones de Florida emitidas el 23 de diciembre, de interés para propietarios de vivienda y conductores del sur de Florida. Cada una está resumida con nuestras propias palabras, con un enlace a la opinión.',
      items: [
        {
          headline: 'Tribunal de apelaciones confirma la victoria de Citizens en un caso de aviso tardío de daños por huracán',
          summary:
            'El **23 de diciembre de 2026**, el Tercer Distrito de Apelaciones de Florida confirmó una sentencia del Tribunal de Circuito de Miami-Dade County a favor de Citizens Property Insurance Corporation en un caso presentado por una asegurada, Yvette Pascal (No. 3D25-1036). En su breve opinión per curiam, el tribunal se basó en su decisión de 2026 en Vanegas v. Citizens, según la cual una asegurada que no cumplió sustancialmente con su obligación posterior a la pérdida de notificar con prontitud a Citizens sobre un daño por huracán, y que solo presentó un informe y una declaración jurada concluyentes de un ingeniero, no logró refutar la presunción de que el aviso tardío perjudicó a Citizens. La opinión indica que no es definitiva hasta que se resuelva cualquier moción de reconsideración presentada a tiempo.',
          why:
            'Informe los daños por huracán o tormenta a su aseguradora lo antes posible y guarde fotos con fecha y constancia de cuándo los reportó. Vea [el cronograma de reclamos por huracán en Florida](/es/blog/hurricane-claim-timeline-florida) y [la lista de verificación para reclamos por huracán](/es/blog/hurricane-claim-checklist-florida).',
          sources: LATE_NOTICE,
        },
        {
          headline: 'Volver a presentar una demanda de seguro de vivienda exige un nuevo aviso previo, y el tribunal debe desestimar, no suspender, la demanda presentada sin él',
          summary:
            'El **23 de diciembre de 2026**, el Cuarto Distrito de Apelaciones de Florida resolvió una disputa de seguro de vivienda en Palm Beach County (No. 4D2026-2439). Los propietarios demandaron primero a su aseguradora después de dar el aviso previo que exige la sección 627.70152 de los Estatutos de Florida; luego desistieron voluntariamente de ese caso y presentaron una segunda demanda por el mismo reclamo sin dar un nuevo aviso previo. Siguiendo su decisión de mayo de 2026 en Moreno, que estableció que el requisito de aviso se aplica a cada demanda y no a cada reclamo, el tribunal de apelaciones determinó que el tribunal de primera instancia debió desestimar la segunda demanda sin perjuicio, en lugar de suspenderla mientras los propietarios enviaban un nuevo aviso. El tribunal explicó que el aviso busca dar a la aseguradora la oportunidad de evaluar y resolver un reclamo antes de que comience el litigio, y que esa oportunidad no puede recuperarse una vez presentada la demanda; la opinión no es definitiva hasta que se resuelva cualquier moción de reconsideración presentada a tiempo.',
          why:
            'Si está pensando en demandar por un reclamo de vivienda denegado o pagado por debajo de lo debido, o en volver a presentar una demanda de la que desistió, las reglas del aviso previo pueden determinar si el caso sigue adelante; consulte a un abogado calificado. Esto no es asesoría legal. Vea [el cronograma de reclamos por huracán en Florida](/es/blog/hurricane-claim-timeline-florida).',
          sources: PRESUIT_REFILE,
        },
        {
          headline: 'Tribunal de apelaciones reactiva una demanda por daños del huracán Irma desestimada por falta de aviso previo, aplicando el fallo de la Corte Suprema de Florida sobre pólizas antiguas',
          summary:
            'El **23 de diciembre de 2026**, el Tercer Distrito de Apelaciones de Florida revocó una orden de Miami-Dade County que había desestimado una demanda de los propietarios Manuel y Aida Lastra por supuestos daños del huracán Irma en su casa (No. 3D25-0257). El caso se había desestimado porque los propietarios no cumplieron con las disposiciones de aviso previo de la sección 627.70152(3)(a), y el tribunal de apelaciones había confirmado esa desestimación en abril de 2026. Después de que la Corte Suprema de Florida determinara el 22 de octubre de 2026, en un caso entre una aseguradora de vivienda y su asegurado, Hughes, que esas disposiciones de aviso previo no se aplican retroactivamente a una póliza emitida antes de la entrada en vigor de la ley, el tribunal de apelaciones anuló su opinión anterior, revocó la desestimación y devolvió el caso para continuar el proceso. La opinión indica que no es definitiva hasta que se resuelva cualquier moción de reconsideración presentada a tiempo.',
          why:
            'Los propietarios con reclamos sin resolver bajo pólizas emitidas antes del 1 de julio de 2021, cuando entró en vigor la ley del aviso previo, pueden preguntar a un abogado si esta línea de fallos afecta su caso; esto no es asesoría legal. Vea [el cronograma de reclamos por huracán en Florida](/es/blog/hurricane-claim-timeline-florida) y [Citizens Property Insurance y un agente local](/es/blog/citizens-property-insurance-local-agent).',
          sources: PRESUIT_OLDER,
        },
        {
          headline: 'Firmar una solicitud de seguro de auto sin leerla no impidió la rescisión de la póliza por una declaración falsa importante',
          summary:
            'El **23 de diciembre de 2026**, el Tercer Distrito de Apelaciones de Florida confirmó una sentencia sumaria de Miami-Dade County a favor de una aseguradora de autos en su caso de cobertura contra un conductor, Kervin Pierre (No. 3D25-1899). Todas las partes coincidieron en que la solicitud de seguro del conductor contenía una declaración falsa importante, y según la sección 627.409(1)(a) de los Estatutos de Florida, una aseguradora puede rescindir una póliza si la solicitud contiene una declaración falsa que sea importante. El conductor alegó que no debía quedar obligado porque firmó la solicitud sin leerla, pero el tribunal señaló que la ley de Florida mira ese argumento con gran escepticismo y concluyó que él no demostró las circunstancias excepcionales que lo excusarían. La opinión indica que no es definitiva hasta que se resuelva cualquier moción de reconsideración presentada a tiempo.',
          why:
            'Lea su solicitud de seguro de auto antes de firmarla y verifique que todas las respuestas, incluidos los conductores, los vehículos y la dirección, sean correctas. Vea [los requisitos mínimos de seguro de auto en Florida](/es/blog/florida-minimum-car-insurance-requirements) y [seguro de auto en Miami-Dade County](/es/car-insurance-miami-dade-county-fl).',
          sources: APPLICATION,
        },
      ],
      extra: [
        {
          type: 'callout',
          title: 'Fechas para recordar',
          text: '**Lunes, 28 de diciembre:** el Servicio Meteorológico Nacional en Miami (6:48 a. m. EST) espera un día mayormente soleado y seco tras el paso del frente frío, con máximas entre los 60 altos y los 70 bajos (°F), un aviso para embarcaciones pequeñas en aguas del Atlántico hasta las 10 a. m. EST y riesgo moderado de corrientes de resaca en todas las playas del sur de Florida. **Martes, 29 de diciembre:** otro día fresco, con mínimas del martes por la mañana entre los 50 bajos y medios (°F) en el sureste de Florida. **Hasta el fin de semana:** tiempo mayormente tranquilo, fresco y seco hasta Año Nuevo. **31 de diciembre:** entra en vigor el Código de Construcción de Florida 2026 (novena edición). **31 de diciembre y 1 de enero:** las oficinas de Citizens estarán cerradas (los reclamos se pueden reportar por myPolicy o por la línea de reclamos 24/7). **1 de enero de 2027:** comienza el requisito de seguro contra inundaciones de Citizens para pólizas con cobertura de viento. **4 de enero:** la A1A en North Beach, en Hollywood, cierra al tráfico de paso. **19 de marzo de 2027:** termina la autorización actual del NFIP.',
        },
      ],
      extraSources: [NWS_AFD],
    },
    ru: {
      title:
        'Новости страхования Флориды, 28 декабря 2026: апелляционный суд поддержал Citizens в споре о позднем уведомлении об ущербе от урагана; два решения о предварительном уведомлении перед иском к страховщику жилья; автостраховщик вправе аннулировать полис из-за недостоверных сведений в заявлении, подписанном не читая',
      metaTitle: 'Новости страхования 28 дек. 2026: суды | M&K',
      description:
        'Четыре решения апелляционных судов Флориды от 23 декабря: позднее уведомление Citizens, предварительное уведомление перед иском и заявления на автострахование.',
      ogAlt:
        'Здание суда с колоннами рядом с домом и настенными часами, конверт с уведомлением и автомобиль рядом с подписанным заявлением',
      intro:
        'Четыре решения апелляционных судов Флориды, вынесенные 23 декабря и важные для владельцев жилья и водителей Южной Флориды. Каждое изложено нашими словами, со ссылкой на текст решения.',
      items: [
        {
          headline: 'Апелляционный суд оставил в силе решение в пользу Citizens по делу о позднем уведомлении об ущербе от урагана',
          summary:
            '**23 декабря 2026 года** Третий окружной апелляционный суд Флориды оставил в силе решение окружного суда Майами-Дейд в пользу Citizens Property Insurance Corporation по иску страховательницы Иветт Паскаль (Yvette Pascal, № 3D25-1036). В кратком решении per curiam суд сослался на своё решение 2026 года по делу Vanegas v. Citizens: страховательница, которая существенно не выполнила предусмотренную полисом обязанность своевременно уведомить Citizens об ущербе от урагана и представила лишь неконкретные отчёт и письменные показания инженера, не опровергла презумпцию того, что позднее уведомление причинило Citizens ущерб. В решении указано, что оно не является окончательным до рассмотрения своевременно поданного ходатайства о пересмотре.',
          why:
            'Сообщайте страховщику об ущербе от урагана или шторма как можно скорее и сохраняйте фотографии с датой и подтверждение того, когда вы о нём сообщили. См. [сроки урегулирования страхового случая после урагана во Флориде](/ru/blog/hurricane-claim-timeline-florida) и [чек-лист по страховому случаю после урагана](/ru/blog/hurricane-claim-checklist-florida).',
          sources: LATE_NOTICE,
        },
        {
          headline: 'Для повторной подачи иска по страхованию жилья нужно новое предварительное уведомление, а иск без него суд должен отклонить, а не приостановить',
          summary:
            '**23 декабря 2026 года** Четвёртый окружной апелляционный суд Флориды рассмотрел спор по страхованию жилья в округе Палм-Бич (№ 4D2026-2439). Владельцы дома сначала подали иск к своему страховщику, направив предварительное уведомление, которого требует раздел 627.70152 Свода законов Флориды, затем добровольно отказались от этого иска и подали второй иск по тому же страховому случаю, не направив новое предварительное уведомление. Опираясь на своё решение по делу Moreno от мая 2026 года, согласно которому требование об уведомлении относится к каждому иску, а не к каждому страховому случаю, апелляционный суд указал, что суд первой инстанции должен был отклонить второй иск без ущерба для права подать его снова, а не приостанавливать его, пока владельцы направляли новое уведомление. Суд пояснил, что уведомление должно дать страховщику возможность оценить и урегулировать страховой случай до начала судебного разбирательства, и после подачи иска эту возможность уже не вернуть; решение не является окончательным до рассмотрения своевременно поданного ходатайства о пересмотре.',
          why:
            'Если вы думаете о судебном иске из-за отклонённого или недоплаченного страхового случая по жилью или о повторной подаче иска, от которого вы отказались, правила предварительного уведомления могут решить, будет ли дело рассматриваться, поэтому обратитесь к квалифицированному юристу; это не юридическая консультация. См. [сроки урегулирования страхового случая после урагана во Флориде](/ru/blog/hurricane-claim-timeline-florida).',
          sources: PRESUIT_REFILE,
        },
        {
          headline: 'Апелляционный суд возобновил иск об ущербе от урагана «Ирма», отклонённый из-за отсутствия предварительного уведомления, применив решение Верховного суда Флориды о старых полисах',
          summary:
            '**23 декабря 2026 года** Третий окружной апелляционный суд Флориды отменил постановление суда округа Майами-Дейд, которым был отклонён иск владельцев дома Мануэля и Аиды Ластра (Manuel и Aida Lastra) о предполагаемом ущербе их дому от урагана «Ирма» (№ 3D25-0257). Иск был отклонён из-за несоблюдения положений о предварительном уведомлении раздела 627.70152(3)(a), и в апреле 2026 года апелляционный суд оставил это решение в силе. После того как 22 октября 2026 года Верховный суд Флориды по спору между страховщиком жилья и его страхователем (Hughes) постановил, что эти положения о предварительном уведомлении не применяются задним числом к полисам, выданным до вступления закона в силу, апелляционный суд отменил своё прежнее решение, отменил отклонение иска и вернул дело для дальнейшего рассмотрения. В решении указано, что оно не является окончательным до рассмотрения своевременно поданного ходатайства о пересмотре.',
          why:
            'Владельцам жилья с неурегулированными страховыми случаями по полисам, выданным до 1 июля 2021 года, когда вступил в силу закон о предварительном уведомлении, стоит уточнить у юриста, касается ли эта линия решений их дела; это не юридическая консультация. См. [сроки урегулирования страхового случая после урагана во Флориде](/ru/blog/hurricane-claim-timeline-florida) и [Citizens Property Insurance и местный агент](/ru/blog/citizens-property-insurance-local-agent).',
          sources: PRESUIT_OLDER,
        },
        {
          headline: 'Подписание заявления на автострахование без прочтения не помешало аннулировать полис из-за существенных недостоверных сведений',
          summary:
            '**23 декабря 2026 года** Третий окружной апелляционный суд Флориды оставил в силе решение суда округа Майами-Дейд в порядке суммарного производства в пользу автостраховщика по его иску о страховом покрытии против водителя Кервина Пьера (Kervin Pierre, № 3D25-1899). Все стороны согласились, что заявление водителя на страхование содержало существенные недостоверные сведения, а согласно разделу 627.409(1)(a) Свода законов Флориды страховщик вправе аннулировать полис, если в заявлении есть существенные недостоверные сведения. Водитель утверждал, что не должен быть связан заявлением, потому что подписал его не читая, но суд отметил, что право Флориды относится к такому доводу с большим скепсисом, и пришёл к выводу, что водитель не доказал наличия тех узких обстоятельств, которые могли бы его оправдать. В решении указано, что оно не является окончательным до рассмотрения своевременно поданного ходатайства о пересмотре.',
          why:
            'Прочитайте заявление на автострахование перед подписанием и проверьте, что все ответы, включая сведения о водителях, автомобилях и адресе, верны. См. [минимальные требования к автострахованию во Флориде](/ru/blog/florida-minimum-car-insurance-requirements) и [автострахование в округе Майами-Дейд](/ru/car-insurance-miami-dade-county-fl).',
          sources: APPLICATION,
        },
      ],
      extra: [
        {
          type: 'callout',
          title: 'Даты, которые стоит запомнить',
          text: '**Понедельник, 28 декабря:** Национальная метеослужба в Майами (6:48 утра EST) ожидает преимущественно солнечную и сухую погоду после прохождения холодного фронта, максимумы около 20–22 °C, предупреждение для малых судов в акватории Атлантики до 10:00 EST и умеренный риск отбойных течений на всех пляжах Южной Флориды. **Вторник, 29 декабря:** ещё один прохладный день; во вторник утром на юго-востоке Флориды около 10–12 °C. **До выходных:** в основном спокойная, сезонно прохладная и сухая погода до Нового года. **31 декабря:** вступает в силу Строительный кодекс Флориды 2026 года (девятая редакция). **31 декабря — 1 января:** офисы Citizens закрыты (заявления о страховых случаях — через myPolicy или круглосуточную линию). **1 января 2027 года:** начинает действовать требование Citizens о страховании от наводнения для полисов с ветровым покрытием. **4 января:** A1A в районе Норт-Бич в Голливуде закрывают для сквозного движения. **19 марта 2027 года:** заканчивается текущая авторизация NFIP.',
        },
      ],
      extraSources: [NWS_AFD],
    },
  },
};
