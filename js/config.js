// js/config.js
const PROD_HOST = "apps.des.qld.gov.au";

/**
 * Decide environment based on current hostname.
 * - localhost / 127.0.0.1 => local function runtime
 * - apps.des.qld.gov.au    => prod gateway + prod docs
 * - everything else        => non-prod gateway + non-prod docs
 */
export function getConfig() {
  const host = window.location.hostname;

  const isLocal =
    host === "localhost" ||
    host === "127.0.0.1" ||
    host === "[::1]" ||
    host.endsWith(".local");

  const isProd = host === PROD_HOST;

  if (isLocal) {
    return {
      env: "local",
      apiBase: "http://localhost:7071/api/",
      docBase: "http://localhost:7071/", // adjust if your local docs differ
    };
  }

  if (isProd) {
    return {
      env: "prod",
      apiBase: "https://epa-public-register.azure-api.net/api/",
      docBase: "https://storagesolutiondocsprod.blob.core.windows.net/",
    };
  }

  // non-prod
  return {
    env: "nonprod",
    apiBase: "https://des-public-register.azure-api.net/api/",
    docBase: "https://storageprpsolutiondocs.blob.core.windows.net/",
  };
}

// Convenience: import { CONFIG } everywhere
export const CONFIG = getConfig();