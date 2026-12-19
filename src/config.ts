/**
 * Wurzelkatalog des PoC (public/catalog.json): verlinkt als `child` den produktiven BAFU-Portolan-Katalog und den
 * Hydrologischen Atlas (HADES). Per VITE_CATALOG_URL lässt sich stattdessen direkt ein einzelner Katalog anzeigen.
 */
export const ROOT_CATALOG_URL = new URL(`${import.meta.env.BASE_URL}catalog.json`, window.location.href).href;
// `||` statt `??`: Ist die Actions-Variable nicht gesetzt, kommt ein leerer String an, der den Standard nicht ersetzen darf.
export const CATALOG_URL = import.meta.env.VITE_CATALOG_URL || ROOT_CATALOG_URL;

/**
 * Verweise auf die BAFU-Datenplattform (Kopfzeile dort: Dokumentation, Abfragen, Downloads). Normale Links im selben
 * Tab; die Referenz (API, Filter, Ratenbegrenzung) bleibt dort die einzige Quelle und wird hier nicht kopiert.
 */
export const PLATFORM_LINKS = [
  { label: "Dokumentation", href: "https://data.bafu.admin.ch/" },
  { label: "Abfragen (GraphQL)", href: "https://data.bafu.admin.ch/graphiql" },
  { label: "Download-Builder", href: "https://data.bafu.admin.ch/download-builder" },
];

/** Portal (Katalog, Item-Seiten) und allgemeine Karte sind zwei Seiten derselben Site. */
export const PORTAL_HREF = import.meta.env.BASE_URL;
// Regolith öffnet die Karte standardmässig über Nordamerika. Der Hash `#map=zoom/lat/lng` (Regolith-Standard) startet auf der Schweiz.
export const MAP_HREF = `${import.meta.env.BASE_URL}map.html#map=7.3/46.80/8.23`;
