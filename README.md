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

## Karte

Zwei Seiten: das Portal (`index.html`) und die allgemeine Karte (`map.html`, Regolith-Vorlage `CatalogExplorerApp`).
Beide teilen Katalog und Header-Links (`src/config.ts`). Das Portal kennt die Karte über `mapHref` und zeigt den
Reiter «Karte» sowie pro Datensatz «In Karte öffnen»; dort führt `portalHref` zurück. Die Karte öffnet auf der Schweiz:
`"regolith:viewer".view` verweist im Wurzelkatalog auf das Lesezeichen «Schweiz». Ohne Angabe öffnet Regolith seit 0.84
auf dem Gebiet der Katalogdaten.

## Basemap

Die Karten öffnen auf den swisstopo-Vector-Tiles (Basiskarte hell, Basiskarte, Luftbild), wie im Portolan Browser.
Das ist reine Konfiguration im Wurzelkatalog (`"regolith:viewer".basemaps` in `public/catalog.json`), es gibt dafür
keinen Code. Die öffentlichen Regolith-Basemaps (OpenFreeMap) bleiben zusätzlich wählbar. Mit
`"allowOnline": false` lassen sie sich abschalten, dann blockiert Regolith alle Basemap-Anfragen an fremde Hosts
(Achtung: Das Luftbild könnte Tiles von einem anderen swisstopo-Host laden und wäre dann leer).

swisstopo verlangt auf jeder Karte eine Quellenangabe («© swisstopo»). Bei Style-Basemaps übernimmt Regolith-UI
die Angabe aus dem Style selbst, deshalb im Browser unten rechts prüfen, ob sie erscheint.

## Katalog prüfen

Regolith-UI bringt einen Prüfer mit, der testet, ob ein Server einen Katalog für den Browser ausliefern kann
(Cross-Origin-Zugriff, Byte-Ranges, CORS-Header):

```bash
pnpm exec regolith-check-catalog https://data.bafu.admin.ch/geo/catalog.json
```

## Bekannte Grenzen (Regolith-UI v0)

- Die Oberfläche gibt es seit Regolith-UI 0.64 auf Deutsch, Französisch, Englisch und Spanisch (Sprache nach Browser,
  Menü in der Kopfzeile). Die Links in der Kopfzeile (`PLATFORM_LINKS`) sind fest deutsch. Das Standard-Theme ist
  nicht Bund-CI (Anpassung über `--rgl-*`-Tokens möglich).
- COGs werden nur in EPSG:3857 gezeichnet, andere (z. B. LV95) bleiben «download only».
- GeoParquet über 25 MB wird nicht ganz gezeichnet, dafür PMTiles publizieren; die Tabelle blättert grosse Dateien
  seitenweise (ohne Suche und Sortierung).
- HADES-Katalog liegt im Sandbox-Bucket (PoC), die URL kann sich ändern; LV03-Raster werden nicht gezeichnet.
- Die Version von Regolith-UI ist auf einen Tag gepinnt (`v0.86.0`); die API kann sich bis 1.0 ändern.
- Nach jedem `pnpm install` mit geänderter Regolith-Version prüfen, dass im `pnpm-lock.yaml` die Regolith-UI-URL
  `https://github.com/…` lautet und nicht `git@github.com:…` (sonst schlägt der Deploy auf dem Runner fehl).
