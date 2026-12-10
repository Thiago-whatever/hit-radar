/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_SPOTIFY_CLIENT_ID?: string;
  readonly VITE_SEARCH_ENABLED?: string;
  readonly VITE_HF_TOKEN?: string;
  readonly VITE_HF_TOKEN_PUBLIC?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
