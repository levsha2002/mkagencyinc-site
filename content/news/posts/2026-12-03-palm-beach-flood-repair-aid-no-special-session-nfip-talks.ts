import type { NewsEdition, NewsSource } from '../types';

// Edition for Thursday, Dec. 3, 2026 (ET). Facts checked against linked sources.
// Items also logged in /workspace/articles/news_log.md.

const PBC_FDAP: NewsSource = {
  name: 'Palm Beach County Department of Housing and Economic Development',
  date: '2026-12-01',
  url: 'https://discover.pbc.gov/HED/Lists/News/NewsDispForm.aspx?ID=6',
  title: 'Flood Disaster Assistance Program: Notice of Funding Availability',
};

const CBS12_FDAP: NewsSource = {
  name: 'CBS12 News',
  date: '2026-12-02',
  url: 'https://cbs12.com/news/local/story/some-palm-beach-county-homeowners-can-apply-for-flood-aid-wednesday',
  title: 'Palm Beach County approves $4.5 million in flood relief as applications open Wednesday',
};

const BN9_AMEND3: NewsSource = {
  name: 'Bay News 9 (Spectrum News)',
  date: '2026-12-02',
  url: 'https://baynews9.com/fl/tampa/politics/2026/12/03/gov-desantis-backs-off-push-for-special-session-on-floridas-property-tax-cut',
  title: 'Gov. DeSantis backs off push for special session on Florida’s property tax cut',
};

const POLITICO_PLAYBOOK: NewsSource = {
  name: 'POLITICO Florida Playbook',
  date: '2026-12-03',
  url: 'https://www.politico.com/newsletters/florida-playbook/2026/12/03/giving-peace-a-chance-01190942',
  title: 'Giving peace a chance',
};

const EY_WASHINGTON: NewsSource = {
  name: 'EY Tax News (Washington Council Ernst & Young)',
  date: '2026-12-02',
  url: 'https://taxnews.ey.com/news/2026-2553-what-to-expect-in-washington-december-2',
  title: 'What to expect in Washington (December 2)',
};

const TNND_JOHNSON: NewsSource = {
  name: 'The National News Desk',
  date: '2026-12-01',
  url: 'https://thenationaldesk.com/news/americas-news-now/johnson-says-house-will-work-through-christmas-if-senate-passes-bills-ndaa-government-funding-shutdown-republicans-rrt',
  title: 'Johnson says House will work through Christmas if Senate passes bills',
};

const FEMA_REAUTH: NewsSource = {
  name: 'FEMA',
  date: '2026-09-28',
  url: 'https://www.fema.gov/flood-insurance/rules-legislation/congressional-reauthorization',
  title: 'Congressional Reauthorization for the National Flood Insurance Program',
};

const CRS_LAPSE: NewsSource = {
  name: 'Congressional Research Service',
  date: '2026-09-11',
  url: 'https://www.congress.gov/crs_external_products/IN/HTML/IN10835.web.html',
  title: 'What Happens If the National Flood Insurance Program (NFIP) Lapses? (IN10835)',
};

const NWS_MFL_AFD: NewsSource = {
  name: 'National Weather Service Miami',
  date: '2026-12-03',
  url: 'https://forecast.weather.gov/product.php?site=MFL&issuedby=MFL&product=AFD&format=txt&version=1&glossary=0',
  title: 'Area Forecast Discussion, NWS Miami, 7:47 a.m. EST Thu Dec. 3, 2026',
};

const WFLX_MSFH: NewsSource = {
  name: 'WFLX',
  date: '2026-12-02',
  url: 'https://www.wflx.com/2026/12/02/my-safe-florida-home-applications-reopen-dec-4-with-revamped-online-system/',
  title: 'My Safe Florida Home applications reopen Dec. 4 with revamped online system',
};

const CITIZENS_BOG: NewsSource = {
  name: 'Citizens Property Insurance Corporation (Florida Administrative Register notice)',
  date: '2026-11-06',
  url: 'https://www.citizensfla.com/documents/20702/43093963/FAR+Notice+BOG+12.09.26.pdf/8c71e985-a198-30ed-b674-76576e50b546?t=1794250193983',
  title: 'Notice of Meeting: Citizens Board of Governors & Committee Meetings, Dec. 9, 2026',
};

const PBC = [PBC_FDAP, CBS12_FDAP];
const TAX = [BN9_AMEND3, POLITICO_PLAYBOOK];
const NFIP = [EY_WASHINGTON, TNND_JOHNSON, FEMA_REAUTH, CRS_LAPSE];
const BOX = [NWS_MFL_AFD, WFLX_MSFH, CITIZENS_BOG];

export const edition: NewsEdition = {
  slug: '2026-12-03-palm-beach-flood-repair-aid-no-special-session-nfip-talks',
  datePublished: '2026-12-03',
  translations: {
    en: {
      title:
        'Florida insurance news, Dec. 3, 2026: Palm Beach County opens flood repair aid that can cover deductibles; no special session on the property tax amendment; Congress still negotiating the bill that would keep flood insurance running past Dec. 11',
      metaTitle: 'Insurance News Dec. 3, 2026: Palm Beach Flood Aid, NFIP Talks | M&K',
      description:
        'Palm Beach County flood repair assistance (deductibles and flood premiums included), the governor’s decision on Amendment 3, and the Dec. 11 flood insurance deadline in Congress.',
      ogAlt:
        'A yellow house with a dashed water line next to a red toolbox, a hammer and a document with a green check mark, a columned government building under a calendar page, and a white house under a blue umbrella in the rain next to an hourglass and a palm tree',
      intro:
        'Three updates for South Florida homeowners, drivers and small-business owners this Thursday. Each item is summarized in our own words, with a link to the original source.',
      items: [
        {
          headline:
            'New: Palm Beach County opens a $4.5 million flood assistance program that can help with repairs, insurance deductibles and a year of flood insurance',
          summary:
            'Palm Beach County’s housing department announced **$4.5 million** in state housing funds for households hit by the **Nov. 1–2 flooding**, and county commissioners approved the program on Tuesday, CBS12 reported. Homeowners can get up to **$25,000** for uninsured flood repairs, emergency repairs, **insurance deductibles** and **one year of flood insurance premiums** after the repair; it is a zero-interest deferred loan that requires the home to stay owner-occupied with a homestead exemption for 10 years, and the assessed value can’t exceed **$434,000**. Owners or renters displaced by the flood can get up to **$10,000** in relocation help as a grant, and income limits apply (up to 140% of area median income). Applicants must **file an insurance claim and apply with FEMA first**; the online portal opened Wednesday for seniors, veterans, special-needs households and families with children 5 or younger, and opens to all eligible households on **Saturday, Dec. 5, at 1 p.m.** (help: 561-233-3600).',
          why: 'If your home was damaged in the early-November flooding, file your homeowners, flood or renters claim first and keep the claim number, adjuster report and any denial letter, because the county requires the claim and a FEMA application before it can help. If you had no flood policy, this is a good moment to ask your agent for a flood quote, since a new NFIP policy usually has a 30-day wait. See [homeowners insurance in Palm Beach County](/en/homeowners-insurance-palm-beach-county-fl), [flood insurance](/en/flood-insurance-homestead-fl) and [the storm claim checklist](/en/blog/hurricane-claim-checklist-florida).',
          sources: PBC,
        },
        {
          headline:
            'Update: Gov. DeSantis won’t call a special session on Amendment 3, so the details move to the 2027 session; the larger homestead exemption still starts Jan. 1',
          summary:
            'Speaking at the Capitol on Wednesday, Gov. Ron DeSantis said he will not call lawmakers back for a special session on Amendment 3, leaving the follow-up laws to the regular 60-day session that begins in March, after his term ends Jan. 5, Bay News 9 reported. He said he would have preferred to act in December but added, “I don’t think they’re going to drop the ball,” and outlined a four-point plan that includes temporary grants for local governments, rules for new residents and limits on raising other local taxes and fees. The amendment is self-executing: the homestead exemption on non-school property taxes rises from roughly **$50,000 to $150,000 in 2027** and **$250,000 in 2028**, and the first tax bills reflecting it arrive in **late 2027**. People who were not Florida residents on **Dec. 31, 2026**, get the roughly $50,000 exemption for four years before qualifying for the full amount.',
          why: 'Your insurance coverage doesn’t change with this decision. If your property taxes are paid through mortgage escrow, your escrow statement may change once the new tax bills come out, so review it when your lender sends it. If you bought your home this year, confirm your homestead exemption with the county property appraiser. Questions about your home policy? See [homeowners insurance in Florida City](/en/homeowners-insurance-florida-city) or [get a quote or review](/en/quote).',
          sources: TAX,
        },
        {
          headline:
            'Update: with eight days left, no bill text yet to extend federal funding and the National Flood Insurance Program past Dec. 11',
          summary:
            'Top House and Senate appropriators met on Monday to negotiate what is expected to be a full or partial stopgap funding bill running into **March or April 2027**, but no compromise text had been released as of Wednesday, and Senate Majority Leader John Thune has said text would need to come out by the end of this week or early next week to meet the deadline, according to EY’s Washington briefing. House Speaker Mike Johnson said Tuesday the House would stay in session through Christmas if needed. The NFIP’s current authority, attached to the stopgap law signed Sept. 2, runs through **11:59 p.m. Friday, Dec. 11**; short-term NFIP extensions have ridden on stopgap bills before, but nothing has passed yet. If authority lapses, existing flood policies stay in force until the end of their term and FEMA can still pay valid claims, but it would stop selling and renewing policies.',
          why: 'If you are closing on a home in a flood zone or your NFIP flood policy renews in the next few weeks, try to finish the application and payment before Dec. 11 rather than waiting to see what Congress does. Remember that a new flood policy usually takes effect after a 30-day wait. See [flood insurance](/en/flood-insurance-homestead-fl) and [the Citizens flood insurance requirement](/en/blog/citizens-flood-insurance-requirement-2027).',
          sources: NFIP,
        },
      ],
      extra: [
        {
          type: 'callout',
          title: 'This week',
          text: 'Weather: the National Weather Service in Miami expects patchy morning fog, mainly inland and in Southwest Florida, then scattered showers and a few thunderstorms today mostly north of Alligator Alley, with breezy east winds; it stays mostly dry and warm into the middle of next week. The redesigned My Safe Florida Home applicant portal is set to reopen on **Friday, Dec. 4**, and current applications are being moved to the new system. The Citizens Board of Governors meets **Wednesday, Dec. 9**. NFIP authority runs through **11:59 p.m. Friday, Dec. 11**.',
        },
      ],
      extraSources: BOX,
    },
    es: {
      title:
        'Noticias de seguros en Florida, 3 de diciembre de 2026: Palm Beach abre ayuda para reparar daños por inundación que puede cubrir deducibles; no habrá sesión especial sobre la enmienda de impuestos a la propiedad; el Congreso sigue negociando la ley que mantendría el seguro de inundación después del 11 de diciembre',
      metaTitle: 'Noticias 3 dic. 2026: ayuda en Palm Beach y plazo del NFIP | M&K',
      description:
        'Ayuda de Palm Beach para reparar daños por inundación (incluye deducibles y primas de inundación), la decisión del gobernador sobre la Enmienda 3 y el plazo del 11 de diciembre del seguro de inundación.',
      ogAlt:
        'Una casa amarilla con una línea de agua punteada junto a una caja de herramientas roja, un martillo y un documento con una marca verde, un edificio de gobierno con columnas bajo una hoja de calendario, y una casa blanca bajo un paraguas azul en la lluvia junto a un reloj de arena y una palmera',
      intro:
        'Tres novedades para dueños de casa, conductores y pequeños negocios del sur de Florida este jueves. Cada noticia está resumida con nuestras propias palabras y enlaza a la fuente original.',
      items: [
        {
          headline:
            'Nuevo: el condado de Palm Beach abre un programa de $4.5 millones para daños por inundación que puede ayudar con reparaciones, deducibles y un año de seguro de inundación',
          summary:
            'El departamento de vivienda del condado de Palm Beach anunció **$4.5 millones** en fondos estatales de vivienda para hogares afectados por las **inundaciones del 1 y 2 de noviembre**, y la comisión del condado aprobó el programa el martes, según CBS12. Los propietarios pueden recibir hasta **$25,000** para reparaciones de daños no asegurados, reparaciones urgentes, **deducibles del seguro** y **un año de primas de seguro de inundación** después de la reparación; es un préstamo diferido sin intereses que exige que la vivienda siga ocupada por su dueño y con exención de homestead durante 10 años, y el valor tasado no puede superar **$434,000**. Los dueños o inquilinos desplazados por la inundación pueden recibir hasta **$10,000** para reubicación temporal como subvención, y hay límites de ingresos (hasta el 140% del ingreso medio del área). Primero hay que **presentar el reclamo al seguro y solicitar ayuda a FEMA**; el portal abrió el miércoles para personas mayores, veteranos, hogares con necesidades especiales y familias con niños de 5 años o menos, y se abre para todos los hogares elegibles el **sábado 5 de diciembre a la 1 p.m.** (ayuda: 561-233-3600).',
          why: 'Si su casa sufrió daños en las inundaciones de principios de noviembre, presente primero su reclamo de vivienda, inundación o inquilino y guarde el número de reclamo, el informe del ajustador y cualquier carta de rechazo, porque el condado exige el reclamo y la solicitud a FEMA antes de ayudar. Si no tenía póliza de inundación, es buen momento para cotizar una con su agente, ya que una póliza nueva del NFIP normalmente tiene 30 días de espera. Vea [seguro de vivienda en el condado de Palm Beach](/es/homeowners-insurance-palm-beach-county-fl), [seguro de inundación](/es/flood-insurance-homestead-fl) y [la lista para reclamos por tormenta](/es/blog/hurricane-claim-checklist-florida).',
          sources: PBC,
        },
        {
          headline:
            'Actualización: el gobernador DeSantis no convocará una sesión especial sobre la Enmienda 3, así que los detalles pasan a la sesión de 2027; la exención de homestead más alta empieza igual el 1 de enero',
          summary:
            'En el Capitolio, el miércoles, el gobernador Ron DeSantis dijo que no convocará a los legisladores a una sesión especial sobre la Enmienda 3 y deja las leyes de seguimiento para la sesión ordinaria de 60 días que empieza en marzo, después de que termine su mandato el 5 de enero, según Bay News 9. Dijo que habría preferido actuar en diciembre, pero que confía en que la Legislatura cumplirá, y presentó un plan de cuatro puntos que incluye subvenciones temporales para los gobiernos locales, reglas para nuevos residentes y límites para subir otros impuestos y tarifas locales. La enmienda se aplica por sí sola: la exención de homestead en los impuestos a la propiedad no escolares sube de unos **$50,000 a $150,000 en 2027** y a **$250,000 en 2028**, y las primeras facturas de impuestos que la reflejen llegarán a **finales de 2027**. Quienes no eran residentes de Florida el **31 de diciembre de 2026** recibirán la exención de unos $50,000 durante cuatro años antes de calificar para el monto completo.',
          why: 'Su cobertura de seguro no cambia con esta decisión. Si paga los impuestos de la propiedad a través del escrow de su hipoteca, su estado de escrow puede cambiar cuando salgan las nuevas facturas, así que revíselo cuando su prestamista se lo envíe. Si compró su casa este año, confirme su exención de homestead con el tasador de propiedades del condado. ¿Dudas sobre su póliza de vivienda? Vea [seguro de vivienda en Florida City](/es/homeowners-insurance-florida-city) o [pida una cotización o revisión](/es/quote).',
          sources: TAX,
        },
        {
          headline:
            'Actualización: a ocho días del plazo, todavía no hay texto de la ley para extender el financiamiento federal y el Programa Nacional de Seguro contra Inundaciones después del 11 de diciembre',
          summary:
            'Los principales responsables de presupuesto de la Cámara y el Senado se reunieron el lunes para negociar lo que se espera sea una ley de financiamiento provisional, total o parcial, hasta **marzo o abril de 2027**, pero hasta el miércoles no se había publicado un texto de acuerdo, y el líder de la mayoría del Senado, John Thune, ha dicho que el texto tendría que salir a finales de esta semana o a principios de la próxima para cumplir el plazo, según el informe de Washington de EY. El presidente de la Cámara, Mike Johnson, dijo el martes que la Cámara seguirá sesionando hasta Navidad si hace falta. La autorización actual del NFIP, incluida en la ley provisional firmada el 2 de septiembre, vence a las **11:59 p.m. del viernes 11 de diciembre**; las extensiones cortas del NFIP ya han ido en leyes provisionales antes, pero todavía no se ha aprobado nada. Si la autorización vence, las pólizas de inundación vigentes siguen hasta el final de su plazo y FEMA puede seguir pagando reclamos válidos, pero dejaría de vender y renovar pólizas.',
          why: 'Si va a cerrar la compra de una casa en zona de inundación o su póliza de inundación del NFIP se renueva en las próximas semanas, trate de completar la solicitud y el pago antes del 11 de diciembre en lugar de esperar lo que haga el Congreso. Recuerde que una póliza de inundación nueva normalmente entra en vigor después de 30 días de espera. Vea [seguro de inundación](/es/flood-insurance-homestead-fl) y [el requisito de seguro de inundación de Citizens](/es/blog/citizens-flood-insurance-requirement-2027).',
          sources: NFIP,
        },
      ],
      extra: [
        {
          type: 'callout',
          title: 'Esta semana',
          text: 'Clima: el Servicio Nacional de Meteorología en Miami prevé neblina por la mañana, sobre todo en el interior y el suroeste de Florida, y luego chubascos dispersos y algunas tormentas hoy, principalmente al norte de Alligator Alley, con viento del este; seguirá mayormente seco y cálido hasta mediados de la próxima semana. El portal renovado de My Safe Florida Home está previsto para reabrir el **viernes 4 de diciembre**, y las solicitudes actuales se están pasando al nuevo sistema. La Junta de Gobernadores de Citizens se reúne el **miércoles 9 de diciembre**. La autorización del NFIP vence a las **11:59 p.m. del viernes 11 de diciembre**.',
        },
      ],
      extraSources: BOX,
    },
    ru: {
      title:
        'Страховые новости Флориды, 3 декабря 2026 года: округ Палм-Бич открыл помощь на ремонт после наводнения, в том числе на франшизы; специальной сессии по налоговой поправке не будет; Конгресс всё ещё обсуждает закон, от которого зависит страхование от наводнений после 11 декабря',
      metaTitle: 'Новости 3 дек. 2026: помощь в Палм-Бич и срок NFIP | M&K',
      description:
        'Помощь округа Палм-Бич на ремонт после наводнения (включая франшизы и взносы за страховку от наводнения), решение губернатора по Поправке 3 и срок 11 декабря для страхования от наводнений.',
      ogAlt:
        'Жёлтый дом с пунктирной линией воды рядом с красным ящиком для инструментов, молотком и документом с зелёной галочкой, здание правительства с колоннами под листком календаря и белый дом под синим зонтом под дождём рядом с песочными часами и пальмой',
      intro:
        'Три новости для домовладельцев, водителей и владельцев малого бизнеса в Южной Флориде в этот четверг. Каждая новость пересказана своими словами, со ссылкой на первоисточник.',
      items: [
        {
          headline:
            'Новое: округ Палм-Бич открыл программу на 4,5 млн долларов для пострадавших от наводнения — на ремонт, франшизы и год страховки от наводнения',
          summary:
            'Жилищный департамент округа Палм-Бич объявил о **4,5 млн долларов** из государственных жилищных фондов для семей, пострадавших от **наводнения 1–2 ноября**, а комиссия округа утвердила программу во вторник, сообщает CBS12. Владельцы домов могут получить до **25 000 долларов** на ремонт незастрахованного ущерба, срочный ремонт, **франшизы по страховке** и **годовой взнос за страховку от наводнения** после ремонта; это беспроцентный отсроченный заём, по условиям которого дом 10 лет должен оставаться жильём владельца с освобождением homestead, а оценочная стоимость не может превышать **434 000 долларов**. Владельцы и арендаторы, вынужденные покинуть жильё из-за наводнения, могут получить до **10 000 долларов** на временное переселение в виде гранта; действуют ограничения по доходу (до 140% от медианного дохода района). Сначала нужно **подать страховую претензию и заявку в FEMA**; онлайн-портал открылся в среду для пожилых, ветеранов, семей с особыми потребностями и семей с детьми до 5 лет, а для всех остальных подходящих семей откроется в **субботу, 5 декабря, в 13:00** (помощь: 561-233-3600).',
          why: 'Если ваш дом пострадал от наводнения в начале ноября, сначала подайте претензию по страховке дома, от наводнения или арендатора и сохраните номер претензии, отчёт оценщика и любое письмо об отказе: округ требует претензию и заявку в FEMA до того, как сможет помочь. Если полиса от наводнения у вас не было, сейчас хороший момент рассчитать его с агентом: у нового полиса NFIP обычно 30-дневный период ожидания. Смотрите [страхование дома в округе Палм-Бич](/ru/homeowners-insurance-palm-beach-county-fl), [страхование от наводнения](/ru/flood-insurance-homestead-fl) и [чек-лист для страховой претензии после шторма](/ru/blog/hurricane-claim-checklist-florida).',
          sources: PBC,
        },
        {
          headline:
            'Обновление: губернатор Десантис не созовёт специальную сессию по Поправке 3, детали перенесены на сессию 2027 года; увеличенное освобождение homestead всё равно начнёт действовать 1 января',
          summary:
            'Выступая в Капитолии в среду, губернатор Рон Десантис заявил, что не будет созывать законодателей на специальную сессию по Поправке 3 и оставляет сопутствующие законы для очередной 60-дневной сессии, которая начнётся в марте, уже после окончания его срока 5 января, сообщает Bay News 9. Он сказал, что предпочёл бы решить вопрос в декабре, но уверен, что законодатели справятся, и представил план из четырёх пунктов: временные гранты местным властям, правила для новых жителей и ограничения на повышение других местных налогов и сборов. Поправка действует сама по себе: освобождение homestead по налогу на недвижимость (без школьной части) вырастет примерно с **50 000 до 150 000 долларов в 2027 году** и до **250 000 долларов в 2028 году**, а первые налоговые счета с учётом этого придут **в конце 2027 года**. Те, кто не был жителем Флориды на **31 декабря 2026 года**, четыре года будут получать освобождение примерно в 50 000 долларов, прежде чем получат полную сумму.',
          why: 'Ваше страховое покрытие от этого решения не меняется. Если налог на недвижимость оплачивается через escrow по ипотеке, расчёт escrow может измениться после выхода новых налоговых счетов, поэтому проверьте его, когда банк его пришлёт. Если вы купили дом в этом году, уточните освобождение homestead в офисе оценщика недвижимости округа. Вопросы по полису на дом? Смотрите [страхование дома во Флорида-Сити](/ru/homeowners-insurance-florida-city) или [запросите расчёт или проверку полиса](/ru/quote).',
          sources: TAX,
        },
        {
          headline:
            'Обновление: до срока восемь дней, а текста закона о продлении федерального финансирования и Национальной программы страхования от наводнений после 11 декабря всё ещё нет',
          summary:
            'Руководители бюджетных комитетов Палаты представителей и Сената встретились в понедельник, чтобы обсудить временный закон о финансировании — полный или частичный, предположительно до **марта или апреля 2027 года**, — но к среде согласованный текст так и не был опубликован, а лидер большинства в Сенате Джон Тун говорил, что текст должен появиться к концу этой или в начале следующей недели, чтобы успеть к сроку, говорится в вашингтонском обзоре EY. Спикер Палаты Майк Джонсон во вторник сказал, что Палата при необходимости будет работать вплоть до Рождества. Нынешние полномочия NFIP, включённые во временный закон, подписанный 2 сентября, действуют **до 23:59 в пятницу, 11 декабря**; короткие продления NFIP и раньше включались во временные законы, но пока ничего не принято. Если полномочия истекут, действующие полисы от наводнения сохранятся до конца срока и FEMA сможет оплачивать обоснованные претензии, но продажа и продление полисов прекратятся.',
          why: 'Если вы закрываете сделку по дому в зоне затопления или ваш полис NFIP продлевается в ближайшие недели, постарайтесь оформить заявку и оплату до 11 декабря, а не ждать решения Конгресса. Помните, что новый полис от наводнения обычно начинает действовать после 30-дневного периода ожидания. Смотрите [страхование от наводнения](/ru/flood-insurance-homestead-fl) и [требование Citizens о страховании от наводнения](/ru/blog/citizens-flood-insurance-requirement-2027).',
          sources: NFIP,
        },
      ],
      extra: [
        {
          type: 'callout',
          title: 'На этой неделе',
          text: 'Погода: Национальная метеослужба в Майами ожидает утренний туман, в основном во внутренних районах и на юго-западе Флориды, затем сегодня местами ливни и отдельные грозы, преимущественно к северу от Alligator Alley, при порывистом восточном ветре; до середины следующей недели в основном сухо и тепло. Обновлённый портал My Safe Florida Home должен снова открыться в **пятницу, 4 декабря**; текущие заявки переносятся в новую систему. Совет управляющих Citizens собирается в **среду, 9 декабря**. Полномочия NFIP действуют **до 23:59 в пятницу, 11 декабря**.',
        },
      ],
      extraSources: BOX,
    },
  },
};
