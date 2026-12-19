import { CatalogPortalApp } from "@earthal-labs/regolith-ui";
import { CATALOG_URL, MAP_HREF, PLATFORM_LINKS } from "./config";

/**
 * Lese-Portal ohne Backend: Datasets (Data Catalog), Item-Seiten und die Karte pro Item.
 * Ohne `portal` und `auth` gibt es keine Gruppen, kein Sharing und keinen Sign-in.
 * Die Seite wird über den URL-Hash gesteuert (#item=<id>, #datasets=<suche>), das funktioniert auf GitHub Pages.
 * Der Reiter «Karte» ist ein normaler Header-Link auf die allgemeine Karte (map.html, CatalogExplorerApp);
 * `mapHref` zeigt in Regolith 0.66 keinen Reiter mehr an.
 */
export function App() {
  return <CatalogPortalApp catalogUrl={CATALOG_URL} title="Open Data des BAFU" links={[{ label: "Karte", href: MAP_HREF }, ...PLATFORM_LINKS]} />;
}
