import { CatalogPortalApp } from "@earthal-labs/regolith-ui";
import { CATALOG_URL, MAP_HREF, PLATFORM_LINKS } from "./config";

/**
 * Lese-Portal ohne Backend: Datasets (Data Catalog), Item-Seiten und die Karte pro Item.
 * Ohne `portal` und `auth` gibt es keine Gruppen, kein Sharing und keinen Sign-in.
 * Die Seite wird über den URL-Hash gesteuert (#item=<id>, #datasets=<suche>), das funktioniert auf GitHub Pages.
 * `mapHref` verweist auf die allgemeine Karte (map.html, CatalogExplorerApp): Reiter «Karte» und «In Karte öffnen».
 */
export function App() {
  return <CatalogPortalApp catalogUrl={CATALOG_URL} title="Open Data des BAFU" mapHref={MAP_HREF} links={PLATFORM_LINKS} />;
}
