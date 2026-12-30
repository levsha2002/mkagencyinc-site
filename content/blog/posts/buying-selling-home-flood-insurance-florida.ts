import type { BlogPost, PostTranslation } from '../types';

// New article 2026-12-30 (ET). Calendar exhausted; new uncovered topic.
// Facts checked 2026-12-30 against official sources (notes in /workspace/articles/buying-selling-home-flood-insurance-florida_sources.md).
const S = {
  s689302: "https://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=0600-0699/0689/Sections/0689.302.html",
  dwelling: "https://www.govinfo.gov/content/pkg/CFR-2025-title44-vol1/xml/CFR-2025-title44-vol1-part61.xml",
  agentsFaq: "https://agents.floodsmart.gov/articles/answers-some-your-clients-most-frequently-asked-questions",
  assistance: "https://www.fema.gov/fact-sheet/flood-insurance-and-fema-assistance",
  afterDisaster: "https://www.fema.gov/fema-common-faq/purchasing-flood-insurance-policy-after-disaster",
  realtor: "https://www.fema.gov/flood-maps/know-your-risk/realtor-lending-insurance",
  s627715: "https://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=0600-0699/0627/Sections/0627.715.html",
  citizens: "https://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=0600-0699/0627/Sections/0627.351.html",
};

const en: PostTranslation = {
  "title": "Buying or Selling a Home in Florida: Flood Disclosure and Transferring Flood Insurance",
  "metaTitle": "Florida Home Sale: Flood Disclosure and Insurance | M&K",
  "description": "Learn what Florida home sellers must disclose about past flooding, when a buyer can take over an NFIP flood policy, and how to arrange coverage for closing.",
  "excerpt": "Florida sellers must tell buyers about certain flood history. Here is how buyers and sellers can handle that disclosure and the home's flood insurance before closing.",
  "ogAlt": "Flat illustration of a Florida house with a palm tree, a key, moving boxes, documents and a blue shield",
  "category": "Flood insurance",
  "body": [
    {
      "type": "p",
      "text": "When a Florida house changes hands, settle two flood questions before closing: what the seller must tell the buyer about past flooding, and how the home will be insured once the buyer takes ownership."
    },
    {
      "type": "h2",
      "text": "What Florida sellers must disclose about flooding"
    },
    {
      "type": "p",
      "text": "Under [section 689.302 of the Florida Statutes](" + S.s689302 + "), a seller of residential real property must complete a flood disclosure and give it to the purchaser **at or before the time the sales contract is executed**. The statute prescribes the form, so this is more than a casual conversation during a showing."
    },
    {
      "type": "p",
      "text": "The form opens by stating that homeowners insurance policies do not cover flood damage and encouraging the buyer to discuss separate flood insurance with an insurance agent. The seller then answers three questions:"
    },
    {
      "type": "ul",
      "items": [
        "Whether the seller knows of any flooding that damaged the property **during the seller's ownership**.",
        "Whether the seller has filed an insurance claim related to flood damage on the property, including a claim with the National Flood Insurance Program (NFIP).",
        "Whether the seller has received assistance for flood damage to the property, including assistance from the Federal Emergency Management Agency (FEMA)."
      ]
    },
    {
      "type": "p",
      "text": "Only the first question is expressly limited to the seller's period of ownership. The law's definition includes overflow of inland or tidal waters, unusual and rapid runoff or surface water from sources such as rivers or drainage ditches, and standing water that remains for a sustained period after rain."
    },
    {
      "type": "p",
      "text": "If you are selling, gather your past flood claim records and any disaster assistance letters before filling out the form. If you are buying and the seller checks yes to any question, ask for details about what was damaged and how it was repaired."
    },
    {
      "type": "h2",
      "text": "Previous disaster aid can affect the next owner"
    },
    {
      "type": "p",
      "text": "FEMA requires flood insurance when certain homeowners in a Special Flood Hazard Area receive federal assistance through its Individuals and Housing Program for flood damage. The requirement is tied to the address, and **it carries over to future owners** when the home is sold ([FEMA: flood insurance and FEMA assistance](" + S.assistance + "))."
    },
    {
      "type": "p",
      "text": "Without the required coverage, future federal assistance for flood damage may be denied. A seller required to keep the building insured after receiving a federal grant or loan must inform the new owner of the need to purchase and maintain flood insurance ([FEMA FAQ after a disaster](" + S.afterDisaster + "))."
    },
    {
      "type": "h2",
      "text": "Can the buyer take over the seller's flood policy?"
    },
    {
      "type": "p",
      "text": "Often, yes. The NFIP dwelling policy says the policyholder **may assign the policy in writing** when transferring title to someone else. There are two exceptions: a policy that insures only personal property, and a policy that insures a building under construction ([NFIP regulations and standard policies, 44 CFR Part 61](" + S.dwelling + "))."
    },
    {
      "type": "p",
      "text": "The NFIP confirms that building coverage can be transferred to the buyer. The seller, however, cannot move an existing NFIP policy to a different home, because the policy is tied to the individual property and its flood risk ([NFIP answers to frequently asked questions](" + S.agentsFaq + ")). Someone selling one Florida home and buying another should therefore plan separately for the next house."
    },
    {
      "type": "p",
      "text": "The written assignment rules above apply to the federal NFIP policy. Florida also allows other residential flood insurance ([s. 627.715](" + S.s627715 + ")). If the seller's policy is not an NFIP policy, ask that insurer what happens when the property is sold."
    },
    {
      "type": "h2",
      "text": "Check the coverage before agreeing to a transfer"
    },
    {
      "type": "p",
      "text": "Ask for a copy of the seller's flood policy declarations page. Look at:"
    },
    {
      "type": "ul",
      "items": [
        "The policy expiration date, so you know when the first renewal will come up.",
        "Whether the policy insures the building, personal belongings, or both.",
        "The coverage limits, deductibles and the mortgage lender listed on the policy."
      ]
    },
    {
      "type": "p",
      "text": "NFIP building and personal property coverage can be purchased separately, so check whether you need to insure your own belongings. Building claim payments also involve any mortgage lender known to the insurer. Give the flood insurer your lender's information during the transfer ([44 CFR Part 61](" + S.dwelling + "))."
    },
    {
      "type": "h2",
      "text": "When a new flood policy starts"
    },
    {
      "type": "p",
      "text": "If you need a new NFIP policy, it generally becomes effective at 12:01 a.m. local time on the **30th calendar day** after the application and payment. One important exception applies to purchases financed with a loan. When the initial flood insurance purchase is connected to making, increasing, extending or renewing a loan, coverage starts at the time of loan closing, provided the written request, application and payment are made at or before closing ([44 CFR 61.11](" + S.dwelling + "))."
    },
    {
      "type": "p",
      "text": "A cash buyer should not rely on that loan-closing exception. Start arranging flood insurance well before the planned closing date, and confirm the effective date in writing."
    },
    {
      "type": "p",
      "text": "However, if a policy starts at a loan closing, it does not pay for a continuation of a flood that existed before coverage became effective ([44 CFR Part 61](" + S.dwelling + "))."
    },
    {
      "type": "h2",
      "text": "Who requires flood insurance at closing?"
    },
    {
      "type": "p",
      "text": "Federally regulated or insured lenders must require flood insurance for buildings in a Special Flood Hazard Area when the loan is federally backed. Lenders are responsible for informing loan applicants about flood insurance requirements ([FEMA guidance for real estate and lending professionals](" + S.realtor + ")). You can look up the address yourself in the [FEMA Flood Map Service Center](https://msc.fema.gov/portal/home), and our guide to [flood zones and elevation certificates](/en/blog/flood-zone-x-elevation-certificate-florida) explains what you may find there."
    },
    {
      "type": "p",
      "text": "A separate requirement applies if the buyer's homeowners insurance will come from Citizens Property Insurance Corporation. Citizens itself does not provide flood insurance ([s. 627.715(6)](" + S.s627715 + ")). For Citizens personal residential policies effective on or after January 1, 2027, the flood insurance requirement extends to all remaining dwelling values, with exceptions for policies without wind coverage and condominium unit owner policies ([s. 627.351(6)(aa)](" + S.citizens + ")). Read more in our article on the [Citizens flood insurance requirement for 2027](/en/blog/citizens-flood-insurance-requirement-2027)."
    },
    {
      "type": "h2",
      "text": "A checklist for buyer and seller"
    },
    {
      "type": "ol",
      "items": [
        "**Seller:** complete the flood disclosure by the time the sales contract is signed, and tell the buyer about any existing flood policy.",
        "**Both parties:** put in writing whether the existing policy will be assigned or the buyer will purchase a new one.",
        "**Buyer:** confirm with your lender, agent and closing agent that flood coverage will be in place when ownership changes.",
        "**Seller:** if the policy is not assigned, arrange cancellation after the sale. The NFIP policy allows cancellation under NFIP rules, and a refund may be available ([44 CFR Part 61](" + S.dwelling + ")).",
        "**Buyer:** keep the disclosure and the assignment or new policy with your closing documents."
      ]
    },
    {
      "type": "p",
      "text": "Do not cancel the existing flood policy early based on an expected closing date. Coordinate any cancellation with the confirmed sale so there is no period when the house is uninsured."
    },
    {
      "type": "h2",
      "text": "Questions to bring to an insurance agent"
    },
    {
      "type": "p",
      "text": "Coverage depends on the specific policy, so talk with a licensed agent before you rely on a transferred or new policy. M&K Agency can review your options for [flood insurance](/en/flood-insurance-homestead-fl) alongside your [homeowners insurance](/en/homeowners-insurance-florida-city). [Request a quote](/en/quote) or call [(305) 859-3953](tel:+13058593953). Our office is at 33550 S Dixie Hwy Ste 102, Florida City, FL 33034, open Monday through Friday, 9 a.m. to 6 p.m., and Saturday by appointment."
    }
  ],
  "faq": [
    {
      "q": "When must a Florida seller give the buyer a flood disclosure?",
      "a": "At or before the time the sales contract is executed, according to section 689.302, Florida Statutes. The seller of residential real property must complete the form set out in that statute."
    },
    {
      "q": "Can I move my NFIP flood insurance to my next house?",
      "a": "No. An NFIP flood policy is tied to the specific property. The building policy can generally be assigned in writing to the buyer of that property, but the seller needs coverage arranged for the next home."
    },
    {
      "q": "Does a cash buyer wait 30 days for flood insurance?",
      "a": "Generally, yes, for a new NFIP policy. The exception that starts coverage at loan closing applies to an initial purchase connected with a loan. Other limited NFIP exceptions exist, so ask your agent to confirm the start date."
    }
  ],
  "sources": [
    {
      "label": "Florida Statutes, s. 689.302 (2026): disclosure of flood risks to prospective purchaser",
      "url": S.s689302
    },
    {
      "label": "GovInfo: 44 CFR Part 61 (annual edition), NFIP effective dates and Standard Flood Insurance Policy",
      "url": S.dwelling
    },
    {
      "label": "NFIP FloodSmart (March 2024): answers to frequently asked questions",
      "url": S.agentsFaq
    },
    {
      "label": "FEMA: Flood Insurance and FEMA Assistance",
      "url": S.assistance
    },
    {
      "label": "FEMA FAQ: purchasing a flood insurance policy after a disaster",
      "url": S.afterDisaster
    },
    {
      "label": "FEMA: understanding flood risk for real estate, lending or insurance professionals",
      "url": S.realtor
    },
    {
      "label": "Florida Statutes, s. 627.715 (2026): flood insurance",
      "url": S.s627715
    },
    {
      "label": "Florida Statutes, s. 627.351 (2026): Citizens Property Insurance Corporation",
      "url": S.citizens
    }
  ]
};

const es: PostTranslation = {
  "title": "Comprar o vender una casa en Florida: declaración de inundaciones y transferencia del seguro",
  "metaTitle": "Compra de casa en Florida y seguro de inundación | M&K",
  "description": "Conozca qué debe declarar el vendedor de una casa en Florida sobre inundaciones anteriores y cuándo el comprador puede asumir la póliza del NFIP.",
  "excerpt": "En Florida, quien vende una vivienda debe informar ciertos antecedentes de inundaciones. Así pueden preparar esa declaración y el seguro antes del cierre.",
  "ogAlt": "Ilustración de una casa en Florida con una palmera, una llave, cajas de mudanza, documentos y un escudo azul",
  "category": "Seguro de inundación",
  "body": [
    {
      "type": "p",
      "text": "Cuando una casa cambia de dueño en Florida, conviene resolver dos cuestiones antes del cierre: qué debe informar el vendedor sobre inundaciones anteriores y cómo estará asegurada la vivienda cuando el comprador adquiera la propiedad. A veces, el comprador puede asumir la póliza del vendedor."
    },
    {
      "type": "h2",
      "text": "Qué debe declarar el vendedor sobre inundaciones"
    },
    {
      "type": "p",
      "text": "Según la [sección 689.302 de los Estatutos de Florida](" + S.s689302 + "), quien vende una propiedad residencial debe completar el formulario legal de declaración sobre inundaciones y entregarlo al comprador **al firmar el contrato de compraventa o antes**."
    },
    {
      "type": "p",
      "text": "El formulario aclara que el seguro de propietarios de vivienda no cubre daños por inundación y recomienda hablar con un agente sobre una póliza de inundación aparte. Luego, el vendedor responde tres preguntas:"
    },
    {
      "type": "ul",
      "items": [
        "Si conoce alguna inundación que dañara la propiedad **mientras él era el dueño**.",
        "Si presentó alguna reclamación al seguro por daños de inundación en la propiedad, incluido el Programa Nacional de Seguro contra Inundaciones (NFIP).",
        "Si recibió asistencia por esos daños, incluida la de la Agencia Federal para el Manejo de Emergencias (FEMA)."
      ]
    },
    {
      "type": "p",
      "text": "Solo la primera pregunta se limita expresamente al período de propiedad del vendedor. La ley incluye el desbordamiento de aguas interiores o de mareas, la acumulación inusual y rápida de aguas provenientes de fuentes como ríos o zanjas de drenaje, y el agua de lluvia estancada durante períodos prolongados."
    },
    {
      "type": "p",
      "text": "Antes de llenar el formulario, el vendedor debe revisar sus registros de reclamaciones y cartas de asistencia por desastres. Si alguna respuesta es afirmativa, el comprador puede pedir detalles sobre los daños y las reparaciones."
    },
    {
      "type": "h2",
      "text": "La ayuda federal recibida anteriormente puede afectar al nuevo dueño"
    },
    {
      "type": "p",
      "text": "FEMA exige un seguro de inundación cuando ciertos propietarios en un Área Especial de Riesgo de Inundación reciben ayuda federal por inundaciones mediante su Programa de Individuos y Hogares. Este requisito está vinculado a la dirección y **pasa a los futuros propietarios** ([FEMA: seguro de inundación y asistencia](" + S.assistance + "))."
    },
    {
      "type": "p",
      "text": "Sin esa cobertura, se podría negar la asistencia federal para futuras inundaciones. El vendedor obligado a asegurar el edificio tras recibir una subvención o un préstamo federal debe informar al nuevo propietario de la necesidad de comprar y mantener el seguro ([preguntas frecuentes de FEMA](" + S.afterDisaster + "))."
    },
    {
      "type": "h2",
      "text": "¿Puede el comprador asumir el seguro de inundación del vendedor?"
    },
    {
      "type": "p",
      "text": "En muchos casos, sí. La póliza de vivienda del NFIP permite al asegurado **ceder la póliza por escrito** cuando transfiere el título de propiedad a otra persona. Hay dos excepciones: una póliza que asegura solamente bienes personales y una que asegura un edificio en construcción ([reglamentos y pólizas estándar del NFIP, 44 CFR, parte 61](" + S.dwelling + "))."
    },
    {
      "type": "p",
      "text": "Así, el NFIP permite transferir la cobertura del edificio al comprador. El vendedor, en cambio, no puede llevar su póliza a otra casa, porque está vinculada a una propiedad específica y a su riesgo de inundación ([respuesta del NFIP](" + S.agentsFaq + ")). Tendrá que organizar por separado el seguro de su próxima vivienda."
    },
    {
      "type": "p",
      "text": "Estas reglas corresponden a la póliza federal del NFIP. Florida también permite otros seguros residenciales contra inundaciones ([s. 627.715](" + S.s627715 + ")). Si la póliza del vendedor no es del NFIP, pregunte a su aseguradora qué sucede al vender la propiedad."
    },
    {
      "type": "h2",
      "text": "Revise la cobertura antes de aceptar la transferencia"
    },
    {
      "type": "p",
      "text": "Pida una copia de la página de declaraciones de la póliza de inundación del vendedor y fíjese en lo siguiente:"
    },
    {
      "type": "ul",
      "items": [
        "La fecha de vencimiento.",
        "Si asegura el edificio, las pertenencias personales o ambos.",
        "Los límites, los deducibles y el prestamista hipotecario indicado."
      ]
    },
    {
      "type": "p",
      "text": "En el NFIP, el edificio y los bienes personales pueden asegurarse por separado; compruebe si necesita cubrir sus propias pertenencias. Los pagos por daños al edificio también involucran a cualquier prestamista hipotecario conocido por la aseguradora, así que proporcione los datos del suyo durante la transferencia ([44 CFR, parte 61](" + S.dwelling + "))."
    },
    {
      "type": "h2",
      "text": "Cuándo empieza una póliza de inundación nueva"
    },
    {
      "type": "p",
      "text": "Una póliza nueva del NFIP suele entrar en vigor a las 12:01 a. m., hora local, del **trigésimo día calendario** después de la solicitud y el pago. Como excepción, si la compra inicial está relacionada con la concesión, el aumento, la extensión o la renovación de un préstamo, comienza al cerrarse el préstamo. Para ello, el pedido por escrito, la solicitud de la póliza y el pago deben efectuarse en ese momento o antes ([44 CFR 61.11](" + S.dwelling + "))."
    },
    {
      "type": "p",
      "text": "Quien compra al contado no debe contar con esa excepción. Gestione el seguro con bastante antelación y confirme por escrito la fecha de inicio."
    },
    {
      "type": "p",
      "text": "Además, una póliza que comienza al cerrarse un préstamo no cubre la continuación de una inundación que ya existía antes de su entrada en vigor ([44 CFR, parte 61](" + S.dwelling + "))."
    },
    {
      "type": "h2",
      "text": "¿Quién exige el seguro de inundación al cerrar la compra?"
    },
    {
      "type": "p",
      "text": "Los prestamistas regulados o asegurados por el gobierno federal deben exigir seguro de inundación para edificios en un Área Especial de Riesgo de Inundación con un préstamo de respaldo federal, e informar de ello a los solicitantes ([guía de FEMA](" + S.realtor + ")). Puede consultar la dirección en el [Centro de Servicio de Mapas de Inundación de FEMA](https://msc.fema.gov/portal/home) y en nuestra guía sobre [zonas de inundación y certificados de elevación](/es/blog/flood-zone-x-elevation-certificate-florida)."
    },
    {
      "type": "p",
      "text": "Otra obligación surge si el seguro de vivienda será de Citizens Property Insurance Corporation, que no ofrece seguro de inundación ([s. 627.715(6)](" + S.s627715 + ")). Para pólizas residenciales personales de Citizens vigentes desde el 1 de enero de 2027, el requisito abarca todos los valores restantes de vivienda. Se exceptúan las pólizas sin cobertura de viento y las de propietarios de condominios ([s. 627.351(6)(aa)](" + S.citizens + ")). Consulte nuestro artículo sobre el [requisito de Citizens para 2027](/es/blog/citizens-flood-insurance-requirement-2027)."
    },
    {
      "type": "h2",
      "text": "Lista de pasos para el comprador y el vendedor"
    },
    {
      "type": "ol",
      "items": [
        "**Vendedor:** complete la declaración a más tardar al firmar el contrato e informe sobre cualquier póliza de inundación existente.",
        "**Ambas partes:** acuerden por escrito si se cederá esa póliza o si el comprador adquirirá una nueva.",
        "**Comprador:** confirme con su prestamista, su agente y el encargado del cierre que habrá cobertura cuando cambie la propiedad.",
        "**Vendedor:** si no cede la póliza, solicite su cancelación después de la venta. El NFIP permite cancelarla según sus reglas y podría corresponder un reembolso ([44 CFR, parte 61](" + S.dwelling + ")).",
        "**Comprador:** guarde la declaración y la cesión o la póliza nueva con los documentos del cierre."
      ]
    },
    {
      "type": "p",
      "text": "No cancele antes de tiempo la póliza existente basándose en una fecha de cierre prevista. Coordine la cancelación con la venta ya confirmada para que la casa no quede sin seguro en ningún momento."
    },
    {
      "type": "h2",
      "text": "Consulte con un agente de seguros"
    },
    {
      "type": "p",
      "text": "La cobertura depende de cada póliza: hable con un agente con licencia antes de confiar en una póliza transferida o nueva. M&K Agency puede revisar sus opciones de [seguro de inundación](/es/flood-insurance-homestead-fl) y [seguro de vivienda](/es/homeowners-insurance-florida-city). [Solicite una cotización](/es/quote) o llame al [(305) 859-3953](tel:+13058593953). Estamos en 33550 S Dixie Hwy Ste 102, Florida City, FL 33034. Atendemos de lunes a viernes, de 9 a. m. a 6 p. m., y los sábados con cita previa."
    }
  ],
  "faq": [
    {
      "q": "¿Cuándo debe entregar el vendedor la declaración de inundaciones en Florida?",
      "a": "En el momento de firmar el contrato de compraventa o antes, según la sección 689.302 de los Estatutos de Florida. Quien vende una propiedad residencial debe completar el formulario que establece esa ley."
    },
    {
      "q": "¿Puedo trasladar mi seguro de inundación del NFIP a mi próxima casa?",
      "a": "No. La póliza del NFIP está vinculada a una propiedad específica. Por lo general, la póliza del edificio se puede ceder por escrito al comprador de esa propiedad, pero el vendedor necesita contratar cobertura para su próxima casa."
    },
    {
      "q": "¿Un comprador que paga al contado debe esperar 30 días para el seguro de inundación?",
      "a": "Por lo general, sí, si se trata de una póliza nueva del NFIP. La excepción que permite iniciar la cobertura en el cierre de un préstamo se aplica a una compra inicial relacionada con ese préstamo. Existen otras excepciones limitadas; pida a su agente que le confirme la fecha de inicio."
    }
  ],
  "sources": [
    {
      "label": "Estatutos de Florida, s. 689.302 (2026): declaración de riesgos de inundación al comprador (en inglés)",
      "url": S.s689302
    },
    {
      "label": "GovInfo: 44 CFR, parte 61 (edición anual), inicio de vigencia y póliza estándar del NFIP (en inglés)",
      "url": S.dwelling
    },
    {
      "label": "NFIP FloodSmart (marzo de 2024): respuestas a preguntas frecuentes (en inglés)",
      "url": S.agentsFaq
    },
    {
      "label": "FEMA: seguro de inundación y asistencia de FEMA (en inglés)",
      "url": S.assistance
    },
    {
      "label": "FEMA: comprar seguro de inundación después de un desastre (en inglés)",
      "url": S.afterDisaster
    },
    {
      "label": "FEMA: riesgo de inundación para profesionales de bienes raíces, préstamos y seguros (en inglés)",
      "url": S.realtor
    },
    {
      "label": "Estatutos de Florida, s. 627.715 (2026): seguro de inundación (en inglés)",
      "url": S.s627715
    },
    {
      "label": "Estatutos de Florida, s. 627.351 (2026): Citizens Property Insurance Corporation (en inglés)",
      "url": S.citizens
    }
  ]
};

const ru: PostTranslation = {
  "title": "Покупка или продажа дома во Флориде: сведения о затоплениях и передача страховки от наводнения",
  "metaTitle": "Покупка дома во Флориде и страховка от наводнения | M&K",
  "description": "Что продавец дома во Флориде обязан сообщить о прошлых затоплениях, когда покупатель может принять полис NFIP и как оформить страховку к сделке.",
  "excerpt": "Во Флориде продавец жилья обязан сообщить покупателю о предыдущих затоплениях. Разбираемся, как подготовить эти сведения и оформить страховку до закрытия сделки.",
  "ogAlt": "Иллюстрация: дом во Флориде, пальма, ключ, коробки для переезда, документы и синий щит",
  "category": "Страхование от наводнения",
  "body": [
    {
      "type": "p",
      "text": "Когда дом во Флориде меняет владельца, до закрытия сделки нужно решить два вопроса: что продавец должен рассказать покупателю о предыдущих затоплениях и как дом будет застрахован от наводнения с момента перехода права собственности. Иногда покупатель может принять действующий полис продавца. В других случаях нужен новый полис, и тогда важны сроки."
    },
    {
      "type": "h2",
      "text": "Что продавец во Флориде обязан сообщить о затоплениях"
    },
    {
      "type": "p",
      "text": "Согласно [статье 689.302 Свода законов Флориды](" + S.s689302 + "), продавец жилой недвижимости должен заполнить декларацию о затоплениях и передать её покупателю **в момент заключения договора купли-продажи или раньше**. Форма установлена законом, поэтому устных пояснений во время показа дома недостаточно."
    },
    {
      "type": "p",
      "text": "В начале формы указано, что страховка домовладельца не покрывает ущерб от наводнения, а покупателю рекомендуется обсудить отдельное страхование от наводнения со своим страховым агентом. Затем продавец отвечает на три вопроса:"
    },
    {
      "type": "ul",
      "items": [
        "Известно ли ему о затоплениях, которые повредили недвижимость **за время, пока он был её владельцем**.",
        "Подавал ли он страховые требования в связи с ущербом от затопления этой недвижимости, в том числе в рамках Национальной программы страхования от наводнений (NFIP).",
        "Получал ли он помощь из-за ущерба от затопления этой недвижимости, в том числе от Федерального агентства по управлению в чрезвычайных ситуациях (FEMA)."
      ]
    },
    {
      "type": "p",
      "text": "Только первый вопрос прямо ограничен периодом, когда продавец владел недвижимостью. В вопросах о страховых требованиях и помощи такого ограничения нет. Для целей этой декларации затоплением считается выход из берегов внутренних вод или приливных вод, необычно быстрое скопление дождевых и других поверхностных вод из такого источника, как река, ручей или дренажная канава, а также длительное скопление стоячей воды после дождя."
    },
    {
      "type": "p",
      "text": "Если вы продаёте дом, перед заполнением формы соберите документы о прошлых страховых требованиях по затоплениям и письма о помощи после стихийных бедствий. Если вы покупаете дом и продавец ответил утвердительно хотя бы на один вопрос, попросите подробнее рассказать о повреждениях и выполненном ремонте."
    },
    {
      "type": "h2",
      "text": "Полученная ранее помощь после бедствия может повлиять на нового владельца"
    },
    {
      "type": "p",
      "text": "FEMA требует оформить страховку от наводнения, если определённые владельцы в зоне особого риска наводнения получили федеральную помощь из-за наводнения по программе помощи отдельным лицам и домохозяйствам. Это требование привязано к адресу и **переходит к будущим владельцам** при продаже дома ([FEMA: страхование от наводнения и помощь агентства](" + S.assistance + "))."
    },
    {
      "type": "p",
      "text": "Если обязательной страховки нет, в федеральной помощи при последующем наводнении могут отказать. Продавец, получивший федеральный грант или заём и обязанный страховать здание, также должен сообщить новому владельцу о необходимости приобрести и поддерживать страховку от наводнения ([ответы FEMA на вопросы после бедствия](" + S.afterDisaster + ")). Если в декларации упоминается помощь FEMA, выясните, распространяется ли такая обязанность на этот дом."
    },
    {
      "type": "h2",
      "text": "Может ли покупатель принять полис продавца?"
    },
    {
      "type": "p",
      "text": "Часто да. Полис NFIP для жилых домов разрешает страхователю **письменно передать полис** одновременно с передачей права собственности другому лицу. Есть два исключения: полис, по которому застраховано только личное имущество, и полис на строящееся здание ([правила и стандартные полисы NFIP, 44 CFR, часть 61](" + S.dwelling + "))."
    },
    {
      "type": "p",
      "text": "NFIP подтверждает, что страховку здания можно передать покупателю. Однако продавец не может перенести действующий полис NFIP на другой дом: полис относится к конкретной недвижимости с учётом её риска наводнения ([ответы NFIP на частые вопросы](" + S.agentsFaq + ")). Поэтому, если вы продаёте один дом во Флориде и покупаете другой, страхование нового жилья нужно организовать отдельно."
    },
    {
      "type": "p",
      "text": "Эти правила письменной передачи установлены федеральным полисом NFIP. Закон Флориды также допускает другие виды страхования жилья от наводнения: стандартное, расширенное (preferred), индивидуальное, гибкое и дополнительное ([ст. 627.715](" + S.s627715 + ")). Если у продавца полис не NFIP, спросите его страховую компанию, что произойдёт при продаже недвижимости, и не предполагайте, что действуют те же правила."
    },
    {
      "type": "h2",
      "text": "Проверьте условия до того, как соглашаться на передачу"
    },
    {
      "type": "p",
      "text": "Попросите копию декларационной страницы полиса продавца и обратите внимание на следующее:"
    },
    {
      "type": "ul",
      "items": [
        "Дату окончания полиса, чтобы знать, когда наступит первое продление.",
        "Что застраховано: здание, личное имущество или и то и другое.",
        "Лимиты покрытия, франшизы и указанного в полисе ипотечного кредитора."
      ]
    },
    {
      "type": "p",
      "text": "В NFIP здание и личное имущество можно страховать отдельно. Страховка личного имущества распространяется на вещи страхователя или членов его семьи, находящиеся внутри здания по указанному адресу, а по выбору страхователя — и на вещи гостей. При выплате за повреждение здания учитываются интересы известного страховщику ипотечного кредитора, поэтому при передаче полиса сообщите страховщику данные своего кредитора ([44 CFR, часть 61](" + S.dwelling + "))."
    },
    {
      "type": "h2",
      "text": "Когда начинает действовать новый полис"
    },
    {
      "type": "p",
      "text": "Новый полис NFIP обычно вступает в силу в 00:01 по местному времени на **30-й календарный день** после подачи заявления и оплаты. Важное исключение касается покупки с привлечением кредита. Если первоначальное оформление страховки связано с получением, увеличением, продлением или возобновлением кредита, покрытие начинается в момент закрытия кредитной сделки, при условии что письменный запрос, заявление и оплата поступили к этому моменту или раньше ([44 CFR 61.11](" + S.dwelling + "))."
    },
    {
      "type": "p",
      "text": "Покупателю, который платит без кредита, рассчитывать на это исключение не стоит. Начните оформлять страховку задолго до запланированной сделки и попросите письменно подтвердить дату начала действия."
    },
    {
      "type": "p",
      "text": "Кроме того, если полис начинается при закрытии кредитной сделки, он не покрывает ущерб от продолжения наводнения, которое началось до вступления покрытия в силу ([44 CFR, часть 61](" + S.dwelling + "))."
    },
    {
      "type": "h2",
      "text": "Кто требует страховку от наводнения при покупке дома?"
    },
    {
      "type": "p",
      "text": "Кредиторы, которые регулируются или страхуются федеральным правительством, обязаны требовать страховку от наводнения для зданий в зоне особого риска наводнения, если кредит имеет федеральное обеспечение. Кредитор должен сообщить заявителю о требованиях к такому страхованию ([рекомендации FEMA для специалистов по недвижимости и кредитованию](" + S.realtor + ")). Вы можете самостоятельно найти адрес в [центре карт зон затопления FEMA](https://msc.fema.gov/portal/home). Подробнее об этом — в нашей статье о [зонах затопления и сертификатах высоты](/ru/blog/flood-zone-x-elevation-certificate-florida)."
    },
    {
      "type": "p",
      "text": "Отдельное требование действует, если страховку дома покупатель оформляет в Citizens Property Insurance Corporation. Сама Citizens не страхует от наводнения ([ст. 627.715(6)](" + S.s627715 + ")). Для её полисов личного жилого страхования, вступающих в силу 1 января 2027 года или позже, требование оформить страховку от наводнения распространяется на жильё со всеми оставшимися значениями стоимости. Исключения — полисы без покрытия от ветра и полисы владельцев квартир в кондоминиумах ([ст. 627.351(6)(aa)](" + S.citizens + ")). Подробнее читайте в статье о [требовании Citizens к страхованию от наводнения в 2027 году](/ru/blog/citizens-flood-insurance-requirement-2027)."
    },
    {
      "type": "h2",
      "text": "Памятка для покупателя и продавца"
    },
    {
      "type": "ol",
      "items": [
        "**Продавец:** заполните декларацию о затоплениях не позднее подписания договора купли-продажи и сообщите покупателю, есть ли у дома страховка от наводнения.",
        "**Обе стороны:** решите, будет ли передан действующий полис или покупатель оформит новый, и зафиксируйте договорённость письменно к закрытию сделки.",
        "**Покупатель:** подтвердите у кредитора, своего агента и специалиста, проводящего сделку, что страховка будет действовать в момент перехода права собственности.",
        "**Продавец:** если полис не передаётся, после продажи обратитесь к страховщику или агенту для его отмены. Полис NFIP можно отменить по правилам программы; возможен возврат части уплаченных средств ([44 CFR, часть 61](" + S.dwelling + ")).",
        "**Покупатель:** храните вместе с документами по сделке копии декларации о затоплениях, документа о передаче полиса или нового полиса и обновлённой декларационной страницы."
      ]
    },
    {
      "type": "p",
      "text": "Не отменяйте действующий полис заранее, ориентируясь только на предполагаемую дату сделки. Согласуйте отмену с подтверждённой продажей, чтобы дом не остался без страховки."
    },
    {
      "type": "h2",
      "text": "Обсудите вопросы со страховым агентом"
    },
    {
      "type": "p",
      "text": "Покрытие зависит от конкретного полиса, поэтому поговорите с лицензированным агентом, прежде чем полагаться на переданный или новый полис. В M&K Agency мы поможем рассмотреть варианты [страхования от наводнения](/ru/flood-insurance-homestead-fl) вместе со [страхованием дома](/ru/homeowners-insurance-florida-city). Вы также можете обратиться к [русскоязычному страховому агенту](/ru/russian-speaking-insurance-agent-miami). [Запросите расчёт страховки](/ru/quote) или позвоните по номеру [(305) 859-3953](tel:+13058593953). Наш офис находится по адресу: 33550 S Dixie Hwy Ste 102, Florida City, FL 33034. Мы работаем с понедельника по пятницу с 9:00 до 18:00, в субботу — по предварительной записи."
    }
  ],
  "faq": [
    {
      "q": "Когда продавец во Флориде должен передать покупателю сведения о затоплениях?",
      "a": "В момент заключения договора купли-продажи или раньше, согласно статье 689.302 Свода законов Флориды. Продавец жилой недвижимости должен заполнить форму, установленную этой статьёй."
    },
    {
      "q": "Можно ли перенести страховку от наводнения NFIP на следующий дом?",
      "a": "Нет. Полис NFIP привязан к конкретной недвижимости. Полис на здание обычно можно письменно передать покупателю этого дома, а продавцу нужно оформить страховку для следующего жилья."
    },
    {
      "q": "Нужно ли ждать 30 дней, если дом покупают без кредита?",
      "a": "Как правило, да, если оформляется новый полис NFIP. Исключение, по которому покрытие начинается при закрытии кредитной сделки, относится к первоначальному оформлению страховки в связи с кредитом. У NFIP есть и другие ограниченные исключения, поэтому попросите агента подтвердить дату начала действия."
    }
  ],
  "sources": [
    {
      "label": "Законодательство Флориды, ст. 689.302 (2026): информирование покупателя о риске наводнения (на англ.)",
      "url": S.s689302
    },
    {
      "label": "GovInfo: 44 CFR, часть 61 (годовое издание), начало действия и стандартный полис NFIP (на англ.)",
      "url": S.dwelling
    },
    {
      "label": "NFIP FloodSmart (март 2024): ответы на частые вопросы (на англ.)",
      "url": S.agentsFaq
    },
    {
      "label": "FEMA: страхование от наводнения и помощь FEMA (на англ.)",
      "url": S.assistance
    },
    {
      "label": "FEMA: оформление страховки от наводнения после бедствия (на англ.)",
      "url": S.afterDisaster
    },
    {
      "label": "FEMA: риск наводнения для специалистов по недвижимости, кредитованию и страхованию (на англ.)",
      "url": S.realtor
    },
    {
      "label": "Законодательство Флориды, ст. 627.715 (2026): страхование от наводнения (на англ.)",
      "url": S.s627715
    },
    {
      "label": "Законодательство Флориды, ст. 627.351 (2026): Citizens Property Insurance Corporation (на англ.)",
      "url": S.citizens
    }
  ]
};

export const post: BlogPost = {
  slug: 'buying-selling-home-flood-insurance-florida',
  datePublished: '2026-12-30',
  translations: { en, es, ru },
};
