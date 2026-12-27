/**
 * Client-side IndexedDB store for user-uploaded original assets
 * (profile photo, PDF resume, original certificate images/PDFs)
 * and individual project GitHub repository links.
 *
 * Keeps large binary files (PDFs, photos) persisted cleanly in the user's browser
 * without exceeding localStorage limits or fabricating placeholder assets.
 */

export interface StoredFileRecord {
  key: string;
  name: string;
  type: string;
  size: number;
  blob: Blob;
  updatedAt: number;
}

const DB_NAME = 'prajakta_portfolio_assets_v1';
const DB_VERSION = 1;
const STORE_FILES = 'files';
const LINKS_STORAGE_KEY = 'prajakta_portfolio_project_links_v1';

function openDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_FILES)) {
        db.createObjectStore(STORE_FILES, { keyPath: 'key' });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

export async function saveStoredFile(key: string, file: File): Promise<StoredFileRecord> {
  const db = await openDatabase();
  const record: StoredFileRecord = {
    key,
    name: file.name,
    type: file.type || 'application/octet-stream',
    size: file.size,
    blob: file,
    updatedAt: Date.now(),
  };

  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(STORE_FILES, 'readwrite');
    tx.objectStore(STORE_FILES).put(record);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });

  db.close();
  return record;
}

export async function getAllStoredFiles(): Promise<Record<string, StoredFileRecord>> {
  const db = await openDatabase();
  const records = await new Promise<StoredFileRecord[]>((resolve, reject) => {
    const tx = db.transaction(STORE_FILES, 'readonly');
    const req = tx.objectStore(STORE_FILES).getAll();
    req.onsuccess = () => resolve(req.result as StoredFileRecord[]);
    req.onerror = () => reject(req.error);
  });
  db.close();

  const map: Record<string, StoredFileRecord> = {};
  for (const rec of records) {
    map[rec.key] = rec;
  }
  return map;
}

export async function deleteStoredFile(key: string): Promise<void> {
  const db = await openDatabase();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(STORE_FILES, 'readwrite');
    tx.objectStore(STORE_FILES).delete(key);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
  db.close();
}

export function loadProjectLinks(): Record<string, string> {
  try {
    const raw = localStorage.getItem(LINKS_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === 'object') {
      return parsed as Record<string, string>;
    }
    return {};
  } catch {
    return {};
  }
}

export function saveProjectLink(projectId: string, url: string | null): Record<string, string> {
  const current = loadProjectLinks();
  if (url && url.trim()) {
    current[projectId] = url.trim();
  } else {
    delete current[projectId];
  }
  try {
    localStorage.setItem(LINKS_STORAGE_KEY, JSON.stringify(current));
  } catch {
    // Ignore storage quota errors gracefully
  }
  return current;
}

export function isValidHttpUrl(value: string): boolean {
  try {
    const parsed = new URL(value.trim());
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}
