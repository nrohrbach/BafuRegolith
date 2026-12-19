import { CatalogExplorerApp } from "@earthal-labs/regolith-ui";
import { CATALOG_URL, PLATFORM_LINKS, PORTAL_HREF } from "./config";

/** Allgemeine Karte: derselbe Katalog wie im Portal, Layer frei wählbar. `portalHref` verlinkt zurück zum Portal. */
export function MapApp() {
  return <CatalogExplorerApp catalogUrl={CATALOG_URL} title="Open Data des BAFU" links={PLATFORM_LINKS} portalHref={PORTAL_HREF} />;
}
