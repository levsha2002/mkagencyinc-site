import type { BlogPost, PostTranslation } from '../types';

// New article 2026-12-31 (ET). Calendar exhausted; new uncovered topic.
// Facts checked 2026-12-31 against official sources (notes in /workspace/articles/selling-car-florida-title-plate-insurance_sources.md).
const S = {
  sell: "https://www.flhsmv.gov/safety-center/consumer-education/selling-vehicle-florida/",
  s31922: "https://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=0300-0399/0319/Sections/0319.22.html",
  elt: "https://www.flhsmv.gov/motor-vehicles-tags-titles/liens-and-titles/elt/",
  titles: "https://www.flhsmv.gov/motor-vehicles-tags-titles/liens-and-titles/",
  notice: "https://www.flhsmv.gov/pdf/forms/82050.pdf",
  s3200609: "https://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=0300-0399/0320/Sections/0320.0609.html",
  plates: "https://www.flhsmv.gov/motor-vehicles-tags-titles/license-plates-registration/",
  ins: "https://www.flhsmv.gov/insurance/",
  letter: "https://www.flhsmv.gov/insurance/received-a-letter/",
};

const en: PostTranslation = {
  "title": "Selling a Car in Florida: Title Transfer, Notice of Sale, License Plates and Insurance",
  "metaTitle": "Selling a Car in Florida: Title, Plates, Insurance | M&K Agency",
  "description": "Selling a car in Florida? See how to transfer the title, file a notice of sale within 30 days, handle your license plate and change your auto insurance.",
  "excerpt": "Handing over the keys does not finish a private car sale. Here is the order for the title, the state notice, your license plate and your insurance.",
  "ogAlt": "Flat illustration of a parked car beside a palm tree, with a key, documents, a detached license plate and a blue shield",
  "category": "Auto insurance",
  "body": [
    {
      "type": "p",
      "text": "When you sell a car to a private buyer in Florida, three things need to happen after the buyer drives away: the title has to be transferred, the state has to be told about the sale, and your license plate and insurance have to be updated in the right order. Leaving one unfinished can leave you responsible for a car you no longer drive."
    },
    {
      "type": "p",
      "text": "If you are the buyer, read our guide to [buying a car in Florida and getting insurance](/en/blog/buying-car-florida-insurance-registration)."
    },
    {
      "type": "h2",
      "text": "Check the title before you list the car"
    },
    {
      "type": "p",
      "text": "The Florida Department of Highway Safety and Motor Vehicles (FLHSMV) says a legal sale requires you to transfer the title to the buyer ([FLHSMV: selling a vehicle](" + S.sell + "))."
    },
    {
      "type": "ul",
      "items": [
        "**Paper title.** If you lost it, apply for a duplicate with form HSMV 82101 at a motor vehicle service center before selling.",
        "**Electronic title.** Buyer and seller can go together, both with photo identification, to a motor vehicle service center for a secure title reassignment and mileage disclosure. Owners with no lien can instead request a paper title through MyDMV Portal; mailed titles generally arrive within three to four weeks ([FLHSMV: electronic titles](" + S.elt + ")).",
        "**Two owners.** If the names are joined by \"and,\" each owner must sign, personally or through a power of attorney. If they are joined by \"or,\" either owner can transfer the title ([s. 319.22(2)(a)](" + S.s31922 + "))."
      ]
    },
    {
      "type": "p",
      "text": "In a private sale, the state accepts the title transfer only if your name appears on the title as the owner ([s. 319.22(3)](" + S.s31922 + "))."
    },
    {
      "type": "p",
      "text": "If you still owe money on the car, contact the lender first. According to FLHSMV, a car cannot legally be sold privately while a lien exists. The lien must be satisfied and the lienholder must report this to FLHSMV before the title can transfer. A dealership can accept a trade-in with an existing lien, and no paper title is needed beforehand when trading in to a licensed Florida dealer."
    },
    {
      "type": "p",
      "text": "Florida also prohibits parking a vehicle for sale on a public right-of-way, or on private property without the property owner's permission."
    },
    {
      "type": "h2",
      "text": "Keep the car insured while it is for sale"
    },
    {
      "type": "p",
      "text": "While the car remains yours, FLHSMV requires continuous Personal Injury Protection (PIP) and Property Damage Liability (PDL) coverage throughout the registration period, even if the vehicle is not being driven or cannot run ([FLHSMV insurance requirements](" + S.ins + "))."
    },
    {
      "type": "p",
      "text": "Before letting a prospective buyer drive, ask how your policy treats another person driving your car; our article on [lending your car and owner liability](/en/blog/lending-your-car-florida-owner-liability) explains the basics. If you already bought a replacement vehicle and moved your license plate to it, FLHSMV says you must apply for a demonstration-only temporary tag to allow test drives. Proof of insurance is required to get that tag."
    },
    {
      "type": "h2",
      "text": "Complete the title transfer with the buyer"
    },
    {
      "type": "p",
      "text": "FLHSMV encourages both parties to complete the transaction at a motor vehicle service center, where you can confirm that the title has left your name."
    },
    {
      "type": "p",
      "text": "On a paper title, the seller fills in the Transfer of Title by Seller section with the buyer's name and address, the odometer information, the sale amount and the date sold. Both buyer and seller must acknowledge the odometer disclosure, and the notice of sale form warns that failing to disclose mileage or giving false information can lead to fines or imprisonment ([HSMV 82050](" + S.notice + ")). Do not hand over a signed title with the buyer's name left blank: [s. 319.22(5)](" + S.s31922 + ") makes it illegal to transfer title when the purchaser's name does not appear on it."
    },
    {
      "type": "p",
      "text": "The buyer then applies for a new title and registration. To purchase a license plate, the buyer needs valid Florida insurance ([FLHSMV: liens and titles](" + S.titles + ")), so agree on these arrangements before the handover."
    },
    {
      "type": "h2",
      "text": "File the notice of sale within 30 days"
    },
    {
      "type": "p",
      "text": "Under [s. 319.22(2)(b)](" + S.s31922 + "), an owner who sells a motor vehicle and delivers it to the buyer must notify FLHSMV **within 30 days**. The notice includes the vehicle identification number (VIN), the buyer's full name and a personal or business identification for the buyer, such as a driver license number. Collect these details from the buyer on the day of the sale."
    },
    {
      "type": "p",
      "text": "Use form HSMV 82050, Notice of Sale and/or Bill of Sale, and submit it to your local tax collector's office. For a notice of sale, the seller completes sections 1 and 3. For a bill of sale, both parties complete the form ([HSMV 82050](" + S.notice + ")). The statutory notice requirement does not apply to a sale to or by a licensed motor vehicle dealer."
    },
    {
      "type": "p",
      "text": "FLHSMV warns that if the buyer does not apply for title and registration and the seller has not filed the form, the seller can be held liable for actions associated with the vehicle after the sale. Filing removes your registration from the vehicle. Keep copies of the bill of sale, which FLHSMV suggests having notarized, and the title or another document showing the sale."
    },
    {
      "type": "h2",
      "text": "Remove your license plate"
    },
    {
      "type": "p",
      "text": "In Florida, the license plate stays with the seller, not the car. Section [320.0609(2)(a)](" + S.s3200609 + ") requires the owner to remove the plate upon a sale, trade or other transfer, then return it or transfer it to a replacement vehicle. Do not attach it to the replacement car until you have filed the transfer application."
    },
    {
      "type": "p",
      "text": "FLHSMV notes that someone could attach a discarded plate to another vehicle and rack up tolls or camera violations, which would be tied to your name and address ([FLHSMV: license plates](" + S.plates + ")). You can return an unused plate in person or by mail. Keep the receipt you receive when you turn in a plate at a tax collector's office."
    },
    {
      "type": "p",
      "text": "Florida provides 30-day temporary license plates for private sales."
    },
    {
      "type": "h2",
      "text": "Change your insurance only after the plate is handled"
    },
    {
      "type": "p",
      "text": "Insurers report cancellations and removed vehicles to FLHSMV electronically. If the vehicle still has a valid registration and no other active policy is reported, the department sends a letter ([FLHSMV: received a letter](" + S.letter + "))."
    },
    {
      "type": "ul",
      "items": [
        "**You are replacing the car.** Ask your agent to coordinate coverage on the replacement vehicle without a gap, then officially transfer the plate. See [Florida minimum car insurance requirements](/en/blog/florida-minimum-car-insurance-requirements).",
        "**You are not replacing it.** Return the plate first. Only then cancel the insurance or remove that vehicle from the policy. FLHSMV says turning in the plate before canceling avoids suspension and reinstatement fees.",
        "**You have an SR-22.** Talk to your agent before canceling anything and ask whether the sale affects your filing; see [what happens when an SR-22 policy is canceled or lapses](/en/blog/sr22-policy-canceled-or-lapsed-florida)."
      ]
    },
    {
      "type": "p",
      "text": "If your license is already suspended, see our guide to [insurance-related license suspensions in Florida](/en/blog/florida-license-suspended-no-insurance)."
    },
    {
      "type": "h2",
      "text": "A checklist for the day of the sale"
    },
    {
      "type": "ol",
      "items": [
        "Confirm the title is available and any lien is cleared.",
        "Transfer the title, preferably at a motor vehicle service center, and keep copies.",
        "Remove the license plate, then transfer or return it, and file the notice of sale.",
        "Have your agent update your insurance and confirm the effective date."
      ]
    },
    {
      "type": "p",
      "text": "Coverage depends on your policy, so talk with a licensed agent before you change it. For help updating or replacing your [car insurance in Florida City](/en/car-insurance-florida-city), [request a quote](/en/quote) or call M&K Agency at [(305) 859-3953](tel:+13058593953)."
    }
  ],
  "faq": [
    {
      "q": "How long do I have to report a car sale in Florida?",
      "a": "For a private sale, notify FLHSMV within 30 days. Filing promptly protects your interests without waiting for the buyer."
    },
    {
      "q": "Can the buyer keep my license plate on the car?",
      "a": "No. The seller must remove the plate and return it or transfer it to a replacement vehicle."
    },
    {
      "q": "Can I cancel my auto insurance on the day I sell my car?",
      "a": "Yes, once you have returned the plate or officially transferred it. If the policy covers other cars, ask your agent to confirm which vehicle is being removed."
    }
  ],
  "sources": [
    {
      "label": "FLHSMV: selling a vehicle in Florida",
      "url": S.sell
    },
    {
      "label": "Florida Statutes, s. 319.22 (2026): transfer of title",
      "url": S.s31922
    },
    {
      "label": "FLHSMV: electronic liens and titles",
      "url": S.elt
    },
    {
      "label": "FLHSMV: liens and titles",
      "url": S.titles
    },
    {
      "label": "FLHSMV form HSMV 82050: notice of sale and/or bill of sale",
      "url": S.notice
    },
    {
      "label": "Florida Statutes, s. 320.0609 (2026): transfer and exchange of license plates",
      "url": S.s3200609
    },
    {
      "label": "FLHSMV: license plates and registration",
      "url": S.plates
    },
    {
      "label": "FLHSMV: Florida insurance requirements",
      "url": S.ins
    },
    {
      "label": "FLHSMV: received a letter about insurance",
      "url": S.letter
    }
  ]
};

const es: PostTranslation = {
  "title": "Vender un carro en Florida: traspaso del título, aviso de venta, placas y seguro",
  "metaTitle": "Vender un carro en Florida: título, placas y seguro | M&K",
  "description": "¿Va a vender su carro en Florida? Vea cómo traspasar el título, enviar el aviso de venta en un plazo de 30 días y actualizar la placa y el seguro de auto.",
  "excerpt": "Entregar las llaves no termina una venta privada. Este es el orden para tramitar el título, el aviso al estado, la placa y el seguro.",
  "ogAlt": "Ilustración de un carro estacionado junto a una palmera, con una llave, documentos, una placa desmontada y un escudo azul",
  "category": "Seguro de auto",
  "body": [
    {
      "type": "p",
      "text": "Cuando vende un carro a un particular en Florida, después debe traspasar el título de propiedad, informar al estado de la venta y actualizar la placa y el seguro en el orden correcto. Si omite alguno de estos pasos, podrían responsabilizarlo por un carro que ya no conduce."
    },
    {
      "type": "p",
      "text": "Si usted es el comprador, consulte nuestra guía para [comprar un carro en Florida y obtener seguro](/es/blog/buying-car-florida-insurance-registration)."
    },
    {
      "type": "h2",
      "text": "Revise el título antes de poner el carro en venta"
    },
    {
      "type": "p",
      "text": "Según el Departamento de Seguridad Vial y Vehículos Motorizados de Florida (FLHSMV), una venta legal exige transferir el título al comprador ([FLHSMV: venta de un vehículo](" + S.sell + "))."
    },
    {
      "type": "ul",
      "items": [
        "**Título en papel.** Si lo perdió, pida un duplicado antes de vender, con el formulario HSMV 82101, en un centro de servicio.",
        "**Título electrónico.** Comprador y vendedor pueden ir juntos, con identificación con foto, a un centro de servicio para reasignar el título de forma segura y declarar el millaje. Si no hay gravamen, el propietario también puede pedir un título en papel por MyDMV Portal; por lo general llega por correo en tres o cuatro semanas ([FLHSMV: títulos electrónicos](" + S.elt + ")).",
        "**Dos propietarios.** Si los nombres están unidos por \"and\", deben firmar ambos o actuar mediante un poder notarial. Si están unidos por \"or\", cualquiera de los dos puede transferir el título ([s. 319.22(2)(a)](" + S.s31922 + "))."
      ]
    },
    {
      "type": "p",
      "text": "En una venta privada, el estado solo acepta el traspaso si su nombre figura en el título como propietario ([s. 319.22(3)](" + S.s31922 + "))."
    },
    {
      "type": "p",
      "text": "Si todavía debe dinero por el carro, hable primero con el prestamista. Según el FLHSMV, no es legal vender un vehículo de forma privada mientras exista un gravamen (lien). Este debe saldarse, y el acreedor debe informarlo al FLHSMV antes del traspaso. En cambio, un concesionario con licencia de Florida puede recibir como parte de pago un carro con gravamen, sin pedir antes un título en papel."
    },
    {
      "type": "p",
      "text": "Florida también prohíbe estacionar un vehículo en venta en la vía pública o en propiedad privada sin permiso del dueño de esa propiedad."
    },
    {
      "type": "h2",
      "text": "Mantenga el seguro mientras el carro está en venta"
    },
    {
      "type": "p",
      "text": "Mientras el carro siga siendo suyo, el FLHSMV exige mantener sin interrupción la protección contra lesiones personales (PIP) y la responsabilidad por daños a la propiedad (PDL) durante todo el período de registro, aunque el vehículo no circule o no funcione ([requisitos de seguro del FLHSMV](" + S.ins + "))."
    },
    {
      "type": "p",
      "text": "Antes de permitir una prueba de manejo, pregunte a su agente cómo responde su póliza con otro conductor. Nuestro artículo sobre [prestar el carro y la responsabilidad del propietario](/es/blog/lending-your-car-florida-owner-liability) explica lo básico. Si ya pasó su placa a otro vehículo, el FLHSMV exige una placa temporal solo para demostraciones para realizar pruebas de manejo; para obtenerla necesita prueba de seguro."
    },
    {
      "type": "h2",
      "text": "Haga el traspaso del título con el comprador"
    },
    {
      "type": "p",
      "text": "El FLHSMV recomienda cerrar la operación en un centro de servicio para confirmar que el título ya no está a su nombre."
    },
    {
      "type": "p",
      "text": "En un título en papel, el vendedor llena la sección Transfer of Title by Seller con el nombre y la dirección del comprador, el millaje, el monto de la venta y la fecha. Ambos deben confirmar la declaración del odómetro. No declarar el millaje o falsearlo puede acarrear multas o cárcel ([HSMV 82050](" + S.notice + ")). No entregue un título firmado sin el nombre del comprador: la [s. 319.22(5)](" + S.s31922 + ") prohíbe transferir el título si en él no aparece el nombre de quien compra."
    },
    {
      "type": "p",
      "text": "Luego, el comprador solicita un título y un registro nuevos. Para comprar una placa necesita un seguro válido de Florida ([FLHSMV: gravámenes y títulos](" + S.titles + ")), así que acuerden estos detalles antes de la entrega."
    },
    {
      "type": "h2",
      "text": "Presente el aviso de venta en un plazo de 30 días"
    },
    {
      "type": "p",
      "text": "Según la [s. 319.22(2)(b)](" + S.s31922 + "), el propietario que vende un vehículo motorizado y se lo entrega al comprador debe avisar al FLHSMV **en un plazo de 30 días**. Incluye el número de identificación del vehículo (VIN), el nombre completo del comprador y una identificación personal o comercial, como su número de licencia. Pida estos datos el mismo día de la venta."
    },
    {
      "type": "p",
      "text": "Use el formulario HSMV 82050, Notice of Sale and/or Bill of Sale, y entréguelo en la oficina local del recaudador de impuestos (tax collector). Para un aviso de venta, el vendedor completa las secciones 1 y 3. Para un contrato de compraventa, lo completan ambas partes ([HSMV 82050](" + S.notice + ")). Esta obligación legal no se aplica a las ventas a un concesionario de vehículos con licencia ni a las que hace uno de ellos."
    },
    {
      "type": "p",
      "text": "El FLHSMV advierte que, si el comprador no solicita el título ni el registro y usted no presentó el formulario, pueden responsabilizarlo por el uso del vehículo después de la venta. Al presentar el aviso, se elimina su registro asociado al vehículo. Guarde copias del contrato de compraventa (el FLHSMV sugiere notarizarlo) y del título u otro comprobante de la venta."
    },
    {
      "type": "h2",
      "text": "Quite su placa"
    },
    {
      "type": "p",
      "text": "En Florida, la placa se queda con el vendedor, no con el carro. La sección [320.0609(2)(a)](" + S.s3200609 + ") obliga al propietario a quitarla cuando vende, intercambia o transfiere el vehículo, y después devolverla o pasarla a un vehículo de reemplazo. No la coloque en el otro carro hasta haber presentado la solicitud de transferencia."
    },
    {
      "type": "p",
      "text": "Según el FLHSMV, una placa desechada podría usarse en otro vehículo, y los peajes o infracciones quedarían asociados a su nombre y dirección ([FLHSMV: placas](" + S.plates + ")). Puede devolver una placa que ya no use en persona o por correo. Si la entrega en la oficina del recaudador de impuestos, guarde el recibo con los papeles de la venta."
    },
    {
      "type": "p",
      "text": "Florida contempla placas temporales de 30 días para las ventas privadas."
    },
    {
      "type": "h2",
      "text": "Cambie el seguro solo después de resolver lo de la placa"
    },
    {
      "type": "p",
      "text": "Las aseguradoras informan electrónicamente al FLHSMV de las cancelaciones y de los vehículos retirados de una póliza. Si el vehículo sigue registrado y no hay otra póliza activa informada, el departamento envía una carta ([FLHSMV: cartas sobre el seguro](" + S.letter + "))."
    },
    {
      "type": "ul",
      "items": [
        "**Va a reemplazar el carro.** Pida a su agente que coordine la cobertura del nuevo vehículo sin interrupciones y luego transfiera oficialmente la placa. Consulte los [requisitos mínimos del seguro de auto en Florida](/es/blog/florida-minimum-car-insurance-requirements).",
        "**No va a reemplazarlo.** Devuelva primero la placa. Solo después cancele el seguro o retire ese vehículo de la póliza. El FLHSMV indica que devolver la placa antes de cancelar evita suspensiones y cargos por restablecimiento.",
        "**Tiene un SR-22.** Hable con su agente antes de cancelar nada y pregúntele si la venta afecta su certificado; lea [qué pasa cuando se cancela o vence una póliza SR-22](/es/blog/sr22-policy-canceled-or-lapsed-florida)."
      ]
    },
    {
      "type": "p",
      "text": "Si ya le suspendieron la licencia, consulte nuestra guía sobre [la suspensión de licencia por falta de seguro en Florida](/es/blog/florida-license-suspended-no-insurance)."
    },
    {
      "type": "h2",
      "text": "Lista para el día de la venta"
    },
    {
      "type": "ol",
      "items": [
        "Confirme que tiene el título y que no queda ningún gravamen.",
        "Transfiera el título, de preferencia en un centro de servicio, y guarde copias.",
        "Quite la placa, transfiérala o devuélvala, y presente el aviso de venta.",
        "Pida a su agente que actualice el seguro y le confirme la fecha en que entra en vigor el cambio."
      ]
    },
    {
      "type": "p",
      "text": "La cobertura depende de su póliza; consulte con un agente con licencia antes de modificarla. Para actualizar o reemplazar su [seguro de auto en Florida City](/es/car-insurance-florida-city), [solicite una cotización](/es/quote) o llame a M&K Agency al [(305) 859-3953](tel:+13058593953)."
    }
  ],
  "faq": [
    {
      "q": "¿Cuánto tiempo tengo para informar la venta de un carro en Florida?",
      "a": "En una venta privada, tiene 30 días para avisar al FLHSMV. Conviene hacerlo cuanto antes."
    },
    {
      "q": "¿Puede el comprador quedarse con mi placa en el carro?",
      "a": "No. El vendedor debe quitar la placa y devolverla o transferirla a un vehículo de reemplazo."
    },
    {
      "q": "¿Puedo cancelar el seguro de auto el mismo día que vendo el carro?",
      "a": "Sí, si ya devolvió o transfirió oficialmente la placa. Si la póliza cubre otros carros, pida a su agente que le confirme cuál va a retirar."
    }
  ],
  "sources": [
    {
      "label": "FLHSMV: venta de un vehículo en Florida (en inglés)",
      "url": S.sell
    },
    {
      "label": "Estatutos de Florida, s. 319.22 (2026): transferencia del título de propiedad",
      "url": S.s31922
    },
    {
      "label": "FLHSMV: gravámenes y títulos electrónicos (en inglés)",
      "url": S.elt
    },
    {
      "label": "FLHSMV: gravámenes y títulos (en inglés)",
      "url": S.titles
    },
    {
      "label": "Formulario HSMV 82050 del FLHSMV: aviso de venta y/o contrato de compraventa (en inglés)",
      "url": S.notice
    },
    {
      "label": "Estatutos de Florida, s. 320.0609 (2026): transferencia y cambio de placas",
      "url": S.s3200609
    },
    {
      "label": "FLHSMV: placas y registro (en inglés)",
      "url": S.plates
    },
    {
      "label": "FLHSMV: requisitos de seguro en Florida (en inglés)",
      "url": S.ins
    },
    {
      "label": "FLHSMV: cartas sobre el seguro recibidas del departamento (en inglés)",
      "url": S.letter
    }
  ]
};

const ru: PostTranslation = {
  "title": "Продажа автомобиля во Флориде: передача тайтла, уведомление о продаже, номерные знаки и страховка",
  "metaTitle": "Как продать машину во Флориде: тайтл и страховка | M&K Agency",
  "description": "Продаёте машину во Флориде? Узнайте, как передать тайтл, подать уведомление о продаже в течение 30 дней, что делать с номерным знаком и автостраховкой.",
  "excerpt": "Передача ключей ещё не завершает частную продажу автомобиля. Разбираем, в каком порядке оформить тайтл, уведомить штат, решить вопрос с номером и изменить страховку.",
  "ogAlt": "Иллюстрация: автомобиль припаркован рядом с пальмой, рядом ключ, документы, снятый номерной знак и синий щит",
  "category": "Автострахование",
  "body": [
    {
      "type": "p",
      "text": "Когда вы продаёте автомобиль частному лицу во Флориде, после передачи машины остаётся сделать три вещи: переоформить документ о праве собственности — тайтл (title), сообщить штату о продаже и в правильном порядке решить вопросы с номерным знаком и страховкой. Если пропустить один из этих шагов, вас всё ещё могут привлечь к ответственности за автомобиль, на котором вы больше не ездите."
    },
    {
      "type": "p",
      "text": "Это руководство написано для частных продавцов. Если вы, наоборот, покупаете машину, прочитайте нашу статью о том, как [купить автомобиль во Флориде и оформить страховку](/ru/blog/buying-car-florida-insurance-registration)."
    },
    {
      "type": "h2",
      "text": "Проверьте тайтл, прежде чем выставлять машину на продажу"
    },
    {
      "type": "p",
      "text": "По информации Департамента безопасности дорожного движения и автотранспорта Флориды (FLHSMV), для законной продажи вы должны передать тайтл покупателю ([FLHSMV: продажа автомобиля](" + S.sell + "))."
    },
    {
      "type": "ul",
      "items": [
        "**Бумажный тайтл.** Если вы его потеряли, до продажи запросите дубликат по форме HSMV 82101 в центре обслуживания водителей и автовладельцев.",
        "**Электронный тайтл.** Покупатель и продавец могут вместе прийти в такой центр, оба с удостоверением личности с фотографией, чтобы оформить защищённую передачу тайтла и указать пробег. Если залога нет, владелец также может заказать бумажный тайтл через MyDMV Portal; обычно он приходит по почте в течение трёх-четырёх недель ([FLHSMV: электронные тайтлы](" + S.elt + ")).",
        "**Два владельца.** Если имена соединены словом «and», подписать документ должен каждый владелец или его представитель по доверенности. Если использовано слово «or», передать тайтл может любой из них ([ст. 319.22(2)(a)](" + S.s31922 + "))."
      ]
    },
    {
      "type": "p",
      "text": "При частной продаже штат примет передачу тайтла только в том случае, если в нём владельцем указаны вы ([ст. 319.22(3)](" + S.s31922 + "))."
    },
    {
      "type": "p",
      "text": "Если кредит за машину ещё не выплачен, сначала свяжитесь с кредитором. По данным FLHSMV, частная продажа автомобиля, находящегося в залоге (lien), незаконна. Залог нужно погасить, и кредитор должен сообщить об этом FLHSMV — только после этого можно передать тайтл. При обмене другое правило: дилер может принять в зачёт машину с непогашенным залогом, а перед сдачей автомобиля лицензированному дилеру Флориды заказывать бумажный тайтл не нужно."
    },
    {
      "type": "p",
      "text": "Во Флориде также запрещено ставить выставленный на продажу автомобиль в пределах полосы отвода общественной дороги или на частной территории без разрешения владельца."
    },
    {
      "type": "h2",
      "text": "Сохраняйте страховку, пока машина продаётся"
    },
    {
      "type": "p",
      "text": "Пока автомобиль принадлежит вам, FLHSMV требует непрерывного действия страховки от телесных повреждений (PIP) и ответственности за ущерб имуществу (PDL) в течение всего регистрационного периода, даже если машина стоит без движения или неисправна ([требования FLHSMV к страховке](" + S.ins + "))."
    },
    {
      "type": "p",
      "text": "Прежде чем дать покупателю прокатиться на машине, спросите агента, как ваш полис действует, когда за рулём другой человек. Основы описаны в статье о том, [что бывает, если дать свою машину другому](/ru/blog/lending-your-car-florida-owner-liability). Если вы уже купили другой автомобиль и перенесли на него номерной знак, FLHSMV требует оформить временный номер только для демонстрационных поездок, чтобы проводить тест-драйвы. Для его получения нужно подтверждение страховки."
    },
    {
      "type": "h2",
      "text": "Оформите передачу тайтла вместе с покупателем"
    },
    {
      "type": "p",
      "text": "FLHSMV советует обеим сторонам завершить сделку в центре обслуживания, где вы сможете убедиться, что тайтл больше не оформлен на вас."
    },
    {
      "type": "p",
      "text": "В бумажном тайтле продавец заполняет раздел Transfer of Title by Seller: имя и адрес покупателя, показания одометра, сумма продажи и дата. Обе стороны должны подтвердить сведения о пробеге. В форме уведомления о продаже предупреждается, что отсутствие этих сведений или ложные данные могут повлечь штраф или тюремное заключение ([HSMV 82050](" + S.notice + ")). Не отдавайте подписанный тайтл без имени покупателя: [ст. 319.22(5)](" + S.s31922 + ") запрещает передачу тайтла, если в нём не указано имя покупателя."
    },
    {
      "type": "p",
      "text": "Затем покупатель подаёт заявление на новый тайтл и регистрацию. Чтобы приобрести номерной знак, ему нужна действующая страховка Флориды ([FLHSMV: залоги и тайтлы](" + S.titles + ")), поэтому договоритесь об этом до передачи машины."
    },
    {
      "type": "h2",
      "text": "Подайте уведомление о продаже в течение 30 дней"
    },
    {
      "type": "p",
      "text": "Согласно [ст. 319.22(2)(b)](" + S.s31922 + "), владелец, который продал автомобиль и передал его покупателю, должен уведомить FLHSMV **в течение 30 дней**. В уведомлении указываются идентификационный номер автомобиля (VIN), полное имя покупателя и его личный или деловой идентификатор, например номер водительского удостоверения. Получите эти данные в день продажи."
    },
    {
      "type": "p",
      "text": "Используйте форму HSMV 82050, Notice of Sale and/or Bill of Sale, и подайте её в местный офис налогового инспектора (tax collector). Для уведомления о продаже продавец заполняет разделы 1 и 3. Если форма оформляется как договор купли-продажи, её заполняют обе стороны ([HSMV 82050](" + S.notice + ")). Эта обязанность не распространяется на продажу лицензированному автодилеру и на продажу таким дилером."
    },
    {
      "type": "p",
      "text": "FLHSMV предупреждает: если покупатель не подаст заявление на тайтл и регистрацию, а продавец не отправит форму, продавца могут привлечь к ответственности за действия, связанные с автомобилем после продажи. Подача формы снимает регистрацию продавца с этого автомобиля. Сохраните копии договора купли-продажи (FLHSMV рекомендует заверить его у нотариуса), а также тайтла или другого документа, подтверждающего продажу."
    },
    {
      "type": "h2",
      "text": "Снимите свой номерной знак"
    },
    {
      "type": "p",
      "text": "Во Флориде номерной знак остаётся у продавца, а не на машине. Статья [320.0609(2)(a)](" + S.s3200609 + ") обязывает владельца снять номер при продаже, обмене или иной передаче автомобиля, а затем сдать его или перенести на другую машину. Не прикрепляйте номер к новому автомобилю, пока не подали заявление о переносе."
    },
    {
      "type": "p",
      "text": "FLHSMV отмечает, что выброшенный номер кто-нибудь может повесить на другую машину: тогда неоплаченные проезды по платным дорогам или нарушения, зафиксированные камерами, будут связаны с вашим именем и адресом ([FLHSMV: номерные знаки](" + S.plates + ")). Ненужный номер можно сдать лично или отправить по почте. При сдаче в офисе налогового инспектора вам выдадут квитанцию — храните её вместе с документами о продаже."
    },
    {
      "type": "p",
      "text": "Для частных продаж во Флориде предусмотрены временные номерные знаки на 30 дней."
    },
    {
      "type": "h2",
      "text": "Меняйте страховку только после решения вопроса с номером"
    },
    {
      "type": "p",
      "text": "Страховые компании в электронном виде сообщают FLHSMV об отмене полисов и об исключении автомобилей из полиса. Если у машины сохраняется действующая регистрация и сведений о другом активном полисе нет, департамент присылает письмо ([FLHSMV: письма по вопросам страховки](" + S.letter + "))."
    },
    {
      "type": "ul",
      "items": [
        "**Вы покупаете машину взамен.** Попросите агента согласовать страховку нового автомобиля так, чтобы не было перерыва, и затем официально перенесите номер. См. [минимальные требования к автострахованию во Флориде](/ru/blog/florida-minimum-car-insurance-requirements).",
        "**Вы не покупаете другую машину.** Сначала сдайте номерной знак. Только после этого отменяйте страховку или исключайте автомобиль из полиса. FLHSMV указывает, что сдача номера до отмены страховки позволяет избежать приостановки прав и сборов за их восстановление.",
        "**У вас есть SR-22.** Поговорите с агентом, прежде чем что-либо отменять, и спросите, как продажа повлияет на ваш сертификат. Подробнее — в статье о том, [что происходит при отмене или прекращении полиса SR-22](/ru/blog/sr22-policy-canceled-or-lapsed-florida)."
      ]
    },
    {
      "type": "p",
      "text": "Если ваши права уже приостановлены, прочитайте руководство о [приостановке прав во Флориде из-за отсутствия страховки](/ru/blog/florida-license-suspended-no-insurance)."
    },
    {
      "type": "h2",
      "text": "Что сделать в день продажи"
    },
    {
      "type": "ol",
      "items": [
        "Убедитесь, что тайтл у вас есть и залог погашен.",
        "Передайте тайтл, желательно в центре обслуживания, и сохраните копии.",
        "Снимите номерной знак, перенесите или сдайте его и подайте уведомление о продаже.",
        "Попросите агента изменить страховку и подтвердить дату, с которой действуют изменения."
      ]
    },
    {
      "type": "p",
      "text": "Страховое покрытие зависит от условий вашего полиса, поэтому перед изменениями поговорите с лицензированным агентом. Если нужно обновить или заменить [автостраховку во Флорида-Сити](/ru/car-insurance-florida-city), [запросите расчёт](/ru/quote) или позвоните в M&K Agency по телефону [(305) 859-3953](tel:+13058593953). Вы также можете обратиться к [русскоговорящему страховому агенту](/ru/russian-speaking-insurance-agent-miami)."
    }
  ],
  "faq": [
    {
      "q": "В какой срок нужно сообщить о продаже машины во Флориде?",
      "a": "При частной продаже нужно уведомить FLHSMV в течение 30 дней. Если подать уведомление в день продажи или вскоре после неё, вы защитите свои интересы, не дожидаясь, пока покупатель зарегистрирует автомобиль."
    },
    {
      "q": "Может ли покупатель оставить на машине мой номерной знак?",
      "a": "Нет. Продавец обязан снять номер и сдать его или перенести на другой автомобиль."
    },
    {
      "q": "Можно ли отменить автостраховку в день продажи машины?",
      "a": "Да, если вы уже сдали номерной знак или официально перенесли его. Если полис покрывает другие автомобили, попросите агента подтвердить, какой именно автомобиль исключается."
    }
  ],
  "sources": [
    {
      "label": "FLHSMV: продажа автомобиля во Флориде (на англ.)",
      "url": S.sell
    },
    {
      "label": "Законодательство Флориды, ст. 319.22 (2026): передача права собственности",
      "url": S.s31922
    },
    {
      "label": "FLHSMV: электронные залоги и титулы (на англ.)",
      "url": S.elt
    },
    {
      "label": "FLHSMV: залоги и титулы (на англ.)",
      "url": S.titles
    },
    {
      "label": "Форма FLHSMV HSMV 82050: уведомление о продаже и договор купли-продажи (на англ.)",
      "url": S.notice
    },
    {
      "label": "Законодательство Флориды, ст. 320.0609 (2026): перенос и замена номерных знаков",
      "url": S.s3200609
    },
    {
      "label": "FLHSMV: номерные знаки и регистрация (на англ.)",
      "url": S.plates
    },
    {
      "label": "FLHSMV: требования Флориды к автострахованию (на англ.)",
      "url": S.ins
    },
    {
      "label": "FLHSMV: письма от департамента по вопросам страховки (на англ.)",
      "url": S.letter
    }
  ]
};

export const post: BlogPost = {
  slug: 'selling-car-florida-title-plate-insurance',
  datePublished: '2026-12-31',
  translations: { en, es, ru },
};
