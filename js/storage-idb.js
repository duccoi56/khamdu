// Kham Dư v29.0 — Bộ lưu trữ IndexedDB cho Ảnh Mặt Bằng & Hồ Sơ Nhà (100% Offline)
(function (global) {
  "use strict";

  const DB_NAME = "kham-du-db";
  const DB_VERSION = 1;
  const STORE_FLOORPLANS = "floorplans";
  const STORE_DOSSIERS = "dossiers";
  let dbPromise = null;

  function isAvailable() {
    return typeof indexedDB !== "undefined";
  }

  function openDB() {
    if (!isAvailable()) return Promise.resolve(null);
    if (dbPromise) return dbPromise;
    dbPromise = new Promise((resolve) => {
      try {
        const req = indexedDB.open(DB_NAME, DB_VERSION);
        req.onupgradeneeded = (e) => {
          const db = e.target.result;
          if (!db.objectStoreNames.contains(STORE_FLOORPLANS)) {
            db.createObjectStore(STORE_FLOORPLANS, { keyPath: "id" });
          }
          if (!db.objectStoreNames.contains(STORE_DOSSIERS)) {
            db.createObjectStore(STORE_DOSSIERS, { keyPath: "id" });
          }
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => resolve(null);
      } catch (_) {
        resolve(null);
      }
    });
    return dbPromise;
  }

  async function putRecord(storeName, record) {
    const db = await openDB();
    if (!db) return false;
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(storeName, "readwrite");
        tx.objectStore(storeName).put(record);
        tx.oncomplete = () => resolve(true);
        tx.onerror = () => resolve(false);
      } catch (_) {
        resolve(false);
      }
    });
  }

  async function getRecord(storeName, id) {
    const db = await openDB();
    if (!db) return null;
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(storeName, "readonly");
        const req = tx.objectStore(storeName).get(id);
        req.onsuccess = () => resolve(req.result || null);
        req.onerror = () => resolve(null);
      } catch (_) {
        resolve(null);
      }
    });
  }

  async function deleteRecord(storeName, id) {
    const db = await openDB();
    if (!db) return false;
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(storeName, "readwrite");
        tx.objectStore(storeName).delete(id);
        tx.oncomplete = () => resolve(true);
        tx.onerror = () => resolve(false);
      } catch (_) {
        resolve(false);
      }
    });
  }

  async function saveFloorplan(id, dataUrl, meta) {
    if (!dataUrl || typeof dataUrl !== "string") return false;
    return putRecord(STORE_FLOORPLANS, {
      id: String(id || "current"),
      dataUrl,
      meta: meta || {},
      updatedAt: Date.now(),
    });
  }

  async function loadFloorplan(id) {
    return getRecord(STORE_FLOORPLANS, String(id || "current"));
  }

  async function clearFloorplan(id) {
    return deleteRecord(STORE_FLOORPLANS, String(id || "current"));
  }

  async function syncHomeProfiles(profiles) {
    if (!Array.isArray(profiles)) return false;
    return putRecord(STORE_DOSSIERS, {
      id: "homeProfiles",
      profiles,
      updatedAt: Date.now(),
    });
  }

  async function loadHomeProfiles() {
    const rec = await getRecord(STORE_DOSSIERS, "homeProfiles");
    return rec && Array.isArray(rec.profiles) ? rec.profiles : null;
  }

  global.KhamDuIDB = {
    DB_NAME,
    DB_VERSION,
    isAvailable,
    saveFloorplan,
    loadFloorplan,
    clearFloorplan,
    syncHomeProfiles,
    loadHomeProfiles,
  };
})(typeof window !== "undefined" ? window : globalThis);
