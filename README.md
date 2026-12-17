# BafuRegolith

PoC: BAFU-Datenkatalog mit **Portal, Data Catalog und Item-Seiten** auf Basis von
[Regolith-UI](https://github.com/earthal-labs/regolith-ui) (Earthal Labs, Apache-2.0) und dem
BAFU-Portolan-Katalog.

Die App ist ein reines Lese-Portal ohne Backend: `CatalogPortalApp` mit Standardeinstellungen, ohne `portal` und
ohne `auth`. Es gibt keine Gruppen, kein Sharing und keinen Sign-in. Die Navigation läuft über den URL-Hash
(`#datasets`, `#item=<id>`), deshalb funktioniert sie auf GitHub Pages ohne Server-Routing.

> **Status: PoC.** Nicht offiziell, nicht indexiert (`noindex`), Link noch nicht breit teilen.

## Katalog

Die App lädt den Wurzelkatalog `public/catalog.json`. Er verlinkt als `child` zwei Kataloge, die Regolith-UI
gemeinsam anzeigt (jede Quelle ist eine Kategorie):

| Quelle | URL |
|---|---|
| BAFU Geodaten (produktiv) | `https://data.bafu.admin.ch/geo/catalog.json` |
| Hydrologischer Atlas der Schweiz (HADES, PoC auf S3) | `https://ron-portolan-hades.s3.eu-central-1.amazonaws.com/hades/kataloge/catalog.json` |

Einen Katalog ergänzen oder entfernen: `child`-Link in `public/catalog.json` ändern. Fällt ein Katalog aus
(zum Beispiel wegen CORS), laden die übrigen trotzdem, im Browser erscheint eine Konsolenwarnung.

Einen einzelnen Katalog direkt anzeigen:

- lokal: `.env.local` mit `VITE_CATALOG_URL=https://…/catalog.json`
- GitHub Actions: Repository-Variable `CATALOG_URL` (Settings → Secrets and variables → Actions → Variables)

**Voraussetzung:** Der Server des Katalogs muss CORS für die Pages-Domain erlauben und `Range`-Requests
unterstützen (`Access-Control-Allow-Origin`, `Access-Control-Allow-Headers: Range`,
`Access-Control-Expose-Headers: Content-Range, Accept-Ranges, Content-Length`). Prüfen:

```bash
curl -sI -H "Origin: https://nrohrbach.github.io" https://data.bafu.admin.ch/geo/catalog.json
curl -sI -H "Origin: https://nrohrbach.github.io" https://ron-portolan-hades.s3.eu-central-1.amazonaws.com/hades/kataloge/catalog.json
```

## Verweise auf die Datenplattform

In der Kopfzeile verlinkt `App.tsx` (`PLATFORM_LINKS`) drei Seiten der BAFU-Datenplattform: Dokumentation,
Abfragen (GraphiQL) und den Download-Builder. Die Referenz (API, Filter, Ratenbegrenzung) wird bewusst nicht
kopiert, damit es eine einzige Quelle gibt.

## Entwicklung

```bash
pnpm install   # baut Regolith-UI aus dem Git-Tag (Node >= 22, pnpm 10)
pnpm dev       # http://localhost:5173
pnpm build     # Typecheck + Production-Build nach dist/
```

## Deployment

Jeder Push auf `main` baut und deployt via GitHub Actions nach
<https://nrohrbach.github.io/BafuRegolith/>. Einmalig einstellen: Settings → Pages → Source: **GitHub Actions**.

## Bekannte Grenzen (Regolith-UI v0)

- UI-Texte sind englisch, das Standard-Theme ist nicht Bund-CI (Anpassung über `--rgl-*`-Tokens möglich).
- COGs werden nur in EPSG:3857 gezeichnet, andere (z. B. LV95) bleiben «download only».
- GeoParquet wird im Browser komplett gelesen (Tabellen, Charts und Suche bis 25 MB); grosse Vektordaten als PMTiles.
- HADES-Katalog liegt im Sandbox-Bucket (PoC), die URL kann sich ändern; LV03-Raster werden nicht gezeichnet.
- Standard-Basemap ist OpenFreeMap, ein Drittdienst, der IP-Adressen der Besuchenden sieht.
- Die Version von Regolith-UI ist auf einen Tag gepinnt (`v0.61.0`); die API kann sich bis 1.0 ändern.
