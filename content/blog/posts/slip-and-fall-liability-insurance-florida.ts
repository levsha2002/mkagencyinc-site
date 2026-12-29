import type { BlogPost, PostTranslation } from '../types';

// New article 2026-12-29 (ET). Calendar exhausted; new uncovered topic.
// Facts checked 2026-12-29 against official sources (notes in /workspace/articles/slip-and-fall-liability-insurance-florida_sources.md).
const S = {
  s7680755: "https://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=0700-0799/0768/Sections/0768.0755.html",
  s76881: "https://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=0700-0799/0768/Sections/0768.81.html",
  s95011: "https://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=0000-0099/0095/Sections/0095.11.html",
  s768075: "https://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=0700-0799/0768/Sections/0768.075.html",
  dfsHo: "https://www.myfloridacfo.com/docs-sf/consumer-services-libraries/consumerservices-documents/understanding-coverage/consumer-guides/english---homeowners-insurance-toolkit.pdf",
  dfsBiz: "https://myfloridacfo.com/docs-sf/consumer-services-libraries/consumerservices-documents/understanding-coverage/consumer-guides/small-business-guide.pdf",
  wc: "https://www.myfloridacfo.com/division/wc/employer/coverage-requirements",
  sba: "https://www.sba.gov/business-guide/launch-your-business/get-business-insurance",
  naic: "https://content.naic.org/article/whats-umbrella-policy",
  cdc: "https://www.cdc.gov/steadi/pdf/steadi-brochure-checkforsafety-508.pdf",
};

const en: PostTranslation = {
  "title": "Slip and Fall Accidents in Florida: Homeowners and Business Liability Insurance",
  "metaTitle": "Slip and Fall Accidents in Florida: Insurance Guide | M&K",
  "description": "If a guest or customer slips and falls in Florida, which insurance applies? Learn the state liability rules, coverage differences and steps to take.",
  "excerpt": "A fall at home or in a store can lead to a liability claim. Here is what Florida law says and which parts of your homeowners or business insurance to check.",
  "ogAlt": "Flat illustration of a house entrance with a tiled walkway, a yellow wet floor sign, a palm tree and a blue shield",
  "category": "Liability insurance",
  "body": [
    {
      "type": "p",
      "text": "A neighbor trips over a loose tile on your patio, or a customer slips on a wet floor near your store entrance after a South Florida downpour. Once everyone is safe, the next question is often who is responsible and which insurance applies. A fall does not automatically make a property owner liable, but knowing how Florida law and your policies handle these incidents can help."
    },
    {
      "type": "h2",
      "text": "A guest falls at your home: two homeowners coverages"
    },
    {
      "type": "p",
      "text": "The Florida Department of Financial Services (DFS) uses this exact example to explain **personal liability** coverage: if a neighbor slips and falls in your house and sues you, personal liability coverage would pay that claim as well as legal fees. The coverage applies to bodily injury or property damage to others for which you are legally liable, up to a maximum limit. It covers you and the family members who live with you, but not intentional harm, and each policy has exclusions to review with your agent ([DFS homeowners toolkit](" + S.dfsHo + "))."
    },
    {
      "type": "p",
      "text": "**Medical payments to others** works differently. It pays medical expenses, up to its own limit, for people accidentally injured at your home, regardless of fault. DFS notes that it does not apply to you, anyone living with you, or activities involving an at-home business. On your declarations page, these are commonly labeled Coverage E and Coverage F. Our [homeowners insurance page](/en/homeowners-insurance-florida-city) and our guide to [dog bite liability in Florida](/en/blog/dog-bite-liability-florida) explain more about the liability side of a homeowners policy."
    },
    {
      "type": "h2",
      "text": "A customer slips at a business: what Florida law requires"
    },
    {
      "type": "p",
      "text": "Florida has a specific rule for a person who slips and falls on a **transitory foreign substance** in a business establishment, such as a spilled drink or tracked-in water. Under [s. 768.0755, Florida Statutes](" + S.s7680755 + "), the injured person must prove that the business had **actual or constructive knowledge** of the dangerous condition and should have taken action to remedy it."
    },
    {
      "type": "p",
      "text": "Actual knowledge exists, for example, if an employee saw the spill. Constructive knowledge can be shown with circumstantial evidence:"
    },
    {
      "type": "ul",
      "items": [
        "The dangerous condition existed long enough that, with ordinary care, the business should have known about it.",
        "The condition occurred regularly and was therefore foreseeable."
      ]
    },
    {
      "type": "p",
      "text": "This section does not change the common-law duty of care owed by whoever possesses or controls the premises."
    },
    {
      "type": "h2",
      "text": "When the injured person shares the fault"
    },
    {
      "type": "p",
      "text": "Under Florida’s comparative fault law, an injured person’s own fault reduces the damages awarded in proportion to that fault. A person found **more than 50 percent** at fault for their own harm cannot recover damages in a negligence action covered by the statute; medical negligence cases are an exception ([s. 768.81](" + S.s76881 + "))."
    },
    {
      "type": "p",
      "text": "Florida generally allows **two years** to bring an action founded on negligence ([s. 95.11](" + S.s95011 + ")). For questions about a specific deadline, consult an attorney."
    },
    {
      "type": "h2",
      "text": "Which business policy applies"
    },
    {
      "type": "p",
      "text": "According to DFS, **commercial general liability** insurance protects businesses against liability claims for bodily injury and property damage arising from their premises and operations ([DFS small business guide](" + S.dfsBiz + ")). The U.S. Small Business Administration adds that this includes medical expenses and defending lawsuits ([SBA](" + S.sba + ")). See our [general liability insurance](/en/insurance/general-liability) page for more."
    },
    {
      "type": "ul",
      "items": [
        "**An employee falls at work.** Workers’ compensation provides medical and partial lost-wage benefits to employees injured in work-related activity and can protect the employer from related lawsuits. Florida generally requires it for construction employers with one or more employees and non-construction employers with four or more, including certain owner-officers ([DFS workers’ compensation requirements](" + S.wc + ")).",
        "**A client falls in your home office or home studio.** DFS warns that most homeowners policies specifically exclude liability coverage when the home is used for business, and failing to disclose a home business on the application can lead to a denied claim. Tell your agent before customers start visiting.",
        "**You lease your business space.** Check the lease for contractual insurance requirements and discuss them with your agent, as DFS recommends."
      ]
    },
    {
      "type": "p",
      "text": "Contractors can also use our [general liability renewal checklist](/en/blog/general-liability-renewal-checklist-florida-trades)."
    },
    {
      "type": "h2",
      "text": "If an injury claim exceeds your limits"
    },
    {
      "type": "p",
      "text": "The National Association of Insurance Commissioners explains that a personal umbrella policy can pay for liability and legal defense costs above what your primary insurance, such as homeowners or auto, will pay, and may cover some claims the primary policy does not ([NAIC](" + S.naic + ")). Read more about [umbrella insurance in Florida](/en/blog/umbrella-insurance-explained-florida)."
    },
    {
      "type": "h2",
      "text": "What to do right after someone falls"
    },
    {
      "type": "ol",
      "items": [
        "**Get help.** If the person is seriously hurt, call 911. Keep others away from the hazard.",
        "**Document the scene.** Take photos of the floor, the surrounding area, lighting and any spill or defect, and write down the time, date and what you observed.",
        "**Keep the evidence.** Collect names and contact details of witnesses. If there are security cameras, save the footage before it is overwritten.",
        "**Make the area safe.** Clean up the spill or block off the hazard once you have documented it, so nobody else gets hurt.",
        "**Report the incident promptly.** Notify your insurer or agent and keep copies of everything you send. DFS reminds homeowners that reporting a claim in a timely manner is one of the policyholder’s duties ([DFS homeowners toolkit](" + S.dfsHo + ")). Forward any letters or legal documents you receive from the injured person."
      ]
    },
    {
      "type": "h2",
      "text": "Reduce the chance of a fall"
    },
    {
      "type": "p",
      "text": "The CDC’s home fall prevention checklist recommends keeping objects off stairs and floors, fixing loose or uneven steps and handrails, removing throw rugs or securing them with non-slip backing, keeping cords along the wall, and improving lighting, including nightlights on the way to the bathroom ([CDC Check for Safety](" + S.cdc + "))."
    },
    {
      "type": "p",
      "text": "For a business, set a routine for checking entrances, restrooms, aisles and parking areas, especially when rain starts. Use mats at entrances, mark wet areas while they are being cleaned, and keep a written log of inspections and repairs. If a leak happens again and again, fix its cause rather than only mopping the floor."
    },
    {
      "type": "h2",
      "text": "Talk with M&K Agency"
    },
    {
      "type": "p",
      "text": "Coverage depends on the terms, limits and exclusions of your policy, so talk with a licensed agent about your situation. You can [request a quote](/en/quote) or call M&K Agency at [(305) 859-3953](tel:+13058593953). Our office is at 33550 S Dixie Hwy Ste 102, Florida City, FL 33034. We are open Monday through Friday, 9 a.m. to 6 p.m., and on Saturdays by appointment. This article is general information, not legal advice."
    }
  ],
  "faq": [
    {
      "q": "Does homeowners insurance cover a visitor who slips and falls in Florida?",
      "a": "It can. Personal liability coverage applies when you are legally liable for the visitor’s injury, and medical payments to others can pay a visitor’s medical expenses regardless of fault, within the policy limits. Your own injuries and injuries to people living with you are not covered by the medical payments coverage."
    },
    {
      "q": "Is a Florida store automatically responsible when a customer slips?",
      "a": "No. For a fall on a transitory foreign substance, the injured person must prove the business actually or constructively knew about the dangerous condition and should have taken action to remedy it."
    },
    {
      "q": "Does an owner have the same responsibility to a trespasser?",
      "a": "Not usually. Under [s. 768.075](" + S.s768075 + "), property owners and controllers generally have more limited duties to trespassers. For example, they must warn a discovered trespasser of known dangers that others cannot readily observe. The statute preserves the common-law attractive nuisance doctrine."
    }
  ],
  "sources": [
    {
      "label": "Florida Statutes, s. 768.0755 (2026): premises liability for transitory foreign substances",
      "url": S.s7680755
    },
    {
      "label": "Florida Statutes, s. 768.81 (2026): comparative fault",
      "url": S.s76881
    },
    {
      "label": "Florida Statutes, s. 95.11 (2026): limitations of actions",
      "url": S.s95011
    },
    {
      "label": "Florida Statutes, s. 768.075 (2026): liability for injury to trespassers",
      "url": S.s768075
    },
    {
      "label": "Florida DFS: Homeowners’ Insurance Toolkit",
      "url": S.dfsHo
    },
    {
      "label": "Florida DFS: Small Business Owners’ Insurance Guide",
      "url": S.dfsBiz
    },
    {
      "label": "Florida DFS: Workers’ Compensation Coverage Requirements",
      "url": S.wc
    },
    {
      "label": "U.S. Small Business Administration: Get business insurance",
      "url": S.sba
    },
    {
      "label": "NAIC: What’s an Umbrella Policy?",
      "url": S.naic
    },
    {
      "label": "CDC: Check for Safety, a home fall prevention checklist",
      "url": S.cdc
    }
  ]
};

const es: PostTranslation = {
  "title": "Resbalones y caídas en Florida: responsabilidad civil del hogar y del negocio",
  "metaTitle": "Caídas y resbalones en Florida: qué seguro responde | M&K",
  "description": "Si una visita o un cliente se resbala y cae en Florida, ¿qué seguro aplica? Conozca las leyes estatales, las coberturas y los pasos que debe seguir.",
  "excerpt": "Una caída en casa o en un negocio puede generar una reclamación de responsabilidad civil. Esto dice la ley de Florida y estas son las coberturas que conviene revisar.",
  "ogAlt": "Ilustración de la entrada de una casa con un camino de baldosas, un letrero amarillo de piso mojado, una palmera y un escudo azul",
  "category": "Seguro de responsabilidad civil",
  "body": [
    {
      "type": "p",
      "text": "Un vecino tropieza con una baldosa suelta en su patio, o un cliente se resbala junto a la entrada de su tienda después de un aguacero en el sur de Florida. Una caída no hace automáticamente responsable al dueño, pero conviene saber cómo tratan estos casos la ley de Florida y sus pólizas."
    },
    {
      "type": "h2",
      "text": "Si una visita se cae en su casa: dos coberturas del seguro de vivienda"
    },
    {
      "type": "p",
      "text": "Para explicar la cobertura de **responsabilidad civil personal**, el Departamento de Servicios Financieros de Florida (DFS) da este ejemplo: si un vecino se cae en su casa y lo demanda, esta cobertura pagaría la reclamación y los honorarios legales. Se aplica cuando usted es legalmente responsable de lesiones corporales o daños a la propiedad de otras personas, hasta un límite máximo. Protege a usted y a los familiares que viven con usted, pero no cubre daños intencionales; revise las exclusiones con su agente ([guía de seguros de vivienda del DFS](" + S.dfsHo + "))."
    },
    {
      "type": "p",
      "text": "La cobertura de **pagos médicos a terceros** funciona de otra manera. Paga, hasta su límite, los gastos médicos de las personas que se lesionan accidentalmente en su casa, sin importar de quién fue la culpa. Según el DFS, no se aplica a usted, a quienes viven con usted ni a actividades de un negocio en el hogar. En la página de declaraciones suelen aparecer como Cobertura E y Cobertura F. Vea también nuestra página de [seguros de vivienda](/es/homeowners-insurance-florida-city) y la guía sobre [mordeduras de perro en Florida](/es/blog/dog-bite-liability-florida)."
    },
    {
      "type": "h2",
      "text": "Si un cliente se resbala en un negocio: qué exige la ley de Florida"
    },
    {
      "type": "p",
      "text": "Florida tiene una norma específica para caídas por una **sustancia extraña transitoria** en un establecimiento comercial, como una bebida derramada o agua de lluvia. Según la [sección 768.0755 de los Estatutos de Florida](" + S.s7680755 + "), la persona lesionada debe demostrar que el negocio tenía **conocimiento real o implícito** de la condición peligrosa y que debió haber tomado medidas para corregirla."
    },
    {
      "type": "p",
      "text": "El conocimiento es real si, por ejemplo, un empleado vio el derrame. El conocimiento implícito puede demostrarse de dos maneras:"
    },
    {
      "type": "ul",
      "items": [
        "La condición peligrosa existió tanto tiempo que, con un cuidado normal, el negocio debió conocerla.",
        "La condición ocurría con regularidad y, por lo tanto, era previsible."
      ]
    },
    {
      "type": "p",
      "text": "Esta ley no modifica el deber general de cuidado de quien posee o controla el local comercial."
    },
    {
      "type": "h2",
      "text": "Cuando la persona lesionada también tuvo parte de la culpa"
    },
    {
      "type": "p",
      "text": "En Florida, si la persona lesionada contribuyó al accidente, su indemnización se reduce en proporción a su culpa. Quien tenga **más del 50 por ciento** de la culpa de su propio daño no recibe indemnización en una demanda por negligencia sujeta a esta ley; los casos de negligencia médica son una excepción ([s. 768.81](" + S.s76881 + "))."
    },
    {
      "type": "p",
      "text": "En Florida, el plazo general para presentar una demanda por negligencia es de **dos años** ([s. 95.11](" + S.s95011 + ")). Para conocer el plazo de un caso concreto, consulte a un abogado."
    },
    {
      "type": "h2",
      "text": "Qué póliza comercial corresponde"
    },
    {
      "type": "p",
      "text": "Según el DFS, el seguro de **responsabilidad civil general comercial** protege a los negocios frente a reclamaciones por lesiones corporales y daños a la propiedad derivados de sus instalaciones y operaciones ([guía del DFS para pequeñas empresas](" + S.dfsBiz + ")). La Administración de Pequeños Negocios de EE. UU. (SBA) agrega que incluye gastos médicos y la defensa ante demandas ([SBA](" + S.sba + ")). Puede leer más en nuestra página de [seguro de responsabilidad civil general](/es/insurance/general-liability)."
    },
    {
      "type": "ul",
      "items": [
        "**Un empleado se cae en el trabajo.** La compensación laboral (workers’ compensation) paga gastos médicos y parte del salario perdido por lesiones laborales, y puede proteger al empleador contra demandas relacionadas. En general, Florida la exige a empleadores de la construcción con uno o más empleados y a los demás con cuatro o más, incluidos ciertos dueños que ocupan cargos directivos ([requisitos de compensación laboral del DFS](" + S.wc + ")).",
        "**Un cliente se cae en su negocio en casa.** Según el DFS, la mayoría de las pólizas de vivienda excluyen la responsabilidad civil por uso comercial de la casa; no declarar el negocio en la solicitud puede llevar al rechazo de una reclamación. Avise a su agente antes de recibir clientes.",
        "**Alquila el local de su negocio.** Revise si el contrato de alquiler le exige tener ciertos seguros y coméntelo con su agente, como recomienda el DFS."
      ]
    },
    {
      "type": "p",
      "text": "Los contratistas pueden consultar nuestra [lista para renovar el seguro de responsabilidad civil general](/es/blog/general-liability-renewal-checklist-florida-trades)."
    },
    {
      "type": "h2",
      "text": "Si la reclamación supera sus límites"
    },
    {
      "type": "p",
      "text": "Según la Asociación Nacional de Comisionados de Seguros (NAIC), una póliza de paraguas personal puede pagar la responsabilidad y la defensa legal que excedan el seguro principal de vivienda o auto, y cubrir algunas reclamaciones que este no cubre ([NAIC](" + S.naic + ")). Lea más sobre el [seguro de paraguas en Florida](/es/blog/umbrella-insurance-explained-florida)."
    },
    {
      "type": "h2",
      "text": "Qué hacer justo después de una caída"
    },
    {
      "type": "ol",
      "items": [
        "**Pida ayuda.** Si la persona está gravemente herida, llame al 911. Aleje a otras personas de la zona peligrosa.",
        "**Documente el lugar.** Fotografíe el piso, los alrededores, la iluminación y cualquier derrame o defecto. Anote la fecha, la hora y lo observado.",
        "**Conserve las pruebas.** Recopile los nombres y datos de contacto de los testigos. Si hay cámaras de seguridad, guarde la grabación antes de que se borre.",
        "**Asegure el área.** Después de documentar el lugar, limpie el derrame o bloquee el acceso a la zona peligrosa para que nadie más se lastime.",
        "**Informe del incidente cuanto antes.** Avise a su aseguradora o agente y guarde copias de lo que envíe. El DFS recuerda a los propietarios que presentar una reclamación a tiempo es uno de los deberes del asegurado ([guía de seguros de vivienda del DFS](" + S.dfsHo + ")). Entréguele cualquier carta o documento legal que reciba de la persona lesionada."
      ]
    },
    {
      "type": "h2",
      "text": "Cómo reducir el riesgo de caídas"
    },
    {
      "type": "p",
      "text": "Los CDC recomiendan mantener libres las escaleras y los pisos, reparar escalones y pasamanos, quitar las alfombras pequeñas o fijarlas con base antideslizante, poner los cables junto a la pared y mejorar la iluminación, incluso con luces nocturnas hacia el baño ([lista Check for Safety de los CDC](" + S.cdc + "))."
    },
    {
      "type": "p",
      "text": "En un negocio, establezca una rutina para revisar las entradas, los baños, los pasillos y el estacionamiento, sobre todo cuando empieza a llover. Ponga tapetes en las entradas, señalice las áreas mojadas y registre por escrito las inspecciones y reparaciones. Si una fuga se repite, corrija la causa en lugar de limitarse a trapear."
    },
    {
      "type": "h2",
      "text": "Hable con M&K Agency"
    },
    {
      "type": "p",
      "text": "La cobertura depende de las condiciones, los límites y las exclusiones de su póliza, por lo que le recomendamos hablar de su caso con un agente de seguros con licencia. Puede [solicitar una cotización](/es/quote) o llamar a M&K Agency al [(305) 859-3953](tel:+13058593953). Nuestra oficina está en 33550 S Dixie Hwy Ste 102, Florida City, FL 33034. Atendemos de lunes a viernes, de 9 a. m. a 6 p. m., y los sábados con cita previa. Este artículo ofrece información general y no constituye asesoría legal."
    }
  ],
  "faq": [
    {
      "q": "¿El seguro de vivienda cubre a una visita que se resbala y cae en Florida?",
      "a": "Puede cubrirla, dentro de los límites de la póliza. La responsabilidad civil personal se aplica si usted es legalmente responsable; los pagos médicos a terceros pueden cubrir los gastos de la visita sin importar la culpa, pero no sus lesiones ni las de quienes viven con usted."
    },
    {
      "q": "¿Una tienda en Florida es automáticamente responsable si un cliente se resbala?",
      "a": "No. Si la caída se debe a una sustancia extraña transitoria, la persona lesionada debe demostrar que el negocio conocía la condición peligrosa, o debía haberla conocido, y que debió tomar medidas para corregirla."
    },
    {
      "q": "¿El dueño tiene la misma responsabilidad con alguien que entra sin permiso?",
      "a": "Por lo general, no. Conforme a la [sección 768.075](" + S.s768075 + "), los deberes hacia los intrusos suelen ser más limitados. Por ejemplo, deben advertir a un intruso detectado sobre los peligros conocidos que otras personas no pueden observar fácilmente. La ley mantiene la doctrina del «riesgo atractivo» (attractive nuisance)."
    }
  ],
  "sources": [
    {
      "label": "Estatutos de Florida, s. 768.0755 (2026): responsabilidad por sustancias extrañas transitorias",
      "url": S.s7680755
    },
    {
      "label": "Estatutos de Florida, s. 768.81 (2026): culpa comparativa",
      "url": S.s76881
    },
    {
      "label": "Estatutos de Florida, s. 95.11 (2026): plazos para presentar demandas",
      "url": S.s95011
    },
    {
      "label": "Estatutos de Florida, s. 768.075 (2026): lesiones a personas que entran sin permiso",
      "url": S.s768075
    },
    {
      "label": "DFS de Florida: guía del seguro de vivienda (en inglés)",
      "url": S.dfsHo
    },
    {
      "label": "DFS de Florida: guía de seguros para pequeñas empresas (en inglés)",
      "url": S.dfsBiz
    },
    {
      "label": "DFS de Florida: requisitos de compensación laboral (en inglés)",
      "url": S.wc
    },
    {
      "label": "Administración de Pequeños Negocios de EE. UU.: seguros para negocios (en inglés)",
      "url": S.sba
    },
    {
      "label": "NAIC: qué es una póliza de paraguas (en inglés)",
      "url": S.naic
    },
    {
      "label": "CDC: lista para prevenir caídas en el hogar (en inglés)",
      "url": S.cdc
    }
  ]
};

const ru: PostTranslation = {
  "title": "Падения из-за скользкого пола во Флориде: ответственность домовладельцев и бизнеса",
  "metaTitle": "Падения из-за скользкого пола во Флориде | M&K Agency",
  "description": "Гость или клиент поскользнулся и упал во Флориде: какая страховка действует? Законы штата об ответственности, виды покрытия и действия после происшествия.",
  "excerpt": "Падение дома или в магазине может привести к требованию о возмещении ущерба. Разбираем, что говорит закон Флориды и какие условия полиса стоит проверить.",
  "ogAlt": "Иллюстрация: вход в дом с плиточной дорожкой, жёлтый знак «Осторожно, мокрый пол», пальма и синий щит",
  "category": "Страхование ответственности",
  "body": [
    {
      "type": "p",
      "text": "Сосед споткнулся о незакреплённую плитку у вас на патио, или покупатель поскользнулся у входа в ваш магазин после сильного ливня в Южной Флориде. Само по себе падение ещё не означает, что виноват владелец помещения."
    },
    {
      "type": "h2",
      "text": "Если гость упал у вас дома: два вида покрытия в страховке жилья"
    },
    {
      "type": "p",
      "text": "Департамент финансовых услуг Флориды (DFS) объясняет покрытие **личной гражданской ответственности** (personal liability) именно на таком примере: если сосед поскользнулся у вас дома, упал и подал на вас в суд, по этому покрытию будут оплачены требование и расходы на юридическую защиту. Оно действует, когда вы по закону отвечаете за травму другого человека или ущерб его имуществу, в пределах максимального лимита. Покрытие распространяется на вас и живущих с вами членов семьи, но не на умышленный вред. У каждого полиса есть исключения, которые стоит обсудить с агентом ([руководство DFS по страхованию жилья](" + S.dfsHo + "))."
    },
    {
      "type": "p",
      "text": "**Выплаты на медицинские расходы других лиц** (medical payments to others) устроены иначе. Они покрывают, до отдельного лимита, медицинские расходы людей, случайно получивших травму у вас дома, независимо от того, кто виноват. По данным DFS, это покрытие не распространяется на вас, на тех, кто живёт с вами, и на деятельность домашнего бизнеса. На странице деклараций полиса они обычно указаны как Coverage E и Coverage F. Подробнее об ответственности домовладельца читайте на странице [страхования жилья](/ru/homeowners-insurance-florida-city) и в статье об [ответственности за укусы собак во Флориде](/ru/blog/dog-bite-liability-florida)."
    },
    {
      "type": "h2",
      "text": "Если клиент поскользнулся в магазине или офисе: что требует закон Флориды"
    },
    {
      "type": "p",
      "text": "Во Флориде есть отдельная норма для случаев, когда человек поскользнулся и упал в коммерческом заведении из-за **временного постороннего вещества на полу**, например пролитого напитка или дождевой воды, занесённой на обуви. Согласно [статье 768.0755 Свода законов Флориды](" + S.s7680755 + "), пострадавший должен доказать, что владелец или оператор заведения **фактически знал либо должен был знать** об опасной ситуации и обязан был принять меры, чтобы её устранить."
    },
    {
      "type": "p",
      "text": "Фактическое знание есть, например, если сотрудник видел пролитую жидкость или покупатель сообщил о ней. То, что заведение должно было знать о проблеме (constructive knowledge), можно доказать косвенными доказательствами одним из двух способов:"
    },
    {
      "type": "ul",
      "items": [
        "Опасная ситуация сохранялась так долго, что при обычной осмотрительности заведение должно было её заметить.",
        "Такая ситуация возникала регулярно, и поэтому её можно было предвидеть."
      ]
    },
    {
      "type": "p",
      "text": "Та же статья уточняет, что она не меняет общих обязанностей по обеспечению безопасности, которые несёт лицо или организация, владеющие коммерческим помещением или контролирующие его."
    },
    {
      "type": "h2",
      "text": "Если пострадавший тоже частично виноват"
    },
    {
      "type": "p",
      "text": "По закону Флориды о распределении вины компенсация уменьшается пропорционально доле вины самого пострадавшего. Если будет установлено, что человек виноват в причинённом ему вреде **более чем на 50 процентов**, он не сможет получить компенсацию по иску о халатности, на который распространяется этот закон. Исключение составляют дела о врачебной халатности ([статья 768.81](" + S.s76881 + ")). Поэтому после происшествия важно сохранить фотографии, контакты свидетелей, а также записи об осмотрах и уборке."
    },
    {
      "type": "p",
      "text": "Как правило, во Флориде иск о халатности можно подать в течение **двух лет** ([статья 95.11](" + S.s95011 + ")). Сроки в конкретной ситуации лучше уточнить у адвоката."
    },
    {
      "type": "h2",
      "text": "Какой коммерческий полис применяется"
    },
    {
      "type": "p",
      "text": "По информации DFS, **коммерческое страхование общей гражданской ответственности** (commercial general liability) защищает бизнес от требований, связанных с травмами людей и ущербом имуществу, возникшими из-за состояния помещений или деятельности компании ([руководство DFS для малого бизнеса](" + S.dfsBiz + ")). Управление по делам малого бизнеса США (SBA) добавляет, что это покрытие защищает от финансовых потерь из-за травм, ущерба имуществу и медицинских расходов, а также от расходов на защиту в суде ([SBA](" + S.sba + ")). DFS также описывает комплексный полис владельца бизнеса (businessowners policy): обычно он включает страхование имущества и ответственности. Подробнее — на нашей странице о [страховании общей гражданской ответственности](/ru/insurance/general-liability)."
    },
    {
      "type": "ul",
      "items": [
        "**Сотрудник упал на работе.** Страхование компенсаций работникам (workers’ compensation) оплачивает лечение и частично возмещает потерянный заработок сотрудникам, получившим травму при выполнении работы, и может защитить работодателя от связанных с этим исков. Как правило, во Флориде оно обязательно для строительных компаний, где работает хотя бы один сотрудник, и для остальных работодателей с четырьмя и более сотрудниками, включая некоторых владельцев, занимающих руководящие должности ([требования DFS к workers’ compensation](" + S.wc + ")).",
        "**Клиент упал в вашем домашнем офисе или студии.** DFS предупреждает, что большинство полисов страхования жилья прямо исключают ответственность, если дом используется для бизнеса. Если при оформлении страховки не сообщить о домашнем бизнесе, в выплате могут отказать. Поговорите с агентом до того, как начнёте принимать клиентов.",
        "**Вы арендуете помещение для бизнеса.** Проверьте, какие страховые требования содержит договор аренды, и обсудите их с агентом, как рекомендует DFS."
      ]
    },
    {
      "type": "p",
      "text": "Подрядчикам, которые работают в домах клиентов, тоже стоит пересмотреть свою страховку перед продлением. Вопросы для проверки собраны в нашем [контрольном списке для продления полиса общей ответственности](/ru/blog/general-liability-renewal-checklist-florida-trades)."
    },
    {
      "type": "h2",
      "text": "Если сумма требования превышает лимиты"
    },
    {
      "type": "p",
      "text": "Национальная ассоциация страховых комиссаров (NAIC) объясняет, что личный зонтичный полис (umbrella) может оплатить ответственность и расходы на юридическую защиту сверх сумм, которые выплачивает основная страховка, например жилья или автомобиля, а также покрыть некоторые требования, не покрываемые основным полисом ([NAIC](" + S.naic + ")). Подробнее читайте в статье о [зонтичном страховании во Флориде](/ru/blog/umbrella-insurance-explained-florida)."
    },
    {
      "type": "h2",
      "text": "Что делать сразу после падения"
    },
    {
      "type": "ol",
      "items": [
        "**Вызовите помощь.** Если человек серьёзно пострадал, звоните 911. Помогите ему и постарайтесь, чтобы другие люди не подходили к опасному месту.",
        "**Зафиксируйте обстановку.** Сфотографируйте пол, окружающее пространство, освещение, пролитую жидкость или повреждение. Запишите дату, время и то, что вы видели.",
        "**Сохраните доказательства.** Запишите имена и контакты свидетелей. Если есть камеры наблюдения, сохраните запись, пока она не удалилась.",
        "**Устраните опасность.** После фотофиксации вытрите пол или оградите опасный участок, чтобы больше никто не пострадал.",
        "**Сообщите о происшествии как можно скорее.** Уведомите страховщика или агента и сохраните копии всех отправленных материалов. DFS напоминает домовладельцам, что своевременная подача страхового требования — одна из обязанностей страхователя ([руководство DFS по страхованию жилья](" + S.dfsHo + ")). Передавайте специалисту по урегулированию убытков только факты и направьте ему любые письма или юридические документы, полученные от пострадавшего."
      ]
    },
    {
      "type": "h2",
      "text": "Как снизить риск падений"
    },
    {
      "type": "p",
      "text": "В памятке CDC по предотвращению падений дома рекомендуется не оставлять вещи на лестницах и полу, ремонтировать расшатанные или неровные ступеньки и поручни, убрать небольшие коврики или закрепить их противоскользящей подложкой, прокладывать провода вдоль стен и улучшить освещение, в том числе поставить ночники на пути в ванную ([памятка CDC Check for Safety](" + S.cdc + "))."
    },
    {
      "type": "p",
      "text": "В коммерческом помещении установите график осмотра входов, туалетов, проходов и парковки, особенно когда начинается дождь. Положите коврики у входов, отмечайте мокрые участки во время уборки и ведите журнал проверок и ремонта. Если протечка повторяется, устраните её причину, а не ограничивайтесь уборкой воды."
    },
    {
      "type": "h2",
      "text": "Обратитесь в M&K Agency"
    },
    {
      "type": "p",
      "text": "Страховое покрытие зависит от условий, лимитов и исключений вашего полиса, поэтому обсудите свою ситуацию с лицензированным страховым агентом. Вы можете [запросить расчёт страховки](/ru/quote) или позвонить в M&K Agency по телефону [(305) 859-3953](tel:+13058593953). Подробнее о [русскоязычном страховом агенте](/ru/russian-speaking-insurance-agent-miami). Наш офис находится по адресу 33550 S Dixie Hwy Ste 102, Florida City, FL 33034 и открыт с понедельника по пятницу с 9:00 до 18:00, а в субботу — по предварительной записи. Эта статья носит общий информационный характер и не является юридической консультацией."
    }
  ],
  "faq": [
    {
      "q": "Покрывает ли страховка жилья случай, когда гость поскользнулся и упал во Флориде?",
      "a": "Может покрывать. Личная гражданская ответственность действует, если вы по закону отвечаете за травму гостя, а медицинские выплаты другим лицам могут покрыть его медицинские расходы независимо от вины, в пределах лимитов полиса. Медицинские выплаты не распространяются на ваши собственные травмы и на травмы людей, живущих с вами."
    },
    {
      "q": "Несёт ли магазин во Флориде автоматическую ответственность, если клиент поскользнулся?",
      "a": "Нет. Если человек упал из-за временного постороннего вещества на полу, он должен доказать, что заведение знало или должно было знать об опасности и обязано было принять меры для её устранения."
    },
    {
      "q": "Одинакова ли ответственность владельца перед человеком, который зашёл на территорию без разрешения?",
      "a": "Как правило, нет. Согласно [статье 768.075](" + S.s768075 + "), обязанности владельцев и управляющих недвижимостью перед нарушителями границ частной территории обычно более ограничены. Например, обнаруженного нарушителя нужно предупредить об известных опасностях, которые другие люди не могут легко заметить. При этом закон сохраняет доктрину «привлекательной опасности» (attractive nuisance)."
    }
  ],
  "sources": [
    {
      "label": "Свод законов Флориды, ст. 768.0755 (2026): ответственность за временные посторонние вещества",
      "url": S.s7680755
    },
    {
      "label": "Свод законов Флориды, ст. 768.81 (2026): распределение вины",
      "url": S.s76881
    },
    {
      "label": "Свод законов Флориды, ст. 95.11 (2026): сроки подачи исков",
      "url": S.s95011
    },
    {
      "label": "Свод законов Флориды, ст. 768.075 (2026): травмы лиц, проникших на территорию без разрешения",
      "url": S.s768075
    },
    {
      "label": "DFS Флориды: руководство по страхованию жилья (на англ.)",
      "url": S.dfsHo
    },
    {
      "label": "DFS Флориды: руководство по страхованию малого бизнеса (на англ.)",
      "url": S.dfsBiz
    },
    {
      "label": "DFS Флориды: требования к страхованию компенсаций работникам (на англ.)",
      "url": S.wc
    },
    {
      "label": "Управление по делам малого бизнеса США: страхование бизнеса (на англ.)",
      "url": S.sba
    },
    {
      "label": "NAIC: что такое зонтичный полис (на англ.)",
      "url": S.naic
    },
    {
      "label": "CDC: памятка по предотвращению падений дома (на англ.)",
      "url": S.cdc
    }
  ]
};

export const post: BlogPost = {
  slug: 'slip-and-fall-liability-insurance-florida',
  datePublished: '2026-12-29',
  translations: { en, es, ru },
};
