/**
 * Módulo principal: orquesta todos los componentes.
 * Inicializa el estado, carga datos iniciales y enlaza UI y eventos.
 */
import { appState } from './core/state.js';
import { api } from './services/api.js';
import { CONFIG, getRoundOptionLabel } from './config.js';
import { renderAlumnos, renderAudiciones } from './ui/render.js';
import { setupEventListeners } from './ui/events.js';
import { DOM } from './ui/dom.js';
import { initConfigPanel } from './ui/config-panel.js';
import { renderRoundTimeline } from './ui/round-timeline.js';

/**
 * Inicializa la aplicación completa
 */
export async function initApp() {
  // Inicializar selectores y elementos de feedback
  DOM.init();
  DOM.showLoading('Conectando con el certamen...');

  try {
    // 1. Cargar datos iniciales en paralelo
    let canciones = [];
    let alumnos = [];
    let audiciones = [];
    let resultados = [];
    let respuestasAudicion = [];
    let rondaActual = 1;
    let rondaCerrada = false;
    let estadoCertamen = null;
    let appConfig = {};

    try {
      await api.ocultarCodigoProyector();
    } catch (error) {
      console.error('[APP] No se pudo ocultar la información de una sesión anterior:', error);
      DOM.showToast('No se pudo limpiar la información anterior del proyector.', 'warning', 5000);
    }

    try {
      const [configRes, cancionesRes, alumnosRes, estadoRes] = await Promise.all([
        api.getConfig().catch(err => {
          console.warn('[APP] No se pudo cargar configuración del backend:', err);
          return { data: {} };
        }),
        api.getCanciones().catch(() => ({ data: [] })),
        api.getAlumnos().catch(() => ({ data: [] })),
        api.getEstadoCertamen().catch(() => ({ data: null }))
      ]);

      appConfig = configRes.data || {};
      CONFIG.syncFromBackend(appConfig);
      canciones = cancionesRes.data || [];
      alumnos = alumnosRes.data || [];

      if (estadoRes && estadoRes.data) {
        estadoCertamen = estadoRes.data;
        rondaActual = estadoRes.data.rondaActual || 1;
        rondaCerrada = Boolean(estadoRes.data.rondaCerrada);
      }

      if (!CONFIG.ROUNDS[rondaActual]) rondaActual = 1;
      const [audRes, resRes, respuestasRes] = await Promise.all([
        api.getAudicionesRonda(rondaActual).catch(() => ({ data: [] })),
        api.getResultados(rondaActual).catch(() => ({ data: [] })),
        api.getRespuestasRonda(rondaActual).catch(err => {
          console.warn('[APP] Backend aún no expone las respuestas por audición:', err);
          return { data: [] };
        })
      ]);
      audiciones = audRes.data || [];
      resultados = resRes.data || [];
      respuestasAudicion = respuestasRes.data || [];
    } catch (netErr) {
      console.warn('[APP] Aviso de red al conectar el servicio de datos:', netErr);
      DOM.showToast('Modo sin conexión o dirección del servicio de datos pendiente. Cargando vista.', 'warning', 4000);
    }

    // 2. Establecer estado inicial
    appState.set({
      canciones: canciones,
      alumnos: alumnos,
      rondaActual: rondaActual,
      rondaVista: rondaActual,
      rondaHistorial: null,
      rondaCerrada,
      audicionActual: 1,
      audicionesRonda: audiciones,
      resultados: resultados,
      respuestasAudicion: respuestasAudicion,
      audicionesReproducidas: {},
      vozProyectorActiva: readBooleanConfig(appConfig.VOZ_PROYECTOR_ACTIVA, true),
      codigoRevelado: false,
      codigoReveladoRonda: null,
      codigoReveladoAudicion: null,
      isLoading: false
    });

    // 3. Configurar event listeners y panel de configuración
    setupEventListeners();
    initConfigPanel();

    // 5. Sincronizar selector de ronda
    const selectRonda = DOM.get('selectRonda');
    if (selectRonda) {
      selectRonda.innerHTML = Object.entries(CONFIG.ROUNDS).map(([round, config]) =>
        `<option value="${round}">${getRoundOptionLabel(round, config)}</option>`
      ).join('');
      selectRonda.value = String(rondaActual);
    }
    renderRoundTimeline();

    // 6. Renderizar UI inicial
    renderAudiciones(appState.get());
    renderAlumnos(appState.get());

    console.log('✅ Aplicación inicializada correctamente');
    DOM.showToast('Certamen listo para audición', 'success', 2500);

  } catch (error) {
    console.error('❌ Error al inicializar:', error);
    DOM.showToast('Error al conectar con la base de datos.', 'error', 5000);
  } finally {
    DOM.hideLoading();
  }
}

function readBooleanConfig(value, fallback) {
  if (value === undefined || value === null || value === '') return fallback;
  return value === true || String(value).toUpperCase() === 'TRUE';
}

// Arrancar cuando el DOM esté listo
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}
