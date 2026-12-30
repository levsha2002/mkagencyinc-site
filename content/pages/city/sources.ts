import type { Lang, Source } from '../../types';

// Official / primary sources used by the local pages. Each page picks the ones
// it relies on. Labels are localized; the documents themselves are in English.
// Checked on 2026-10-03.

type Key =
  | 'flhsmv' | 'pip' | 'um' | 'iiiUm' | 'hb837' | 'turnpike' | 'krome' | 'metroExpress'
  | 'andrew' | 'andrewCat5' | 'andrewReanalysis' | 'wilma'
  | 'acsHomestead' | 'acsCutlerBay' | 'acsKendall' | 'acsMiamiDade' | 'acsBroward'
  | 'roofAge' | 'deductibles' | 'mitigation' | 'claimDeadline' | 'windForm' | 'lossAssessment'
  | 'floodsmart' | 'mdFloodMaps' | 'mdSurge' | 'browardFlood' | 'condoInspections' | 'msfh'
  | 'cutlerBayTown' | 'homesteadCity' | 'fbcHvhz' | 'mdProductControl' | 'browardBora' | 'pip2026' | 'condoMaster' | 'crashReport'
  | 'acsSunnyIsles' | 'acsHallandale' | 'acsAventura' | 'acsHollywood'
  | 'sibCity' | 'wilmaMd' | 'brightline' | 'brightlineStation'
  | 'flhsmvNew' | 'flhsmvHandbook' | 'flhsmvVisit'
  | 'hollywoodHistory' | 'hollywoodFirm' | 'hollywoodBridge'
  | 'acsBoca' | 'acsFortLauderdale' | 'acsMiamiBeach' | 'acsPompano' | 'acsPalmBeach'
  | 'pbcFlood' | 'pbcWind' | 'nceiFllFlood' | 'nwsIrma'
  | 'acsNorthPort' | 'acsVenice' | 'acsSouthVenice' | 'acsSarasotaCity' | 'acsSarasota' | 'acsTampa' | 'acsHillsborough'
  | 'femaCis' | 'npFlood' | 'veniceFlood' | 'sarasotaFirm' | 'scgovFirm' | 'hcCoastal' | 'tampaFlood'
  | 'nhcIan' | 'nhcMilton' | 'nhcHelene' | 'nwsHelene' | 'fdotHfb'
  | 'acsJacksonville' | 'acsPalmCoast' | 'acsStPetersburg' | 'acsClearwater' | 'acsDuval' | 'acsFlagler' | 'acsPinellas'
  | 'nwsIrmaJax' | 'fdepMatthew' | 'fdepIan' | 'nhcIanEast' | 'nhcHelenePinellas' | 'nhcMiltonNorth'
  | 'palmCoastAbout' | 'palmCoastCharter'
  | 'acsMiami' | 'acsDavie' | 'acsDeerfield' | 'acsPines'
  | 'miamiKing' | 'mdKing' | 'davieDrainage' | 'davieEquestrian'
  | 'cveAbout' | 'cveAssociations' | 'pinesFlood' | 'pinesAbout' | 'sbddMaps'
  | 'acsOrlando' | 'acsOrange' | 'acsStAugustine' | 'acsStJohns' | 'acsNocatee' | 'acsPalmValley' | 'acsSawgrass'
  | 'acsCapeCoral' | 'acsLee' | 'acsLargo'
  | 'nhcCharley' | 'nhcMatthew' | 'nhcIrma' | 'ianSupplement'
  | 'orlandoFlood' | 'orangeFirm' | 'cfx408' | 'cfx417'
  | 'sjcNoreaster' | 'sjcFirm'
  | 'capeCanals' | 'capeFlood' | 'leeBridges'
  | 'largoFlood' | 'largoPlan' | 'largoHall' | 'fdotLargo';

const EN_SUFFIX: Record<Lang, string> = { en: '', es: ' (en inglés)', ru: ' (на английском)' };

const S: Record<Key, { url: string; label: Record<Lang, string> }> = {
  flhsmv: { url: 'https://www.flhsmv.gov/insurance/', label: {
    en: 'Florida DHSMV: Florida insurance requirements (PIP and PDL)',
    es: 'Florida DHSMV: requisitos de seguro de auto en Florida (PIP y PDL)',
    ru: 'Florida DHSMV: обязательная автостраховка во Флориде (PIP и PDL)' } },
  pip: { url: 'https://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=0600-0699/0627/Sections/0627.736.html', label: {
    en: 'Florida Statutes s. 627.736: required PIP benefits (80% medical, 60% lost income, 14-day rule)',
    es: 'Estatutos de Florida, s. 627.736: beneficios obligatorios de PIP (80% médico, 60% de ingresos, regla de 14 días)',
    ru: 'Статуты Флориды, s. 627.736: обязательные выплаты PIP (80% лечения, 60% дохода, правило 14 дней)' } },
  um: { url: 'https://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=0600-0699/0627/Sections/0627.727.html', label: {
    en: 'Florida Statutes s. 627.727: uninsured and underinsured motorist coverage',
    es: 'Estatutos de Florida, s. 627.727: cobertura de conductor sin seguro o con seguro insuficiente',
    ru: 'Статуты Флориды, s. 627.727: покрытие от незастрахованных и недостаточно застрахованных водителей' } },
  iiiUm: { url: 'https://www.iii.org/fact-statistic/facts-statistics-uninsured-motorists', label: {
    en: 'Insurance Information Institute: uninsured motorist estimates by state (Insurance Research Council, 2023 data)',
    es: 'Insurance Information Institute: estimados de conductores sin seguro por estado (Insurance Research Council, datos de 2023)',
    ru: 'Insurance Information Institute: доля незастрахованных водителей по штатам (Insurance Research Council, данные 2023 г.)' } },
  hb837: { url: 'https://www.flsenate.gov/Session/Bill/2023/837', label: {
    en: 'Florida Senate: HB 837 (2023), modified comparative negligence and the 2-year negligence deadline',
    es: 'Senado de Florida: HB 837 (2023), negligencia comparativa modificada y plazo de 2 años',
    ru: 'Сенат Флориды: HB 837 (2023), модифицированная сравнительная вина и срок 2 года' } },
  turnpike: { url: 'https://floridasturnpike.com/wp-content/uploads/2020/05/Turnpike-Extension.pdf', label: {
    en: 'Florida’s Turnpike Enterprise: Homestead Extension (SR 821) interchange map',
    es: 'Florida’s Turnpike Enterprise: mapa de salidas de la Extensión Homestead (SR 821)',
    ru: 'Florida’s Turnpike Enterprise: карта развязок Homestead Extension (SR 821)' } },
  krome: { url: 'https://www.fdotmiamidade.com/news/article/fdot-completes-final-segment-of-state-road-sr-997krome-avenue-enhancement-projects', label: {
    en: 'FDOT District Six: final segment of the SR 997/Krome Avenue projects completed (2021)',
    es: 'FDOT Distrito Seis: terminan las obras de la SR 997/Krome Avenue (2021)',
    ru: 'FDOT, District Six: завершение реконструкции SR 997/Krome Avenue (2021)' } },
  metroExpress: { url: 'https://www.miamidade.gov/global/release.page?Mduid_release=rel1761242720867131', label: {
    en: 'Miami-Dade County: Metro Express bus rapid transit, Florida City to Dadeland South (Oct. 2025)',
    es: 'Condado de Miami-Dade: Metro Express, autobús rápido de Florida City a Dadeland South (oct. 2025)',
    ru: 'Округ Miami-Dade: скоростной автобус Metro Express, Florida City — Dadeland South (окт. 2025)' } },
  andrew: { url: 'https://www.nhc.noaa.gov/1992andrew.html', label: {
    en: 'National Hurricane Center: Hurricane Andrew report (damage, storm tide)',
    es: 'Centro Nacional de Huracanes: informe del huracán Andrew (daños, marea de tormenta)',
    ru: 'Национальный центр ураганов США: отчёт об урагане Andrew (ущерб, нагонная волна)' } },
  andrewCat5: { url: 'https://www.nhc.noaa.gov/news/NOAA_pr_8-21-02.html', label: {
    en: 'NOAA (2002): Hurricane Andrew upgraded to Category 5',
    es: 'NOAA (2002): Andrew se reclasifica como categoría 5',
    ru: 'NOAA (2002): Andrew переквалифицирован в ураган 5-й категории' } },
  andrewReanalysis: { url: 'https://www.nhc.noaa.gov/pdf/04landsea.pdf', label: {
    en: 'Landsea et al. (2004): reanalysis of Hurricane Andrew’s landfall intensity',
    es: 'Landsea et al. (2004): reanálisis de la intensidad de Andrew al tocar tierra',
    ru: 'Landsea и др. (2004): переоценка силы урагана Andrew при выходе на сушу' } },
  wilma: { url: 'https://www.nhc.noaa.gov/data/tcr/AL252005_Wilma.pdf', label: {
    en: 'National Hurricane Center: Tropical Cyclone Report, Hurricane Wilma (2005)',
    es: 'Centro Nacional de Huracanes: informe del huracán Wilma (2005)',
    ru: 'Национальный центр ураганов США: отчёт об урагане Wilma (2005)' } },
  acsHomestead: { url: 'https://data.census.gov/table/ACSDT5Y2024.B25034?g=160XX00US1232275', label: {
    en: 'U.S. Census Bureau, ACS 2020–2024 5-year: housing and commuting (tables B25034, B25024, B25003, B08303, B08013, B08301), Homestead',
    es: 'Oficina del Censo, ACS 2020–2024 (5 años): vivienda y tiempo de traslado al trabajo (B25034, B25024, B25003, B08303, B08013, B08301), Homestead',
    ru: 'Бюро переписи США, ACS 2020–2024 (5 лет): жильё и поездки на работу (B25034, B25024, B25003, B08303, B08013, B08301), Homestead' } },
  acsCutlerBay: { url: 'https://data.census.gov/table/ACSDT5Y2024.B25034?g=160XX00US1215968', label: {
    en: 'U.S. Census Bureau, ACS 2020–2024 5-year: housing and commuting (B25034, B25024, B25003, B08303, B08013, B08301), Cutler Bay',
    es: 'Oficina del Censo, ACS 2020–2024 (5 años): vivienda y tiempo de traslado al trabajo (B25034, B25024, B25003, B08303, B08013, B08301), Cutler Bay',
    ru: 'Бюро переписи США, ACS 2020–2024 (5 лет): жильё и поездки на работу (B25034, B25024, B25003, B08303, B08013, B08301), Cutler Bay' } },
  acsKendall: { url: 'https://data.census.gov/table/ACSDT5Y2024.B25034?g=160XX00US1236100', label: {
    en: 'U.S. Census Bureau, ACS 2020–2024 5-year: housing and commuting (B25034, B25024, B25003, B08303, B08013, B08301), Kendall CDP',
    es: 'Oficina del Censo, ACS 2020–2024 (5 años): vivienda y tiempo de traslado al trabajo (B25034, B25024, B25003, B08303, B08013, B08301), Kendall',
    ru: 'Бюро переписи США, ACS 2020–2024 (5 лет): жильё и поездки на работу (B25034, B25024, B25003, B08303, B08013, B08301), Kendall' } },
  acsMiamiDade: { url: 'https://data.census.gov/table/ACSDT5Y2024.B25024?g=050XX00US12086', label: {
    en: 'U.S. Census Bureau, ACS 2020–2024 5-year: housing and commuting (B25024, B25034, B25003, B08303, B08013), Miami-Dade County',
    es: 'Oficina del Censo, ACS 2020–2024 (5 años): vivienda y traslado al trabajo (B25024, B25034, B25003, B08303, B08013), Miami-Dade',
    ru: 'Бюро переписи США, ACS 2020–2024 (5 лет): жильё и поездки на работу (B25024, B25034, B25003, B08303, B08013), Miami-Dade' } },
  acsBroward: { url: 'https://data.census.gov/table/ACSDT5Y2024.B25024?g=050XX00US12011', label: {
    en: 'U.S. Census Bureau, ACS 2020–2024 5-year: housing and commuting (B25024, B25034, B25003, B08303, B08013), Broward County',
    es: 'Oficina del Censo, ACS 2020–2024 (5 años): vivienda y traslado al trabajo (B25024, B25034, B25003, B08303, B08013), Broward',
    ru: 'Бюро переписи США, ACS 2020–2024 (5 лет): жильё и поездки на работу (B25024, B25034, B25003, B08303, B08013), Broward' } },
  roofAge: { url: 'https://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=0600-0699/0627/Sections/0627.7011.html', label: {
    en: 'Florida Statutes s. 627.7011: roof-age rule (15 years), law and ordinance coverage, replacement cost',
    es: 'Estatutos de Florida, s. 627.7011: regla de antigüedad del techo (15 años), ley y ordenanza, costo de reemplazo',
    ru: 'Статуты Флориды, s. 627.7011: правило о возрасте крыши (15 лет), law and ordinance, replacement cost' } },
  deductibles: { url: 'https://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=0600-0699/0627/Sections/0627.701.html', label: {
    en: 'Florida Statutes s. 627.701: hurricane deductible options and the calendar-year rule',
    es: 'Estatutos de Florida, s. 627.701: opciones de deducible de huracán y la regla del año calendario',
    ru: 'Статуты Флориды, s. 627.701: варианты ураганной франшизы и правило календарного года' } },
  mitigation: { url: 'https://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=0600-0699/0627/Sections/0627.0629.html', label: {
    en: 'Florida Statutes s. 627.0629: required wind mitigation credits',
    es: 'Estatutos de Florida, s. 627.0629: créditos obligatorios por mitigación de viento',
    ru: 'Статуты Флориды, s. 627.0629: обязательные кредиты за защиту от ветра (wind mitigation)' } },
  claimDeadline: { url: 'https://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=0600-0699/0627/Sections/0627.70132.html', label: {
    en: 'Florida Statutes s. 627.70132: property claim notice deadlines (1 year, 18 months)',
    es: 'Estatutos de Florida, s. 627.70132: plazos para avisar un reclamo de propiedad (1 año, 18 meses)',
    ru: 'Статуты Флориды, s. 627.70132: сроки заявления имущественного клейма (1 год, 18 месяцев)' } },
  windForm: { url: 'https://www.myfloridacfo.com/division/consumers/storm/mitigation-notices-inspections-and-forms', label: {
    en: 'Florida Department of Financial Services: wind mitigation inspection form OIR-B1-1802',
    es: 'Departamento de Servicios Financieros de Florida: formulario de mitigación de viento OIR-B1-1802',
    ru: 'Департамент финансовых услуг Флориды: форма wind mitigation OIR-B1-1802' } },
  lossAssessment: { url: 'https://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=0600-0699/0627/Sections/0627.714.html', label: {
    en: 'Florida Statutes s. 627.714: condo unit owner loss assessment coverage',
    es: 'Estatutos de Florida, s. 627.714: cobertura de evaluación por pérdida para dueños de condominio',
    ru: 'Статуты Флориды, s. 627.714: покрытие loss assessment для владельцев кондо' } },
  floodsmart: { url: 'https://www.floodsmart.gov/whats-covered', label: {
    en: 'FloodSmart.gov (NFIP): what flood insurance covers',
    es: 'FloodSmart.gov (NFIP): qué cubre el seguro de inundación',
    ru: 'FloodSmart.gov (NFIP): что покрывает страховка от наводнения' } },
  mdFloodMaps: { url: 'https://www.miamidade.gov/global/economy/building/flood-protection/flood-zone-maps.page', label: {
    en: 'Miami-Dade County: flood zone maps',
    es: 'Condado de Miami-Dade: mapas de zonas de inundación',
    ru: 'Округ Miami-Dade: карты зон затопления' } },
  mdSurge: { url: 'https://www.miamidade.gov/initiative/weather-ready/flooding/storm-surge.page', label: {
    en: 'Miami-Dade County: storm surge planning zones',
    es: 'Condado de Miami-Dade: zonas de marejada ciclónica',
    ru: 'Округ Miami-Dade: зоны штормового нагона' } },
  browardFlood: { url: 'https://www.broward.org/environment/floodzonemaps/pages/default.aspx', label: {
    en: 'Broward County: FEMA flood zone maps (effective July 31, 2024)',
    es: 'Condado de Broward: mapas de zonas de inundación de FEMA (vigentes desde el 31 de julio de 2024)',
    ru: 'Округ Broward: карты FEMA зон затопления (действуют с 31 июля 2024 г.)' } },
  condoInspections: { url: 'https://condos.myfloridalicense.com/inspections/', label: {
    en: 'Florida DBPR: condo milestone inspections and structural integrity reserve studies',
    es: 'DBPR de Florida: inspecciones de hito y estudios de reservas estructurales de condominios',
    ru: 'DBPR Флориды: milestone inspections и SIRS для кондоминиумов' } },
  msfh: { url: 'https://mysafeflhome.com/', label: {
    en: 'My Safe Florida Home: state hurricane-hardening inspections and grants',
    es: 'My Safe Florida Home: inspecciones y subsidios estatales para reforzar la casa',
    ru: 'My Safe Florida Home: государственные инспекции и гранты на укрепление дома' } },
  cutlerBayTown: { url: 'https://www.cutlerbay-fl.gov/', label: {
    en: 'Town of Cutler Bay (incorporated 2005)',
    es: 'Pueblo de Cutler Bay (incorporado en 2005)',
    ru: 'Town of Cutler Bay (муниципалитет с 2005 г.)' } },
  homesteadCity: { url: 'https://www.homesteadfl.gov/', label: {
    en: 'City of Homestead',
    es: 'Ciudad de Homestead',
    ru: 'City of Homestead' } },
  fbcHvhz: { url: 'https://codes.iccsafe.org/content/FLBC2023P1/chapter-16-structural-design', label: {
    en: 'Florida Building Code, Building (8th ed., 2023), Chapter 16, Section 1620: High-Velocity Hurricane Zones (Miami-Dade and Broward)',
    es: 'Código de Construcción de Florida, Building (8.ª ed., 2023), capítulo 16, sección 1620: zonas de huracanes de alta velocidad (Miami-Dade y Broward)',
    ru: 'Florida Building Code, Building (8-я ред., 2023), глава 16, раздел 1620: High-Velocity Hurricane Zones (Miami-Dade и Broward)' } },
  mdProductControl: { url: 'https://www.miamidade.gov/building/pc-search_app.asp', label: {
    en: 'Miami-Dade County Product Control: approved products and Notices of Acceptance (NOA)',
    es: 'Miami-Dade County Product Control: productos aprobados y Notices of Acceptance (NOA)',
    ru: 'Miami-Dade County Product Control: одобренные продукты и Notices of Acceptance (NOA)' } },
  browardBora: { url: 'https://www.broward.org/CodeAppeals/Pages/default.aspx', label: {
    en: 'Broward County Board of Rules and Appeals (local building code administration)',
    es: 'Broward County Board of Rules and Appeals (administración local del código de construcción)',
    ru: 'Broward County Board of Rules and Appeals (местное применение строительного кода)' } },
  pip2026: { url: 'https://www.flsenate.gov/Session/Bill/2026/522', label: {
    en: 'The Florida Senate: SB 522 (2026), PIP repeal bill, died in committee March 13, 2026',
    es: 'Senado de Florida: SB 522 (2026), proyecto para eliminar el PIP, murió en comité el 13 de marzo de 2026',
    ru: 'Сенат Флориды: SB 522 (2026), законопроект об отмене PIP, не прошёл комитет 13 марта 2026 г.' } },
  condoMaster: { url: 'https://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=0700-0799/0718/Sections/0718.111.html', label: {
    en: 'Florida Statutes s. 718.111(11): what a condo association’s master policy must and need not cover',
    es: 'Estatutos de Florida, s. 718.111(11): qué cubre y qué no la póliza maestra de la asociación de condominio',
    ru: 'Статуты Флориды, s. 718.111(11): что покрывает и чего не покрывает мастер-полис ассоциации кондоминиума' } },
  crashReport: { url: 'https://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=0300-0399/0316/Sections/0316.065.html', label: {
    en: 'Florida Statutes s. 316.065: duty to report crashes with injury or at least $2,000 of apparent damage',
    es: 'Estatutos de Florida, s. 316.065: obligación de reportar accidentes con lesiones o daños aparentes de $2,000 o más',
    ru: 'Статуты Флориды, s. 316.065: обязанность сообщать о ДТП с пострадавшими или ущербом от $2,000' } },
  acsSunnyIsles: { url: 'https://data.census.gov/table/ACSDT5Y2024.B25024?g=160XX00US1269555', label: {
    en: 'U.S. Census Bureau, ACS 2020–2024 5-year: population, housing, vacancy, commuting and language (B01003, B25024, B25034, B25035, B25003, B25004, B08303, C16001), Sunny Isles Beach',
    es: 'Oficina del Censo, ACS 2020–2024 (5 años): población, vivienda, vacancia, traslado al trabajo e idioma (B01003, B25024, B25034, B25035, B25003, B25004, B08303, C16001), Sunny Isles Beach',
    ru: 'Бюро переписи США, ACS 2020–2024 (5 лет): население, жильё, пустующие квартиры, поездки на работу и язык (B01003, B25024, B25034, B25035, B25003, B25004, B08303, C16001), Sunny Isles Beach' } },
  acsHallandale: { url: 'https://data.census.gov/table/ACSDT5Y2024.B25024?g=160XX00US1228452', label: {
    en: 'U.S. Census Bureau, ACS 2020–2024 5-year: population, housing, vacancy, commuting and language (B01003, B25024, B25034, B25035, B25003, B25004, B08303, C16001), Hallandale Beach',
    es: 'Oficina del Censo, ACS 2020–2024 (5 años): población, vivienda, vacancia, traslado al trabajo e idioma (B01003, B25024, B25034, B25035, B25003, B25004, B08303, C16001), Hallandale Beach',
    ru: 'Бюро переписи США, ACS 2020–2024 (5 лет): население, жильё, пустующие квартиры, поездки на работу и язык (B01003, B25024, B25034, B25035, B25003, B25004, B08303, C16001), Hallandale Beach' } },
  acsAventura: { url: 'https://data.census.gov/table/ACSDT5Y2024.B25024?g=160XX00US1202681', label: {
    en: 'U.S. Census Bureau, ACS 2020–2024 5-year: population, housing, vacancy, commuting and language (B01003, B25024, B25034, B25035, B25003, B25004, B08303, C16001), Aventura',
    es: 'Oficina del Censo, ACS 2020–2024 (5 años): población, vivienda, vacancia, traslado al trabajo e idioma (B01003, B25024, B25034, B25035, B25003, B25004, B08303, C16001), Aventura',
    ru: 'Бюро переписи США, ACS 2020–2024 (5 лет): население, жильё, пустующие квартиры, поездки на работу и язык (B01003, B25024, B25034, B25035, B25003, B25004, B08303, C16001), Aventura' } },
  acsHollywood: { url: 'https://data.census.gov/table/ACSDT5Y2024.B25024?g=160XX00US1232000', label: {
    en: 'U.S. Census Bureau, ACS 2020–2024 5-year: population, housing, vacancy, commuting, nativity and language (B01003, B25024, B25034, B25035, B25003, B25004, B08303, B08013, B05002, C16001), Hollywood',
    es: 'Oficina del Censo, ACS 2020–2024 (5 años): población, vivienda, vacancia, traslado al trabajo, lugar de nacimiento e idioma (B01003, B25024, B25034, B25035, B25003, B25004, B08303, B08013, B05002, C16001), Hollywood',
    ru: 'Бюро переписи США, ACS 2020–2024 (5 лет): население, жильё, пустующие квартиры, поездки на работу, место рождения и язык (B01003, B25024, B25034, B25035, B25003, B25004, B08303, B08013, B05002, C16001), Hollywood' } },
  sibCity: { url: 'https://www.sibfl.gov/City-Hall/About-Sunny-Isles-Beach', label: {
    en: 'City of Sunny Isles Beach: incorporated June 16, 1997',
    es: 'Ciudad de Sunny Isles Beach: incorporada el 16 de junio de 1997',
    ru: 'City of Sunny Isles Beach: муниципалитет с 16 июня 1997 г.' } },
  wilmaMd: { url: 'https://www.miamidade.gov/building/library/reports/wilma-assessment.pdf', label: {
    en: 'Miami-Dade Building Code Compliance: post-Hurricane Wilma assessment (Aventura glazing, Sunny Isles Beach high-rise repairs)',
    es: 'Miami-Dade Building Code Compliance: evaluación posterior al huracán Wilma (vidrios en Aventura, reparaciones de torres en Sunny Isles Beach)',
    ru: 'Miami-Dade Building Code Compliance: оценка после урагана Wilma (остекление в Aventura, ремонт высоток в Sunny Isles Beach)' } },
  brightline: { url: 'https://emma.msrb.org/P21645448-P21266442-P21693053.pdf', label: {
    en: 'Brightline, December 2022 monthly report: Aventura station opened for passengers on December 24, 2022',
    es: 'Brightline, informe mensual de diciembre de 2022: la estación de Aventura abrió al público el 24 de diciembre de 2022',
    ru: 'Brightline, месячный отчёт за декабрь 2022: станция Aventura открылась для пассажиров 24 декабря 2022 г.' } },
  brightlineStation: { url: 'https://wsvn.com/news/local/miami-dade/grand-opening-held-for-new-brightline-station-in-aventura/', label: {
    en: 'WSVN, December 24, 2022: Aventura station at 19796 West Dixie Highway, with a shuttle to Aventura Mall',
    es: 'WSVN, 24 de diciembre de 2022: estación de Aventura en 19796 West Dixie Highway, con servicio al Aventura Mall',
    ru: 'WSVN, 24 декабря 2022: станция Aventura по адресу 19796 West Dixie Highway и шаттл до Aventura Mall' } },
  flhsmvNew: { url: 'https://www.flhsmv.gov/new-resident/', label: {
    en: 'Florida DHSMV: new residents, the 30-day driver-license rule, and insurance before you title or register a vehicle',
    es: 'Florida DHSMV: nuevos residentes, licencia de conducir en 30 días y seguro antes de titular o registrar un vehículo',
    ru: 'Florida DHSMV: новые резиденты, права в течение 30 дней и страховка до регистрации машины' } },
  flhsmvHandbook: { url: 'https://www.flhsmv.gov/pdf/handbooks/englishdriverhandbook.pdf', label: {
    en: 'Florida Driver License Handbook (FLHSMV): who must get a Florida license, the International Driving Permit, and which foreign licenses waive the exams',
    es: 'Manual de licencia de conducir de Florida (FLHSMV): quién necesita licencia de Florida, el permiso internacional y qué licencias extranjeras eximen de los exámenes',
    ru: 'Florida Driver License Handbook (FLHSMV): кому нужны права Флориды, International Driving Permit и какие иностранные права освобождают от экзаменов' } },
  flhsmvVisit: { url: 'https://www.flhsmv.gov/driver-licenses-id-cards/visiting-florida-faqs/', label: {
    en: 'Florida DHSMV: visiting Florida with a driver license from another country',
    es: 'Florida DHSMV: visitar Florida con una licencia de conducir de otro país',
    ru: 'Florida DHSMV: поездка во Флориду с водительскими правами другой страны' } },
  hollywoodHistory: { url: 'https://hollywoodfl.org/1539/History-of-Hollywood', label: {
    en: 'City of Hollywood: Joseph Young’s plan, the lakes along Hollywood Boulevard, and the 1925 Intracoastal bridge',
    es: 'Ciudad de Hollywood: el plan de Joseph Young, los lagos junto a Hollywood Boulevard y el puente del Intracoastal de 1925',
    ru: 'City of Hollywood: план Joseph Young, озёра вдоль Hollywood Boulevard и мост через Intracoastal 1925 года' } },
  hollywoodFirm: { url: 'https://www.hollywoodcra.org/412/FEMAFlood-Maps', label: {
    en: 'City of Hollywood CRA: FEMA flood maps effective July 31, 2024; more than 11,000 properties added to the Special Flood Hazard Area, 2,115 removed from the mandate',
    es: 'CRA de Hollywood: mapas de inundación de FEMA vigentes desde el 31 de julio de 2024; más de 11,000 propiedades en la zona especial de riesgo y 2,115 fuera del mandato',
    ru: 'CRA Hollywood: карты FEMA с 31 июля 2024 г.; более 11 000 участков вошли в Special Flood Hazard Area, 2 115 вышли из обязательного требования' } },
  hollywoodBridge: { url: 'https://heavymovablestructures.org/wp-content/uploads/2017/12/Rehabilitation-of-the-Hollywood-Blvd-Bridge.pdf', label: {
    en: 'Hollywood Boulevard (SR 820) bridge: FDOT double-leaf bascule over the Intracoastal Waterway, replaced in 1976',
    es: 'Puente de Hollywood Boulevard (SR 820): puente basculante de dos hojas del FDOT sobre el Intracoastal, reemplazado en 1976',
    ru: 'Мост Hollywood Boulevard (SR 820): разводной двукрылый мост FDOT через Intracoastal, заменён в 1976 г.' } },
  acsBoca: { url: 'https://data.census.gov/table/ACSDT5Y2024.B25024?g=160XX00US1207300', label: {
    en: 'U.S. Census Bureau, ACS 2020–2024 5-year: population, housing, vacancy, commuting, age, nativity and language (B01003, B01001, B25024, B25034, B25035, B25003, B25004, B08303, B08013, B05002, C16001), Boca Raton',
    es: 'Oficina del Censo, ACS 2020–2024 (5 años): población, vivienda, vacancia, traslado al trabajo, edad, lugar de nacimiento e idioma (B01003, B01001, B25024, B25034, B25035, B25003, B25004, B08303, B08013, B05002, C16001), Boca Raton',
    ru: 'Бюро переписи США, ACS 2020–2024 (5 лет): население, жильё, пустующие квартиры, поездки на работу, возраст, место рождения и язык (B01003, B01001, B25024, B25034, B25035, B25003, B25004, B08303, B08013, B05002, C16001), Boca Raton' } },
  acsFortLauderdale: { url: 'https://data.census.gov/table/ACSDT5Y2024.B25024?g=160XX00US1224000', label: {
    en: 'U.S. Census Bureau, ACS 2020–2024 5-year: population, housing, vacancy, commuting, age, nativity and language (B01003, B01001, B25024, B25034, B25035, B25003, B25004, B08303, B08013, B05002, C16001), Fort Lauderdale',
    es: 'Oficina del Censo, ACS 2020–2024 (5 años): población, vivienda, vacancia, traslado al trabajo, edad, lugar de nacimiento e idioma (B01003, B01001, B25024, B25034, B25035, B25003, B25004, B08303, B08013, B05002, C16001), Fort Lauderdale',
    ru: 'Бюро переписи США, ACS 2020–2024 (5 лет): население, жильё, пустующие квартиры, поездки на работу, возраст, место рождения и язык (B01003, B01001, B25024, B25034, B25035, B25003, B25004, B08303, B08013, B05002, C16001), Fort Lauderdale' } },
  acsMiamiBeach: { url: 'https://data.census.gov/table/ACSDT5Y2024.B25024?g=160XX00US1245025', label: {
    en: 'U.S. Census Bureau, ACS 2020–2024 5-year: population, housing, vacancy, commuting, age, nativity and language (B01003, B01001, B25024, B25034, B25035, B25003, B25004, B08303, B08013, B05002, C16001), Miami Beach',
    es: 'Oficina del Censo, ACS 2020–2024 (5 años): población, vivienda, vacancia, traslado al trabajo, edad, lugar de nacimiento e idioma (B01003, B01001, B25024, B25034, B25035, B25003, B25004, B08303, B08013, B05002, C16001), Miami Beach',
    ru: 'Бюро переписи США, ACS 2020–2024 (5 лет): население, жильё, пустующие квартиры, поездки на работу, возраст, место рождения и язык (B01003, B01001, B25024, B25034, B25035, B25003, B25004, B08303, B08013, B05002, C16001), Miami Beach' } },
  acsPompano: { url: 'https://data.census.gov/table/ACSDT5Y2024.B25024?g=160XX00US1258050', label: {
    en: 'U.S. Census Bureau, ACS 2020–2024 5-year: population, housing, vacancy, commuting, age, nativity and language (B01003, B01001, B25024, B25034, B25035, B25003, B25004, B08303, B08013, B05002, C16001), Pompano Beach',
    es: 'Oficina del Censo, ACS 2020–2024 (5 años): población, vivienda, vacancia, traslado al trabajo, edad, lugar de nacimiento e idioma (B01003, B01001, B25024, B25034, B25035, B25003, B25004, B08303, B08013, B05002, C16001), Pompano Beach',
    ru: 'Бюро переписи США, ACS 2020–2024 (5 лет): население, жильё, пустующие квартиры, поездки на работу, возраст, место рождения и язык (B01003, B01001, B25024, B25034, B25035, B25003, B25004, B08303, B08013, B05002, C16001), Pompano Beach' } },
  acsPalmBeach: { url: 'https://data.census.gov/table/ACSDT5Y2024.B25024?g=050XX00US12099', label: {
    en: 'U.S. Census Bureau, ACS 2020–2024 5-year: population, housing, vacancy, commuting, age, nativity and language (B01003, B01001, B25024, B25034, B25035, B25003, B25004, B08303, B08013, B05002, C16001), Palm Beach County',
    es: 'Oficina del Censo, ACS 2020–2024 (5 años): población, vivienda, vacancia, traslado al trabajo, edad, lugar de nacimiento e idioma (B01003, B01001, B25024, B25034, B25035, B25003, B25004, B08303, B08013, B05002, C16001), condado de Palm Beach',
    ru: 'Бюро переписи США, ACS 2020–2024 (5 лет): население, жильё, пустующие квартиры, поездки на работу, возраст, место рождения и язык (B01003, B01001, B25024, B25034, B25035, B25003, B25004, B08303, B08013, B05002, C16001), округ Palm Beach' } },
  pbcFlood: { url: 'https://discover.pbc.gov/pzb/building/PDF/NewsReleases/Flood%20Zone%20LiMWA%20CCCL-PZBGIS_Quick%20Reference_2025.pdf', label: {
    en: 'Palm Beach County Planning, Zoning & Building: flood-zone map layers, current FIRMs revised December 20, 2024, prior countywide FIRMs October 5, 2017',
    es: 'Planning, Zoning & Building del condado de Palm Beach: capas de zonas de inundación, FIRMs vigentes revisados el 20 de diciembre de 2024 y mapas anteriores del 5 de octubre de 2017',
    ru: 'Palm Beach County Planning, Zoning & Building: слои зон затопления, действующие FIRM от 20 декабря 2024 г. и предыдущие карты округа от 5 октября 2017 г.' } },
  pbcWind: { url: 'https://discover.pbc.gov/pzb/Maps/Wind-Speeds.aspx', label: {
    en: 'Palm Beach County: ultimate design wind-speed maps for the Florida Building Code, and the wind-borne debris region (unincorporated county)',
    es: 'Condado de Palm Beach: mapas de velocidad de viento de diseño del Código de Construcción de Florida y la región de escombros arrastrados por el viento (área no incorporada)',
    ru: 'Округ Palm Beach: карты расчётной скорости ветра Florida Building Code и зона wind-borne debris (неинкорпорированная часть округа)' } },
  nceiFllFlood: { url: 'https://www.ncei.noaa.gov/stormevents/eventdetails.jsp?id=1097614', label: {
    en: 'NOAA NCEI Storm Events: April 12–13, 2023 flash flood in Broward, 25.91 inches at the Fort Lauderdale airport gauge, building and vehicle damage in Fort Lauderdale',
    es: 'NOAA NCEI Storm Events: inundación súbita del 12–13 de abril de 2023 en Broward, 25.91 pulgadas en el medidor del aeropuerto de Fort Lauderdale, daños a edificios y vehículos',
    ru: 'NOAA NCEI Storm Events: ливень 12–13 апреля 2023 г. в Broward, 25,91 дюйма на датчике аэропорта Fort Lauderdale, ущерб зданиям и машинам' } },
  nwsIrma: { url: 'https://www.weather.gov/mfl/hurricaneirma', label: {
    en: 'National Weather Service Miami: Hurricane Irma local report (winds and coastal inundation in Miami-Dade, Broward and Palm Beach)',
    es: 'Servicio Meteorológico Nacional, Miami: informe local del huracán Irma (viento e inundación costera en Miami-Dade, Broward y Palm Beach)',
    ru: 'Национальная служба погоды, Майами: местный отчёт об урагане Irma (ветер и затопление берега в Miami-Dade, Broward и Palm Beach)' } },
  acsNorthPort: { url: 'https://data.census.gov/table/ACSDT5Y2024.B25024?g=160XX00US1249675', label: {
    en: 'U.S. Census Bureau, ACS 2020–2024 5-year: population, age, nativity, language, housing and commuting (B01003, B01001, B05002, C16001, B25024, B25034, B25035, B25003, B25004, B08303, B08013), North Port',
    es: 'Oficina del Censo, ACS 2020–2024 (5 años): población, edad, lugar de nacimiento, idioma, vivienda y traslado al trabajo (B01003, B01001, B05002, C16001, B25024, B25034, B25035, B25003, B25004, B08303, B08013), North Port',
    ru: 'Бюро переписи США, ACS 2020–2024 (5 лет): население, возраст, место рождения, язык, жильё и поездки на работу (B01003, B01001, B05002, C16001, B25024, B25034, B25035, B25003, B25004, B08303, B08013), North Port' } },
  acsVenice: { url: 'https://data.census.gov/table/ACSDT5Y2024.B25024?g=160XX00US1273900', label: {
    en: 'U.S. Census Bureau, ACS 2020–2024 5-year: population, age, nativity, language, housing and commuting (B01003, B01001, B05002, C16001, B25024, B25034, B25035, B25003, B25004, B08303, B08013), Venice city',
    es: 'Oficina del Censo, ACS 2020–2024 (5 años): población, edad, lugar de nacimiento, idioma, vivienda y traslado al trabajo (B01003, B01001, B05002, C16001, B25024, B25034, B25035, B25003, B25004, B08303, B08013), ciudad de Venice',
    ru: 'Бюро переписи США, ACS 2020–2024 (5 лет): население, возраст, место рождения, язык, жильё и поездки на работу (B01003, B01001, B05002, C16001, B25024, B25034, B25035, B25003, B25004, B08303, B08013), город Venice' } },
  acsSouthVenice: { url: 'https://data.census.gov/table/ACSDT5Y2024.B25024?g=160XX00US1268100', label: {
    en: 'U.S. Census Bureau, ACS 2020–2024 5-year: population, age, nativity, language, housing and commuting (B01003, B01001, B05002, C16001, B25024, B25034, B25035, B25003, B25004, B08303, B08013), South Venice CDP',
    es: 'Oficina del Censo, ACS 2020–2024 (5 años): población, edad, lugar de nacimiento, idioma, vivienda y traslado al trabajo (B01003, B01001, B05002, C16001, B25024, B25034, B25035, B25003, B25004, B08303, B08013), South Venice CDP',
    ru: 'Бюро переписи США, ACS 2020–2024 (5 лет): население, возраст, место рождения, язык, жильё и поездки на работу (B01003, B01001, B05002, C16001, B25024, B25034, B25035, B25003, B25004, B08303, B08013), South Venice CDP' } },
  acsSarasotaCity: { url: 'https://data.census.gov/table/ACSDT5Y2024.B25024?g=160XX00US1264175', label: {
    en: 'U.S. Census Bureau, ACS 2020–2024 5-year: population, age, nativity, language, housing and commuting (B01003, B01001, B05002, C16001, B25024, B25034, B25035, B25003, B25004, B08303, B08013), Sarasota city',
    es: 'Oficina del Censo, ACS 2020–2024 (5 años): población, edad, lugar de nacimiento, idioma, vivienda y traslado al trabajo (B01003, B01001, B05002, C16001, B25024, B25034, B25035, B25003, B25004, B08303, B08013), ciudad de Sarasota',
    ru: 'Бюро переписи США, ACS 2020–2024 (5 лет): население, возраст, место рождения, язык, жильё и поездки на работу (B01003, B01001, B05002, C16001, B25024, B25034, B25035, B25003, B25004, B08303, B08013), город Sarasota' } },
  acsSarasota: { url: 'https://data.census.gov/table/ACSDT5Y2024.B25024?g=050XX00US12115', label: {
    en: 'U.S. Census Bureau, ACS 2020–2024 5-year: population, age, nativity, language, housing and commuting (B01003, B01001, B05002, C16001, B25024, B25034, B25035, B25003, B25004, B08303, B08013), Sarasota County',
    es: 'Oficina del Censo, ACS 2020–2024 (5 años): población, edad, lugar de nacimiento, idioma, vivienda y traslado al trabajo (B01003, B01001, B05002, C16001, B25024, B25034, B25035, B25003, B25004, B08303, B08013), condado de Sarasota',
    ru: 'Бюро переписи США, ACS 2020–2024 (5 лет): население, возраст, место рождения, язык, жильё и поездки на работу (B01003, B01001, B05002, C16001, B25024, B25034, B25035, B25003, B25004, B08303, B08013), округ Sarasota' } },
  acsTampa: { url: 'https://data.census.gov/table/ACSDT5Y2024.B25024?g=160XX00US1271000', label: {
    en: 'U.S. Census Bureau, ACS 2020–2024 5-year: population, age, nativity, language, housing and commuting (B01003, B01001, B05002, C16001, B25024, B25034, B25035, B25003, B25004, B08303, B08013), Tampa',
    es: 'Oficina del Censo, ACS 2020–2024 (5 años): población, edad, lugar de nacimiento, idioma, vivienda y traslado al trabajo (B01003, B01001, B05002, C16001, B25024, B25034, B25035, B25003, B25004, B08303, B08013), Tampa',
    ru: 'Бюро переписи США, ACS 2020–2024 (5 лет): население, возраст, место рождения, язык, жильё и поездки на работу (B01003, B01001, B05002, C16001, B25024, B25034, B25035, B25003, B25004, B08303, B08013), Tampa' } },
  acsHillsborough: { url: 'https://data.census.gov/table/ACSDT5Y2024.B25024?g=050XX00US12057', label: {
    en: 'U.S. Census Bureau, ACS 2020–2024 5-year: population, age, nativity, language, housing and commuting (B01003, B01001, B05002, C16001, B25024, B25034, B25035, B25003, B25004, B08303, B08013), Hillsborough County',
    es: 'Oficina del Censo, ACS 2020–2024 (5 años): población, edad, lugar de nacimiento, idioma, vivienda y traslado al trabajo (B01003, B01001, B05002, C16001, B25024, B25034, B25035, B25003, B25004, B08303, B08013), condado de Hillsborough',
    ru: 'Бюро переписи США, ACS 2020–2024 (5 лет): население, возраст, место рождения, язык, жильё и поездки на работу (B01003, B01001, B05002, C16001, B25024, B25034, B25035, B25003, B25004, B08303, B08013), округ Hillsborough' } },
  femaCis: { url: 'https://www.fema.gov/cis/FL.html', label: {
    en: 'FEMA Community Status Book, Florida: current FIRM effective dates and NFIP Community Rating System classes',
    es: 'Community Status Book de FEMA, Florida: fechas vigentes de los FIRM y clases del Community Rating System del NFIP',
    ru: 'FEMA Community Status Book, Флорида: действующие даты карт FIRM и классы Community Rating System программы NFIP' } },
  npFlood: { url: 'https://www.northportfl.gov/City-Services-and-Safety/Public-Works/Flood-Information/FEMA-Flood-Map-Updates', label: {
    en: 'City of North Port: coastal flood-map changes effective March 27, 2024, along the Myakka River, Myakkahatchee Creek and US-41',
    es: 'Ciudad de North Port: cambios del mapa costero de inundación vigentes desde el 27 de marzo de 2024, junto al río Myakka, Myakkahatchee Creek y la US-41',
    ru: 'City of North Port: изменения береговой карты затопления с 27 марта 2024 г. вдоль реки Myakka, Myakkahatchee Creek и US-41' } },
  veniceFlood: { url: 'https://www.venicegov.com/government/engineering/floodplain-management', label: {
    en: 'City of Venice: floodplain management and Community Rating System participation since 1991; Class 5 as of 2025',
    es: 'Ciudad de Venice: manejo de la llanura de inundación y participación en el Community Rating System desde 1991; clase 5 desde 2025',
    ru: 'City of Venice: управление поймой и участие в Community Rating System с 1991 года; класс 5 с 2025 года' } },
  sarasotaFirm: { url: 'https://www.sarasotafl.gov/Department-Pages/Development-Services/Flood-Information/Map-Information', label: {
    en: 'City of Sarasota: Flood Insurance Rate Maps effective March 27, 2024, replacing the November 4, 2016 maps, including the Limit of Moderate Wave Action',
    es: 'Ciudad de Sarasota: mapas FIRM vigentes desde el 27 de marzo de 2024, que reemplazan los del 4 de noviembre de 2016, con la línea Limit of Moderate Wave Action',
    ru: 'City of Sarasota: карты FIRM с 27 марта 2024 г. вместо карт от 4 ноября 2016 г., включая линию Limit of Moderate Wave Action' } },
  scgovFirm: { url: 'https://www.scgov.net/Home/Components/News/News/6109/23', label: {
    en: 'Sarasota County: FEMA flood maps effective March 27, 2024, including the Limit of Moderate Wave Action; the update does not change hurricane evacuation levels',
    es: 'Condado de Sarasota: mapas de inundación de FEMA vigentes desde el 27 de marzo de 2024, con la línea Limit of Moderate Wave Action; el cambio no modifica los niveles de evacuación por huracán',
    ru: 'Округ Sarasota: карты затопления FEMA с 27 марта 2024 г., включая Limit of Moderate Wave Action; обновление не меняет уровни эвакуации при урагане' } },
  hcCoastal: { url: 'https://hcfl.gov/residents/public-safety/flooding/coastal-flood-risk-map-update', label: {
    en: 'Hillsborough County: coastal Flood Insurance Rate Map changes effective October 7, 2021; the 2008 countywide update had not redone the coastal analysis',
    es: 'Condado de Hillsborough: cambios de los mapas costeros FIRM vigentes desde el 7 de octubre de 2021; la actualización de 2008 no rehízo el análisis costero',
    ru: 'Округ Hillsborough: береговые карты FIRM с 7 октября 2021 г.; окружное обновление 2008 года не пересчитывало береговой анализ' } },
  tampaFlood: { url: 'https://www.tampa.gov/tss-stormwater/info/flood', label: {
    en: 'City of Tampa Stormwater: FEMA flood maps, and Tampa’s participation in the NFIP Community Rating System as a Class 5 community',
    es: 'Stormwater de la ciudad de Tampa: mapas de inundación de FEMA y participación de Tampa en el Community Rating System del NFIP como comunidad clase 5',
    ru: 'Stormwater города Tampa: карты затопления FEMA и участие Tampa в Community Rating System программы NFIP как сообщества класса 5' } },
  nhcIan: { url: 'https://www.nhc.noaa.gov/data/tcr/AL092022_Ian.pdf', label: {
    en: 'National Hurricane Center: Tropical Cyclone Report, Hurricane Ian (2022); record crests on the Peace and Myakka rivers, and an I-75 closure in southern Sarasota County',
    es: 'Centro Nacional de Huracanes: informe del huracán Ian (2022); crestas récord en los ríos Peace y Myakka, y un cierre de la I-75 en el sur del condado de Sarasota',
    ru: 'Национальный центр ураганов: отчёт об урагане Ian (2022); рекордные гребни рек Peace и Myakka и перекрытие I-75 на юге округа Sarasota' } },
  nhcMilton: { url: 'https://www.nhc.noaa.gov/data/tcr/AL142024_Milton.pdf', label: {
    en: 'National Hurricane Center: Tropical Cyclone Report, Hurricane Milton (2024); Category 3 landfall at Siesta Key, Venice Beach wind, and surge from Longboat Key to Venice',
    es: 'Centro Nacional de Huracanes: informe del huracán Milton (2024); entrada a tierra de categoría 3 en Siesta Key, viento en Venice Beach y marejada de Longboat Key a Venice',
    ru: 'Национальный центр ураганов: отчёт об урагане Milton (2024); выход на сушу 3-й категории у Siesta Key, ветер на Venice Beach и нагон от Longboat Key до Venice' } },
  nhcHelene: { url: 'https://www.nhc.noaa.gov/data/tcr/AL092024_Helene.pdf', label: {
    en: 'National Hurricane Center: Tropical Cyclone Report, Hurricane Helene (2024); Category 4 landfall in the Big Bend and storm surge in Tampa Bay and at Venice',
    es: 'Centro Nacional de Huracanes: informe del huracán Helene (2024); entrada a tierra de categoría 4 en Big Bend y marejada en Tampa Bay y en Venice',
    ru: 'Национальный центр ураганов: отчёт об урагане Helene (2024); выход на сушу 4-й категории в Big Bend и штормовой нагон в Tampa Bay и у Venice' } },
  nwsHelene: { url: 'https://www.weather.gov/media/tbw/TropicalEventSummary/PSHTBW_2024AL09_Helene_ImpactNarratives.pdf', label: {
    en: 'National Weather Service Tampa Bay: Hurricane Helene county impacts, including the Hillsborough wind gust, rainfall and the East Bay water-level record',
    es: 'Servicio Meteorológico Nacional, Tampa Bay: impactos del huracán Helene por condado, incluida la ráfaga en Hillsborough, la lluvia y el récord de nivel en East Bay',
    ru: 'Национальная служба погоды, Tampa Bay: последствия урагана Helene по округам, включая порыв ветра в Hillsborough, осадки и рекорд уровня на East Bay' } },
  fdotHfb: { url: 'https://www.fdottampabay.com/project/417/the-new-howard-frankland-bridge', label: {
    en: 'FDOT District Seven: I-275 Howard Frankland Bridge between Tampa and St. Petersburg, new southbound span opened in 2025, crossing Old Tampa Bay',
    es: 'FDOT, Distrito Siete: puente Howard Frankland de la I-275 entre Tampa y St. Petersburg; el nuevo tramo en dirección sur abrió en 2025 y cruza Old Tampa Bay',
    ru: 'FDOT, District Seven: мост Howard Frankland на I-275 между Tampa и St. Petersburg; новый пролёт на юг открыт в 2025 году и пересекает Old Tampa Bay' } },
  acsJacksonville: { url: 'https://data.census.gov/table/ACSDT5Y2024.B25024?g=160XX00US1235000', label: {
    en: 'U.S. Census Bureau, ACS 2020–2024 5-year: population, age, nativity, place of birth, language, housing and commuting (B01003, B01001, B05002, B05006, C16001, B25024, B25034, B25035, B25003, B25004, B08303, B08013), Jacksonville city',
    es: 'Oficina del Censo, ACS 2020–2024 (5 años): población, edad, lugar de nacimiento, idioma, vivienda y traslado al trabajo (B01003, B01001, B05002, B05006, C16001, B25024, B25034, B25035, B25003, B25004, B08303, B08013), ciudad de Jacksonville',
    ru: 'Бюро переписи США, ACS 2020–2024 (5 лет): население, возраст, место рождения, язык, жильё и поездки на работу (B01003, B01001, B05002, B05006, C16001, B25024, B25034, B25035, B25003, B25004, B08303, B08013), город Jacksonville' } },
  acsPalmCoast: { url: 'https://data.census.gov/table/ACSDT5Y2024.B25024?g=160XX00US1254200', label: {
    en: 'U.S. Census Bureau, ACS 2020–2024 5-year: population, age, nativity, place of birth, language, housing and commuting (B01003, B01001, B05002, B05006, C16001, B25024, B25034, B25035, B25003, B25004, B08303, B08013), Palm Coast',
    es: 'Oficina del Censo, ACS 2020–2024 (5 años): población, edad, lugar de nacimiento, idioma, vivienda y traslado al trabajo (B01003, B01001, B05002, B05006, C16001, B25024, B25034, B25035, B25003, B25004, B08303, B08013), Palm Coast',
    ru: 'Бюро переписи США, ACS 2020–2024 (5 лет): население, возраст, место рождения, язык, жильё и поездки на работу (B01003, B01001, B05002, B05006, C16001, B25024, B25034, B25035, B25003, B25004, B08303, B08013), Palm Coast' } },
  acsStPetersburg: { url: 'https://data.census.gov/table/ACSDT5Y2024.B25024?g=160XX00US1263000', label: {
    en: 'U.S. Census Bureau, ACS 2020–2024 5-year: population, age, nativity, place of birth, language, housing and commuting (B01003, B01001, B05002, B05006, C16001, B25024, B25034, B25035, B25003, B25004, B08303, B08013), St. Petersburg',
    es: 'Oficina del Censo, ACS 2020–2024 (5 años): población, edad, lugar de nacimiento, idioma, vivienda y traslado al trabajo (B01003, B01001, B05002, B05006, C16001, B25024, B25034, B25035, B25003, B25004, B08303, B08013), St. Petersburg',
    ru: 'Бюро переписи США, ACS 2020–2024 (5 лет): население, возраст, место рождения, язык, жильё и поездки на работу (B01003, B01001, B05002, B05006, C16001, B25024, B25034, B25035, B25003, B25004, B08303, B08013), St. Petersburg' } },
  acsClearwater: { url: 'https://data.census.gov/table/ACSDT5Y2024.B25024?g=160XX00US1212875', label: {
    en: 'U.S. Census Bureau, ACS 2020–2024 5-year: population, age, nativity, place of birth, language, housing and commuting (B01003, B01001, B05002, B05006, C16001, B25024, B25034, B25035, B25003, B25004, B08303, B08013), Clearwater',
    es: 'Oficina del Censo, ACS 2020–2024 (5 años): población, edad, lugar de nacimiento, idioma, vivienda y traslado al trabajo (B01003, B01001, B05002, B05006, C16001, B25024, B25034, B25035, B25003, B25004, B08303, B08013), Clearwater',
    ru: 'Бюро переписи США, ACS 2020–2024 (5 лет): население, возраст, место рождения, язык, жильё и поездки на работу (B01003, B01001, B05002, B05006, C16001, B25024, B25034, B25035, B25003, B25004, B08303, B08013), Clearwater' } },
  acsDuval: { url: 'https://data.census.gov/table/ACSDT5Y2024.B25024?g=050XX00US12031', label: {
    en: 'U.S. Census Bureau, ACS 2020–2024 5-year: population, age, nativity, place of birth, language, housing and commuting (B01003, B01001, B05002, B05006, C16001, B25024, B25034, B25035, B25003, B25004, B08303, B08013), Duval County',
    es: 'Oficina del Censo, ACS 2020–2024 (5 años): población, edad, lugar de nacimiento, idioma, vivienda y traslado al trabajo (B01003, B01001, B05002, B05006, C16001, B25024, B25034, B25035, B25003, B25004, B08303, B08013), condado de Duval',
    ru: 'Бюро переписи США, ACS 2020–2024 (5 лет): население, возраст, место рождения, язык, жильё и поездки на работу (B01003, B01001, B05002, B05006, C16001, B25024, B25034, B25035, B25003, B25004, B08303, B08013), округ Duval' } },
  acsFlagler: { url: 'https://data.census.gov/table/ACSDT5Y2024.B25024?g=050XX00US12035', label: {
    en: 'U.S. Census Bureau, ACS 2020–2024 5-year: population, age, nativity, place of birth, language, housing and commuting (B01003, B01001, B05002, B05006, C16001, B25024, B25034, B25035, B25003, B25004, B08303, B08013), Flagler County',
    es: 'Oficina del Censo, ACS 2020–2024 (5 años): población, edad, lugar de nacimiento, idioma, vivienda y traslado al trabajo (B01003, B01001, B05002, B05006, C16001, B25024, B25034, B25035, B25003, B25004, B08303, B08013), condado de Flagler',
    ru: 'Бюро переписи США, ACS 2020–2024 (5 лет): население, возраст, место рождения, язык, жильё и поездки на работу (B01003, B01001, B05002, B05006, C16001, B25024, B25034, B25035, B25003, B25004, B08303, B08013), округ Flagler' } },
  acsPinellas: { url: 'https://data.census.gov/table/ACSDT5Y2024.B25024?g=050XX00US12103', label: {
    en: 'U.S. Census Bureau, ACS 2020–2024 5-year: population, age, nativity, place of birth, language, housing and commuting (B01003, B01001, B05002, B05006, C16001, B25024, B25034, B25035, B25003, B25004, B08303, B08013), Pinellas County',
    es: 'Oficina del Censo, ACS 2020–2024 (5 años): población, edad, lugar de nacimiento, idioma, vivienda y traslado al trabajo (B01003, B01001, B05002, B05006, C16001, B25024, B25034, B25035, B25003, B25004, B08303, B08013), condado de Pinellas',
    ru: 'Бюро переписи США, ACS 2020–2024 (5 лет): население, возраст, место рождения, язык, жильё и поездки на работу (B01003, B01001, B05002, B05006, C16001, B25024, B25034, B25035, B25003, B25004, B08303, B08013), округ Pinellas' } },
  nwsIrmaJax: { url: 'https://www.weather.gov/media/jax/TropicalEventSummary/Irma_PSH.pdf', label: {
    en: 'National Weather Service Jacksonville: post-tropical cyclone report, Hurricane Irma (updated September 22, 2017); St. Johns River crest at the Main Street Bridge',
    es: 'Servicio Meteorológico Nacional, Jacksonville: informe posterior al ciclón, huracán Irma (actualizado el 22 de septiembre de 2017); cresta del río St. Johns en el puente Main Street',
    ru: 'Национальная служба погоды, Jacksonville: отчёт после циклона, ураган Irma (обновление 22 сентября 2017 г.); гребень реки St. Johns у моста Main Street' } },
  fdepMatthew: { url: 'https://floridadep.gov/sites/default/files/HurricaneDamageAssessmentReport-2016.pdf', label: {
    en: 'Florida Department of Environmental Protection: 2016 hurricane damage assessment of beaches and dunes, including Hurricane Matthew in Duval and Flagler counties',
    es: 'Departamento de Protección Ambiental de Florida: evaluación de daños de 2016 en playas y dunas, incluido el huracán Matthew en los condados de Duval y Flagler',
    ru: 'Департамент охраны окружающей среды Флориды: оценка ущерба пляжам и дюнам за 2016 год, включая ураган Matthew в округах Duval и Flagler' } },
  fdepIan: { url: 'https://floridadep.gov/sites/default/files/Hurricane%20Ian%20%20Nicole_Final%20Report_Aug.%202023.pdf', label: {
    en: 'Florida Department of Environmental Protection: Hurricane Ian and Hurricane Nicole post-storm beach conditions (revised August 2023), Flagler County Atlantic shore',
    es: 'Departamento de Protección Ambiental de Florida: condiciones de la playa después de los huracanes Ian y Nicole (revisado en agosto de 2023), costa atlántica del condado de Flagler',
    ru: 'Департамент охраны окружающей среды Флориды: состояние пляжа после ураганов Ian и Nicole (редакция августа 2023 г.), атлантический берег округа Flagler' } },
  nhcIanEast: { url: 'https://www.nhc.noaa.gov/data/tcr/AL092022_Ian.pdf', label: {
    en: 'National Hurricane Center: Tropical Cyclone Report, Hurricane Ian (2022); northeast Florida Atlantic inundation, beach erosion, and rainfall flooding in Flagler County',
    es: 'Centro Nacional de Huracanes: informe del huracán Ian (2022); inundación en el Atlántico del noreste de Florida, erosión de playa e inundación por lluvia en el condado de Flagler',
    ru: 'Национальный центр ураганов: отчёт об урагане Ian (2022); затопление атлантического берега северо-востока Флориды, размыв пляжа и дождевое затопление в округе Flagler' } },
  nhcHelenePinellas: { url: 'https://www.nhc.noaa.gov/data/tcr/AL092024_Helene.pdf', label: {
    en: 'National Hurricane Center: Tropical Cyclone Report, Hurricane Helene (2024); barrier-island water levels in Pinellas County and the St. Petersburg and Clearwater Beach tide gauges',
    es: 'Centro Nacional de Huracanes: informe del huracán Helene (2024); niveles de agua en las islas barrera de Pinellas y los mareógrafos de St. Petersburg y Clearwater Beach',
    ru: 'Национальный центр ураганов: отчёт об урагане Helene (2024); уровни воды на барьерных островах Pinellas и мареографы St. Petersburg и Clearwater Beach' } },
  nhcMiltonNorth: { url: 'https://www.nhc.noaa.gov/data/tcr/AL142024_Milton.pdf', label: {
    en: 'National Hurricane Center: Tropical Cyclone Report, Hurricane Milton (2024); 1–2 feet of inundation in Tampa Bay, rainfall near St. Petersburg, and the Buckman Bridge gauge',
    es: 'Centro Nacional de Huracanes: informe del huracán Milton (2024); 1 a 2 pies de inundación en Tampa Bay, lluvia cerca de St. Petersburg y el medidor del puente Buckman',
    ru: 'Национальный центр ураганов: отчёт об урагане Milton (2024); 1–2 фута затопления в Tampa Bay, дождь у St. Petersburg и датчик моста Buckman' } },
  palmCoastAbout: { url: 'https://www.palmcoast.gov/about', label: {
    en: 'City of Palm Coast: incorporated in 1999, saltwater and freshwater canals and the Intracoastal Waterway; City Hall at 160 Lake Avenue',
    es: 'Ciudad de Palm Coast: incorporada en 1999, canales de agua salada y dulce y el Intracoastal; ayuntamiento en 160 Lake Avenue',
    ru: 'City of Palm Coast: муниципалитет с 1999 года, солёные и пресные каналы и Intracoastal; мэрия по адресу 160 Lake Avenue' } },
  palmCoastCharter: { url: 'https://www.flsenate.gov/Session/Bill/1999/1103', label: {
    en: 'Florida Senate, HB 1103 (1999): City of Palm Coast created effective December 31, 1999',
    es: 'Senado de Florida, HB 1103 (1999): la ciudad de Palm Coast se crea con efecto el 31 de diciembre de 1999',
    ru: 'Сенат Флориды, HB 1103 (1999): город Palm Coast создан с 31 декабря 1999 года' } },
  acsMiami: { url: 'https://data.census.gov/table/ACSDT5Y2024.B25024?g=160XX00US1245000', label: {
    en: 'U.S. Census Bureau, ACS 2020–2024 5-year: population, age, language, housing and commuting (B01003, B01001, C16001, B25024, B25034, B25035, B25003, B25004, B08303), Miami city',
    es: 'Oficina del Censo, ACS 2020–2024 (5 años): población, edad, idioma, vivienda y traslado al trabajo (B01003, B01001, C16001, B25024, B25034, B25035, B25003, B25004, B08303), ciudad de Miami',
    ru: 'Бюро переписи США, ACS 2020–2024 (5 лет): население, возраст, язык, жильё и поездки на работу (B01003, B01001, C16001, B25024, B25034, B25035, B25003, B25004, B08303), город Miami' } },
  acsDavie: { url: 'https://data.census.gov/table/ACSDT5Y2024.B25024?g=160XX00US1216475', label: {
    en: 'U.S. Census Bureau, ACS 2020–2024 5-year: population, age, language, housing and commuting (B01003, B01001, C16001, B25024, B25034, B25035, B25003, B25004, B08303), Davie town',
    es: 'Oficina del Censo, ACS 2020–2024 (5 años): población, edad, idioma, vivienda y traslado al trabajo (B01003, B01001, C16001, B25024, B25034, B25035, B25003, B25004, B08303), Davie',
    ru: 'Бюро переписи США, ACS 2020–2024 (5 лет): население, возраст, язык, жильё и поездки на работу (B01003, B01001, C16001, B25024, B25034, B25035, B25003, B25004, B08303), Davie' } },
  acsDeerfield: { url: 'https://data.census.gov/table/ACSDT5Y2024.B25024?g=160XX00US1216725', label: {
    en: 'U.S. Census Bureau, ACS 2020–2024 5-year: population, age, place of birth, language, housing and commuting (B01003, B01001, B05006, C16001, B25024, B25034, B25035, B25003, B25004, B08303), Deerfield Beach',
    es: 'Oficina del Censo, ACS 2020–2024 (5 años): población, edad, lugar de nacimiento, idioma, vivienda y traslado al trabajo (B01003, B01001, B05006, C16001, B25024, B25034, B25035, B25003, B25004, B08303), Deerfield Beach',
    ru: 'Бюро переписи США, ACS 2020–2024 (5 лет): население, возраст, место рождения, язык, жильё и поездки на работу (B01003, B01001, B05006, C16001, B25024, B25034, B25035, B25003, B25004, B08303), Deerfield Beach' } },
  acsPines: { url: 'https://data.census.gov/table/ACSDT5Y2024.B25024?g=160XX00US1255775', label: {
    en: 'U.S. Census Bureau, ACS 2020–2024 5-year: population, age, language, housing and commuting (B01003, B01001, C16001, B25024, B25034, B25035, B25003, B25004, B08303), Pembroke Pines; compared with Fort Lauderdale, Hollywood, Miramar and Coral Springs on B01003',
    es: 'Oficina del Censo, ACS 2020–2024 (5 años): población, edad, idioma, vivienda y traslado al trabajo (B01003, B01001, C16001, B25024, B25034, B25035, B25003, B25004, B08303), Pembroke Pines; comparación de B01003 con Fort Lauderdale, Hollywood, Miramar y Coral Springs',
    ru: 'Бюро переписи США, ACS 2020–2024 (5 лет): население, возраст, язык, жильё и поездки на работу (B01003, B01001, C16001, B25024, B25034, B25035, B25003, B25004, B08303), Pembroke Pines; сравнение B01003 с Fort Lauderdale, Hollywood, Miramar и Coral Springs' } },
  miamiKing: { url: 'https://www.miami.gov/My-Government/Climate-Change-in-the-City-of-Miami/King-Tides', label: {
    en: 'City of Miami: king tides, sunny-day flooding on streets near the water and in low-lying areas, September through November',
    es: 'Ciudad de Miami: mareas rey, inundación en día soleado en calles cerca del agua y en zonas bajas, de septiembre a noviembre',
    ru: 'City of Miami: king tides, затопление улиц у воды и в низинах в солнечный день, с сентября по ноябрь' } },
  mdKing: { url: 'https://www.miamidade.gov/initiative/weather-ready/flooding/king-tides.page', label: {
    en: 'Miami-Dade County: king tides as the highest predicted tides of the year, most often along the coast and in very low areas near other water',
    es: 'Condado de Miami-Dade: las mareas rey como las mareas previstas más altas del año, sobre todo en la costa y en zonas muy bajas junto a otra agua',
    ru: 'Округ Miami-Dade: king tides как самые высокие предсказанные приливы года, чаще всего у берега и в очень низких местах у другой воды' } },
  davieDrainage: { url: 'https://www.davie-fl.gov/DocumentCenter/View/1193/Section-II-PDF', label: {
    en: 'Town of Davie engineering criteria: most of the town is in the Central Broward Water Control District; the C-11 canal is operated by the South Florida Water Management District',
    es: 'Criterios de ingeniería de Davie: la mayor parte del pueblo está en el Central Broward Water Control District; el canal C-11 lo opera el South Florida Water Management District',
    ru: 'Инженерные критерии Davie: большая часть города в Central Broward Water Control District; канал C-11 эксплуатирует South Florida Water Management District' } },
  davieEquestrian: { url: 'https://library.municode.com/fl/davie/codes/code_of_ordinances', label: {
    en: 'Town of Davie land development code: equestrian facilities are conditional in the rural-residential, agricultural, A-1 and R-1 districts',
    es: 'Código de desarrollo de Davie: las instalaciones ecuestres son condicionales en los distritos rural-residencial, agrícola, A-1 y R-1',
    ru: 'Кодекс застройки Davie: конюшни допустимы условно в районах rural-residential, agricultural, A-1 и R-1' } },
  cveAbout: { url: 'https://www.centuryvillageeast.com/157/About-Our-Village', label: {
    en: 'Century Village East (Deerfield Beach): a 55-plus community built in the late 1970s on about 750 acres, about 3.3 miles from the beach',
    es: 'Century Village East (Deerfield Beach): comunidad 55+ construida a finales de los años setenta en unas 750 acres, a unas 3.3 millas de la playa',
    ru: 'Century Village East (Deerfield Beach): сообщество 55+, построенное в конце 1970-х на примерно 750 акрах, около 3,3 мили от пляжа' } },
  cveAssociations: { url: 'https://cambridgee.pilera.com/userfiles/cambridgee/documents/CVE%20Welcome%20Brochure.pdf', label: {
    en: 'Condominium Owners Organization of Century Village East, welcome guide: 253 separate condominium associations, each registered as 55-plus housing',
    es: 'Guía de bienvenida de la organización de propietarios de Century Village East: 253 asociaciones de condominio separadas, cada una registrada como vivienda 55+',
    ru: 'Путеводитель организации собственников Century Village East: 253 отдельные ассоциации кондоминиума, каждая зарегистрирована как жильё 55+' } },
  pinesFlood: { url: 'https://www.ppines.com/1066/Flood-Zone-Information', label: {
    en: 'City of Pembroke Pines: FEMA flood maps effective July 31, 2024, and flooding risk in low-lying neighborhoods during long rain',
    es: 'Ciudad de Pembroke Pines: mapas de inundación de FEMA vigentes desde el 31 de julio de 2024 y riesgo en barrios bajos durante lluvias largas',
    ru: 'City of Pembroke Pines: карты затопления FEMA с 31 июля 2024 г. и риск в низинных районах при долгом дожде' } },
  pinesAbout: { url: 'https://www.ppines.com/106/About-Pembroke-Pines', label: {
    en: 'City of Pembroke Pines: City Hall at 601 City Center Way, in the Charles F. Dodge City Center',
    es: 'Ciudad de Pembroke Pines: ayuntamiento en 601 City Center Way, en el Charles F. Dodge City Center',
    ru: 'City of Pembroke Pines: мэрия по адресу 601 City Center Way, в Charles F. Dodge City Center' } },
  sbddMaps: { url: 'https://www.sbdd.org/maps-charts/', label: {
    en: 'South Broward Drainage District: drainage-basin map covering the developed area that includes the Pines Boulevard corridor',
    es: 'South Broward Drainage District: mapa de cuencas del área urbanizada que incluye el corredor de Pines Boulevard',
    ru: 'South Broward Drainage District: карта бассейнов застроенной территории, включая коридор Pines Boulevard' } },
  acsOrlando: { url: 'https://data.census.gov/table/ACSDT5Y2024.B25024?g=160XX00US1253000', label: {
    en: 'U.S. Census Bureau, ACS 2020–2024 5-year: population, age, nativity, place of birth, language, housing and commuting (B01003, B01001, B05002, B05006, C16001, B25024, B25034, B25035, B25003, B25004, B08303, B08013), Orlando',
    es: 'Oficina del Censo, ACS 2020–2024 (5 años): población, edad, lugar de nacimiento, idioma, vivienda y traslado al trabajo (B01003, B01001, B05002, B05006, C16001, B25024, B25034, B25035, B25003, B25004, B08303, B08013), Orlando',
    ru: 'Бюро переписи США, ACS 2020–2024 (5 лет): население, возраст, место рождения, язык, жильё и поездки на работу (B01003, B01001, B05002, B05006, C16001, B25024, B25034, B25035, B25003, B25004, B08303, B08013), Orlando' } },
  acsOrange: { url: 'https://data.census.gov/table/ACSDT5Y2024.B25024?g=050XX00US12095', label: {
    en: 'U.S. Census Bureau, ACS 2020–2024 5-year: population, age, nativity, place of birth, language, housing and commuting, Orange County',
    es: 'Oficina del Censo, ACS 2020–2024 (5 años): población, edad, lugar de nacimiento, idioma, vivienda y traslado al trabajo, condado de Orange',
    ru: 'Бюро переписи США, ACS 2020–2024 (5 лет): население, возраст, место рождения, язык, жильё и поездки на работу, округ Orange' } },
  acsStAugustine: { url: 'https://data.census.gov/table/ACSDT5Y2024.B25024?g=160XX00US1262500', label: {
    en: 'U.S. Census Bureau, ACS 2020–2024 5-year: population, age, nativity, place of birth, language, housing and commuting, St. Augustine city',
    es: 'Oficina del Censo, ACS 2020–2024 (5 años): población, edad, lugar de nacimiento, idioma, vivienda y traslado al trabajo, ciudad de St. Augustine',
    ru: 'Бюро переписи США, ACS 2020–2024 (5 лет): население, возраст, место рождения, язык, жильё и поездки на работу, город St. Augustine' } },
  acsStJohns: { url: 'https://data.census.gov/table/ACSDT5Y2024.B25024?g=050XX00US12109', label: {
    en: 'U.S. Census Bureau, ACS 2020–2024 5-year: population, age, nativity, place of birth, language, housing and commuting, St. Johns County',
    es: 'Oficina del Censo, ACS 2020–2024 (5 años): población, edad, lugar de nacimiento, idioma, vivienda y traslado al trabajo, condado de St. Johns',
    ru: 'Бюро переписи США, ACS 2020–2024 (5 лет): население, возраст, место рождения, язык, жильё и поездки на работу, округ St. Johns' } },
  acsNocatee: { url: 'https://data.census.gov/table/ACSDT5Y2024.B01003?g=160XX00US1248850', label: {
    en: 'U.S. Census Bureau, ACS 2020–2024 5-year: population and housing, Nocatee CDP, St. Johns County; 2020 Census count 22,503',
    es: 'Oficina del Censo, ACS 2020–2024 (5 años): población y vivienda, Nocatee CDP, condado de St. Johns; conteo del Censo 2020: 22,503',
    ru: 'Бюро переписи США, ACS 2020–2024 (5 лет): население и жильё, Nocatee CDP, округ St. Johns; перепись 2020 года: 22 503' } },
  acsPalmValley: { url: 'https://data.census.gov/table/ACSDT5Y2024.B01003?g=160XX00US1254525', label: {
    en: 'U.S. Census Bureau, ACS 2020–2024 5-year: Palm Valley CDP, one of the census places that covers part of the Ponte Vedra Beach area',
    es: 'Oficina del Censo, ACS 2020–2024 (5 años): Palm Valley CDP, uno de los lugares censales que cubre parte del área de Ponte Vedra Beach',
    ru: 'Бюро переписи США, ACS 2020–2024 (5 лет): Palm Valley CDP, один из переписных пунктов, покрывающих часть района Ponte Vedra Beach' } },
  acsSawgrass: { url: 'https://data.census.gov/table/ACSDT5Y2024.B01003?g=160XX00US1264525', label: {
    en: 'U.S. Census Bureau, ACS 2020–2024 5-year: Sawgrass CDP, the other census place that covers part of the Ponte Vedra Beach area',
    es: 'Oficina del Censo, ACS 2020–2024 (5 años): Sawgrass CDP, el otro lugar censal que cubre parte del área de Ponte Vedra Beach',
    ru: 'Бюро переписи США, ACS 2020–2024 (5 лет): Sawgrass CDP, второй переписной пункт, покрывающий часть района Ponte Vedra Beach' } },
  acsCapeCoral: { url: 'https://data.census.gov/table/ACSDT5Y2024.B25024?g=160XX00US1210275', label: {
    en: 'U.S. Census Bureau, ACS 2020–2024 5-year: population, age, nativity, language, housing and commuting, Cape Coral',
    es: 'Oficina del Censo, ACS 2020–2024 (5 años): población, edad, lugar de nacimiento, idioma, vivienda y traslado al trabajo, Cape Coral',
    ru: 'Бюро переписи США, ACS 2020–2024 (5 лет): население, возраст, место рождения, язык, жильё и поездки на работу, Cape Coral' } },
  acsLee: { url: 'https://data.census.gov/table/ACSDT5Y2024.B25024?g=050XX00US12071', label: {
    en: 'U.S. Census Bureau, ACS 2020–2024 5-year: population, age, nativity, language, housing and commuting, Lee County',
    es: 'Oficina del Censo, ACS 2020–2024 (5 años): población, edad, lugar de nacimiento, idioma, vivienda y traslado al trabajo, condado de Lee',
    ru: 'Бюро переписи США, ACS 2020–2024 (5 лет): население, возраст, место рождения, язык, жильё и поездки на работу, округ Lee' } },
  acsLargo: { url: 'https://data.census.gov/table/ACSDT5Y2024.B25024?g=160XX00US1239425', label: {
    en: 'U.S. Census Bureau, ACS 2020–2024 5-year: population, age, nativity, place of birth, language, housing and commuting, Largo',
    es: 'Oficina del Censo, ACS 2020–2024 (5 años): población, edad, lugar de nacimiento, idioma, vivienda y traslado al trabajo, Largo',
    ru: 'Бюро переписи США, ACS 2020–2024 (5 лет): население, возраст, место рождения, язык, жильё и поездки на работу, Largo' } },
  nhcCharley: { url: 'https://www.nhc.noaa.gov/data/tcr/AL032004_Charley.pdf', label: {
    en: 'National Hurricane Center: Tropical Cyclone Report, Hurricane Charley (2004); center near Orlando, and Orlando International Airport sustained wind 69 kt with a gust to 91 kt',
    es: 'Centro Nacional de Huracanes: informe del huracán Charley (2004); el centro cerca de Orlando, y en el aeropuerto internacional viento sostenido de 69 nudos con ráfaga de 91',
    ru: 'Национальный центр ураганов: отчёт об урагане Charley (2004); центр у Orlando, в международном аэропорту устойчивый ветер 69 узлов и порыв 91' } },
  nhcMatthew: { url: 'https://www.nhc.noaa.gov/data/tcr/AL142016_Matthew.pdf', label: {
    en: 'National Hurricane Center: Tropical Cyclone Report, Hurricane Matthew (2016); up to 4 feet of inundation in St. Augustine, and dune loss in Ponte Vedra Beach',
    es: 'Centro Nacional de Huracanes: informe del huracán Matthew (2016); hasta 4 pies de inundación en St. Augustine y pérdida de duna en Ponte Vedra Beach',
    ru: 'Национальный центр ураганов: отчёт об урагане Matthew (2016); до 4 футов затопления в St. Augustine и размыв дюны в Ponte Vedra Beach' } },
  nhcIrma: { url: 'https://www.nhc.noaa.gov/data/tcr/AL112017_Irma.pdf', label: {
    en: 'National Hurricane Center: Tropical Cyclone Report, Hurricane Irma (2017); 3 to 5 feet of inundation from Cape Canaveral to the Georgia line, and a Matanzas River sensor south of St. Augustine',
    es: 'Centro Nacional de Huracanes: informe del huracán Irma (2017); de 3 a 5 pies de inundación de Cabo Cañaveral a la línea de Georgia, y un sensor del río Matanzas al sur de St. Augustine',
    ru: 'Национальный центр ураганов: отчёт об урагане Irma (2017); затопление 3–5 футов от Cape Canaveral до границы с Джорджией и датчик реки Matanzas южнее St. Augustine' } },
  ianSupplement: { url: 'https://www.nhc.noaa.gov/data/tcr/supplemental/ian.xlsx', label: {
    en: 'National Hurricane Center: Hurricane Ian supplemental observations, including 13.20 inches of rain at Orlando International Airport',
    es: 'Centro Nacional de Huracanes: observaciones suplementarias del huracán Ian, incluidas 13.20 pulgadas de lluvia en el aeropuerto internacional de Orlando',
    ru: 'Национальный центр ураганов: дополнительные наблюдения Ian, включая 13,20 дюйма дождя в международном аэропорту Orlando' } },
  orlandoFlood: { url: 'https://www.orlando.gov/Our-Government/Departments-Offices/Public-Works/Engineering/Floodplain-Information', label: {
    en: 'City of Orlando: floodplain information; more than 53 inches of rain a year, lakes, and overloaded drainage',
    es: 'Ciudad de Orlando: información de llanura de inundación; más de 53 pulgadas de lluvia al año, lagos y drenaje sobrecargado',
    ru: 'City of Orlando: сведения о пойме; больше 53 дюймов дождя в год, озёра и перегруженный дренаж' } },
  orangeFirm: { url: 'https://library.municode.com/fl/orange_county/codes/code_of_ordinances?nodeId=PTIIORCOCO_CH19FLMA_ARTIAD_DIV2AP_S19-13BAESFLHAAR', label: {
    en: 'Orange County code section 19-13: Flood Insurance Study and FIRMs dated September 24, 2021',
    es: 'Código del condado de Orange, sección 19-13: estudio de seguro de inundación y mapas FIRM del 24 de septiembre de 2021',
    ru: 'Кодекс округа Orange, раздел 19-13: исследование страхования от наводнения и карты FIRM от 24 сентября 2021 года' } },
  cfx408: { url: 'https://www.cfxway.com/for-travelers/expressways/408/', label: {
    en: 'Central Florida Expressway Authority: SR 408, the East-West Expressway across Orlando',
    es: 'Central Florida Expressway Authority: la SR 408, la autopista este–oeste que cruza Orlando',
    ru: 'Central Florida Expressway Authority: SR 408, скоростная дорога восток–запад через Orlando' } },
  cfx417: { url: 'https://www.cfxway.com/for-travelers/expressways/417/', label: {
    en: 'Central Florida Expressway Authority: SR 417, the Central Florida GreeneWay',
    es: 'Central Florida Expressway Authority: la SR 417, Central Florida GreeneWay',
    ru: 'Central Florida Expressway Authority: SR 417, Central Florida GreeneWay' } },
  sjcNoreaster: { url: 'https://www.sjcfl.us/sjc-residents-weekend-weather-safety-precautions-oct-2026/', label: {
    en: 'St. Johns County Emergency Management, October 23, 2026: northeast winds and high tides, tidal flooding along the Atlantic, the Intracoastal and the St. Johns River basin',
    es: 'Manejo de emergencias del condado de St. Johns, 23 de octubre de 2026: vientos del noreste y mareas altas, inundación mareal en el Atlántico, el Intracoastal y la cuenca del río St. Johns',
    ru: 'Управление чрезвычайными ситуациями округа St. Johns, 23 октября 2026: северо-восточный ветер и высокая вода, приливное затопление Атлантики, Intracoastal и бассейна реки St. Johns' } },
  sjcFirm: { url: 'https://www.sjcfl.us/wp-content/uploads/2026/04/sjc-local-mitigation-strategy.pdf', label: {
    en: 'St. Johns County Local Mitigation Strategy: flood maps effective December 7, 2018, and the county flood-zone viewer',
    es: 'Estrategia local de mitigación del condado de St. Johns: mapas de inundación vigentes desde el 7 de diciembre de 2018 y el visor de zonas del condado',
    ru: 'Местная стратегия снижения риска округа St. Johns: карты затопления с 7 декабря 2018 года и просмотр зон округа' } },
  capeCanals: { url: 'https://www.capecoral.gov/departments/public_works/public_works_operations/environmental_resources/water_quality_conservation.php', label: {
    en: 'City of Cape Coral: the 400-mile canal system',
    es: 'Ciudad de Cape Coral: el sistema de canales de 400 millas',
    ru: 'City of Cape Coral: система каналов протяжённостью 400 миль' } },
  capeFlood: { url: 'https://www.capecoral.gov/departments/development_services/building_division/flood_protection.php', label: {
    en: 'City of Cape Coral: Lee County flood maps effective November 17, 2022, and the city’s CRS Class 5 rating reached in 2010',
    es: 'Ciudad de Cape Coral: mapas de inundación del condado de Lee vigentes desde el 17 de noviembre de 2022, y la clase CRS 5 alcanzada en 2010',
    ru: 'City of Cape Coral: карты затопления округа Lee с 17 ноября 2022 года и класс CRS 5, достигнутый в 2010 году' } },
  leeBridges: { url: 'https://emma.msrb.org/P11809407.pdf', label: {
    en: 'Lee County official statement, Series 2024: Cape Coral Bridge completed in 1964 with a parallel span in 1989, and Midpoint Memorial Bridge completed in 1997, both county toll bridges across the Caloosahatchee',
    es: 'Declaración oficial del condado de Lee, Serie 2024: Cape Coral Bridge terminado en 1964 con un vano paralelo en 1989, y Midpoint Memorial Bridge terminado en 1997, ambos puentes de peaje del condado sobre el Caloosahatchee',
    ru: 'Официальное заявление округа Lee, Series 2024: Cape Coral Bridge открыт в 1964 году, параллельный пролёт в 1989-м, Midpoint Memorial Bridge открыт в 1997 году; оба платные мосты округа через Caloosahatchee' } },
  largoFlood: { url: 'https://www.largo.com/connect/living_in_largo/floodplains/index.php', label: {
    en: 'City of Largo: NFIP participation and CRS Class 5, class date October 1, 2026',
    es: 'Ciudad de Largo: participación en el NFIP y clase CRS 5, fecha de clase 1 de octubre de 2026',
    ru: 'City of Largo: участие в NFIP и класс CRS 5, дата класса 1 октября 2026 года' } },
  largoPlan: { url: 'https://cms7.revize.com/revize/largoflorida/Planning/UPDATED%20COMPREHENSIVE%20PLAN%2010.22.2024.pdf', label: {
    en: 'City of Largo comprehensive plan: city limits from Tampa Bay to the Gulf, more than 3.5 miles of shoreline, and more than 4,000 properties in flood hazard zones',
    es: 'Plan integral de Largo: límites de Tampa Bay al Golfo, más de 3.5 millas de costa y más de 4,000 propiedades en zonas de riesgo de inundación',
    ru: 'Комплексный план Largo: границы от Tampa Bay до залива, больше 3,5 мили берега и больше 4 000 участков в зонах риска затопления' } },
  largoHall: { url: 'https://www.largo.com/facility_detail_T64_R13.php', label: {
    en: 'City of Largo: City Hall at 440 West Bay Drive, Horizon West Bay',
    es: 'Ciudad de Largo: ayuntamiento en 440 West Bay Drive, Horizon West Bay',
    ru: 'City of Largo: мэрия по адресу 440 West Bay Drive, Horizon West Bay' } },
  fdotLargo: { url: 'https://www.fdottampabay.com/projects/city/largo', label: {
    en: 'FDOT District Seven: current Largo projects on US 19 alternates, SR 686 East Bay Drive and SR 688 Ulmerton Road',
    es: 'FDOT Distrito Siete: proyectos actuales en Largo sobre las vías alternas de la US 19, la SR 686 East Bay Drive y la SR 688 Ulmerton Road',
    ru: 'FDOT, District Seven: текущие проекты в Largo на дублёрах US 19, SR 686 East Bay Drive и SR 688 Ulmerton Road' } },
};

/** Localized source list for a page, in the given order. */
export function sources(lang: Lang, keys: Key[]): Source[] {
  return keys.map((k) => ({ url: S[k].url, label: S[k].label[lang] + EN_SUFFIX[lang] }));
}
