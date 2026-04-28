// Zoho Desk OAuth: exchanges a refresh token for a short-lived access token,
// caches it on disk (or skips the cache when ZOHO_DESK_NO_CACHE=1), and sets
// the `Authorization: Zoho-oauthtoken <token>` header on every request.
//
// The exemplar's pluggable scheme machinery is preserved verbatim — only the
// API-specific constants (TOKEN_URL via DC routing, env-var prefix, the
// Zoho-oauthtoken wire prefix) are substituted.
import { loadCredentials, saveCredentials, hashRefreshToken } from "./config.mjs";

const SCHEME = "oauth-refresh";
const ENV_VAR = "ZOHO_DESK_API_KEY";

// Zoho's regional accounts hosts. Selected by the ZOHO_DESK_DC env var; the
// CLI hard-fails (validation_error) on an unknown DC. Tests can override
// the entire URL via ZOHO_DESK_TOKEN_URL to point at a mock server — that
// is the only env path that bypasses DC routing.
const ZOHO_ACCOUNTS_HOSTS = {
  com: "accounts.zoho.com",
  eu: "accounts.zoho.eu",
  in: "accounts.zoho.in",
  "com.au": "accounts.zoho.com.au",
  jp: "accounts.zoho.jp",
  ca: "accounts.zohocloud.ca",
  "com.cn": "accounts.zoho.com.cn",
  sa: "accounts.zoho.sa",
};

// Resolve the Zoho DC. Env wins; the stored creds' `dc` is the fallback so a
// CLI invocation from any directory (no .env loaded) still hits the right
// regional host. Defaults to "com" when nothing else is set.
export function resolveDc(stored) {
  if (process.env.ZOHO_DESK_DC) return process.env.ZOHO_DESK_DC.trim();
  if (stored && stored.dc) return String(stored.dc).trim();
  return "com";
}

function tokenUrl(stored) {
  if (process.env.ZOHO_DESK_TOKEN_URL) return process.env.ZOHO_DESK_TOKEN_URL.replace(/\/$/, "");
  if (process.env.ZOHO_DESK_ACCOUNTS_URL) {
    return `${process.env.ZOHO_DESK_ACCOUNTS_URL.replace(/\/$/, "")}/oauth/v2/token`;
  }
  const dc = resolveDc(stored);
  const host = ZOHO_ACCOUNTS_HOSTS[dc] || ZOHO_ACCOUNTS_HOSTS.com;
  return `https://${host}/oauth/v2/token`;
}

const REFRESH_ENV = "ZOHO_DESK_REFRESH_TOKEN";
const CLIENT_ID_ENV = "ZOHO_DESK_CLIENT_ID";
const CLIENT_SECRET_ENV = "ZOHO_DESK_CLIENT_SECRET";
const NO_CACHE_ENV = "ZOHO_DESK_NO_CACHE";
const OAUTH_WIRE_PREFIX = "Zoho-oauthtoken";

function noCache() {
  const v = process.env[NO_CACHE_ENV];
  return v === "1" || v === "true";
}

async function refreshAccessToken({ refreshToken, clientId, clientSecret, stored }) {
  const params = new URLSearchParams({
    refresh_token: refreshToken,
    client_id: clientId,
    client_secret: clientSecret,
    grant_type: "refresh_token",
  });
  let res;
  try {
    res = await fetch(`${tokenUrl(stored)}?${params.toString()}`, { method: "POST" });
  } catch (err) {
    return { ok: false, reason: `oauth refresh network error: ${err.message}` };
  }
  const text = await res.text();
  let parsed;
  try { parsed = JSON.parse(text); } catch { parsed = null; }
  if (!res.ok || !parsed?.access_token) {
    return { ok: false, reason: `oauth refresh failed (HTTP ${res.status}): ${parsed?.error || text.slice(0, 120)}` };
  }
  return {
    ok: true,
    accessToken: parsed.access_token,
    expiresAt: Date.now() + (Number(parsed.expires_in || 3600) - 60) * 1000,
  };
}

// OAuth-refresh resolver. Precedence (top wins):
//   1. process.env[ENV_VAR]                   — pre-minted access token.
//   2. env refresh creds → mint                — env always trumps cache.
//   3. cached access token                     — only if its refreshTokenHash
//                                                matches the current source's
//                                                refresh token hash.
//   4. stored refresh creds → mint
//   5. fail with auth_missing.
async function resolveOAuthToken() {
  if (process.env[ENV_VAR]) return { token: process.env[ENV_VAR], source: "env" };

  const stored = loadCredentials() || {};
  const envRefresh = process.env[REFRESH_ENV];
  const envClientId = process.env[CLIENT_ID_ENV];
  const envClientSecret = process.env[CLIENT_SECRET_ENV];
  const haveEnvOAuth = envRefresh && envClientId && envClientSecret;
  const haveStoredOAuth = stored.refreshToken && stored.clientId && stored.clientSecret;

  let source, creds;
  if (haveEnvOAuth) {
    source = "env";
    creds = { refreshToken: envRefresh, clientId: envClientId, clientSecret: envClientSecret };
  } else if (haveStoredOAuth) {
    source = "config";
    creds = { refreshToken: stored.refreshToken, clientId: stored.clientId, clientSecret: stored.clientSecret };
  } else if (stored.token) {
    return { token: stored.token, source: "config" };
  } else {
    return { token: null, source: null };
  }

  const currentHash = hashRefreshToken(creds.refreshToken);
  if (
    stored.accessToken &&
    stored.expiresAt &&
    Date.now() < stored.expiresAt &&
    stored.refreshTokenHash === currentHash
  ) {
    return { token: stored.accessToken, source: "cache" };
  }

  const refreshed = await refreshAccessToken({ ...creds, stored });
  if (!refreshed.ok) return { token: null, source: null, error: refreshed.reason };

  if (!noCache()) {
    saveCredentials({
      ...stored,
      refreshToken: creds.refreshToken,
      clientId: creds.clientId,
      clientSecret: creds.clientSecret,
      accessToken: refreshed.accessToken,
      expiresAt: refreshed.expiresAt,
      refreshTokenHash: currentHash,
      // Persist the env-resolved dc/orgId so a later invocation from a
      // directory without .env loaded hits the right regional host and
      // still gets the orgId header injected.
      dc: resolveDc(stored),
      orgId: process.env.ZOHO_DESK_ORG_ID || stored.orgId || null,
      savedAt: new Date().toISOString(),
    });
  }
  return { token: refreshed.accessToken, source: source === "env" ? "refreshed-env" : "refreshed-config" };
}

export async function applyAuth(headers) {
  const { token, error } = await resolveOAuthToken();
  if (!token) {
    return {
      ok: false,
      reason: error
        ? `auth_missing: ${error}`
        : `Set ${ENV_VAR} (or the OAuth triplet ${REFRESH_ENV}/${CLIENT_ID_ENV}/${CLIENT_SECRET_ENV}), or run 'zoho-desk-cli login --refresh-token <r> --client-id <i> --client-secret <s>'.`,
    };
  }
  headers["authorization"] = `${OAUTH_WIRE_PREFIX} ${token}`;
  return { ok: true };
}

export function authStatus() {
  const stored = loadCredentials() || {};
  const fromEnvAccess = !!process.env[ENV_VAR];
  const fromEnvOAuth = !!(process.env[REFRESH_ENV] && process.env[CLIENT_ID_ENV] && process.env[CLIENT_SECRET_ENV]);
  const fromConfigOAuth = !!(stored.refreshToken && stored.clientId && stored.clientSecret);
  const hasCachedAccess = !!(stored.accessToken && stored.expiresAt && Date.now() < stored.expiresAt);
  return {
    scheme: SCHEME,
    envVar: ENV_VAR,
    fromEnv: fromEnvAccess,
    fromEnvOAuth,
    fromConfigOAuth,
    fromConfig: !!stored.token || hasCachedAccess,
    hasCachedAccess,
    cachedExpiresAt: stored.expiresAt || null,
    noCache: noCache(),
    dc: process.env.ZOHO_DESK_DC || "com",
    orgId: process.env.ZOHO_DESK_ORG_ID || null,
    authenticated: fromEnvAccess || fromEnvOAuth || fromConfigOAuth || !!stored.token,
  };
}
