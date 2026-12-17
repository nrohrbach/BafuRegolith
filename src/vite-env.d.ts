/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** URL eines einzelnen Portolan-Katalogs (catalog.json). Standard: Wurzelkatalog des PoC (public/catalog.json). */
  readonly VITE_CATALOG_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
