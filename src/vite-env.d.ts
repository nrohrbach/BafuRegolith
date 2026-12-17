/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** URL des Portolan-Katalogs (catalog.json). Standard: produktiver BAFU-Katalog. */
  readonly VITE_CATALOG_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
