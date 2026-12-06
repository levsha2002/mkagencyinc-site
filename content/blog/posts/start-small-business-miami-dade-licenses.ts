import type { BlogPost, PostTranslation } from '../types';

// Refreshed 2026-12-06 (ET) with a year-end renewal angle. Every fact re-checked that morning against official
// sources only (raw statute text in /workspace/sbl/raw/):
// - Miami-Dade Tax Collector, Local Business Tax Receipt page: receipt per place of business and per classification;
//   a municipality may require its own receipt; businesses in a municipality need city + county receipts; tax year
//   Oct 1 - Sep 30; not renewed by Sep 30 = delinquent; 10% in October + 5% each later month, max 25%; up to $250
//   more under s. 205.053(3) if unpaid 150 days after the initial notice; mailed renewals are courtesy reminders;
//   receipts may be transferred on change of ownership, location or trade name; s. 205.0532 attestation (Cuba) via
//   consenthub, allow up to 3 business days before printing. Tax Collector news release Sep 10, 2026 (county receipt
//   does not replace a city receipt; renewal = payment + consent).
// - s. 205.053 (2026): due Sep 30, penalty schedule, (2) 25% for operating without a receipt, (3) 150 days / $250.
// - Sunbiz File Annual Report page: report required every year to stay active, not a financial statement; $400 late
//   fee after May 1 for profit corporations, LLCs, LPs, LLLPs; not filed by third Friday of September =
//   administratively dissolved/revoked. s. 605.0212(3) / s. 607.1622(4): Jan 1 - May 1 window; 607.1622(6).
// - Sunbiz Fictitious Name Renewal page: valid 5 years, expires Dec 31 of the final year; expired names cannot be
//   renewed or reinstated. s. 865.09(5)-(6) (2026): expiry Dec 31 of the 5th calendar year; renew Jan 1 - Dec 31.
// - DBPR (myfloridalicense.custhelp.com answer 1364, updated 09/09/2025): certified contractors renew Aug 31 of even
//   years, registered contractors Aug 31 of odd years.
// - s. 489.115(1), (4)(a), (5)(a); s. 489.116(1); s. 489.128(1)-(2) (2026).
// - s. 212.18(3) (2026) DOR registration; s. 440.02(17)(b)2. (2026) 4+ employees / 1+ in construction.
// Not used: Sunbiz filing fee amounts other than the $400 late fee; DBPR renewal fees; municipal receipt rules for
// individual cities (not verified). No insurers named; no rates.

const L = (range: string, ch: string, sec: string) =>
  `https://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=${range}/${ch}/Sections/${ch}.${sec}.html`;
const S = {
  lbtr: 'https://www.mdctaxcollector.gov/services/local-business-tax-receipt',
  s205053: L('0200-0299', '0205', '053'),
  fn: 'https://dos.fl.gov/sunbiz/manage-business/efile/fictitious-name-renewal/',
  s86509: L('0800-0899', '0865', '09'),
  ar: 'https://dos.fl.gov/sunbiz/manage-business/efile/annual-report/',
  s6050212: L('0600-0699', '0605', '0212'),
  s6071622: L('0600-0699', '0607', '1622'),
  cilb: 'https://myfloridalicense.custhelp.com/app/answers/detail/a_id/1364/',
  dbpr: 'https://www2.myfloridalicense.com/services-requiring-a-dbpr-license/',
  s489115: L('0400-0499', '0489', '115'),
  s489116: L('0400-0499', '0489', '116'),
  s489128: L('0400-0499', '0489', '128'),
  sunbiz: 'https://dos.fl.gov/sunbiz/start-business/',
  s21218: L('0200-0299', '0212', '18'),
  s44002: L('0400-0499', '0440', '02'),
};
const TEL = '[(305) 859-3953](tel:+13058593953)';

const en: PostTranslation = {
  title: 'Miami-Dade Small Business Licenses: Start-Up Steps and Year-End Renewals',
  metaTitle: 'Miami-Dade Business Licenses & Year-End Renewals | M&K Agency',
  description: 'Year-end check for Miami-Dade businesses: late business tax receipts, fictitious names expiring Dec. 31, Sunbiz reports from Jan. 1 and DBPR license cycles.',
  ogAlt: 'Flat illustration of a small storefront with an awning, a wall calendar, a document with a seal and a blue shield',
  excerpt: 'December is a good time to check that your business paperwork is current. Here is the Miami-Dade renewal calendar, what to do if a date already passed, and the start-up steps for new owners.',
  category: 'Business insurance',
  body: [
    { type: 'p', text: 'Year-end is when many owners close the books and plan the next one. It is also a good moment to confirm that every registration behind your business is current. In Miami-Dade that usually means three levels of government: the state, the county and sometimes your city. Below is the renewal calendar as the official sources state it, what to do if a date already passed, and the start-up order for new owners. Facts checked on December 6, 2026.' },
    { type: 'h2', text: 'The renewal calendar at a glance' },
    { type: 'ul', items: [
      '**County business tax receipt:** valid October 1 to September 30 and due by September 30 every year ([Miami-Dade Tax Collector](' + S.lbtr + ')).',
      '**Fictitious name:** valid for five years and expires on **December 31** of the final year; the renewal is filed between January 1 and December 31 of that year ([Sunbiz](' + S.fn + ')).',
      '**Sunbiz annual report for LLCs and corporations:** filed between **January 1 and May 1** every year ([s. 605.0212](' + S.s6050212 + '), [s. 607.1622](' + S.s6071622 + ')).',
      '**State construction contractor licenses:** certified contractors renew on August 31 of even-numbered years, registered contractors on August 31 of odd-numbered years ([DBPR](' + S.cilb + ')).',
    ] },
    { type: 'h2', text: 'Missed the September 30 business tax deadline?' },
    { type: 'p', text: 'Miami-Dade requires a **Local Business Tax Receipt** for each place of business and for each separate business classification at the same location. If you operate inside a city such as Homestead or Florida City, you need the city’s receipt as well as the county’s; one does not replace the other ([Tax Collector](' + S.lbtr + ')).' },
    { type: 'p', text: 'A receipt that was not renewed by September 30 is now delinquent. Under [s. 205.053](' + S.s205053 + ') and the county’s page, the penalty is 10% for October plus 5% for each later month, up to 25% of the tax. If the tax is still unpaid 150 days after the initial notice, an extra penalty of up to $250 and collection costs can apply.' },
    { type: 'p', text: 'Renewal has two parts. You pay through the Tax Collector’s online system, and you complete a separate online attestation, required by s. 205.0532, that the business does not do business with Cuba in violation of federal law. The receipt is not available to print until the attestation is done, and the office asks you to allow up to three business days. The renewal notice the county mails is only a courtesy reminder, so a lost letter does not move the deadline. If you changed owners, location or trade name this year, the county says the receipt may be transferred; ask before assuming the old one still covers you.' },
    { type: 'h2', text: 'Fictitious names that expire December 31' },
    { type: 'p', text: 'If you trade under a name other than your legal name, that name is registered with the Division of Corporations under [s. 865.09](' + S.s86509 + '). A registration runs until December 31 of the fifth calendar year, counting the year of registration as the first. A name registered or last renewed in 2022, for example, expires on December 31, 2026. The renewal can be filed from January 1 through December 31 of the expiration year.' },
    { type: 'p', text: 'Don’t let this one slide into January. According to Sunbiz, an expired fictitious name **cannot be renewed or reinstated**; you have to file a new registration. If that name is on your trucks, invoices, contracts and insurance policy, a lapse can leave you with paperwork that no longer matches. Search your registration on Sunbiz to see its expiration year.' },
    { type: 'h2', text: 'The Sunbiz annual report opens January 1' },
    { type: 'p', text: 'Florida LLCs and corporations file an annual report every year, whether or not anything changed. It confirms or updates the state’s record (addresses, registered agent, managers or officers); it is not a financial statement. The Division’s [annual report page](' + S.ar + ') says profit corporations, LLCs and limited partnerships that pay after May 1 owe a $400 late fee, and an entity that has not filed by the third Friday of September is administratively dissolved or revoked. A corporation that has not filed also cannot bring a lawsuit in a Florida court until it catches up ([s. 607.1622](' + S.s6071622 + ')).' },
    { type: 'h2', text: 'Contractors: license status and the insurance affidavit' },
    { type: 'p', text: 'Under [s. 489.115](' + S.s489115 + '), no one may engage in the business of contracting in Florida without being certified or registered in the proper classification, and the license is renewed every two years. Certified construction licenses came due on August 31, 2026, so the next certified deadline is August 31, 2028; registered contractors are due on August 31, 2027 ([DBPR](' + S.cilb + ')). Other boards set their own dates, so go by the expiration on your own license.' },
    { type: 'p', text: 'Two parts of chapter 489 tie straight to insurance. Before a license is issued or renewed, the applicant signs an affidavit that they carry **workers’ compensation** as required by chapter 440, plus **public liability and property damage insurance** in amounts set by board rule (s. 489.115(5)(a)). And a delinquent license does not let you work: [s. 489.116](' + S.s489116 + ') bars contracting without an active certificate or registration. Contracts entered into by an unlicensed contractor cannot be enforced by that contractor, and no lien claim exists for the work ([s. 489.128](' + S.s489128 + ')).' },
    { type: 'h2', text: 'Opening a new business? The order still matters' },
    { type: 'ol', items: [
      '**Pick a structure and register it.** Corporations, LLCs and partnerships are formed through Sunbiz ([Start a Business](' + S.sunbiz + ')). A sole proprietor working under their own legal name does not file a formation document there.',
      '**Register a fictitious name** before you do business under any trade name ([s. 865.09](' + S.s86509 + ')).',
      '**Get the city and county business tax receipts** for each location and classification.',
      '**Check for a state license.** DBPR keeps a list of [services requiring a DBPR license](' + S.dbpr + '), from construction and electrical work to cosmetology, barbers and food service.',
      '**Register with the Department of Revenue** before you make taxable sales ([s. 212.18(3)](' + S.s21218 + ')).',
      '**Plan for employees.** Florida’s workers’ compensation law generally applies at four or more employees, or at one or more in the construction industry ([s. 440.02](' + S.s44002 + ')).',
    ] },
    { type: 'h2', text: 'Insurance certificates travel with your licenses' },
    { type: 'p', text: 'General contractors, property managers and commercial clients often ask for a certificate of insurance showing general liability and workers’ compensation (or a valid exemption) before you start, and some building departments ask for proof of coverage when a permit is pulled. When your policy renews, the certificates you handed out last year show old dates, so plan to send fresh ones. Our guides to [certificates of insurance for contractors](/en/blog/certificate-of-insurance-contractors-florida), [collecting certificates from subcontractors](/en/blog/subcontractor-insurance-certificates-florida) and the [workers’ comp exemption in construction](/en/blog/workers-comp-exemption-florida-construction) go deeper. For the coverage itself, see [contractor insurance in Florida](/en/contractor-insurance-florida) or our [commercial insurance page](/en/commercial-insurance-florida-city).' },
    { type: 'callout', title: 'Reviewing coverage along with your paperwork?', text: '[Request a quote](/en/quote) or call ' + TEL + ', Monday to Friday 9 a.m. to 6 p.m., Saturday by appointment. A licensed agent can go over your business policies in English, Spanish or Russian. This is general information, not legal or tax advice; requirements depend on your business and location.' },
  ],
  faq: [
    { q: 'I missed September 30. Can I still renew my Miami-Dade business tax receipt?', a: 'Yes. A late receipt is delinquent, and you should renew it with the Tax Collector as soon as you can. The penalty is 10% for October and 5% for each later month, up to 25% of the tax, and more can apply after 150 days from the first notice.' },
    { q: 'How do I find out when my fictitious name expires?', a: 'Search your registration on Sunbiz. Registrations run until December 31 of the fifth calendar year, and an expired name cannot be renewed, only registered again.' },
    { q: 'When can I file the 2027 Sunbiz annual report?', a: 'Florida law sets the window for LLCs and corporations at January 1 to May 1 each year. Profit entities that pay late owe a late fee, and not filing by the third Friday of September leads to administrative dissolution.' },
    { q: 'Does a Florida contractor license require insurance?', a: 'Yes. Under s. 489.115(5)(a), an applicant for a new or renewed certificate or registration attests to workers’ compensation coverage as required by chapter 440 and to public liability and property damage insurance in amounts set by board rule.' },
  ],
  sources: [
    { label: 'Miami-Dade Tax Collector: Local Business Tax Receipt', url: S.lbtr },
    { label: 'Florida Statutes s. 205.053 (2026): business tax receipts, due dates and penalties', url: S.s205053 },
    { label: 'Florida Division of Corporations (Sunbiz): Fictitious Name Renewal', url: S.fn },
    { label: 'Florida Statutes s. 865.09 (2026): fictitious names', url: S.s86509 },
    { label: 'Florida Division of Corporations (Sunbiz): File Annual Report', url: S.ar },
    { label: 'Florida Statutes s. 605.0212 (2026): LLC annual report', url: S.s6050212 },
    { label: 'Florida Statutes s. 607.1622 (2026): corporation annual report', url: S.s6071622 },
    { label: 'Florida DBPR: When do I renew my Construction Contractor license?', url: S.cilb },
    { label: 'Florida DBPR: Services Requiring a DBPR License', url: S.dbpr },
    { label: 'Florida Statutes ss. 489.115, 489.116 and 489.128 (2026): contractor licensing', url: S.s489115 },
    { label: 'Florida Division of Corporations (Sunbiz): Start a Business', url: S.sunbiz },
    { label: 'Florida Statutes s. 440.02 (2026): workers’ compensation definitions', url: S.s44002 },
  ],
};

const es: PostTranslation = {
  title: 'Licencias para pequeños negocios en Miami-Dade: cómo empezar y qué renovar a fin de año',
  metaTitle: 'Licencias de negocio en Miami-Dade y renovaciones | M&K Agency',
  description: 'Fin de año para negocios en Miami-Dade: recibo de impuesto local atrasado, nombres ficticios que vencen el 31 de dic., reporte anual de Sunbiz y licencias DBPR.',
  ogAlt: 'Ilustración plana de un pequeño local con toldo, un calendario, un documento con sello y un escudo azul',
  excerpt: 'Diciembre es buen momento para revisar que los papeles de su negocio estén al día. Aquí tiene el calendario de renovaciones en Miami-Dade, qué hacer si ya se le pasó una fecha y los pasos para abrir un negocio nuevo.',
  category: 'Seguro comercial',
  body: [
    { type: 'p', text: 'En diciembre muchos dueños cierran las cuentas del año y planifican el próximo. También es buen momento para confirmar que cada registro de su negocio está vigente. En Miami-Dade eso implica al estado, al condado y, a veces, a la ciudad. Aquí tiene el calendario oficial de renovaciones, qué hacer si ya se le pasó una fecha y el orden para abrir. Datos verificados el 6 de diciembre de 2026.' },
    { type: 'h2', text: 'El calendario de renovaciones, de un vistazo' },
    { type: 'ul', items: [
      '**Recibo de impuesto local del condado:** vale del 1 de octubre al 30 de septiembre y se paga a más tardar el 30 de septiembre ([Recaudador de Impuestos de Miami-Dade](' + S.lbtr + ')).',
      '**Nombre ficticio:** vale cinco años y vence el **31 de diciembre** del último año; la renovación se presenta entre el 1 de enero y el 31 de diciembre de ese año ([Sunbiz](' + S.fn + ')).',
      '**Reporte anual de Sunbiz para LLC y corporaciones:** se presenta entre el **1 de enero y el 1 de mayo** de cada año ([sección 605.0212](' + S.s6050212 + '), [sección 607.1622](' + S.s6071622 + ')).',
      '**Licencias estatales de contratista de construcción:** los contratistas certificados renuevan el 31 de agosto de los años pares y los registrados, el 31 de agosto de los años impares ([DBPR](' + S.cilb + ')).',
    ] },
    { type: 'h2', text: '¿Se le pasó el 30 de septiembre con el impuesto local?' },
    { type: 'p', text: 'Miami-Dade exige un **Local Business Tax Receipt** por cada local y por cada clasificación de negocio distinta en el mismo lugar. Si su negocio está dentro de una ciudad, como Homestead o Florida City, necesita el recibo de la ciudad y también el del condado; uno no sustituye al otro ([Recaudador de Impuestos](' + S.lbtr + ')).' },
    { type: 'p', text: 'Si no renovó antes del 30 de septiembre, su recibo ya está moroso. Según la [sección 205.053](' + S.s205053 + ') y la página del condado, el recargo es del 10% en octubre y un 5% adicional por cada mes siguiente, con un tope del 25% del impuesto. Si a los 150 días del primer aviso sigue sin pagar, se puede sumar una multa de hasta $250 más los costos de cobro.' },
    { type: 'p', text: 'La renovación tiene dos partes. Usted paga en el sistema en línea del Recaudador y, aparte, completa una declaración en línea, exigida por la sección 205.0532, de que el negocio no hace negocios con Cuba en violación de la ley federal. El recibo no se puede imprimir hasta completar esa declaración. El aviso que el condado manda por correo es solo un recordatorio de cortesía: si no le llegó, la fecha límite no cambia. Si este año cambió de dueño, de local o de nombre comercial, el condado indica que el recibo se puede transferir.' },
    { type: 'h2', text: 'Nombres ficticios que vencen el 31 de diciembre' },
    { type: 'p', text: 'Si opera con un nombre distinto a su nombre legal, ese nombre está registrado ante la División de Corporaciones según la [sección 865.09](' + S.s86509 + '). El registro dura hasta el 31 de diciembre del quinto año calendario, contando como primero el año en que se registró. Un nombre registrado o renovado por última vez en 2022 vence, por ejemplo, el 31 de diciembre de 2026. La renovación se puede presentar del 1 de enero al 31 de diciembre del año en que vence.' },
    { type: 'p', text: 'No lo deje para enero. Según Sunbiz, un nombre ficticio vencido **no se puede renovar ni reactivar**: hay que presentar un registro nuevo. Si ese nombre aparece en sus camionetas, facturas, contratos y póliza, sus papeles podrían dejar de coincidir.' },
    { type: 'h2', text: 'El reporte anual de Sunbiz abre el 1 de enero' },
    { type: 'p', text: 'Las LLC y corporaciones de Florida presentan un reporte anual cada año, aunque nada haya cambiado. Confirma o actualiza los datos del estado (direcciones, agente registrado, gerentes u oficiales); no es un estado financiero. La [página del reporte anual](' + S.ar + ') de la División indica que las corporaciones con fines de lucro, las LLC y las sociedades limitadas que paguen después del 1 de mayo deben un recargo de $400, y que la entidad que no lo presente antes del tercer viernes de septiembre queda disuelta o revocada administrativamente.' },
    { type: 'h2', text: 'Contratistas: licencia activa y la declaración de seguros' },
    { type: 'p', text: 'Según la [sección 489.115](' + S.s489115 + '), nadie puede dedicarse a la contratación en Florida sin estar certificado o registrado en la clasificación correspondiente, y la licencia se renueva cada dos años. Las licencias de construcción certificadas vencieron el 31 de agosto de 2026, así que la próxima fecha para los certificados es el 31 de agosto de 2028; los contratistas registrados renuevan el 31 de agosto de 2027 ([DBPR](' + S.cilb + ')). Otras juntas tienen sus propias fechas; guíese por el vencimiento de su propia licencia.' },
    { type: 'p', text: 'Dos partes del capítulo 489 tocan los seguros. Antes de emitir o renovar una licencia, el solicitante firma una declaración jurada de que tiene **compensación laboral** según el capítulo 440, además de **seguro de responsabilidad civil y de daños a la propiedad** por los montos que fija la junta (sección 489.115(5)(a)). Y con la licencia morosa no puede trabajar: la [sección 489.116](' + S.s489116 + ') prohíbe contratar sin una certificación o registro activo. Los contratos que firma un contratista sin licencia no los puede hacer cumplir ese contratista, y no tiene derecho a lien por el trabajo ([sección 489.128](' + S.s489128 + ')).' },
    { type: 'h2', text: '¿Va a abrir un negocio? El orden sigue importando' },
    { type: 'ol', items: [
      '**Elija la estructura y regístrela.** Las corporaciones, LLC y sociedades se forman ante Sunbiz ([Start a Business](' + S.sunbiz + ')).',
      '**Registre el nombre ficticio** antes de operar con cualquier nombre comercial ([sección 865.09](' + S.s86509 + ')).',
      '**Saque los recibos de impuesto local** de la ciudad y del condado para cada local y clasificación.',
      '**Vea si necesita licencia del estado.** El DBPR publica la lista de [servicios que requieren licencia](' + S.dbpr + '), desde construcción y electricidad hasta cosmetología, barberías y servicio de comida.',
      '**Regístrese en el Departamento de Ingresos** antes de hacer ventas sujetas a impuesto ([sección 212.18(3)](' + S.s21218 + ')).',
      '**Piense en los empleados.** La ley de compensación laboral de Florida por lo general aplica desde cuatro empleados, o desde uno en la industria de la construcción ([sección 440.02](' + S.s44002 + ')).',
    ] },
    { type: 'h2', text: 'Los certificados de seguro acompañan a sus licencias' },
    { type: 'p', text: 'Contratistas generales, administradores de propiedades y clientes comerciales suelen pedir un certificado de seguro con responsabilidad general y compensación laboral (o una exención válida) antes de empezar, y algunos departamentos de construcción piden prueba de cobertura al sacar un permiso. Cuando su póliza se renueva, los certificados del año pasado quedan con fechas viejas: envíe unos nuevos. Profundizamos en nuestras guías sobre [certificados de seguro para contratistas](/es/blog/certificate-of-insurance-contractors-florida), [certificados de los subcontratistas](/es/blog/subcontractor-insurance-certificates-florida) y la [exención de compensación laboral en construcción](/es/blog/workers-comp-exemption-florida-construction). Para la cobertura en sí, vea [seguro para contratistas en Florida](/es/contractor-insurance-florida) o nuestra [página de seguro comercial](/es/commercial-insurance-florida-city).' },
    { type: 'callout', title: '¿Revisa sus seguros junto con los papeles?', text: '[Pida una cotización](/es/quote) o llame al ' + TEL + ', de lunes a viernes de 9 a.m. a 6 p.m., sábados con cita. Un agente con licencia revisa las pólizas de su negocio en español, inglés o ruso. Esto es información general, no asesoría legal ni fiscal; los requisitos dependen de su negocio y su ubicación.' },
  ],
  faq: [
    { q: 'Se me pasó el 30 de septiembre. ¿Todavía puedo renovar mi recibo de impuesto local de Miami-Dade?', a: 'Sí. El recibo atrasado queda moroso; renuévelo con el Recaudador cuanto antes. El recargo sube cada mes desde octubre hasta un tope del 25% del impuesto.' },
    { q: '¿Cómo sé cuándo vence mi nombre ficticio?', a: 'Busque su registro en Sunbiz. El registro dura hasta el 31 de diciembre del quinto año calendario, y un nombre vencido no se puede renovar: hay que registrarlo de nuevo.' },
    { q: '¿Cuándo puedo presentar el reporte anual 2027 en Sunbiz?', a: 'La ley de Florida fija el plazo para LLC y corporaciones entre el 1 de enero y el 1 de mayo de cada año. Después hay recargo para las entidades con fines de lucro.' },
    { q: '¿La licencia de contratista en Florida exige tener seguro?', a: 'Sí. Según la sección 489.115(5)(a), quien solicita o renueva una certificación o registro declara que tiene compensación laboral según el capítulo 440 y seguro de responsabilidad civil y de daños a la propiedad por los montos que fija la junta.' },
  ],
  sources: [
    { label: 'Recaudador de Impuestos de Miami-Dade: Local Business Tax Receipt (en inglés)', url: S.lbtr },
    { label: 'Estatutos de Florida, sección 205.053 (2026): fechas y recargos del impuesto local (en inglés)', url: S.s205053 },
    { label: 'División de Corporaciones (Sunbiz): renovación de nombre ficticio (en inglés)', url: S.fn },
    { label: 'Estatutos de Florida, sección 865.09 (2026): nombres ficticios (en inglés)', url: S.s86509 },
    { label: 'División de Corporaciones (Sunbiz): reporte anual (en inglés)', url: S.ar },
    { label: 'Estatutos de Florida, sección 605.0212 (2026): reporte anual de las LLC (en inglés)', url: S.s6050212 },
    { label: 'Estatutos de Florida, sección 607.1622 (2026): reporte anual de las corporaciones (en inglés)', url: S.s6071622 },
    { label: 'DBPR: renovación de la licencia de contratista de construcción (en inglés)', url: S.cilb },
    { label: 'DBPR: servicios que requieren licencia (en inglés)', url: S.dbpr },
    { label: 'Estatutos de Florida, secciones 489.115, 489.116 y 489.128 (2026): licencias de contratistas (en inglés)', url: S.s489115 },
    { label: 'División de Corporaciones (Sunbiz): Start a Business (en inglés)', url: S.sunbiz },
    { label: 'Estatutos de Florida, sección 440.02 (2026): definiciones de compensación laboral (en inglés)', url: S.s44002 },
  ],
};

const ru: PostTranslation = {
  title: 'Лицензии для малого бизнеса в Майами-Дейд: с чего начать и что продлить в конце года',
  metaTitle: 'Лицензии бизнеса в Майами-Дейд: продление | M&K Agency',
  description: 'Конец года для бизнеса в Майами-Дейд: просроченный business tax receipt, fictitious name до 31 декабря, годовой отчёт на Sunbiz и сроки лицензий DBPR.',
  ogAlt: 'Плоская иллюстрация: небольшой магазин с навесом, календарь, документ с печатью и синий щит',
  excerpt: 'Декабрь — хорошее время проверить, всё ли в порядке с документами бизнеса. Календарь продлений в Майами-Дейд, что делать, если срок уже прошёл, и порядок шагов для тех, кто только открывается.',
  category: 'Коммерческое страхование',
  body: [
    { type: 'p', text: 'В декабре многие владельцы подводят итоги года, планируют следующий и наконец открывают конверт, отложенный ещё в сентябре. Самое время убедиться, что все регистрации вашего бизнеса действуют. В Майами-Дейд речь обычно идёт о трёх уровнях власти: штате, округе и иногда городе. Ниже — календарь продлений по официальным источникам, что делать, если срок уже пропущен, и порядок шагов для нового бизнеса. Факты проверены 6 декабря 2026 года.' },
    { type: 'h2', text: 'Календарь продлений коротко' },
    { type: 'ul', items: [
      '**Окружной business tax receipt:** действует с 1 октября по 30 сентября, оплатить нужно до 30 сентября каждого года ([налоговый сборщик Майами-Дейд](' + S.lbtr + ')).',
      '**Fictitious name (торговое имя):** действует пять лет и истекает **31 декабря** последнего года; продление подаётся с 1 января по 31 декабря этого года ([Sunbiz](' + S.fn + ')).',
      '**Годовой отчёт на Sunbiz для LLC и корпораций:** подаётся с **1 января по 1 мая** каждого года ([ст. 605.0212](' + S.s6050212 + '), [ст. 607.1622](' + S.s6071622 + ')).',
      '**Лицензии строительных подрядчиков штата:** certified-подрядчики продлевают их 31 августа чётных лет, registered — 31 августа нечётных ([DBPR](' + S.cilb + ')).',
    ] },
    { type: 'h2', text: 'Пропустили 30 сентября с местным налогом?' },
    { type: 'p', text: 'Округ Майами-Дейд требует **Local Business Tax Receipt** на каждое место ведения бизнеса и на каждый отдельный вид деятельности по одному адресу. Если бизнес находится в городе, например в Хомстеде или Флорида-Сити, нужен и городской receipt, и окружной: один не заменяет другой ([налоговый сборщик](' + S.lbtr + ')).' },
    { type: 'p', text: 'Если receipt не продлили до 30 сентября, он уже просрочен. По [ст. 205.053](' + S.s205053 + ') и странице округа штраф составляет 10% за октябрь и ещё по 5% за каждый следующий месяц, но не больше 25% суммы налога. Если через 150 дней после первого уведомления налог так и не оплачен, может добавиться штраф до $250 и расходы на взыскание. Иначе говоря, штраф растёт каждый месяц, пока вы не продлите receipt.' },
    { type: 'p', text: 'Продление состоит из двух частей. Вы оплачиваете налог в онлайн-системе налогового сборщика и отдельно заполняете онлайн-декларацию (её требует ст. 205.0532) о том, что бизнес не ведёт дел с Кубой в нарушение федерального закона. Распечатать receipt можно только после декларации, и офис просит закладывать до трёх рабочих дней. Уведомление, которое округ присылает по почте, — лишь напоминание из вежливости: если письмо не пришло, срок не переносится. Если в этом году сменились владелец, адрес или торговое имя, округ сообщает, что receipt можно перевести; уточните это, а не рассчитывайте, что старый документ продолжает действовать.' },
    { type: 'h2', text: 'Fictitious name, который истекает 31 декабря' },
    { type: 'p', text: 'Если вы работаете под названием, отличным от вашего юридического имени, оно зарегистрировано в Division of Corporations по [ст. 865.09](' + S.s86509 + '). Регистрация действует до 31 декабря пятого календарного года, причём год регистрации считается первым. Например, название, зарегистрированное или последний раз продлённое в 2022 году, истекает 31 декабря 2026 года. Продлить его можно с 1 января по 31 декабря года окончания.' },
    { type: 'p', text: 'Не откладывайте это на январь. По данным Sunbiz, истёкший fictitious name **нельзя ни продлить, ни восстановить** — придётся регистрировать заново. Если это название стоит на ваших машинах, счетах, договорах и в страховом полисе, после такого перерыва документы могут перестать совпадать. Найдите свою регистрацию на Sunbiz и посмотрите год окончания.' },
    { type: 'h2', text: 'Годовой отчёт на Sunbiz открывается 1 января' },
    { type: 'p', text: 'LLC и корпорации Флориды подают annual report каждый год, даже если ничего не изменилось. Отчёт подтверждает или обновляет данные в реестре штата (адреса, registered agent, менеджеры или должностные лица); это не финансовая отчётность. На [странице годового отчёта](' + S.ar + ') Division указано, что коммерческие корпорации, LLC и limited partnerships, оплатившие отчёт после 1 мая, платят штраф $400 за просрочку, а компания, не подавшая отчёт до третьей пятницы сентября, административно ликвидируется или лишается регистрации. Кроме того, корпорация без поданного отчёта не может подать иск во флоридский суд, пока не наверстает упущенное ([ст. 607.1622](' + S.s6071622 + ')).' },
    { type: 'h2', text: 'Подрядчикам: активная лицензия и страховой аффидевит' },
    { type: 'p', text: 'По [ст. 489.115](' + S.s489115 + ') никто не вправе заниматься подрядной деятельностью во Флориде без сертификации или регистрации в нужной категории, а лицензию продлевают раз в два года. Срок certified-лицензий строительных подрядчиков истёк 31 августа 2026 года, так что следующий для них — 31 августа 2028-го; registered-подрядчики продлевают лицензию 31 августа 2027 года ([DBPR](' + S.cilb + ')). У других советов DBPR свои сроки, поэтому ориентируйтесь на дату окончания в записи именно вашей лицензии.' },
    { type: 'p', text: 'Две части главы 489 напрямую связаны со страхованием. Перед выдачей или продлением лицензии заявитель подписывает аффидевит о том, что у него есть **workers’ compensation** по главе 440, а также **страхование гражданской ответственности и ущерба имуществу** (public liability и property damage) в суммах, установленных правилами совета (ст. 489.115(5)(a)). А с просроченной лицензией работать нельзя: [ст. 489.116](' + S.s489116 + ') запрещает подрядную деятельность без активного сертификата или регистрации. Договоры, заключённые подрядчиком без лицензии, этот подрядчик не может принудить к исполнению, и права на lien за выполненную работу у него нет ([ст. 489.128](' + S.s489128 + ')).' },
    { type: 'h2', text: 'Открываете новый бизнес? Порядок по-прежнему важен' },
    { type: 'ol', items: [
      '**Выберите форму бизнеса и зарегистрируйте её.** Корпорации, LLC и партнёрства создаются через Sunbiz ([Start a Business](' + S.sunbiz + ')). Индивидуальный предприниматель, работающий под своим именем, документы о создании туда не подаёт.',
      '**Зарегистрируйте fictitious name**, прежде чем работать под любым торговым названием ([ст. 865.09](' + S.s86509 + ')).',
      '**Получите business tax receipt** города и округа на каждый адрес и вид деятельности.',
      '**Проверьте, нужна ли лицензия штата.** У DBPR есть [список видов деятельности, требующих лицензии](' + S.dbpr + '): от строительства и электромонтажа до косметологии, барберов и общепита.',
      '**Зарегистрируйтесь в Department of Revenue**, прежде чем продавать облагаемые налогом товары или услуги ([ст. 212.18(3)](' + S.s21218 + ')).',
      '**Подумайте о сотрудниках.** Закон Флориды о workers’ compensation, как правило, применяется при четырёх и более работниках, а в строительстве — уже при одном ([ст. 440.02](' + S.s44002 + ')).',
    ] },
    { type: 'h2', text: 'Страховые сертификаты идут в комплекте с лицензиями' },
    { type: 'p', text: 'Генподрядчики, управляющие компании и коммерческие клиенты часто просят сертификат страхования (certificate of insurance) с general liability и workers’ compensation (или действующим освобождением) ещё до начала работ, а некоторые строительные департаменты требуют подтверждение покрытия при получении разрешения. Когда полис продлевается, в прошлогодних сертификатах остаются старые даты, так что заранее планируйте отправить новые. Подробнее — в наших статьях о [сертификатах страхования для подрядчиков](/ru/blog/certificate-of-insurance-contractors-florida), о [сертификатах от субподрядчиков](/ru/blog/subcontractor-insurance-certificates-florida) и об [освобождении от workers’ comp в строительстве](/ru/blog/workers-comp-exemption-florida-construction). О самом страховании — на страницах [страхования для подрядчиков во Флориде](/ru/contractor-insurance-florida) и [коммерческого страхования](/ru/commercial-insurance-florida-city). Если удобнее по-русски, загляните на страницу нашего [русскоязычного агента в Майами](/ru/russian-speaking-insurance-agent-miami).' },
    { type: 'callout', title: 'Проверяете страховку вместе с документами?', text: '[Оставьте заявку на расчёт](/ru/quote) или позвоните по номеру ' + TEL + ' с понедельника по пятницу с 9:00 до 18:00, в субботу — по записи. Лицензированный агент разберёт полисы вашего бизнеса на русском, английском или испанском. Это общая информация, а не юридическая или налоговая консультация; требования зависят от вашего бизнеса и местоположения.' },
  ],
  faq: [
    { q: 'Я пропустил 30 сентября. Можно ли ещё продлить business tax receipt в Майами-Дейд?', a: 'Да. Просроченный receipt считается delinquent, и продлить его у налогового сборщика лучше как можно скорее. Штраф — 10% за октябрь и по 5% за каждый следующий месяц, максимум 25% налога; через 150 дней после первого уведомления могут добавиться и другие штрафы.' },
    { q: 'Как узнать, когда истекает мой fictitious name?', a: 'Найдите свою регистрацию на Sunbiz. Она действует до 31 декабря пятого календарного года, а истёкшее название продлить нельзя — только зарегистрировать заново.' },
    { q: 'Когда можно подать годовой отчёт на Sunbiz за 2027 год?', a: 'Закон Флориды устанавливает для LLC и корпораций срок с 1 января по 1 мая каждого года. Коммерческие компании, оплатившие отчёт позже, платят штраф за просрочку, а если не подать отчёт до третьей пятницы сентября, компания будет административно ликвидирована.' },
    { q: 'Нужна ли страховка для лицензии подрядчика во Флориде?', a: 'Да. По ст. 489.115(5)(a) заявитель на выдачу или продление сертификата или регистрации подтверждает наличие workers’ compensation по главе 440, а также страхования public liability и property damage в суммах, установленных правилами совета.' },
  ],
  sources: [
    { label: 'Налоговый сборщик Майами-Дейд: Local Business Tax Receipt (на англ.)', url: S.lbtr },
    { label: 'Свод законов Флориды, ст. 205.053 (2026): сроки и штрафы по business tax receipt (на англ.)', url: S.s205053 },
    { label: 'Division of Corporations (Sunbiz): продление fictitious name (на англ.)', url: S.fn },
    { label: 'Свод законов Флориды, ст. 865.09 (2026): fictitious names (на англ.)', url: S.s86509 },
    { label: 'Division of Corporations (Sunbiz): годовой отчёт (на англ.)', url: S.ar },
    { label: 'Свод законов Флориды, ст. 605.0212 (2026): годовой отчёт LLC (на англ.)', url: S.s6050212 },
    { label: 'Свод законов Флориды, ст. 607.1622 (2026): годовой отчёт корпораций (на англ.)', url: S.s6071622 },
    { label: 'DBPR: когда продлевать лицензию строительного подрядчика (на англ.)', url: S.cilb },
    { label: 'DBPR: виды деятельности, требующие лицензии (на англ.)', url: S.dbpr },
    { label: 'Свод законов Флориды, ст. 489.115, 489.116 и 489.128 (2026): лицензии подрядчиков (на англ.)', url: S.s489115 },
    { label: 'Division of Corporations (Sunbiz): Start a Business (на англ.)', url: S.sunbiz },
    { label: 'Свод законов Флориды, ст. 440.02 (2026): определения workers’ compensation (на англ.)', url: S.s44002 },
  ],
};

export const post: BlogPost = {
  slug: 'start-small-business-miami-dade-licenses',
  datePublished: '2026-10-04',
  dateModified: '2026-12-06',
  translations: { en, es, ru },
};
