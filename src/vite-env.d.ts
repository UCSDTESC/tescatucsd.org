/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** the TESC portal's Supabase address and public (anon) key, for the events */
  readonly VITE_SUPABASE_URL?: string;
  readonly VITE_SUPABASE_API_KEY?: string;
  /** the STF chat's Google Apps Script address; empty hides the chat */
  readonly VITE_STF_CHAT_URL?: string;
}
