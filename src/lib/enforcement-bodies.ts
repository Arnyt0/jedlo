/**
 * National EAA / web accessibility enforcement bodies.
 *
 * IMPORTANT: These names and URLs must be verified periodically.
 * National authorities reorganise, rename portals, and change contact
 * channels. Confirm the current authority for each jurisdiction before
 * relying on this data in a published statement.
 *
 * Last reviewed in source: build-spec seed data (verify before production use).
 */

export type EnforcementBody = {
  countryCode: string;
  countryName: string;
  authorityName: string;
  url: string;
  notes?: string;
};

export const ENFORCEMENT_BODIES: EnforcementBody[] = [
  {
    countryCode: "SK",
    countryName: "Slovakia",
    authorityName: "Úrad pre reguláciu elektronických komunikácií a poštových služieb (RÚ)",
    url: "https://www.teleoff.gov.sk/",
    notes: "Verify current EAA market surveillance body for Slovakia.",
  },
  {
    countryCode: "CZ",
    countryName: "Czech Republic",
    authorityName: "Český telekomunikační úřad (ČTÚ)",
    url: "https://www.ctu.cz/",
    notes: "Verify current EAA market surveillance body for Czechia.",
  },
  {
    countryCode: "PL",
    countryName: "Poland",
    authorityName: "Prezes Urzędu Komunikacji Elektronicznej (UKE)",
    url: "https://www.uke.gov.pl/",
  },
  {
    countryCode: "HU",
    countryName: "Hungary",
    authorityName: "Nemzeti Média- és Hírközlési Hatóság (NMHH)",
    url: "https://nmhh.hu/",
  },
  {
    countryCode: "AT",
    countryName: "Austria",
    authorityName: "Sozialministeriumservice / relevant market surveillance authority",
    url: "https://www.sozialministeriumservice.at/",
    notes: "Confirm the designated BFSG/EAA enforcement contact for private-sector websites.",
  },
  {
    countryCode: "DE",
    countryName: "Germany",
    authorityName: "Market surveillance authorities under the BFSG (state-level) / BFIT-Bund (public sector)",
    url: "https://www.bundesfachstelle-barrierefreiheit.de/",
    notes: "Germany uses market surveillance under the Barrierefreiheitsstärkungsgesetz (BFSG). Confirm the competent Land authority.",
  },
  {
    countryCode: "NL",
    countryName: "Netherlands",
    authorityName: "Autoriteit Consument & Markt (ACM)",
    url: "https://www.acm.nl/",
  },
  {
    countryCode: "FR",
    countryName: "France",
    authorityName: "Direction générale de la Concurrence, de la Consommation et de la Répression des fraudes (DGCCRF)",
    url: "https://www.economie.gouv.fr/dgccrf",
  },
  {
    countryCode: "IT",
    countryName: "Italy",
    authorityName: "Agenzia per l'Italia Digitale (AgID) / competent market surveillance authority",
    url: "https://www.agid.gov.it/",
  },
  {
    countryCode: "ES",
    countryName: "Spain",
    authorityName: "Competent market surveillance authority under Spanish EAA transposition",
    url: "https://administracionelectronica.gob.es/",
    notes: "Confirm the designated private-sector enforcement body for your autonomous community / national transposition.",
  },
  {
    countryCode: "IE",
    countryName: "Ireland",
    authorityName: "Competition and Consumer Protection Commission (CCPC) / designated surveillance authority",
    url: "https://www.ccpc.ie/",
  },
];

export function getEnforcementBody(
  countryCode: string
): EnforcementBody | undefined {
  return ENFORCEMENT_BODIES.find((b) => b.countryCode === countryCode);
}

export const COUNTRY_OPTIONS = ENFORCEMENT_BODIES.map((b) => ({
  value: b.countryCode,
  label: b.countryName,
}));
