const _urlCache = new Map();
let _apiRef = null;

export async function preloadAssetBundle(api, _bundlePath) {
  if (api && "function" === typeof api.assetUrl) _apiRef = api;
  return 0;
}

export function getPackedAssetUrl(relPath) {
  if (!relPath || "string" !== typeof relPath) return "";
  const clean = relPath.replace(/^\/+/, "");
  const cached = _urlCache.get(clean);
  if (cached) return cached;
  let url = "";
  try {
    if (_apiRef && "function" === typeof _apiRef.assetUrl) {
      url = _apiRef.assetUrl(clean) || "";
    }
  } catch {}
  if (!url) url = `/mods/thien_dao_thanh_nhan/${clean}`;
  _urlCache.set(clean, url);
  return url;
}

export function resolvePackedOrModUrl(api, relPath) {
  if (!relPath) return "";
  if (api && "function" === typeof api.assetUrl) _apiRef = api;
  try {
    if (api && "function" === typeof api.assetUrl) {
      const u = api.assetUrl(relPath);
      if (u) return u;
    }
  } catch {}
  return getPackedAssetUrl(relPath);
}

export function registerPackedItemAssets(api, items) {
  if (api && "function" === typeof api.assetUrl) _apiRef = api;
  if (!api?.assets || "function" !== typeof api.assets.set || !Array.isArray(items)) return;
  for (const item of items) {
    if (!item || !item.id) continue;
    if (item.img) {
      const u = resolvePackedOrModUrl(api, item.img);
      if (u) api.assets.set("item", item.id, u);
    } else if (item.anh) {
      const u = api.assets.get("item", item.anh);
      if (u && !api.assets.get("item", item.id)) api.assets.set("item", item.id, u);
    }
  }
}
