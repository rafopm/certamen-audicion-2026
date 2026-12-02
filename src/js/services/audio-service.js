import { api } from './api.js';

const audioUrlCache = new Map();
const pendingAudioLoads = new Map();
const AUDIO_DB_NAME = 'certamen-audio-cache';
const AUDIO_STORE_NAME = 'files';
let audioDatabasePromise = null;

export function isAudioCached(fileId) {
  return audioUrlCache.has(String(fileId || '').trim());
}

function openAudioDatabase() {
  if (typeof indexedDB === 'undefined') {
    return Promise.reject(new Error('Este navegador no permite guardar la caché local de audio.'));
  }
  if (!audioDatabasePromise) {
    audioDatabasePromise = new Promise((resolve, reject) => {
      const request = indexedDB.open(AUDIO_DB_NAME, 1);
      request.onupgradeneeded = () => {
        const database = request.result;
        if (!database.objectStoreNames.contains(AUDIO_STORE_NAME)) {
          database.createObjectStore(AUDIO_STORE_NAME, { keyPath: 'fileId' });
        }
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => {
        audioDatabasePromise = null;
        reject(request.error || new Error('No se pudo abrir la caché local de audio.'));
      };
    });
  }
  return audioDatabasePromise;
}

export async function readDownloadedAudio(fileId) {
  const key = String(fileId || '').trim();
  if (!key || typeof indexedDB === 'undefined') return null;

  try {
    const database = await openAudioDatabase();
    return await new Promise((resolve, reject) => {
      const request = database
        .transaction(AUDIO_STORE_NAME, 'readonly')
        .objectStore(AUDIO_STORE_NAME)
        .get(key);
      request.onsuccess = () => {
        const blob = request.result && request.result.blob;
        resolve(typeof Blob !== 'undefined' && blob instanceof Blob ? blob : null);
      };
      request.onerror = () => reject(request.error || new Error('No se pudo leer la caché local de audio.'));
    });
  } catch (error) {
    console.warn('[AUDIO] No se pudo consultar la caché local:', error);
    return null;
  }
}

export async function cacheDownloadedAudio(fileId, blob) {
  const key = String(fileId || '').trim();
  if (!key) throw new Error('No se puede guardar audio sin un ID de archivo.');
  if (!(blob instanceof Blob) || blob.size === 0) throw new Error('No se puede guardar un audio vacío.');

  const database = await openAudioDatabase();
  return new Promise((resolve, reject) => {
    const transaction = database.transaction(AUDIO_STORE_NAME, 'readwrite');
    transaction.oncomplete = resolve;
    transaction.onerror = () => reject(transaction.error || new Error('No se pudo guardar la caché local de audio.'));
    transaction.onabort = () => reject(transaction.error || new Error('Se canceló el guardado de la caché local.'));
    transaction.objectStore(AUDIO_STORE_NAME).put({ fileId: key, blob });
  });
}

export async function downloadAudioBlob(fileId) {
  const key = String(fileId || '').trim();
  if (!key) throw new Error('No se puede cargar audio sin un ID de archivo.');

  const response = await api.getAudioUrl(key, true);
  let dataUri = response && response.data && response.data.dataUri;
  if (!dataUri || typeof dataUri !== 'string') {
    throw new Error(response?.data?.error || 'El servidor no devolvió el archivo de audio.');
  }
  if (
    dataUri.startsWith('data:video/') ||
    dataUri.startsWith('data:application/octet-stream') ||
    dataUri.startsWith('data:binary/')
  ) {
    dataUri = dataUri.replace(/^data:[^;]+;base64,/, 'data:audio/mpeg;base64,');
  }

  const responseData = await fetch(dataUri);
  if (!responseData.ok) throw new Error('No se pudo preparar el archivo de audio.');
  const blob = await responseData.blob();
  if (blob.size === 0) throw new Error('El archivo de audio está vacío.');
  return blob;
}

function retainSingleCachedAudio(fileId) {
  const key = String(fileId || '').trim();
  audioUrlCache.forEach((url, cachedId) => {
    if (cachedId !== key) {
      URL.revokeObjectURL(url);
      audioUrlCache.delete(cachedId);
    }
  });
}

export async function getCachedAudioUrl(fileId, loadAudio) {
  const key = String(fileId || '').trim();
  if (!key) throw new Error('No se puede cargar audio sin un ID de archivo');
  if (typeof loadAudio !== 'function') throw new Error('Se requiere una función para cargar el audio');

  retainSingleCachedAudio(key);
  if (audioUrlCache.has(key)) return audioUrlCache.get(key);
  if (pendingAudioLoads.has(key)) return pendingAudioLoads.get(key);

  const loadPromise = (async () => {
    const loadedAudio = await loadAudio();
    let blob;
    if (typeof Blob !== 'undefined' && loadedAudio instanceof Blob) {
      blob = loadedAudio;
    } else if (typeof loadedAudio === 'string' && loadedAudio.startsWith('data:audio/')) {
      const response = await fetch(loadedAudio);
      if (!response.ok) throw new Error('No se pudo preparar el audio para reproducción');
      blob = await response.blob();
    } else {
      throw new Error('El servidor no devolvió un audio válido');
    }

    if (blob.size === 0) throw new Error('El archivo de audio está vacío');

    const objectUrl = URL.createObjectURL(blob);
    retainSingleCachedAudio(key);
    audioUrlCache.set(key, objectUrl);
    return objectUrl;
  })();

  pendingAudioLoads.set(key, loadPromise);
  try {
    return await loadPromise;
  } finally {
    pendingAudioLoads.delete(key);
  }
}

export function preloadAudio(fileId) {
  return getCachedAudioUrl(fileId, async () => {
    const downloadedAudio = await readDownloadedAudio(fileId);
    return downloadedAudio || downloadAudioBlob(fileId);
  });
}

if (typeof window !== 'undefined') {
  window.addEventListener('pagehide', event => {
    if (event.persisted) return;
    audioUrlCache.forEach(url => URL.revokeObjectURL(url));
    audioUrlCache.clear();
  });
}
