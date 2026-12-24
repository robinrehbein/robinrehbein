import { createContext } from "react";

/** The per-response CSP nonce for inline scripts. Set by entry.server.tsx; undefined in the browser. */
export const NonceContext = createContext<string | undefined>(undefined);
