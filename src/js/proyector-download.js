import { CONFIG } from './config.js';
import { api } from './services/api.js';
import {
  cacheDownloadedAudio,
  downloadAudioBlob,
  readDownloadedAudio
} from './services/audio-service.js';
import { extractFileId, isValidFileId } from './utils/validators.js';

const button = document.getElementById('btn-download-audios');
const status = document.getElementById('proj-download-status');
let isDownloading = false;

if (button) {
  button.addEventListener('click', downloadEventAudios);
}

async function downloadEventAudios() {
  if (isDownloading) return;
  isDownloading = true;
  button.disabled = true;

  try {
    let directoryHandle = null;
    if (typeof window.showDirectoryPicker === 'function') {
      try {
        directoryHandle = await window.showDirectoryPicker({
          id: 'certamen-proyector-audios',
          mode: 'readwrite',
          startIn: 'downloads'
        });
      } catch (error) {
        if (error.name === 'AbortError') {
          setStatus('Descarga cancelada.');
          return;
        }
        throw error;
      }
    } else {
      setStatus('El navegador guardará los archivos en su carpeta de descargas predeterminada.');
    }

    setStatus('Buscando las pistas asignadas a las rondas...');
    const { files, missingAssignments } = await getAssignedAudioFiles();
    if (files.length === 0) {
      throw new Error('No hay archivos de audio asignados para descargar.');
    }

    const failures = [];
    const cacheFailures = [];
    let savedCount = 0;

    for (let index = 0; index < files.length; index++) {
      const file = files[index];
      setStatus(`Descargando audios ${index + 1}/${files.length}...`);

      try {
        let blob = await readDownloadedAudio(file.fileId);
        if (!blob) {
          blob = await downloadAudioBlob(file.fileId);
          try {
            await cacheDownloadedAudio(file.fileId, blob);
          } catch (error) {
            cacheFailures.push(`${file.label}: ${error.message}`);
            console.warn('[AUDIO] No se pudo guardar una copia local para reproducción rápida:', error);
          }
        }

        const filename = `${file.name}.${getAudioExtension(blob)}`;
        if (directoryHandle) {
          await writeFile(directoryHandle, filename, blob);
        } else {
          triggerBrowserDownload(filename, blob);
          await wait(350);
        }
        savedCount++;
      } catch (error) {
        failures.push(`${file.label}: ${error.message}`);
        console.error(`[AUDIO] No se pudo descargar ${file.label}:`, error);
      }
    }

    const destination = directoryHandle
      ? `la carpeta «${directoryHandle.name}»`
      : 'la carpeta de descargas configurada en el navegador';
    const summary = [`Audios descargados: ${savedCount}/${files.length}.`];
    if (missingAssignments.length > 0) {
      summary.push(`${missingAssignments.length} audiciones no tienen un archivo válido asignado.`);
    }
    if (failures.length > 0) summary.push(`${failures.length} archivos no se pudieron guardar.`);
    if (cacheFailures.length > 0) {
      summary.push(`${cacheFailures.length} archivos no quedaron en la caché local para acelerar la reproducción.`);
    }

    const details = [
      `Destino: ${destination}.`,
      ...missingAssignments,
      ...failures,
      ...cacheFailures
    ];
    setStatus(summary.join(' '), details.join('\n'));
  } catch (error) {
    console.error('[AUDIO] No se pudieron descargar las pistas del evento:', error);
    setStatus(`No se pudieron descargar los audios: ${error.message}`);
  } finally {
    isDownloading = false;
    button.disabled = false;
  }
}

async function getAssignedAudioFiles() {
  const configResponse = await api.getConfig();
  if (
    !configResponse ||
    !configResponse.data ||
    typeof configResponse.data !== 'object' ||
    Array.isArray(configResponse.data)
  ) {
    throw new Error('El servidor no devolvió la configuración del evento.');
  }
  CONFIG.syncFromBackend(configResponse.data);
  const totalRounds = Number(CONFIG.TOTAL_RONDAS);
  if (!Number.isInteger(totalRounds) || totalRounds < 1) {
    throw new Error('No se pudo determinar cuántas rondas tiene el evento.');
  }

  const filesById = new Map();
  const missingAssignments = [];
  for (let round = 1; round <= totalRounds; round++) {
    const response = await api.getAudicionesRonda(round);
    if (!response || !Array.isArray(response.data)) {
      throw new Error(`El servidor no devolvió las audiciones de la ronda ${round}.`);
    }
    const auditions = response.data;
    auditions.forEach((audition, index) => {
      if (!audition || typeof audition !== 'object') {
        throw new Error(`Hay una audición inválida en la ronda ${round}.`);
      }
      const auditionNumber = Number(audition.audicionNum) || index + 1;
      const label = `Ronda ${round}, audición ${auditionNumber}`;
      const fileId = extractFileId(String(audition.driveId || audition.archivoDriveId || ''));
      if (!isValidFileId(fileId)) {
        missingAssignments.push(label);
        return;
      }
      if (!filesById.has(fileId)) {
        filesById.set(fileId, {
          fileId,
          label,
          name: buildSafeFileName(round, auditionNumber, audition.cancionNombre)
        });
      }
    });
  }

  return {
    files: Array.from(filesById.values()),
    missingAssignments
  };
}

function buildSafeFileName(round, auditionNumber, songName) {
  const title = String(songName || `Composicion-${round}-${auditionNumber}`)
    .replace(/[<>:"/\\|?*\u0000-\u001f]/g, '-')
    .replace(/\s+/g, ' ')
    .replace(/[. ]+$/g, '')
    .trim()
    .slice(0, 100);
  const roundNumber = String(round).padStart(2, '0');
  const audition = String(auditionNumber).padStart(2, '0');
  return `R${roundNumber}-A${audition} - ${title || 'Audio'}`;
}

function getAudioExtension(blob) {
  const extensions = {
    'audio/aac': 'aac',
    'audio/flac': 'flac',
    'audio/mp4': 'm4a',
    'audio/mpeg': 'mp3',
    'audio/ogg': 'ogg',
    'audio/wav': 'wav',
    'audio/webm': 'webm',
    'audio/x-wav': 'wav'
  };
  return extensions[String(blob.type || '').toLowerCase()] || 'mp3';
}

async function writeFile(directoryHandle, filename, blob) {
  const fileHandle = await directoryHandle.getFileHandle(filename, { create: true });
  const writable = await fileHandle.createWritable();
  try {
    await writable.write(blob);
    await writable.close();
  } catch (error) {
    if (typeof writable.abort === 'function') {
      try {
        await writable.abort();
      } catch (abortError) {
        console.warn('[AUDIO] No se pudo cancelar una escritura incompleta:', abortError);
      }
    }
    throw error;
  }
}

function triggerBrowserDownload(filename, blob) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.hidden = true;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 60000);
}

function setStatus(message, details = '') {
  if (!status) return;
  status.hidden = false;
  status.textContent = message;
  status.title = details || message;
}

function wait(milliseconds) {
  return new Promise(resolve => window.setTimeout(resolve, milliseconds));
}
