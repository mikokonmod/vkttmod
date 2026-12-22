// Tự động kiểm tra và cập nhật mod Thiên Đạo Thánh Nhân trực tiếp trong game
// Cơ chế: đọc update.json từ GitHub Raw -> so sánh SHA-256 từng file với IndexedDB `tu-tien-mods`
// -> chỉ tải lẻ các file thay đổi -> xác minh SHA-256 (+ Ed25519 nếu trình duyệt hỗ trợ)
// -> sao lưu bản cũ vào `tdtn-cap-nhat` -> ghi đè vào `tu-tien-mods` -> báo Service Worker `mod-changed`.

const MOD_ID = "thien_dao_thanh_nhan";
const CURRENT_VERSION = "1.2.12";
const UPDATE_JSON_URL = "https://raw.githubusercontent.com/mikokonmod/vkttmod/main/update.json";
const RAW_BASE_URL = "https://raw.githubusercontent.com/mikokonmod/vkttmod/main/";
const PUBLIC_KEY_SPKI_B64 = "MCowBQYDK2VwAyEATDrPP+fZsvZwvfLr+5PKSbJZHZjm8dPOtgBGpsonQH0=";
const LS_FLAG = "mod:" + MOD_ID + ":capnhat";
const BACKUP_DB = "tdtn-cap-nhat";

function verToNum(v) {
  return String(v || "")
    .split(".")
    .map((x) => parseInt(x, 10) || 0)
    .concat([0, 0, 0])
    .slice(0, 3)
    .reduce((a, x) => a * 1000 + x, 0);
}

function b64ToU8(s) {
  return Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
}

function u8ToB64(u8) {
  let s = "";
  for (let i = 0; i < u8.length; i += 0x8000) {
    s += String.fromCharCode.apply(null, u8.subarray(i, i + 0x8000));
  }
  return btoa(s);
}

async function sha256B64(bufOrU8) {
  let bytes;
  if (bufOrU8 instanceof Uint8Array) bytes = bufOrU8;
  else if (typeof Blob !== "undefined" && bufOrU8 instanceof Blob) bytes = new Uint8Array(await bufOrU8.arrayBuffer());
  else bytes = new Uint8Array(bufOrU8);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return u8ToB64(new Uint8Array(digest));
}

function readLsFlag() {
  try {
    const raw = localStorage.getItem(LS_FLAG);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function writeLsFlag(val) {
  try {
    if (val == null) localStorage.removeItem(LS_FLAG);
    else localStorage.setItem(LS_FLAG, JSON.stringify(val));
  } catch {}
}

function openDb(name, ver, onUpgrade) {
  return new Promise((resolve, reject) => {
    const rq = ver ? indexedDB.open(name, ver) : indexedDB.open(name);
    let aborted = false;
    rq.onupgradeneeded = () => {
      if (onUpgrade) onUpgrade(rq.result);
      else {
        aborted = true;
        try { rq.transaction.abort(); } catch {}
      }
    };
    rq.onsuccess = () => {
      const db = rq.result;
      if (aborted) {
        db.close();
        reject(new Error("Chưa thấy kho mod của game"));
      } else {
        resolve(db);
      }
    };
    rq.onerror = () => reject(new Error("Không mở được kho " + name));
  });
}

function txRun(db, store, mode, fn) {
  return new Promise((resolve, reject) => {
    const tx = db.transaction(store, mode);
    const req = fn(tx.objectStore(store));
    tx.oncomplete = () => resolve(req && req.result);
    tx.onerror = () => reject(tx.error || new Error("Lỗi ghi dữ liệu"));
    tx.onabort = () => reject(tx.error || new Error("Giao dịch bị hủy"));
  });
}

function notifyModChanged() {
  try {
    navigator.serviceWorker?.controller?.postMessage({ type: "mod-changed", id: MOD_ID });
  } catch {}
}

async function verifyManifestEd25519(manifest) {
  if (!manifest?.manifestSig || !crypto?.subtle) return { ok: true, skipped: true };
  try {
    const key = await crypto.subtle.importKey(
      "spki",
      b64ToU8(PUBLIC_KEY_SPKI_B64),
      { name: "Ed25519" },
      false,
      ["verify"]
    );
    const payload = new TextEncoder().encode(
      "TDTN-MANIFEST|" + JSON.stringify({
        version: manifest.version,
        files: manifest.files || {},
        remove: manifest.remove || [],
      })
    );
    const ok = await crypto.subtle.verify("Ed25519", key, b64ToU8(manifest.manifestSig), payload);
    return { ok, skipped: false };
  } catch {
    // Trình duyệt cũ không hỗ trợ Ed25519 WebCrypto -> vẫn đối chiếu SHA-256 từng file
    return { ok: true, skipped: true };
  }
}

async function readModRecord() {
  const db = await openDb("tu-tien-mods");
  try {
    if (!db.objectStoreNames.contains("mods")) {
      throw new Error("Chưa thấy kho mod của game");
    }
    const rec = await txRun(db, "mods", "readonly", (s) => s.get(MOD_ID));
    if (!rec) {
      throw new Error("Mod chưa nằm trong kho IndexedDB (cần cài bằng file .zip lần đầu).");
    }
    return rec;
  } finally {
    db.close();
  }
}

async function findChangedFiles(remoteFiles, currentFiles) {
  const changed = [];
  const entries = Object.entries(remoteFiles || {});
  for (const [relPath, expectedHash] of entries) {
    const localBuf = currentFiles ? currentFiles[relPath] : undefined;
    if (!localBuf) {
      changed.push(relPath);
      continue;
    }
    const localHash = await sha256B64(localBuf);
    if (localHash !== expectedHash) changed.push(relPath);
  }
  return changed;
}

export async function checkForUpdate() {
  if (!navigator.onLine) {
    throw new Error("Máy đang không có mạng.");
  }
  const resp = await fetch(`${UPDATE_JSON_URL}?t=${Date.now()}`, { cache: "no-store" });
  if (!resp.ok) throw new Error(`Máy chủ trả lỗi HTTP ${resp.status}`);
  const remote = await resp.json();
  const remVer = String(remote?.version || "").trim();
  if (!remVer) throw new Error("File update.json không hợp lệ.");

  const hasUpdate = verToNum(remVer) > verToNum(CURRENT_VERSION);
  const manualOnly = Boolean(
    remote.manualOnly === true ||
    !remote.files ||
    typeof remote.files !== "object" ||
    Object.keys(remote.files).length === 0
  );
  let canInGame = false;
  let changedFiles = [];
  if (hasUpdate && !manualOnly) {
    try {
      const rec = await readModRecord();
      changedFiles = await findChangedFiles(remote.files, rec.files || {});
      canInGame = true;
    } catch {
      canInGame = false;
    }
  }
  return {
    currentVersion: CURRENT_VERSION,
    remote,
    hasUpdate,
    canInGame,
    manualOnly,
    changedFiles,
  };
}

export async function downloadAndInstallUpdate(remote, onProgress) {
  if (!remote || !remote.version || !remote.files || typeof remote.files !== "object") {
    throw new Error("Thiếu danh sách file trong update.json để tự cập nhật.");
  }
  if (verToNum(remote.version) <= verToNum(CURRENT_VERSION)) {
    throw new Error("Bản trên mạng không mới hơn bản đang dùng.");
  }
  const sig = await verifyManifestEd25519(remote);
  if (!sig.ok) {
    throw new Error("Chữ ký số update.json không khớp, đã hủy cập nhật để đảm bảo an toàn.");
  }

  onProgress?.("Đang kiểm tra các file cần cập nhật...");
  const cu = await readModRecord();
  const changed = await findChangedFiles(remote.files, cu.files || {});
  const nextFiles = Object.assign({}, cu.files || {});

  for (let i = 0; i < changed.length; i++) {
    const relPath = changed[i];
    onProgress?.(`Đang tải ${i + 1}/${changed.length}: ${relPath}`);
    const url = `${RAW_BASE_URL}${relPath.split("/").map(encodeURIComponent).join("/")}?t=${Date.now()}`;
    const resp = await fetch(url, { cache: "no-store" });
    if (!resp.ok) throw new Error(`Không tải được ${relPath} (HTTP ${resp.status})`);
    const buf = await resp.arrayBuffer();
    const gotHash = await sha256B64(buf);
    if (gotHash !== remote.files[relPath]) {
      throw new Error(`File ${relPath} sai mã SHA-256 (tải=${gotHash.slice(0,8)} ≠ manifest=${String(remote.files[relPath]||"").slice(0,8)}), đã hủy cập nhật.`);
    }
    nextFiles[relPath] = buf;
  }

  if (Array.isArray(remote.remove)) {
    for (const delPath of remote.remove) delete nextFiles[delPath];
  }

  onProgress?.("Đang sao lưu bản cũ & cài đặt...");
  const backupDb = await openDb(BACKUP_DB, 1, (db) => {
    if (!db.objectStoreNames.contains("ban")) db.createObjectStore("ban");
  });
  try {
    await txRun(backupDb, "ban", "readwrite", (s) => s.put(cu, "cu"));
  } finally {
    backupDb.close();
  }

  const db = await openDb("tu-tien-mods");
  try {
    const rec = Object.assign({}, cu, {
      id: MOD_ID,
      version: remote.version,
      files: nextFiles,
      updatedAt: Date.now(),
    });
    await txRun(db, "mods", "readwrite", (s) => s.put(rec));
  } finally {
    db.close();
  }

  writeLsFlag({
    tu: CURRENT_VERSION,
    toi: remote.version,
    ok: false,
    lan: 0,
    t: Date.now(),
  });
  notifyModChanged();
  onProgress?.(`Đã cài v${remote.version} (${changed.length} file thay đổi).`);
  return { version: remote.version, changedCount: changed.length };
}

export async function rollbackPrevious(reason) {
  const backupDb = await openDb(BACKUP_DB, 1, (db) => {
    if (!db.objectStoreNames.contains("ban")) db.createObjectStore("ban");
  });
  let cu = null;
  try {
    cu = await txRun(backupDb, "ban", "readonly", (s) => s.get("cu"));
  } finally {
    backupDb.close();
  }
  if (!cu) throw new Error("Chưa có bản sao lưu trước đó.");
  const db = await openDb("tu-tien-mods");
  try {
    await txRun(db, "mods", "readwrite", (s) => s.put(Object.assign({}, cu, { updatedAt: Date.now() })));
  } finally {
    db.close();
  }
  writeLsFlag({ ve: cu.version, tu: CURRENT_VERSION, t: Date.now(), ly: reason || "" });
  notifyModChanged();
  return cu.version;
}

export function initAutoUpdateGuard() {
  const flag = readLsFlag();
  const isFreshInstall = !!(flag && flag.toi === CURRENT_VERSION && flag.ok === false);
  if (isFreshInstall) {
    flag.lan = (flag.lan || 0) + 1;
    writeLsFlag(flag);
    if (flag.lan > 2) {
      rollbackPrevious(`Bản ${CURRENT_VERSION} lỗi khởi động > 2 lần`).then(() => {
        setTimeout(() => location.reload(), 350);
      }).catch(() => {});
      return;
    }
    setTimeout(() => {
      const f2 = readLsFlag();
      if (f2 && f2.toi === CURRENT_VERSION && f2.ok === false) {
        writeLsFlag(Object.assign({}, f2, { ok: true, xong: Date.now() }));
      }
    }, 15000);
  }

  globalThis.__TDTN_UPDATER = {
    version: CURRENT_VERSION,
    checkForUpdate,
    downloadAndInstallUpdate,
    rollbackPrevious,
    verToNum,
  };

  // Tự động kiểm tra & tải xuống bản cập nhật mới mỗi khi vào game
  if (!isFreshInstall && typeof window !== "undefined" && typeof document !== "undefined") {
    const SESSION_KEY = "tdtn_autoupd_checked";
    let alreadyChecked = false;
    try { alreadyChecked = sessionStorage.getItem(SESSION_KEY) === "1"; } catch {}
    if (!alreadyChecked) {
      setTimeout(async () => {
        try {
          if (typeof navigator !== "undefined" && navigator.onLine === false) return;
          const info = await checkForUpdate();
          try { sessionStorage.setItem(SESSION_KEY, "1"); } catch {}
          if (!info?.hasUpdate || !info?.remote) return;

          const TOAST_ID = "tdtn-autoupd-toast";
          const showToast = (text, readyVer = null, linkUrl = null, linkLabel = null) => {
            try {
              let box = document.getElementById(TOAST_ID);
              if (!box) {
                box = document.createElement("div");
                box.id = TOAST_ID;
                box.style.cssText = [
                  "position:fixed",
                  "top:12px",
                  "left:50%",
                  "transform:translateX(-50%)",
                  "z-index:10050",
                  "background:#261a11",
                  "color:#f8e8c8",
                  "border:1.5px solid #c8a258",
                  "border-radius:10px",
                  "padding:8px 12px",
                  "font-size:12px",
                  "box-shadow:0 4px 16px rgba(0,0,0,.45)",
                  "display:flex",
                  "align-items:center",
                  "gap:8px",
                  "max-width:92vw",
                  "flex-wrap:wrap",
                ].join(";");
                document.body.appendChild(box);
              }
              box.replaceChildren();
              const span = document.createElement("span");
              span.textContent = text;
              box.appendChild(span);
              if (linkUrl) {
                const a = document.createElement("a");
                a.href = linkUrl;
                a.target = "_blank";
                a.rel = "noopener noreferrer";
                a.textContent = linkLabel || "Tải file .zip";
                a.style.cssText = "padding:3px 10px;border-radius:6px;border:1px solid #f59e0b;background:#78350f;color:#fef3c7;font-weight:700;text-decoration:none;font-size:12px";
                box.appendChild(a);
              }
              if (readyVer) {
                const btn = document.createElement("button");
                btn.type = "button";
                btn.textContent = "Tải lại";
                btn.style.cssText = "padding:3px 10px;border-radius:6px;border:1px solid #4ade80;background:#1e4d2b;color:#fff;font-weight:700;cursor:pointer;font-size:12px";
                btn.onclick = () => location.reload();
                box.appendChild(btn);
              }
              const closeBtn = document.createElement("button");
              closeBtn.type = "button";
              closeBtn.textContent = "×";
              closeBtn.style.cssText = "padding:0 6px;border:none;background:transparent;color:#d6c09a;font-weight:700;cursor:pointer;font-size:15px";
              closeBtn.onclick = () => box.remove();
              box.appendChild(closeBtn);
            } catch {}
          };

          if (info.manualOnly || !info.canInGame) {
            const dlUrl = String(info.remote.downloadUrl || info.remote.zipUrl || "https://raw.githubusercontent.com/mikokonmod/vkttmod/main/thien_dao_thanh_nhan.zip");
            const note = String(info.remote.notes || "Vui lòng tự tải xuống bản .zip mới hoặc cài lại từ link GitHub của mod.");
            showToast(`⬆ Có bản mới Thiên Đạo Thánh Nhân v${info.remote.version}! ${note}`, null, dlUrl, "Tải bản .zip");
            return;
          }

          showToast(`🔄 Đang tự tải cập nhật Thiên Đạo Thánh Nhân v${info.remote.version}...`);
          const res = await downloadAndInstallUpdate(info.remote, (msg) => {
            showToast(`🔄 ${msg}`);
          });
          showToast(`✅ Đã tải xong v${res.version} (${res.changedCount} file). Tải lại để áp dụng.`, res.version);
        } catch (err) {
          console.warn("[TDTN AutoUpdate] Kiểm tra/tải tự động thất bại:", err?.message || err);
        }
      }, 3000);
    }
  }
}
