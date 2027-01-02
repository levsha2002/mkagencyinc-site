import type { BlogPost, PostTranslation } from '../types';

// New article 2027-01-02 (ET). Calendar exhausted; new uncovered topic.
// Facts checked 2027-01-02 against official sources (notes in /workspace/articles/nfip-increased-cost-of-compliance-florida_sources.md).
const S = {
  fema: "https://www.fema.gov/floodplain-management/financial-help/increased-cost-compliance",
  cfr: "https://www.govinfo.gov/content/pkg/CFR-2025-title44-vol1/xml/CFR-2025-title44-vol1-part61.xml",
  faq: "https://www.fema.gov/faq/increased-cost-compliance-icc",
  sd: "https://www.fema.gov/fact-sheet/substantial-damage-determinations",
  checklist: "https://www.fema.gov/sites/default/files/2020-11/fema_icc_policyholders_processing_checklist.pdf",
};

const en: PostTranslation = {
  "title": "Does Flood Insurance Pay to Raise a House in Florida After a Flood?",
  "metaTitle": "NFIP Increased Cost of Compliance in Florida | M&K Agency",
  "description": "Learn when NFIP Increased Cost of Compliance coverage helps pay to elevate, relocate or demolish a flooded Florida building, and how to file a claim.",
  "excerpt": "After a serious flood, your local government may require you to raise or rebuild your home. Here's how NFIP Increased Cost of Compliance coverage works and what documents you'll need.",
  "ogAlt": "Illustration of a Florida house raised on supports above floodwater, with a palm tree and a permit document",
  "category": "Flood insurance",
  "body": [
    {
      "type": "p",
      "text": "After a flood, your city or county may require you to raise your building or take other steps to reduce future flood damage before you rebuild. If you have building coverage through the National Flood Insurance Program (NFIP), **Increased Cost of Compliance (ICC)** coverage can help pay for that work."
    },
    {
      "type": "h2",
      "text": "What Increased Cost of Compliance coverage is"
    },
    {
      "type": "p",
      "text": "ICC is part of the NFIP Standard Flood Insurance Policy, where it appears as **Coverage D**. It pays up to **$30,000** toward the added cost of bringing a flood-damaged building into line with state or local floodplain rules. According to [FEMA](" + S.fema + "), it mainly helps policyholders in high-risk flood areas, also called special flood hazard areas."
    },
    {
      "type": "p",
      "text": "This benefit only applies to policies that include **building coverage (Coverage A)**. If you insured only your belongings under a contents-only policy, ICC doesn't apply. Look at your declarations page to see which coverage you bought. See our guides to [flood insurance in South Miami-Dade](/en/flood-insurance-homestead-fl) and [water backup versus flood insurance](/en/blog/water-backup-vs-flood-insurance-florida)."
    },
    {
      "type": "p",
      "text": "The ICC payment comes on top of the building coverage amount you selected, and there's no separate deductible for an ICC claim. The two payments together still can't exceed the maximum the federal program allows: **$250,000 for a residential building** and $500,000 for a non-residential building."
    },
    {
      "type": "h2",
      "text": "When a flooded building qualifies"
    },
    {
      "type": "p",
      "text": "You don't make this decision yourself, and neither does FEMA. A local building official or floodplain manager determines whether your building is substantially or repetitively damaged. FEMA says this determination is made when you apply for a building permit to start repairs."
    },
    {
      "type": "p",
      "text": "**Substantial damage** means the cost of repairing the flood damage is 50 percent or more of the building's market value before the flood. Only the building counts; the value of the land is left out."
    },
    {
      "type": "p",
      "text": "For example, if a house was worth $200,000 before the flood and repairing the flood damage will cost $110,000, the local official could declare it substantially damaged."
    },
    {
      "type": "p",
      "text": "**Repetitive damage** can also qualify a building. It's an option only if the state or community enforces an applicable rule for repeated losses. The building must have been damaged by flood twice within 10 years, and the average repair cost must be at least 25 percent of the building's market value at the time of each flood. The NFIP must also have paid the earlier qualifying claim."
    },
    {
      "type": "p",
      "text": "Keep in mind that a local government can declare a building substantially damaged regardless of what caused the damage, such as a fire or wind. ICC, however, pays only when the damage was caused by a flood."
    },
    {
      "type": "h2",
      "text": "Four kinds of work ICC can pay for"
    },
    {
      "type": "p",
      "text": "Once your building is declared eligible, talk with your local floodplain administrator before choosing a plan. You can use one of these options or combine them:"
    },
    {
      "type": "ul",
      "items": [
        "**Elevation:** raising the building to or above the flood elevation your community has adopted.",
        "**Relocation:** moving the building out of harm's way.",
        "**Demolition:** tearing down the flood-damaged building. Eligible demolition costs include clearing the building debris and disconnecting utilities when that's needed to clear the site.",
        "**Floodproofing:** making the building resistant to water. This is mostly an option for non-residential buildings, although the policy allows it for some residential buildings with basements that meet FEMA standards."
      ]
    },
    {
      "type": "p",
      "text": "If your community requires buildings to sit higher than the base flood elevation, a rule known as a freeboard requirement, ICC can pay for that extra elevation too."
    },
    {
      "type": "h2",
      "text": "What ICC doesn't pay for"
    },
    {
      "type": "p",
      "text": "The standard policy lists several exclusions. Among other things, ICC doesn't pay for:"
    },
    {
      "type": "ul",
      "items": [
        "Plumbing, electrical or other code upgrades that aren't specifically related to floodplain rules.",
        "Work needed to bring additions or improvements made after the loss into compliance.",
        "Cleaning up pollutants, or a drop in the building's value caused by new requirements.",
        "Compliance work on a garage or carport.",
        "Assessments that a condominium association charges individual unit owners for compliance work on commonly owned buildings.",
        "Buildings insured under an NFIP Group Flood Insurance Policy."
      ]
    },
    {
      "type": "p",
      "text": "Also, the work must be done as soon as reasonably possible after the loss, and **no later than two years** afterward."
    },
    {
      "type": "h2",
      "text": "How to file an ICC claim"
    },
    {
      "type": "p",
      "text": "The ICC claim is handled separately from your claim for the direct flood damage. File your direct flood claim promptly and keep meeting its deadlines; see our [hurricane claim checklist](/en/blog/hurricane-claim-checklist-florida)."
    },
    {
      "type": "ol",
      "items": [
        "**Get the local decision in writing.** Ask your local building official for a letter stating whether the building is substantially or repetitively damaged.",
        "**Send the letter to your flood insurer.** You can contact the insurer or the agent who wrote your policy. The insurer will assign a claims representative and confirm whether you're eligible.",
        "**Collect a permit, a signed contract and an estimate.** Ask the contractor for an itemized estimate for the elevation, demolition or other mitigation work.",
        "**Ask about an advance if you need one.** The insurer may advance part of the payment after receiving the signed contract, the permit and your signed ICC Proof of Loss. If you receive an advance and the work isn't completed, you have to return it.",
        "**Finish the work and submit proof.** After a final inspection, send the certificate of occupancy or a compliance letter from the local official. FEMA's checklist also lists proof of payment to the contractor."
      ]
    },
    {
      "type": "p",
      "text": "If you raised or moved the building, expect to provide a new **NFIP Elevation Certificate** completed by a licensed land surveyor or registered professional engineer, plus photos of all four sides of the building and of any enclosed area below the lowest elevated floor. Read more about [elevation certificates and flood zones](/en/blog/flood-zone-x-elevation-certificate-florida)."
    },
    {
      "type": "h2",
      "text": "Check your flood coverage before the next storm"
    },
    {
      "type": "p",
      "text": "Pull out your flood policy now and see whether it includes building coverage, and how much. If your flood policy isn't an NFIP policy, ask your agent what, if anything, it pays toward required rebuilding work. If you're buying or selling a house, see our guide to [flood insurance when a Florida home changes hands](/en/blog/buying-selling-home-flood-insurance-florida)."
    },
    {
      "type": "p",
      "text": "Coverage depends on your policy, so review it with a licensed agent. To look over your flood coverage or your [Florida home insurance](/en/homeowners-insurance-florida-city), [request a quote](/en/quote) or call M&K Agency at [(305) 859-3953](tel:+13058593953). We're at 33550 S Dixie Hwy Ste 102, Florida City, open Monday through Friday from 9 AM to 6 PM, and on Saturday by appointment."
    }
  ],
  "faq": [
    {
      "q": "Can I use ICC to raise my house before any flood happens?",
      "a": "No. FEMA says ICC claims are paid only for flood-damaged homes and businesses, and only after the community determines that the building was substantially or repetitively damaged by a flood."
    },
    {
      "q": "Does ICC automatically pay the full $30,000?",
      "a": "No. $30,000 is the maximum. The payment is for eligible costs of complying with floodplain rules, and the combined payment for building damage and ICC can't exceed the federal maximum for the building."
    },
    {
      "q": "Does receiving ICC mean I shouldn't file a regular flood claim?",
      "a": "No. The two claims are separate. The regular claim addresses the physical flood damage, while ICC addresses the added cost of meeting floodplain requirements."
    }
  ],
  "sources": [
    {
      "label": "FEMA: Increased Cost of Compliance Coverage",
      "url": S.fema
    },
    {
      "label": "GovInfo: 44 CFR Part 61 (2025), Standard Flood Insurance Policy, Coverage D",
      "url": S.cfr
    },
    {
      "label": "FEMA FAQ: Increased Cost of Compliance (ICC)",
      "url": S.faq
    },
    {
      "label": "FEMA: Substantial Damage Determinations",
      "url": S.sd
    },
    {
      "label": "FEMA: ICC Policyholder's Processing Checklist",
      "url": S.checklist
    }
  ]
};

const es: PostTranslation = {
  "title": "¿El seguro de inundación paga elevar una casa en Florida después de una inundación?",
  "metaTitle": "Cobertura ICC del NFIP para viviendas en Florida | M&K Agency",
  "description": "Conozca cuándo la cobertura ICC del NFIP ayuda a pagar la elevación, el traslado o la demolición de un edificio inundado en Florida y cómo reclamarla.",
  "excerpt": "Después de una inundación grave, su gobierno local puede exigirle elevar o reconstruir su casa. Así funciona la cobertura ICC del NFIP y estos son los documentos que necesitará.",
  "ogAlt": "Ilustración de una casa de Florida elevada sobre soportes por encima del agua, con una palmera y un permiso",
  "category": "Seguro de inundación",
  "body": [
    {
      "type": "p",
      "text": "Después de una inundación, su ciudad o condado puede exigirle elevar el edificio o tomar otras medidas para reducir futuros daños antes de reconstruir. Si tiene cobertura para el edificio a través del Programa Nacional de Seguro contra Inundaciones (NFIP), la cobertura por **costos adicionales de cumplimiento (Increased Cost of Compliance, ICC)** puede ayudarle a pagar ese trabajo."
    },
    {
      "type": "h2",
      "text": "Qué es la cobertura por costos adicionales de cumplimiento"
    },
    {
      "type": "p",
      "text": "La cobertura ICC forma parte de la póliza estándar del NFIP y aparece como **cobertura D**. Paga hasta **$30,000** por el costo adicional de adaptar un edificio dañado por una inundación a las normas estatales o locales sobre zonas inundables. Según [FEMA](" + S.fema + "), beneficia principalmente a asegurados en áreas de alto riesgo, conocidas como áreas especiales de peligro de inundación."
    },
    {
      "type": "p",
      "text": "Este beneficio solo se aplica a pólizas que incluyen **cobertura para el edificio (cobertura A)**. Si contrató una póliza únicamente para sus pertenencias, no tiene esta cobertura. Revise la página de declaraciones de su póliza. Puede consultar nuestra guía sobre el [seguro de inundación en el sur de Miami-Dade](/es/flood-insurance-homestead-fl) y nuestro artículo sobre las [diferencias entre el seguro de inundación y la cobertura por reflujo de agua](/es/blog/water-backup-vs-flood-insurance-florida)."
    },
    {
      "type": "p",
      "text": "El pago de ICC se suma al monto de cobertura que eligió para el edificio, y esta reclamación no tiene un deducible aparte. Aun así, la suma de ambos pagos no puede superar el máximo del programa federal: **$250,000 para un edificio residencial** y $500,000 para uno no residencial."
    },
    {
      "type": "h2",
      "text": "Cuándo corresponde esta cobertura"
    },
    {
      "type": "p",
      "text": "Ni usted ni FEMA toman esta decisión. Un funcionario local de construcción o el administrador de zonas inundables determina si el edificio sufrió daños sustanciales o repetitivos. FEMA indica que esta determinación se hace cuando usted solicita un permiso de construcción para iniciar las reparaciones."
    },
    {
      "type": "p",
      "text": "Hay **daño sustancial** cuando reparar los daños de la inundación cuesta el 50 % o más del valor de mercado que tenía el edificio antes de la inundación. Solo se cuenta el valor del edificio, sin incluir el terreno."
    },
    {
      "type": "p",
      "text": "Por ejemplo, si la casa valía $200,000 antes de inundarse y reparar los daños costará $110,000, el funcionario local podría declararla sustancialmente dañada."
    },
    {
      "type": "p",
      "text": "El **daño repetitivo** también puede dar derecho a la cobertura, pero solo si el estado o la comunidad aplica una norma sobre pérdidas repetidas. El edificio debe haberse dañado por inundaciones dos veces en un período de 10 años, y el costo promedio de reparación debe ser al menos el 25 % de su valor de mercado en el momento de cada inundación. Además, el NFIP debe haber pagado la reclamación anterior que cumplía esos requisitos."
    },
    {
      "type": "p",
      "text": "Tenga en cuenta que el gobierno local puede declarar un edificio sustancialmente dañado sin importar la causa, como un incendio o el viento. Sin embargo, la cobertura ICC solo paga cuando los daños fueron causados por una inundación."
    },
    {
      "type": "h2",
      "text": "Cuatro tipos de obras que puede cubrir"
    },
    {
      "type": "p",
      "text": "Cuando declaren elegible su edificio, hable con el administrador local de zonas inundables antes de elegir un plan. Puede optar por una de estas medidas o combinarlas:"
    },
    {
      "type": "ul",
      "items": [
        "**Elevación:** elevar el edificio hasta la altura contra inundaciones adoptada por su comunidad o por encima de ella.",
        "**Traslado:** mover el edificio a un lugar más seguro.",
        "**Demolición:** derribar el edificio dañado. También incluye retirar los escombros y desconectar los servicios públicos cuando sea necesario para despejar el terreno.",
        "**Protección contra inundaciones (floodproofing):** acondicionar el edificio para que resista la entrada de agua. Se usa sobre todo en edificios no residenciales, aunque la póliza también la permite en algunos edificios residenciales con sótanos que cumplen las normas de FEMA."
      ]
    },
    {
      "type": "p",
      "text": "Si su comunidad exige construir por encima de la elevación base de inundación, una exigencia conocida como *freeboard*, la cobertura ICC también puede pagar esa elevación adicional."
    },
    {
      "type": "h2",
      "text": "Qué no paga la cobertura ICC"
    },
    {
      "type": "p",
      "text": "Según la póliza estándar, esta cobertura no paga, entre otras cosas:"
    },
    {
      "type": "ul",
      "items": [
        "Mejoras de plomería, electricidad u otras actualizaciones exigidas por códigos que no estén relacionadas específicamente con las normas sobre zonas inundables.",
        "Las obras necesarias para adaptar a esas normas las ampliaciones o mejoras hechas después del siniestro.",
        "La limpieza de contaminantes ni la pérdida de valor del edificio a causa de nuevos requisitos.",
        "Trabajos de cumplimiento en garajes o cocheras.",
        "Las cuotas especiales que una asociación de condominio cobra a los propietarios de unidades por obras de cumplimiento en edificios de propiedad común.",
        "Edificios asegurados mediante una póliza grupal de seguro contra inundaciones del NFIP."
      ]
    },
    {
      "type": "p",
      "text": "Además, las obras deben realizarse lo antes razonablemente posible y **a más tardar dos años después** del siniestro."
    },
    {
      "type": "h2",
      "text": "Cómo presentar una reclamación ICC"
    },
    {
      "type": "p",
      "text": "La reclamación ICC se tramita por separado de la reclamación por los daños directos de la inundación. Presente esta última cuanto antes y respete sus plazos; consulte nuestra [lista de pasos para reclamaciones por huracanes](/es/blog/hurricane-claim-checklist-florida)."
    },
    {
      "type": "ol",
      "items": [
        "**Pida la decisión local por escrito.** Solicite al funcionario local de construcción una carta que indique si el edificio tiene daños sustanciales o repetitivos.",
        "**Envíe la carta a su aseguradora de inundación.** Puede comunicarse con la aseguradora o con el agente que emitió su póliza. La aseguradora asignará un representante de reclamaciones y confirmará si usted cumple los requisitos.",
        "**Reúna el permiso, un contrato firmado y un presupuesto.** Pida al contratista un presupuesto detallado para la elevación, la demolición u otra obra de mitigación.",
        "**Consulte si puede recibir un anticipo.** La aseguradora podría adelantar parte del pago después de recibir el contrato firmado, el permiso y su declaración de pérdida ICC (Proof of Loss) firmada. Si recibe un anticipo y no se termina el trabajo, tendrá que devolverlo.",
        "**Termine las obras y presente las pruebas.** Después de la inspección final, envíe el certificado de ocupación o una carta de cumplimiento del funcionario local. La lista de FEMA también incluye el comprobante de pago al contratista."
      ]
    },
    {
      "type": "p",
      "text": "Si elevó o trasladó el edificio, deberá presentar un nuevo **certificado de elevación del NFIP**, elaborado por un agrimensor con licencia o un ingeniero profesional registrado. También necesitará fotos de los cuatro lados del edificio y de cualquier área cerrada debajo del piso elevado más bajo. Lea más sobre los [certificados de elevación y las zonas de inundación](/es/blog/flood-zone-x-elevation-certificate-florida)."
    },
    {
      "type": "h2",
      "text": "Revise su seguro antes de la próxima tormenta"
    },
    {
      "type": "p",
      "text": "Busque su póliza de inundación y compruebe si incluye cobertura para el edificio y por qué monto. Si su póliza no es del NFIP, pregunte a su agente si cubre las obras de reconstrucción obligatorias y de qué manera. Si va a comprar o vender una casa, consulte nuestra guía sobre el [seguro de inundación al comprar o vender una vivienda en Florida](/es/blog/buying-selling-home-flood-insurance-florida)."
    },
    {
      "type": "p",
      "text": "La cobertura depende de su póliza, así que revísela con un agente de seguros con licencia. Para revisar su seguro de inundación o su [seguro de casa en Florida](/es/homeowners-insurance-florida-city), [solicite una cotización](/es/quote) o llame a M&K Agency al [(305) 859-3953](tel:+13058593953). Estamos en 33550 S Dixie Hwy Ste 102, Florida City. Atendemos de lunes a viernes de 9 a. m. a 6 p. m. y los sábados con cita previa."
    }
  ],
  "faq": [
    {
      "q": "¿Puedo usar la cobertura ICC para elevar mi casa antes de que ocurra una inundación?",
      "a": "No. FEMA indica que estas reclamaciones solo se pagan para casas y negocios dañados por inundaciones, y únicamente después de que la comunidad determine que el edificio sufrió daños sustanciales o repetitivos por una inundación."
    },
    {
      "q": "¿La cobertura ICC paga automáticamente los $30,000 completos?",
      "a": "No. Esa cantidad es el máximo. El pago corresponde a los costos elegibles para cumplir las normas sobre zonas inundables, y la suma de lo pagado por los daños al edificio y por ICC no puede superar el máximo federal."
    },
    {
      "q": "¿La cobertura ICC reemplaza la reclamación normal por inundación?",
      "a": "No. No: son dos reclamaciones distintas. La reclamación normal corresponde a los daños físicos de la inundación, mientras que ICC corresponde al costo adicional de cumplir los requisitos sobre zonas inundables."
    }
  ],
  "sources": [
    {
      "label": "FEMA: cobertura por costos adicionales de cumplimiento (en inglés)",
      "url": S.fema
    },
    {
      "label": "GovInfo: 44 CFR, parte 61 (2025), póliza estándar de inundación, cobertura D (en inglés)",
      "url": S.cfr
    },
    {
      "label": "FEMA: preguntas frecuentes sobre la cobertura ICC (en inglés)",
      "url": S.faq
    },
    {
      "label": "FEMA: determinación de daños sustanciales (en inglés)",
      "url": S.sd
    },
    {
      "label": "FEMA: lista de documentos para la reclamación ICC (en inglés)",
      "url": S.checklist
    }
  ]
};

const ru: PostTranslation = {
  "title": "Оплатит ли страховка от наводнения подъём дома во Флориде после затопления?",
  "metaTitle": "Покрытие ICC по полису NFIP во Флориде | M&K Agency",
  "description": "Когда покрытие ICC по полису NFIP помогает оплатить подъём, перенос или снос затопленного здания во Флориде и как подать заявление на выплату.",
  "excerpt": "После сильного наводнения местные власти могут потребовать поднять или перестроить дом. Рассказываем, как работает покрытие ICC по полису NFIP и какие документы понадобятся.",
  "ogAlt": "Иллюстрация дома во Флориде, поднятого на опорах над водой, рядом пальма и бланк разрешения",
  "category": "Страхование от наводнения",
  "body": [
    {
      "type": "p",
      "text": "После наводнения город или округ может потребовать поднять здание или принять другие меры, чтобы снизить риск будущих затоплений, прежде чем разрешить восстановление. Если само здание застраховано в рамках Национальной программы страхования от наводнений (NFIP), эти работы частично поможет оплатить покрытие дополнительных расходов на приведение здания в соответствие с нормами — **Increased Cost of Compliance (ICC)**."
    },
    {
      "type": "h2",
      "text": "Что покрывает ICC"
    },
    {
      "type": "p",
      "text": "ICC входит в стандартный полис NFIP и обозначено в нём как **Coverage D**. По этому покрытию можно получить до **$30 000** на дополнительные расходы, связанные с выполнением требований штата или местных правил для затопляемых территорий. По данным [FEMA](" + S.fema + "), в первую очередь оно помогает владельцам полисов в зонах повышенного риска наводнения (special flood hazard areas)."
    },
    {
      "type": "p",
      "text": "Это покрытие действует только для полисов, включающих **страхование здания (Coverage A)**. Если вы застраховали только имущество внутри, ICC на такой полис не распространяется. Посмотрите на странице деклараций полиса, что именно вы застраховали. Подробнее — в наших материалах о [страховании от наводнения на юге Майами-Дейд](/ru/flood-insurance-homestead-fl) и о [разнице между страховкой от наводнения и покрытием обратного тока воды](/ru/blog/water-backup-vs-flood-insurance-florida)."
    },
    {
      "type": "p",
      "text": "Выплата по ICC добавляется к выбранной вами сумме страхования здания, и отдельная франшиза по такому заявлению не применяется. При этом обе выплаты вместе не могут превышать федеральный максимум: **$250 000 для жилого здания** и $500 000 для нежилого."
    },
    {
      "type": "h2",
      "text": "В каких случаях положена выплата"
    },
    {
      "type": "p",
      "text": "Решение принимаете не вы и не FEMA. Местный инспектор по строительству или специалист, отвечающий за затопляемые территории, определяет, получил ли дом существенные или повторные повреждения. По информации FEMA, это происходит, когда вы подаёте заявку на разрешение на ремонтные работы."
    },
    {
      "type": "p",
      "text": "**Существенный ущерб** — это ситуация, когда устранение последствий наводнения стоит 50 % или больше рыночной стоимости здания до затопления. Учитывается только стоимость самого здания, без земельного участка."
    },
    {
      "type": "p",
      "text": "Например, если дом до наводнения стоил $200 000, а ремонт обойдётся в $110 000, местные власти могут признать ущерб существенным."
    },
    {
      "type": "p",
      "text": "**Повторные повреждения** тоже могут дать право на выплату, но только если штат или муниципалитет применяет соответствующие правила о повторяющихся убытках. Здание должно пострадать от наводнения дважды за 10 лет, а средняя стоимость ремонта должна составлять не менее 25 % рыночной стоимости здания на момент каждого наводнения. Кроме того, NFIP должен был выплатить возмещение по предыдущему страховому случаю, отвечающему этим условиям."
    },
    {
      "type": "p",
      "text": "Учтите: местные власти могут признать здание существенно повреждённым независимо от причины, например из-за пожара или ветра. Но ICC оплачивает работы только тогда, когда ущерб причинён наводнением."
    },
    {
      "type": "h2",
      "text": "Какие работы можно оплатить"
    },
    {
      "type": "p",
      "text": "Прежде чем выбирать план, посоветуйтесь с местным специалистом по затопляемым территориям. Можно выбрать один из вариантов или объединить несколько:"
    },
    {
      "type": "ul",
      "items": [
        "**Подъём здания** до уровня, установленного местными правилами для защиты от наводнения, или выше.",
        "**Перенос здания** в более безопасное место.",
        "**Снос** повреждённого здания. Сюда входят вывоз строительного мусора и отключение коммуникаций, если это необходимо для расчистки участка.",
        "**Гидроизоляция и защита от воды (floodproofing).** Этот вариант применяется в основном к нежилым зданиям, хотя полис допускает его и для некоторых жилых зданий с подвалами, соответствующими стандартам FEMA."
      ]
    },
    {
      "type": "p",
      "text": "Если местные правила требуют строить выше базового уровня наводнения (такое требование называется freeboard), ICC может оплатить и этот дополнительный подъём."
    },
    {
      "type": "h2",
      "text": "Что ICC не оплачивает"
    },
    {
      "type": "p",
      "text": "В стандартном полисе перечислены исключения. В частности, покрытие не распространяется на:"
    },
    {
      "type": "ul",
      "items": [
        "Модернизацию водопровода, электропроводки и другие работы по приведению в соответствие со строительными нормами, которые напрямую не связаны с правилами для затопляемых территорий.",
        "Приведение в соответствие с нормами пристроек и улучшений, сделанных уже после страхового случая.",
        "Удаление загрязняющих веществ и снижение стоимости здания из-за новых требований.",
        "Работы по приведению в соответствие с нормами гаража или навеса для автомобиля.",
        "Специальные сборы, которые ассоциация кондоминиума взимает с владельцев квартир за такие работы в зданиях общей собственности.",
        "Здания, застрахованные по групповому полису NFIP."
      ]
    },
    {
      "type": "p",
      "text": "Кроме того, работы нужно выполнить так быстро, как это разумно возможно, и **не позднее чем через два года** после страхового случая."
    },
    {
      "type": "h2",
      "text": "Как подать заявление на выплату ICC"
    },
    {
      "type": "p",
      "text": "Заявление по ICC рассматривается отдельно от заявления о возмещении прямого ущерба от наводнения. Подайте основное заявление как можно скорее и соблюдайте его сроки; в этом поможет наш [список действий при страховом случае из-за урагана](/ru/blog/hurricane-claim-checklist-florida)."
    },
    {
      "type": "ol",
      "items": [
        "**Получите письменное решение местных властей.** Попросите у местного строительного инспектора письмо о том, признан ли ущерб зданию существенным или повторным.",
        "**Отправьте письмо в страховую компанию, где застраховано здание от наводнения.** Обратиться можно в саму компанию или к агенту, оформившему полис. Страховая компания назначит специалиста по урегулированию и подтвердит, имеете ли вы право на покрытие.",
        "**Соберите разрешение на строительство, подписанный договор и смету.** Попросите подрядчика составить подробную смету на подъём, снос или другие защитные работы.",
        "**Уточните возможность аванса.** Страховая компания может выплатить часть средств заранее, получив подписанный договор, разрешение и ваше подписанное заявление о размере убытка по ICC (Proof of Loss). Если вы получили аванс, но работы не завершены, деньги придётся вернуть.",
        "**Завершите работы и предоставьте подтверждения.** После итоговой проверки отправьте сертификат на ввод здания в эксплуатацию или письмо местных властей о соблюдении норм. В списке FEMA также указано подтверждение оплаты подрядчику."
      ]
    },
    {
      "type": "p",
      "text": "Если здание подняли или перенесли, понадобится новый **сертификат высотной отметки NFIP (Elevation Certificate)**, составленный лицензированным землемером или зарегистрированным профессиональным инженером. Также нужны фотографии всех четырёх сторон здания и закрытых помещений ниже самого нижнего приподнятого этажа. Подробнее читайте о [сертификатах высотной отметки и зонах затопления](/ru/blog/flood-zone-x-elevation-certificate-florida)."
    },
    {
      "type": "h2",
      "text": "Проверьте полис до следующего шторма"
    },
    {
      "type": "p",
      "text": "Посмотрите, включает ли ваш полис от наводнения страхование самого здания и на какую сумму. Если у вас полис не NFIP, спросите агента, оплачивает ли он обязательные работы при восстановлении. Если вы покупаете или продаёте дом, вам пригодится наша статья о [страховании от наводнения при покупке и продаже дома во Флориде](/ru/blog/buying-selling-home-flood-insurance-florida)."
    },
    {
      "type": "p",
      "text": "Условия зависят от вашего полиса, поэтому обсудите его с лицензированным страховым агентом. Если хотите проверить страховку от наводнения или [страховку дома во Флориде](/ru/homeowners-insurance-florida-city), [запросите расчёт](/ru/quote) или позвоните в M&K Agency по телефону [(305) 859-3953](tel:+13058593953). Вы также можете обратиться к [русскоязычному страховому агенту](/ru/russian-speaking-insurance-agent-miami). Наш офис находится по адресу 33550 S Dixie Hwy Ste 102, Florida City. Мы работаем с понедельника по пятницу с 9:00 до 18:00, в субботу — по предварительной записи."
    }
  ],
  "faq": [
    {
      "q": "Можно ли использовать ICC, чтобы поднять дом ещё до наводнения?",
      "a": "Нет. По данным FEMA, выплаты по ICC производятся только для домов и коммерческих зданий, пострадавших от наводнения, и только после того, как местные власти признают ущерб от наводнения существенным или повторным."
    },
    {
      "q": "Всегда ли по ICC выплачивают все $30 000?",
      "a": "Нет. Это максимальная сумма. Выплата предназначена для покрываемых полисом расходов на выполнение требований для затопляемых территорий, а общая сумма возмещения за повреждение здания и по ICC не может превышать федеральный максимум."
    },
    {
      "q": "Нужно ли подавать обычное заявление об ущербе от наводнения, если я рассчитываю на ICC?",
      "a": "Да. Это два отдельных заявления. Обычное касается физического ущерба от наводнения, а ICC — дополнительных расходов на выполнение требований для затопляемых территорий."
    }
  ],
  "sources": [
    {
      "label": "FEMA: покрытие дополнительных расходов на приведение здания в соответствие с нормами (на английском)",
      "url": S.fema
    },
    {
      "label": "GovInfo: 44 CFR, часть 61 (2025), стандартный полис от наводнения, раздел D (на английском)",
      "url": S.cfr
    },
    {
      "label": "FEMA: вопросы и ответы о покрытии ICC (на английском)",
      "url": S.faq
    },
    {
      "label": "FEMA: определение существенного ущерба (на английском)",
      "url": S.sd
    },
    {
      "label": "FEMA: список документов для заявления по покрытию ICC (на английском)",
      "url": S.checklist
    }
  ]
};

export const post: BlogPost = {
  slug: 'nfip-increased-cost-of-compliance-florida',
  datePublished: '2027-01-02',
  translations: { en, es, ru },
};
