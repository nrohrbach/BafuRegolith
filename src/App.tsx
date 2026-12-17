import { CatalogPortalApp } from "@earthal-labs/regolith-ui";

/** Produktiver BAFU-Portolan-Katalog; per VITE_CATALOG_URL überschreibbar (z. B. für den PoC-Katalog auf S3). */
// `||` statt `??`: Ist die Actions-Variable nicht gesetzt, kommt ein leerer String an, der den Standard nicht ersetzen darf.
const CATALOG_URL = import.meta.env.VITE_CATALOG_URL || "https://data.bafu.admin.ch/geo/catalog.json";

/**
 * Lese-Portal ohne Backend: Datasets (Data Catalog), Item-Seiten und die Karte pro Item.
 * Ohne `portal` und `auth` gibt es keine Gruppen, kein Sharing und keinen Sign-in.
 * Die Seite wird über den URL-Hash gesteuert (#item=<id>, #datasets=<suche>), das funktioniert auf GitHub Pages.
 */
export function App() {
  return <CatalogPortalApp catalogUrl={CATALOG_URL} title="BAFU Geodaten (PoC)" />;
}
