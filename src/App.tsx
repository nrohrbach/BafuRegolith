import { CatalogPortalApp } from "@earthal-labs/regolith-ui";

/**
 * Wurzelkatalog des PoC (public/catalog.json): verlinkt als `child` den produktiven BAFU-Portolan-Katalog und den
 * Hydrologischen Atlas (HADES). Per VITE_CATALOG_URL lässt sich stattdessen direkt ein einzelner Katalog anzeigen.
 */
const ROOT_CATALOG_URL = new URL(`${import.meta.env.BASE_URL}catalog.json`, window.location.href).href;
// `||` statt `??`: Ist die Actions-Variable nicht gesetzt, kommt ein leerer String an, der den Standard nicht ersetzen darf.
const CATALOG_URL = import.meta.env.VITE_CATALOG_URL || ROOT_CATALOG_URL;

/**
 * Verweise auf die BAFU-Datenplattform (Kopfzeile dort: Dokumentation, Abfragen, Downloads). Normale Links im selben
 * Tab; die Referenz (API, Filter, Ratenbegrenzung) bleibt dort die einzige Quelle und wird hier nicht kopiert.
 */
const PLATFORM_LINKS = [
  { label: "Dokumentation", href: "https://data.bafu.admin.ch/" },
  { label: "Abfragen (GraphQL)", href: "https://data.bafu.admin.ch/graphiql" },
  { label: "Download-Builder", href: "https://data.bafu.admin.ch/download-builder" },
];

/**
 * Lese-Portal ohne Backend: Datasets (Data Catalog), Item-Seiten und die Karte pro Item.
 * Ohne `portal` und `auth` gibt es keine Gruppen, kein Sharing und keinen Sign-in.
 * Die Seite wird über den URL-Hash gesteuert (#item=<id>, #datasets=<suche>), das funktioniert auf GitHub Pages.
 */
export function App() {
  return <CatalogPortalApp catalogUrl={CATALOG_URL} title="BAFU Geodaten (PoC)" links={PLATFORM_LINKS} />;
}
