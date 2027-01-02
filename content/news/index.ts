// News registry. To publish an edition: add a file in ./posts/ that exports
// `edition: NewsEdition`, then import it and add it to this array. Order doesn't
// matter (the index sorts by datePublished, newest first). See content/news/README.md.
import type { NewsEdition } from './types';
import { edition as e20260926 } from './posts/2026-09-26-citizens-rate-filings-king-tides';
import { edition as e20261002 } from './posts/2026-10-02-rental-rates-driving-citizens-agents';
import { edition as e20261003 } from './posts/2026-10-03-life-coa-king-tides-figa-citizens';
import { edition as e20261004 } from './posts/2026-10-04-homeowner-poll-nfip-cmv';
import { edition as e20261006 } from './posts/2026-10-06-citizens-forms-comp-hearing-claims';
import { edition as e20261007 } from './posts/2026-10-07-isaias-citizens-battery-appraisal';
import { edition as e20261008 } from './posts/2026-10-08-isaias-binding-refills-affiliates-flood';
import { edition as e20261009 } from './posts/2026-10-09-isaias-major-deductible-citizens-claims';
import { edition as e20261010 } from './posts/2026-10-10-isaias-landfall-fema-dfs-claim-deadlines';
import { edition as e20261011 } from './posts/2026-10-11-citizens-reopens-emergency-expands-oir-data-call';
import { edition as e20261012 } from './posts/2026-10-12-dfs-hub-deductible-closes-king-tides';
import { edition as e20261013 } from './posts/2026-10-13-pensacola-hub-oir-crf-bridge-loan';
import { edition as e20261014 } from './posts/2026-10-14-dfast-claims-flhsmv-fema';
import { edition as e20261015 } from './posts/2026-10-15-escambia-pda-oir-crf-hubs-fdacs';
import { edition as e20261017 } from './posts/2026-10-17-major-disaster-rv-citizens';
import { edition as e20261018 } from './posts/2026-10-18-rip-currents-flood-panels-isaias-losses';
import { edition as e20261019 } from './posts/2026-10-19-flhsmv-breach-coastal-low-school-bus';
import { edition as e20261020 } from './posts/2026-10-20-isaias-claims-king-tides-citizens-payments';
import { edition as e20261021 } from './posts/2026-10-21-weekend-flood-threat-public-adjusters-isaias-claims';
import { edition as e20261022 } from './posts/2026-10-22-king-tide-peak-josephine-unlicensed-sellers';
import { edition as e20261023 } from './posts/2026-10-23-keys-flood-warning-presuit-notice-license-fraud';
import { edition as e20261024 } from './posts/2026-10-24-coastal-flood-watch-amendment-3-isaias-data';
import { edition as e20261025 } from './posts/2026-10-25-coastal-flood-warning-tax-bills-citizens-takeout';
import { edition as e20261026 } from './posts/2026-10-26-flood-warning-extended-wind-advisory-move-over';
import { edition as e20261027 } from './posts/2026-10-27-king-tide-peak-auto-rates-multifamily-liability';
import { edition as e20261028 } from './posts/2026-10-28-record-king-tide-isaias-disaster-risk-scores';
import { edition as e20261029 } from './posts/2026-10-29-fake-coverage-arrests-move-over-citizens-payments';
import { edition as e20261030 } from './posts/2026-10-30-isaias-individual-aid-home-rate-decreases-weekend-rain';
import { edition as e20261031 } from './posts/2026-10-31-flood-risk-sham-insurer-indictment-smoke-alarms';
import { edition as e20261101 } from './posts/2026-11-01-flood-watch-flood-coverage-gap-driver-data';
import { edition as e20261102 } from './posts/2026-11-02-flood-watch-amendments-health-enrollment';
import { edition as e20261103 } from './posts/2026-11-03-auto-excess-profits-firms-flood';
import { edition as e20261104 } from './posts/2026-11-04-amendment-results-isaias-crf-king-tides';
import { edition as e20261105 } from './posts/2026-11-05-citizens-deadline-king-tides-flood-emergency';
import { edition as e20261106 } from './posts/2026-11-06-king-tides-citizens-fraud-flood';
import { edition as e20261107 } from './posts/2026-11-07-isaias-claims-election-tax-session-king-tides';
import { edition as e20261109 } from './posts/2026-11-09-citizens-child-care-nfip-comp-cold-front';
import { edition as e20261110 } from './posts/2026-11-10-pbm-fines-fortified-roofs-tax-session-cold-front';
import { edition as e20261111 } from './posts/2026-11-11-flood-recovery-comp-fraud-cold-front';
import { edition as e20261112 } from './posts/2026-11-12-flood-aid-request-hoa-registry-legislature-cold-front';
import { edition as e20261113 } from './posts/2026-11-13-flood-aid-counties-holiday-driving-king-tides-cold-front';
import { edition as e20261114 } from './posts/2026-11-14-msfh-portal-delivery-robots-windy-week';
import { edition as e20261115 } from './posts/2026-11-15-heavy-rain-risk-mitigation-grants-citizens-flood';
import { edition as e20261116 } from './posts/2026-11-16-urban-flood-risk-new-flood-maps-park-outside-recall';
import { edition as e20261117 } from './posts/2026-11-17-flood-watch-workers-comp-order-citizens-policy-count';
import { edition as e20261118 } from './posts/2026-11-18-flash-flooding-legislature-organizes-towing-rules';
import { edition as e20261119 } from './posts/2026-11-19-rain-totals-state-emergency-bahamas-low';
import { edition as e20261120 } from './posts/2026-11-20-flood-watch-ends-auto-excess-profits-robot-rules-deferred';
import { edition as e20261121 } from './posts/2026-11-21-citizens-ceo-king-tides-holiday-grease';
import { edition as e20261122 } from './posts/2026-11-22-tornado-warnings-tuesday-tides-cooking-fires';
import { edition as e20261123 } from './posts/2026-11-23-coastal-flooding-ef1-tornado-flood-damage-reports';
import { edition as e20261124 } from './posts/2026-11-24-flood-watch-disaster-request-bridge-loans-scams';
import { edition as e20261125 } from './posts/2026-11-25-severe-storms-federal-disaster-declaration-hollywood-garages';
import { edition as e20261126 } from './posts/2026-11-26-rain-totals-hurricane-season-wrap-recovery-help';
import { edition as e20261127 } from './posts/2026-11-27-tuesday-rain-fort-lauderdale-flood-report-broward-recovery-center';
import { edition as e20261128 } from './posts/2026-11-28-broward-federal-aid-mold-limit-ruling-record-rain';
import { edition as e20261129 } from './posts/2026-11-29-citizens-form-changes-safe-home-portal-monday-rain-hollywood-help';
import { edition as e20261130 } from './posts/2026-11-30-sba-flood-loans-nfip-countdown-monday-showers';
import { edition as e20261201 } from './posts/2026-12-01-record-wet-november-citizens-flood-rule-property-tax-session';
import { edition as e20261202 } from './posts/2026-12-02-broward-sba-loans-insurance-plans-citizens-below-200k';
import { edition as e20261203 } from './posts/2026-12-03-palm-beach-flood-repair-aid-no-special-session-nfip-talks';
import { edition as e20261204 } from './posts/2026-12-04-funding-deadline-el-nino-winter-miami-dade-budget-roofer-order';
import { edition as e20261205 } from './posts/2026-12-05-safe-home-portal-live-g20-turnpike-closures-record-warm-nights-funding-talks';
import { edition as e20261206 } from './posts/2026-12-06-flood-deadline-options-condo-meeting-rules-record-warmth-early-front';
import { edition as e20261207 } from './posts/2026-12-07-flood-deadline-countdown-hottest-december-start-doral-g20-closures';
import { edition as e20261208 } from './posts/2026-12-08-home-rate-filings-flood-deadline-dense-fog-fema-aid-expands';
import { edition as e20261209 } from './posts/2026-12-09-flood-extension-text-citizens-board-g20-detours-weekend-chill';
import { edition as e20261210 } from './posts/2026-12-10-house-passes-flood-extension-citizens-interim-ceo-storms-el-nino';
import { edition as e20261211 } from './posts/2026-12-11-flood-deadline-senate-vote-weekend-severe-storms-claim-rules';
import { edition as e20261212 } from './posts/2026-12-12-congress-passes-flood-extension-storms-sunday-tuesday-doral-schools';
import { edition as e20261213 } from './posts/2026-12-13-flood-extension-signed-storms-later-citizens-flood-rule';
import { edition as e20261214 } from './posts/2026-12-14-storm-line-tuesday-citizens-final-takeout-flood-extension-confirmed';
import { edition as e20261215 } from './posts/2026-12-15-overnight-tornado-warnings-insurance-transition-panel-health-deadline';
import { edition as e20261216 } from './posts/2026-12-16-health-deadline-extended-crypto-kiosk-rules-rain-rip-currents';
import { edition as e20261217 } from './posts/2026-12-17-wet-winter-outlook-heavy-rain-today-health-coverage-dates';
import { edition as e20261218 } from './posts/2026-12-18-yaworsky-stays-at-oir-broward-flooding-holiday-tree-safety';
import { edition as e20261220 } from './posts/2026-12-20-miami-beach-flash-flood-citizens-renewal-billing-building-code';
import { edition as e20261222 } from './posts/2026-12-22-christmas-week-weather-hollywood-a1a-closure-citizens-policy-count';
import { edition as e20261223 } from './posts/2026-12-23-christmas-front-keys-holiday-traffic-fhp-holiday-driving';
import { edition as e20261226 } from './posts/2026-12-26-rip-currents-2027-insurance-plan-renewal-coverage-check';
import { edition as e20261227 } from './posts/2026-12-27-condo-subrogation-ruling-nfip-proposals-monroe-priorities';
import { edition as e20261228 } from './posts/2026-12-28-citizens-late-hurricane-notice-presuit-notice-rulings-auto-application';
import { edition as e20261229 } from './posts/2026-12-29-condo-reserve-deadline-driver-licenses-dui-bill-pip-deductible';
import { edition as e20261230 } from './posts/2026-12-30-accessory-dwellings-local-payments-blue-envelope-new-year';
import { edition as e20261231 } from './posts/2026-12-31-electric-vehicle-fees-mobile-home-parks-fuel-tax-miami-closures';
import { edition as e20270102 } from './posts/2027-01-02-sba-flood-loans-local-contracts-turnpike-rip-currents';
import { edition as e20270101 } from './posts/2027-01-01-figa-settlement-fema-deadline-december-rain-julia-tuttle';

export const editions: NewsEdition[] = [
  e20260926,
  e20261002,
  e20261003,
  e20261004,
  e20261006,
  e20261007,
  e20261008,
  e20261009,
  e20261010,
  e20261011,
  e20261012,
  e20261013,
  e20261014,
  e20261015,
  e20261017,
  e20261018,
  e20261019,
  e20261020,
  e20261021,
  e20261022,
  e20261023,
  e20261024,
  e20261025,
  e20261026,
  e20261027,
  e20261028,
  e20261029,
  e20261030,
  e20261031,
  e20261101,
  e20261102,
  e20261103,
  e20261104,
  e20261105,
  e20261106,
  e20261107,
  e20261109,
  e20261110,
  e20261111,
  e20261112,
  e20261113,
  e20261114,
  e20261115,
  e20261116,
  e20261117,
  e20261118,
  e20261119,
  e20261120,
  e20261121,
  e20261122,
  e20261123,
  e20261124,
  e20261125,
  e20261126,
  e20261127,
  e20261128,
  e20261129,
  e20261130,
  e20261201,
  e20261202,
  e20261203,
  e20261204,
  e20261205,
  e20261206,
  e20261207,
  e20261208,
  e20261209,
  e20261210,
  e20261211,
  e20261212,
  e20261213,
  e20261214,
  e20261215,
  e20261216,
  e20261217,
  e20261218,
  e20261220,
  e20261222,
  e20261223,
  e20261226,
  e20261227,
  e20261228,
  e20261229,
  e20261230,
  e20261231,
  e20270101,
  e20270102,
];
