import{C as R,f as Ie,s as O,a as nt,b as h,e as qe,i as rt,c as st,n as re,g as be,d as Ne}from"./validators-CX0WktZF.js";class it{constructor(){this.state={rondaActual:1,rondaVista:1,rondaCerrada:!1,rondaHistorial:null,audicionActual:0,alumnos:[],canciones:[],configRonda:null,resultados:{},respuestasAudicion:[],audicionesReproducidas:{},codigoRevelado:!1,codigoReveladoRonda:null,codigoReveladoAudicion:null,isLoading:!1,error:null},this.listeners=[]}get(){return{...this.state}}set(t){this.state={...this.state,...t},this.notify()}subscribe(t){return this.listeners.push(t),()=>{this.listeners=this.listeners.filter(a=>a!==t)}}notify(){this.listeners.forEach(t=>t(this.state))}}const b=new it,r={elements:{},init(){return this._ensureFeedbackElements(),this.elements={selectRonda:document.getElementById("select-ronda"),audicionNumero:document.getElementById("audicion-numero"),btnPlay:document.getElementById("btn-play"),listaAlumnos:document.getElementById("lista-alumnos"),btnGuardarAciertos:document.getElementById("btn-guardar-aciertos"),btnFinalizarRonda:document.getElementById("btn-finalizar-ronda"),btnResetRonda:document.getElementById("btn-reset-ronda"),btnVerRanking:document.getElementById("btn-ver-ranking"),rankingSection:document.getElementById("ranking-section"),rankingContent:document.getElementById("ranking-content"),loadingOverlay:document.getElementById("loading-overlay"),toast:document.getElementById("toast")},this.elements},_ensureFeedbackElements(){if(!document.getElementById("loading-overlay")){const e=document.createElement("div");e.id="loading-overlay",e.className="fixed inset-0 bg-black/75 z-50 flex flex-col items-center justify-center transition-opacity duration-300 hidden",e.innerHTML=`
        <div class="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-yellow-400 mb-4"></div>
        <p id="loading-text" class="text-white text-xl font-semibold tracking-wide">Cargando...</p>
      `,document.body.appendChild(e)}if(!document.getElementById("toast")){const e=document.createElement("div");e.id="toast",e.className="fixed bottom-5 right-5 z-50 max-w-md px-6 py-4 rounded-xl shadow-2xl text-white font-medium transform transition-all duration-300 translate-y-20 opacity-0 pointer-events-none flex items-center space-x-3",document.body.appendChild(e)}},get(e){return this.elements[e]||(this.elements[e]=document.getElementById(e)),this.elements[e]},showLoading(e="Procesando..."){const t=this.get("loadingOverlay");if(t){const a=document.getElementById("loading-text");a&&(a.textContent=e),t.classList.remove("hidden"),setTimeout(()=>t.classList.remove("opacity-0"),10)}},hideLoading(){const e=this.get("loadingOverlay");e&&(e.classList.add("opacity-0"),setTimeout(()=>e.classList.add("hidden"),250))},showToast(e,t="info",a=3500){const n=this.get("toast");if(!n)return;const s={success:"bg-emerald-600 border border-emerald-400",error:"bg-rose-600 border border-rose-400",warning:"bg-amber-600 border border-amber-400",info:"bg-blue-600 border border-blue-400"},o={success:"✓",error:"✕",warning:"⚠",info:"ℹ"};n.className=`fixed bottom-5 right-5 z-50 max-w-md px-6 py-4 rounded-xl shadow-2xl text-white font-medium transform transition-all duration-300 flex items-center space-x-3 ${s[t]||s.info}`,n.innerHTML=`
      <span class="text-2xl font-bold">${o[t]||"ℹ"}</span>
      <span class="flex-1">${e}</span>
    `,n.classList.remove("translate-y-20","opacity-0","pointer-events-none"),n.classList.add("translate-y-0","opacity-100"),this._toastTimer&&clearTimeout(this._toastTimer),this._toastTimer=setTimeout(()=>{n.classList.add("translate-y-20","opacity-0","pointer-events-none"),n.classList.remove("translate-y-0","opacity-100")},a)}},B={finalista:"bg-amber-900/70 text-amber-200 border border-amber-500",finalistaPuntaje:"bg-emerald-900/80 text-emerald-200 border border-emerald-500",finalistaEnCurso:"bg-amber-950/80 text-amber-200 border border-amber-600/70",eliminado:"bg-rose-950 text-rose-300 border border-rose-800",eliminadoRonda:"bg-red-900/80 text-red-200 border border-red-500",clasificado:"bg-emerald-900/80 text-emerald-200 border border-emerald-500",enCompetencia:"bg-blue-900/60 text-blue-200 border border-blue-400/30",activo:"bg-emerald-950 text-emerald-300 border border-emerald-800"},dt={1:"grid-cols-1",2:"grid-cols-2",3:"grid-cols-3",4:"grid-cols-4"};function ee(e){return e===!0||String(e).toLowerCase()==="true"}function ge(){const e=Number(R&&R.TOTAL_RONDAS);if(Number.isInteger(e)&&e>0)return e;const t=Object.keys(R&&R.ROUNDS||{}).map(Number).filter(a=>Number.isInteger(a)&&a>0);return t.length?Math.max(...t):1}function Y(e){const t=Number(e);return Number.isInteger(t)&&t>0&&t===ge()}function lt(e){return e?ee(e.eliminado)&&Y(e.rondaEliminacion)?!0:Y(e.rondaMax):!1}function H(e,t){let a=[],n=[],s=[],o=1,l=!1,f=!1,c=4,x=1;if(e&&Array.isArray(e.alumnos))a=e.alumnos||[],n=Array.isArray(e.resultados)?e.resultados:Object.values(e.resultados||{}),s=Array.isArray(e.respuestasAudicion)?e.respuestasAudicion:[],o=e.rondaActual||1,l=!!e.rondaCerrada,f=!!e.soloLectura,x=e.audicionActual||1,c=(R.ROUNDS[o]||{audiciones:4}).audiciones;else{a=Array.isArray(e)?e:[],n=Array.isArray(t)?t:[];const g=r.get("selectRonda");g&&(o=parseInt(g.value,10)||1);const w=r.get("audicionNumero");w&&(x=parseInt(w.textContent,10)||1),c=(R.ROUNDS[o]||{audiciones:4}).audiciones}const u=r.get("listaAlumnos");if(!u)return;const m=Y(o),$=ge(),d={},i={};if(n.forEach(g=>{const w=String(g.alumnoId);if(parseInt(g.ronda,10)===Number(o)&&(d[w]=g),ee(g.eliminado)){const y=Number(g.rondaEliminacion||g.ronda);Number.isFinite(y)&&(!i[w]||y<i[w])&&(i[w]=y)}}),a=a.filter(g=>{const w=g.rondaEliminacion||i[String(g.id)],y=Number(w);return!Number.isInteger(y)||y>=Number(o)}),a.length===0){const g=m?"No hay finalistas registrados en la ronda final.":"No hay participantes que hayan clasificado a esta ronda.";u.innerHTML=`
      <div class="col-span-full text-center py-8 text-blue-200">
        <p class="text-lg">${g}</p>
      </div>
    `;return}const v=(R.ROUNDS[o]||{minimoPasar:2}).minimoPasar??2,A=s.filter(g=>Number(g.ronda)===Number(o)),C=dt[Math.min(Math.max(Number(c)||1,1),4)]||"grid-cols-4";u.innerHTML=a.map(g=>{const w=d[String(g.id)],y=A.filter(_=>String(_.alumnoId)===String(g.id)),N=y.length>0?y.filter(_=>ee(_.correcto)).length:w&&parseInt(w.aciertos,10)||0,T=g.rondaEliminacion||i[String(g.id)],S=!!T&&Number(T)<Number(o),V=w?ee(w.eliminado):!1,Xe=(S||V)&&Y(S?T:o),et=Ie(g.nombre);let K=B.enCompetencia,Z="En competencia",J=`En competencia en la Ronda ${o}`;Xe?(K=B.finalista,Z="🏆 Finalista",J=`Finalista del certamen · cerró su participación en la ronda final (Ronda ${$})`):S?(K=B.eliminado,Z=`❌ Eliminado en Ronda ${T}`,J=`Eliminado en la Ronda ${T}`):V?(K=B.eliminadoRonda,Z=`Eliminado en Ronda ${o}`,J=`Eliminado en la Ronda ${o}`):m?N>=v?(K=B.finalistaPuntaje,Z=`🏆 Finalista (${N}/${c})`,J=`Finalista · puntaje en la ronda final: ${N} de ${c}`):(K=B.finalistaEnCurso,Z="🏆 Finalista · en competencia",J=`Finalista · disputando la ronda final (Ronda ${$})`):N>=v&&(K=B.clasificado,Z=`Clasificado (${N}/${c})`,J=`Clasificado a la siguiente ronda con ${N} aciertos`);let Pe="";for(let _=1;_<=c;_++){const le=y.find(ot=>Number(ot.audicionNum)===_),xe=le&&ee(le.correcto),he=_===Number(x),at=f||l||S||!he;Pe+=`
        <label class="flex flex-col items-center justify-center cursor-pointer p-1 rounded-md border transition select-none ${he?"bg-yellow-500/20 border-yellow-400 shadow ring-1 ring-yellow-400":"bg-blue-950/60 hover:bg-blue-900 border-blue-700/50"}">
          <span class="text-[10px] ${he?"text-yellow-300 font-extrabold":"text-slate-300"} mb-0.5">Aud ${_}</span>
          <input 
            type="checkbox" 
            class="checkbox-acierto w-4 h-4 text-yellow-500 bg-blue-900 rounded border-gray-400 focus:ring-yellow-400 focus:ring-2 cursor-pointer"
            data-alumno-id="${O(g.id)}"
            data-audicion="${_}"
            ${xe?"checked":""}
            ${at?"disabled":""}
          />
          <span class="text-[8px] ${le?xe?"text-emerald-300":"text-rose-300":"text-slate-500"}">${le?xe?"Correcta":"Error":"Pendiente"}</span>
        </label>
      `}const tt=m?"Aciertos Ronda Final:":`Aciertos Ronda ${o}:`,fe=y.find(_=>Number(_.audicionNum)===Number(x));return`
      <div class="alumno-card bg-slate-800/90 border border-slate-700 rounded-lg p-2.5 shadow transition hover:border-yellow-500/50 ${m?"ring-1 ring-amber-500/30":""} ${S?"opacity-40 bg-slate-950 cursor-not-allowed":""}" data-alumno-card="${O(g.id)}">
        <div class="flex items-start justify-between gap-2 mb-1.5">
          <div class="min-w-0">
            <div class="flex min-w-0 items-center gap-1.5">
              <span class="shrink-0 rounded border border-yellow-400/40 bg-yellow-500/10 px-1.5 py-0.5 font-mono text-[9px] font-bold text-yellow-300">
                N.° ${O(g.id)}
              </span>
              <h3 class="truncate font-bold text-sm text-white">${O(et)}</h3>
            </div>
            <p class="text-[10px] text-slate-300">${O(g.grado||"")} ${O(g.nivel||"")}</p>
          </div>
          <span class="text-[9px] px-2 py-0.5 rounded-full font-medium whitespace-nowrap ${K}" title="${O(J)}">
            ${Z}
          </span>
        </div>

        <!-- Checkboxes de audiciones -->
        <div class="mt-1.5">
          <div class="text-[10px] text-slate-400 mb-1 flex justify-between items-center">
            <span>${tt}</span>
            <span class="font-bold text-yellow-400"><span id="aciertos-count-${g.id}">${N}</span> / ${c}</span>
          </div>
          <div class="grid ${C} gap-1">
            ${Pe}
          </div>
        </div>

        <!-- Entrada rápida de respuesta de pizarra para el jurado -->
        ${S?"":`
          <div class="mt-2 pt-1.5 border-t border-slate-700/60 flex items-center gap-2">
            <span class="text-[10px] text-slate-400 whitespace-nowrap">✏️ Pizarra</span>
            <input 
              type="text" 
              placeholder="Código escrito (ej: TP2380)"
              class="input-pizarra-alumno bg-slate-950 text-yellow-300 border border-slate-700 uppercase font-mono text-[11px] px-2 py-1 rounded-md w-full focus:ring-1 focus:ring-yellow-400 focus:outline-none"
              data-alumno-id="${O(g.id)}"
              data-audicion="${x}"
              ${f||l?"disabled":""}
              value="${O((fe==null?void 0:fe.respuesta)||"")}"
            />
          </div>
        `}
      </div>
    `}).join("")}function k(e,t){let a=[],n=1,s=1,o=!1,l=!1,f=!1,c=!1;if(e&&e.rondaActual!==void 0)n=e.rondaActual,a=e.audicionesRonda||e.audiciones||[],s=e.audicionActual||1,o=!!e.soloLectura,l=!!e.rondaCerrada,f=!!(e.audicionesReproducidas||{})[`${Number(n)}_${Number(s)}`],c=f&&!!e.codigoRevelado&&Number(e.codigoReveladoRonda)===Number(n)&&Number(e.codigoReveladoAudicion)===Number(s)&&!o&&!l;else{a=Array.isArray(e)?e:[],n=1;const w=r.get("audicionNumero");w&&(s=parseInt(w.textContent,10)||1)}const x=r.get("audicionNumero");x&&(x.textContent=String(s));const u=a.find(w=>Number(w.audicionNum)===Number(s))||a[s-1],m=document.getElementById("admin-cancion-nombre"),$=document.getElementById("admin-cancion-codigo"),d=document.getElementById("admin-info-cancion"),i=document.getElementById("admin-info-cancion-placeholder"),p=document.getElementById("btn-mostrar-informacion-cancion"),v=document.getElementById("admin-seg-duracion"),A=R.ROUNDS[n]||{duracion:40,audiciones:4},C=document.getElementById("badge-rango-reproduccion");if(C&&(C.textContent=`📍 Rango: de 0s a ${A.duracion||40}s`),d&&d.classList.toggle("hidden",!c),$&&($.textContent=c&&u?u.cancionCodigo||"----":""),m&&(m.textContent=c&&u?u.cancionNombre||`Composición #${u.cancionId}`:""),i&&(i.classList.toggle("hidden",c),c||(o||l?i.textContent="🔒 Información oculta en esta vista.":!u||!u.cancionCodigo&&!u.cancionNombre?i.textContent="⚠️ No hay una canción asignada para esta audición.":f?i.textContent="🎧 Audición reproducida. Pulsa «Mostrar información de la canción» para revelar el código aquí y en el proyector.":i.textContent="🔒 Reproduce la audición primero para habilitar el botón y ver el código.")),p){p.disabled=o||l||!u||!u.cancionCodigo&&!u.cancionNombre||!f||c,p.classList.toggle("opacity-50",p.disabled),p.classList.toggle("cursor-not-allowed",p.disabled);const w=p.querySelector("[data-label]");w&&(w.textContent=c?"Información mostrada":"Mostrar información de la canción")}v&&(v.textContent=String(A.duracion||40));const g=document.getElementById("ronda-info-detalles");if(g){const w=Y(n),y=A.minimoPasar??2,N=w?`<span>🏆 <strong>Ronda final:</strong> mínimo ${y} aciertos</span>`:`<span>🎯 <strong>Mínimo para clasificar:</strong> ${y} aciertos</span>`,T=w?'<span class="font-bold text-amber-300">🏆 Ronda final · Finalistas</span>':"";g.innerHTML=`
      <div class="flex flex-wrap items-center justify-between text-[10px] md:text-xs bg-blue-950/70 p-2 rounded-lg border border-blue-700/60 mt-2 gap-2">
        <span>⏱ <strong>Duración:</strong> ${A.duracion||40}s por audición</span>
        ${N}
        <span>🎼 <strong>Total audiciones:</strong> ${A.audiciones||4}</span>
        ${T}
        ${o?'<span class="font-bold text-cyan-300">Consulta histórica · solo lectura</span>':""}
      </div>
    `}}function De(e){const t=r.get("rankingContent");if(!t)return;if(!e||e.length===0){t.innerHTML=`
      <div class="text-center py-6 text-slate-300">
        <p>Aún no hay puntajes registrados en el certamen.</p>
      </div>
    `;return}const a=ge(),n=ut(e.filter((o,l)=>Ee(o,l)<=3)),s=e.map((o,l)=>{const f=Ee(o,l);let c=`<span class="font-bold text-slate-300">${nt(f)}</span>`,x="hover:bg-slate-700/50";f===1?(c='<span class="inline-flex items-center justify-center w-8 h-8 rounded-full bg-yellow-500 text-slate-950 font-black shadow-lg">🥇 1°</span>',x="bg-yellow-500/10 hover:bg-yellow-500/20 border-l-4 border-yellow-500"):f===2?(c='<span class="inline-flex items-center justify-center w-8 h-8 rounded-full bg-slate-300 text-slate-950 font-black shadow-lg">🥈 2°</span>',x="bg-slate-300/10 hover:bg-slate-300/20 border-l-4 border-slate-300"):f===3&&(c='<span class="inline-flex items-center justify-center w-8 h-8 rounded-full bg-amber-700 text-amber-100 font-black shadow-lg">🥉 3°</span>',x="bg-amber-700/10 hover:bg-amber-700/20 border-l-4 border-amber-600");const u=ee(o.eliminado),m=u&&Y(o.rondaEliminacion),$=!u&&Y(o.rondaMax),d=m?"🏆 Finalista":$?"🏆 Finalista · en competencia":u?`Eliminado en Ronda ${o.rondaEliminacion||1}`:`Activo (Ronda ${o.rondaMax||1})`,i=m?B.finalista:$?B.finalistaEnCurso:u?B.eliminado:B.activo,p=m?`Finalista · cerró su participación en la ronda final (Ronda ${a})`:$?`Finalista · en competencia en la ronda final (Ronda ${a})`:u?`Eliminado en la Ronda ${o.rondaEliminacion||1}`:`Activo en la Ronda ${o.rondaMax||1}`,v=ct(o);return`
      <tr class="border-b border-slate-700/60 ${x} transition-colors">
        <td class="p-3 text-center">${c}</td>
        <td class="p-3 font-semibold text-white">
          ${O(Ie(o.nombre))}
          ${o.premio?`<span class="block text-xs text-yellow-400 font-normal">🎁 ${o.premio}</span>`:""}
        </td>
        <td class="p-3 text-slate-300 text-sm">${O(o.grado||"")} ${O(o.nivel||"")}</td>
        <td class="p-3 text-center">
          <span class="inline-block px-2.5 py-1 rounded-full text-xs font-semibold ${i}" title="${O(p)}">
            ${d}
          </span>
        </td>
        <td class="p-3">
          <div class="flex flex-wrap gap-1">${v}</div>
        </td>
        <td class="p-3 text-right font-bold text-yellow-400 text-lg">
          ${o.puntosTotal||0}
        </td>
      </tr>
    `}).join("");t.innerHTML=`
    ${n}
    <div class="overflow-x-auto rounded-xl border border-slate-700 bg-slate-900/80 shadow-xl mt-6">
      <table class="w-full text-left border-collapse">
        <thead>
          <tr class="bg-slate-950 text-slate-300 text-xs uppercase tracking-wider border-b border-slate-700">
            <th class="p-3 text-center w-16">Puesto</th>
            <th class="p-3">Participante</th>
            <th class="p-3">Grado</th>
            <th class="p-3 text-center">Estado del Participante</th>
            <th class="p-3">Trayectoria por rondas</th>
            <th class="p-3 text-right">Puntos Totales</th>
          </tr>
        </thead>
        <tbody>
          ${s}
        </tbody>
      </table>
    </div>
  `}function Ee(e,t){const a=Number(e.posicion);return Number.isInteger(a)&&a>0?a:t+1}function ct(e){const t=e.detalleRondas||{},a=Number(e.rondaMax||0);return Array.from({length:ge()},(n,s)=>{const o=s+1,l=`ronda_${o}`,f=Object.prototype.hasOwnProperty.call(t,l),c=Y(o);if(!f){if(o<=a){const d=c?"bg-amber-950 text-amber-200 ring-1 ring-amber-600/60":"bg-cyan-950 text-cyan-200",i=c?`Ronda final: llegó a la Ronda ${o}; aún no registra puntaje`:`Llegó a la Ronda ${o}; aún no registra puntaje`;return`<span class="rounded-md ${d} px-2 py-1 text-[10px]" title="${i}">${c?"🏆 ":""}R${o} en curso</span>`}return`<span class="rounded-md bg-slate-800 px-2 py-1 text-[10px] text-slate-500" title="No llegó a la Ronda ${o}">R${o} —</span>`}const x=O(t[l]),u=R.ROUNDS[o]?R.ROUNDS[o].audiciones:"?",m=c?"bg-amber-950 text-amber-200 ring-1 ring-amber-600/60":"bg-emerald-950 text-emerald-200",$=c?`Ronda final · ${x} aciertos de ${u}`:`Aciertos en Ronda ${o}`;return`<span class="rounded-md ${m} px-2 py-1 text-[10px]" title="${$}">${c?"🏆 ":""}R${o} ${x}/${u}</span>`}).join("")}function ut(e){if(!e||e.length===0)return"";const t={1:{medal:"🥇",className:"border-yellow-400 bg-yellow-950/50 text-yellow-200"},2:{medal:"🥈",className:"border-slate-300 bg-slate-800/80 text-slate-200"},3:{medal:"🥉",className:"border-amber-600 bg-amber-950/50 text-amber-200"}};return`<div class="podium-container grid grid-cols-1 md:grid-cols-3 items-end gap-3 md:gap-6 my-8 px-2 max-w-4xl mx-auto">${[2,1,3].map(n=>{const s=e.filter((l,f)=>Ee(l,f)===n),o=t[n];return s.length===0?'<div class="min-h-24"></div>':`
      <div class="rounded-t-2xl border-2 ${o.className} p-4 text-center shadow-xl">
        <div class="mb-3 text-3xl">${o.medal} <span class="text-xl font-black">${n}°</span></div>
        <div class="space-y-3">
          ${s.map(l=>`
            <div class="rounded-xl bg-slate-950/50 p-3">
              <p class="font-extrabold text-white">${O(Ie(l.nombre))}</p>
              <p class="text-xs text-slate-300">${O(l.grado||"")}</p>
              ${lt(l)?'<p class="mt-1 text-[10px] font-bold uppercase tracking-wide text-amber-300">🏆 Finalista</p>':""}
              <p class="mt-1 font-black text-yellow-300">${Number(l.puntosTotal)||0} pts</p>
            </div>
          `).join("")}
        </div>
      </div>
    `}).join("")}</div>`}function je(e,t){return new Map((Array.isArray(e)?e:[]).filter(a=>Number(a.audicionNum)===Number(t)).map(a=>[String(a.alumnoId),a]))}function He(e,t,a){if(!Array.isArray(a)||a.length===0)return!1;const n=je(e,t);return a.every(s=>n.has(String(s)))}function Q(){const e=document.getElementById("round-timeline");if(!e)return;const t=b.get(),a=Number(t.rondaActual)||1,n=Number(t.rondaVista)||a;e.innerHTML=Object.entries(R.ROUNDS).map(([s,o])=>{const l=Number(s),f=!!R.COMPLETED_ROUNDS[l],c=l===a,x=l===a+1&&!!t.rondaCerrada,u=c||l<a&&f||x,m=l===n,$=c?f?"Ronda activa · completada":"En curso":f?"Completada · solo lectura":x?"Disponible":"Bloqueada",d=m?"border-yellow-400 bg-yellow-500/15 text-yellow-100":"border-slate-700 bg-slate-950/70 text-slate-300";return`
      <button
        type="button"
        data-round="${l}"
        aria-pressed="${m}"
        title="${o.nombre}: ${$}"
        ${u?"":"disabled"}
        class="min-w-28 rounded-lg border px-3 py-2 text-left transition ${d} ${u?"hover:border-yellow-400 cursor-pointer":"opacity-45 cursor-not-allowed"}"
      >
        <span class="block text-xs font-bold">${o.nombre}</span>
        <span class="block mt-0.5 text-[10px] opacity-80">${$}</span>
      </button>
    `}).join("")}function mt(e){const t=document.getElementById("round-timeline");!t||!e||t.dataset.bound==="true"||(t.dataset.bound="true",t.addEventListener("click",a=>{const n=a.target.closest("button[data-round]");if(!n||n.disabled)return;const s=n.dataset.round;e.value!==s&&(e.value=s,e.dispatchEvent(new Event("change",{bubbles:!0})))}))}let P=!1,X=!1,E=1,q=null,te=null,F={startSec:0,endSec:40,duration:40},j=null,ue=null,se=!1,ie=!1,ye=!1;function bt(){r.init(),E=b.get().audicionActual||1,mt(r.get("selectRonda")),Q(),b.subscribe(d=>{const i=Number(d.audicionActual);Number.isInteger(i)&&i>0&&i!==Number(E)&&(E=i,I())});const e=document.getElementById("chk-voz-en-off");e&&(e.checked=!b.get().vozProyectorActiva,e.addEventListener("change",async()=>{const d=!e.checked;e.disabled=!0;try{await h.actualizarConfig("VOZ_PROYECTOR_ACTIVA",d),b.set({vozProyectorActiva:d}),r.showToast(d?"Aviso de voz activado en el proyector.":"Voz en off: se mostrará solo el aviso escrito.","success",2500)}catch(i){console.error("No se pudo actualizar la voz del proyector:",i),e.checked=!b.get().vozProyectorActiva,r.showToast("No se pudo cambiar la voz del proyector: "+i.message,"error")}finally{e.disabled=!1}}));const t=r.get("btnPlay");t&&t.addEventListener("click",async()=>{const d=b.get();if(W(d)||d.rondaCerrada){r.showToast("La reproducción solo está disponible en la ronda activa y abierta.","warning");return}if(P){gt();return}if(X)return;X=!0,Be(!0);const i=b.get(),p=i.rondaActual||1;let v=i.audicionesRonda||[];if(!v||v.length===0){r.showLoading("Obteniendo audición configurada...");try{v=(await h.getAudicionesRonda(p)).data||[],b.set({audicionesRonda:v})}catch(y){console.error("[AUDIO] No se pudieron cargar audiciones desde backend:",y),r.showToast("No se pudo cargar el sorteo de audiciones.","error"),X=!1,ne();return}finally{r.hideLoading()}}const A=v.find(y=>y.audicionNum===E)||v[E-1]||{};if(!A.cancionId){r.showToast("No hay un sorteo guardado para esta audición. Configura las canciones y genera el sorteo.","warning",4500),X=!1,ne();return}te=A;const C=qe(A.driveId||A.archivoDriveId);if(!rt(C)){r.showToast("La canción asignada no tiene un identificador de archivo válido.","error",4500),X=!1,ne();return}const g=document.getElementById("chk-random-start"),w=g?g.checked:!0;try{i.codigoRevelado&&ke(!0);const y=`${Date.now()}-${Math.random().toString(36).slice(2,10)}`;j=y,se=!1;const N=await h.solicitarReproduccionProyector({commandId:y,ronda:p,audicionNum:E,fileId:C,randomStart:w});if(N.data&&N.data.status!=="loading")throw new Error("El proyector no aceptó la orden de reproducción.");P=!0,Oe(!0),I(),U(`⏳ Enviando audición ${E} al proyector...`),Ce(y)}catch(y){if(j)try{const N=await h.getReproduccionProyector();if(N.data&&String(N.data.commandId)===j&&["loading","countdown","playing"].includes(N.data.status)){P=!0,Oe(!0),I(),U("✅ La orden fue recibida; sincronizando con el proyector..."),Ce(j);return}}catch(N){console.error("[PROYECTOR] No se pudo confirmar la orden:",N)}console.error("[PROYECTOR] No se pudo solicitar la reproducción:",y),j=null,P=!1,U("⚠️ No se pudo iniciar la reproducción en el proyector."),r.showToast(`No se pudo iniciar la audición: ${y.message}`,"error",5e3),ne(),I()}finally{X=!1,Be(!1)}});const a=document.getElementById("btn-prev-audicion"),n=document.getElementById("btn-next-audicion");a&&a.addEventListener("click",()=>{if(E>1){if($e()&&!window.confirm("Hay respuestas sin guardar. ¿Descartarlas y volver a la audición anterior?"))return;E--,Re(E),I()}}),n&&n.addEventListener("click",()=>{const d=b.get(),i=R.ROUNDS[d.rondaActual]||{audiciones:4};if(P){r.showToast("Espera a que termine el audio antes de cambiar de audición.","warning");return}if(!Ye()||$e()){r.showToast("Verifica y guarda las respuestas de esta audición antes de avanzar.","warning",4e3);return}E<i.audiciones&&(E++,Re(E),I())});const s={AUDICION:document.getElementById("btn-modo-audicion"),CLASIFICADOS:document.getElementById("btn-modo-clasificados"),RANKING_FINAL:document.getElementById("btn-modo-ranking")};Object.entries(s).forEach(([d,i])=>{i&&i.addEventListener("click",async()=>{const p=b.get(),v=Array.from({length:R.TOTAL_RONDAS},(A,C)=>R.COMPLETED_ROUNDS[C+1]).every(Boolean);if(d==="CLASIFICADOS"&&!p.rondaCerrada){r.showToast("Finaliza la ronda actual antes de mostrar los clasificados.","warning");return}if(d==="RANKING_FINAL"&&!v){r.showToast("Finaliza todas las rondas antes de mostrar el ranking final.","warning");return}try{await h.actualizarModoProyector(d),ce(d,s),r.showToast(`Proyector configurado en: ${d}`,"info",2e3)}catch(A){console.error("Error al sincronizar modo proyector:",A),r.showToast("No se pudo cambiar el modo del proyector: "+A.message,"error")}})});const o=document.getElementById("btn-mostrar-informacion-cancion");o&&o.addEventListener("click",async()=>{const d=b.get(),i=Number(d.rondaActual)||1,p=E;if(W(d)){r.showToast("No se puede mostrar información de una ronda histórica.","warning");return}if(d.rondaCerrada){r.showToast("No se puede mostrar información de una ronda finalizada.","warning");return}if(P){r.showToast("Espera a que termine el audio antes de mostrar la información.","warning");return}if(!Ge(d)){r.showToast("Primero debe reproducirse la canción de esta audición.","warning");return}o.disabled=!0;try{await h.mostrarCodigoProyector(i,p),b.set({codigoRevelado:!0,codigoReveladoRonda:i,codigoReveladoAudicion:p}),k(b.get()),r.showToast("Código mostrado en el panel y en el proyector.","success",2500)}catch(v){console.error("Error al mostrar información de la canción en el proyector:",v),r.showToast("No se pudo mostrar la información: "+v.message,"error"),k(b.get())}});const l=r.get("selectRonda");l&&l.addEventListener("change",async d=>{const i=parseInt(d.target.value,10);if(!st(i)){r.showToast("Ronda inválida","error");return}const p=b.get(),v=Number(p.rondaActual)||1,A=Number(p.rondaVista)||v;if(P){d.target.value=String(A),r.showToast("Espera a que termine el audio antes de cambiar de ronda.","warning");return}if(i<v&&!R.COMPLETED_ROUNDS[i]){d.target.value=String(A),r.showToast("Solo se pueden consultar rondas que ya fueron completadas.","warning");return}if(i>v&&(i!==v+1||!p.rondaCerrada)){d.target.value=String(A),r.showToast("Finaliza la ronda activa antes de iniciar la siguiente.","warning",4e3);return}r.showLoading(`Cargando Ronda ${i}...`);try{if(E=1,ke(!!p.codigoRevelado),i<v){const[g,w,y]=await Promise.all([h.getAudicionesRonda(i),h.getResultados(i),h.getRespuestasRonda(i)]);b.set({rondaVista:i,rondaHistorial:{ronda:i,audicionesRonda:g.data||[],resultados:w.data||[],respuestasAudicion:y.data||[]},audicionActual:1})}else if(i===v)b.set({rondaVista:v,rondaHistorial:null,audicionActual:1});else{const[g,w,y,N]=await Promise.all([h.getAudicionesRonda(i),h.getResultados(i),h.getAlumnos(),h.getRespuestasRonda(i)]);await h.actualizarRondaActual(i),b.set({rondaActual:i,rondaVista:i,rondaHistorial:null,rondaCerrada:!!R.COMPLETED_ROUNDS[i],audicionActual:1,audicionesRonda:g.data||[],resultados:w.data||[],alumnos:y.data||[],respuestasAudicion:N.data||[]}),ce("AUDICION",s)}Me(),Q();const C=R.ROUNDS[i]||{duracion:40};Le(0,C.duracion),I(),r.showToast(i<v?`Consulta de Ronda ${i} · solo lectura`:`Ronda ${i} activa`,"success")}catch(C){console.error("Error al cambiar ronda:",C),E=p.audicionActual||1,d.target.value=String(A),Q(),Me(),I(),r.showToast("Error al cambiar de ronda: "+C.message,"error")}finally{r.hideLoading()}});const f=r.get("listaAlumnos");f&&(f.addEventListener("input",d=>{if(d.target&&d.target.classList.contains("input-pizarra-alumno")){const i=d.target.dataset.alumnoId,p=d.target.value.trim().toUpperCase(),A=b.get().audicionesRonda||[],C=A.find(V=>V.audicionNum===E)||A[E-1]||{},g=re(C.cancionCodigo),w=re(C.cancionNombre),y=[...f.querySelectorAll("[data-alumno-card]")].find(V=>V.getAttribute("data-alumno-card")===i);if(!y)return;const N=y.querySelector(`.checkbox-acierto[data-audicion="${E}"]`),T=re(d.target.value);T!==""&&(T===g||T===w)?(d.target.classList.remove("border-slate-700","border-rose-500"),d.target.classList.add("border-emerald-400","bg-emerald-950/60"),N&&!N.checked&&(N.checked=!0,ve(y,i))):p===""?(d.target.classList.remove("border-emerald-400","bg-emerald-950/60","border-rose-500"),d.target.classList.add("border-slate-700"),N&&(N.checked=!1)):(d.target.classList.remove("border-emerald-400","bg-emerald-950/60","border-slate-700"),d.target.classList.add("border-rose-500"),N&&(N.checked=!1)),ve(y,i),I()}}),f.addEventListener("change",d=>{if(d.target&&d.target.classList.contains("checkbox-acierto")){const i=d.target.dataset.alumnoId,p=document.querySelector(`[data-alumno-card="${i}"]`);p&&ve(p,i),I()}}));const c=r.get("btnGuardarAciertos");c&&c.addEventListener("click",async()=>{if(ye)return;const d=b.get();if(W(d)){r.showToast("Las rondas históricas son de solo lectura.","warning");return}const i=d.rondaActual||1,p=E;if(P){r.showToast("Espera a que termine el audio antes de guardar respuestas.","warning");return}const v=de(d),A=[...document.querySelectorAll("[data-alumno-card]")];let C;try{C=v.map(g=>{const w=A.find(S=>S.getAttribute("data-alumno-card")===String(g.id));if(!w)throw new Error(`No se encontró la ficha del participante ${g.id}.`);const y=w.querySelector(`.input-pizarra-alumno[data-audicion="${p}"]`),N=w.querySelector(`.checkbox-acierto[data-audicion="${p}"]`),T=y?y.value.trim():"";return{alumnoId:g.id,respuesta:T,correcto:!!(N&&N.checked)}})}catch(g){console.error("Error al preparar respuestas:",g),r.showToast("Error al preparar respuestas: "+g.message,"error");return}if(C.length===0){r.showToast("No hay participantes elegibles para guardar.","warning");return}ye=!0,c.disabled=!0,r.showLoading("Guardando respuestas de esta audición...");try{await h.guardarRespuestasAudicion({ronda:i,audicionNum:p,respuestas:C});let g="";try{await h.ocultarCodigoProyector()}catch(S){console.error("No se pudo ocultar la información en el proyector:",S),g=" No se pudo confirmar que el proyector ocultara la información."}b.set({codigoRevelado:!1,codigoReveladoRonda:null,codigoReveladoAudicion:null}),k(b.get());const w=C.map(S=>({...S,ronda:i,audicionNum:p})),y=(b.get().respuestasAudicion||[]).filter(S=>Number(S.ronda)!==Number(i)||Number(S.audicionNum)!==Number(p));b.set({respuestasAudicion:[...y,...w]});try{const[S,V]=await Promise.all([h.getRespuestasRonda(i),h.getResultados(i)]);b.set({respuestasAudicion:S.data||[],resultados:V.data||[]})}catch(S){console.error("No se pudieron actualizar las respuestas recién guardadas:",S),g+=" Se guardaron las respuestas, pero no se pudo actualizar el resumen desde el servidor."}H(b.get()),k(b.get()),I();const N=C.filter(S=>S.correcto).length,T=(R.ROUNDS[i]||{}).audiciones||p;p<T?(E=p+1,Re(E),I(),r.showToast(`Audición ${p} guardada (${N} aciertos). Pasando a la audición ${E}.${g}`,g?"warning":"success",5e3)):r.showToast(`¡Audiciones de la Ronda ${i} finalizadas! ${N} aciertos en la última audición.${g}`,g?"warning":"success",6e3)}catch(g){console.error("Error al guardar respuestas:",g),r.showToast("❌ Error al guardar respuestas: "+g.message,"error")}finally{ye=!1,r.hideLoading(),I()}});const x=r.get("btnFinalizarRonda");x&&x.addEventListener("click",async()=>{const d=b.get();if(W(d)){r.showToast("Selecciona la ronda activa para finalizarla.","warning");return}const i=d.rondaActual||1,p=R.ROUNDS[i]||{minimoPasar:2};if(!Ke()){r.showToast("No se puede finalizar: guarda las respuestas de todas las audiciones primero.","warning",4500);return}if(window.confirm(`¿Desea FINALIZAR la Ronda ${i}?

• Mínimo exigido: ${p.minimoPasar} aciertos
• Los alumnos con menos de ${p.minimoPasar} aciertos quedarán marcados como ELIMINADOS EN RONDA ${i}.
• La ronda quedará marcada como completada y no se avanzará automáticamente.
• El proyector pasará al modo CLASIFICADOS.

¿Continuar?`)){r.showLoading("Finalizando ronda y calculando clasificación...");try{const C=(await h.finalizarRonda(i)).data||{};r.showToast(`Ronda ${i} completada: ${C.pasanCount||0} clasifican, ${C.eliminadosCount||0} eliminados`,"success",5e3);const[g,w,y]=await Promise.all([h.getResultados(i),h.getRanking(),h.getAlumnos()]);b.set({resultados:g.data||[],ranking:w.data||[],alumnos:y.data||[],rondaCerrada:!0}),R.COMPLETED_ROUNDS[i]=!0;const N=r.get("selectRonda");if(N){const S=N.querySelector(`option[value="${i}"]`);S&&(S.textContent=be(i))}H(b.get()),I(),Q(),ce(i===R.TOTAL_RONDAS?"RANKING_FINAL":"CLASIFICADOS",s);const T=r.get("rankingSection");T&&!T.classList.contains("hidden")&&De(w.data||[])}catch(A){console.error("Error al finalizar ronda:",A),r.showToast("Error al finalizar ronda: "+A.message,"error")}finally{r.hideLoading()}}});const u=r.get("btnResetRonda");u&&u.addEventListener("click",async()=>{const d=b.get();if(W(d)){r.showToast("Selecciona la ronda activa antes de resetearla.","warning");return}const i=d.rondaActual||1;if(window.confirm(`⚠️ ATENCIÓN: ¿Está seguro de RESETEAR la Ronda ${i}?

Se borrarán las respuestas y resultados de la Ronda ${i} y de las rondas posteriores.`)){r.showLoading(`Reseteando datos de la Ronda ${i}...`);try{await h.resetRonda(i);for(let y=i;y<=R.TOTAL_RONDAS;y++){R.COMPLETED_ROUNDS[y]=!1;const N=r.get("selectRonda"),T=N&&N.querySelector(`option[value="${y}"]`);T&&(T.textContent=be(y))}const[v,A,C]=await Promise.all([h.getResultados(i),h.getAlumnos(),h.getRespuestasRonda(i)]);await h.ocultarCodigoProyector().catch(()=>{});const g=b.get().audicionesReproducidas||{},w={};Object.entries(g).forEach(([y,N])=>{const[T]=y.split("_");Number(T)<Number(i)&&(w[y]=N)}),E=1,b.set({audicionActual:1,resultados:v.data||[],alumnos:A.data||[],respuestasAudicion:C.data||[],audicionesReproducidas:w,codigoRevelado:!1,codigoReveladoRonda:null,codigoReveladoAudicion:null,rondaCerrada:!1}),ce("AUDICION",s),k(b.get()),H(b.get()),I(),Q(),r.showToast(`Ronda ${i} ha sido reseteada correctamente`,"warning")}catch(v){console.error("Error al resetear ronda:",v),r.showToast("Error al resetear ronda: "+v.message,"error")}finally{r.hideLoading()}}});const m=r.get("btnVerRanking"),$=r.get("rankingSection");m&&$&&m.addEventListener("click",async()=>{if($.classList.contains("hidden")){r.showLoading("Calculando tabla de posiciones y ranking...");try{const p=(await h.getRanking()).data||[];b.set({ranking:p}),De(p),$.classList.remove("hidden"),m.textContent="✕ Ocultar Ranking",m.classList.replace("bg-purple-700","bg-purple-900"),$.scrollIntoView({behavior:"smooth"})}catch(i){console.error("Error al obtener ranking:",i),r.showToast("Error al obtener ranking: "+i.message,"error")}finally{r.hideLoading()}}else $.classList.add("hidden"),m.textContent="🏆 Ver Ranking",m.classList.replace("bg-purple-900","bg-purple-700")}),I()}function Ve(e,t){return`${Number(e)}_${Number(t)}`}function Ge(e=b.get()){const t=Number(e.rondaActual)||1;return!!(e.audicionesReproducidas||{})[Ve(t,E)]}function _e(e,t){const a=b.get(),n=Ve(e,t),s={...a.audicionesReproducidas||{},[n]:!0};b.set({audicionesReproducidas:s}),k(b.get()),I()}function ke(e=!1){b.set({codigoRevelado:!1,codigoReveladoRonda:null,codigoReveladoAudicion:null}),k(b.get()),e&&h.ocultarCodigoProyector().catch(t=>{console.warn("[PROYECTOR] No se pudo ocultar el código de la canción:",t)})}function Re(e){const t=b.get();b.set({audicionActual:e,codigoRevelado:!1,codigoReveladoRonda:null,codigoReveladoAudicion:null}),t.codigoRevelado&&h.ocultarCodigoProyector().catch(s=>{console.warn("[PROYECTOR] No se pudo ocultar el código al cambiar de audición:",s)}),k(b.get()),H(b.get());const a=b.get(),n=R.ROUNDS[a.rondaActual]||{duracion:40};Le(0,n.duracion)}function W(e=b.get()){return Number(e.rondaVista||e.rondaActual)!==Number(e.rondaActual)}function pt(e=b.get()){if(!W(e))return{...e,soloLectura:!1};const t=e.rondaHistorial;return!t||Number(t.ronda)!==Number(e.rondaVista)?{...e,soloLectura:!0}:{...e,rondaActual:Number(t.ronda),audicionesRonda:t.audicionesRonda,resultados:t.resultados,respuestasAudicion:t.respuestasAudicion,rondaCerrada:!0,audicionActual:E,soloLectura:!0}}function Me(){const e=pt();k(e),H(e)}function de(e=b.get()){const t=Number(e.rondaActual)||1;return(e.alumnos||[]).filter(a=>{const n=Number(a.rondaEliminacion);return Number.isInteger(n)&&n>0?n>=t:!a.eliminado})}function Ye(e=b.get()){const t=de(e);return He(e.respuestasAudicion,E,t.map(a=>a.id))}function $e(e=b.get()){const t=je(e.respuestasAudicion,E),a=[...document.querySelectorAll("[data-alumno-card]")];return de(e).some(n=>{const s=a.find(m=>m.getAttribute("data-alumno-card")===String(n.id));if(!s)return!1;const o=s.querySelector(`.input-pizarra-alumno[data-audicion="${E}"]`),l=s.querySelector(`.checkbox-acierto[data-audicion="${E}"]`),f=o?o.value.trim():"",c=!!(l&&l.checked),x=t.get(String(n.id));if(!x)return f!==""||c;const u=x.correcto===!0||String(x.correcto).toLowerCase()==="true";return re(f)!==re(x.respuesta)||c!==u})}function Ke(e=b.get()){const t=R.ROUNDS[e.rondaActual];if(!t)return!1;const a=de(e).map(n=>n.id);return a.length===0?!1:Array.from({length:t.audiciones},(n,s)=>s+1).every(n=>He(e.respuestasAudicion,n,a))}function I(){const e=b.get(),t=W(e),a=Number(t?e.rondaVista:e.rondaActual),n=R.ROUNDS[a];if(!n)return;const s=r.get("btnPlay"),o=document.getElementById("btn-prev-audicion"),l=document.getElementById("btn-next-audicion"),f=r.get("btnGuardarAciertos"),c=r.get("btnFinalizarRonda"),x=r.get("btnResetRonda"),u=document.getElementById("btn-mostrar-informacion-cancion"),m=document.getElementById("audicion-estado-guardado");if(t){s&&(s.disabled=!0),o&&(o.disabled=!0),l&&(l.disabled=!0),f&&(f.disabled=!0),c&&(c.disabled=!0),x&&(x.disabled=!0),u&&(u.disabled=!0),m&&(m.textContent=`Consulta de Ronda ${a} · solo lectura`,m.className="text-xs mb-3 text-cyan-300");return}const $=Ye(e),d=$e(e),i=Ke(e),p=!!e.rondaCerrada,v=Ge(e),A=!!e.codigoRevelado&&Number(e.codigoReveladoRonda)===Number(a)&&Number(e.codigoReveladoAudicion)===Number(E);if(s&&!P&&(s.disabled=p),x&&(x.disabled=!1),o&&(o.disabled=p||P||E<=1),l){const C=!p&&$&&!d&&!P&&E<n.audiciones;l.disabled=!C,l.textContent=E<n.audiciones?"Siguiente ▶":"Última audición"}f&&(f.disabled=p||P||de(e).length===0),c&&(c.disabled=p||P||!i),u&&(u.disabled=p||P||!v||A,u.classList.toggle("opacity-50",u.disabled),u.classList.toggle("cursor-not-allowed",u.disabled)),m&&(p?m.textContent="Ronda finalizada":P?m.textContent="Audio en curso":d?m.textContent="Hay cambios sin guardar":$?m.textContent=`Respuestas de la audición ${E} guardadas`:m.textContent=`Audición ${E} pendiente de guardar`,m.className=`text-xs mb-3 ${p||$&&!d?"text-emerald-300":"text-amber-300"}`)}function Le(e,t){const a=document.getElementById("badge-rango-reproduccion");a&&(a.textContent=`📍 Rango: de ${e}s a ${t}s`)}function ve(e,t){const a=e.querySelectorAll(".checkbox-acierto:checked").length,n=document.getElementById(`aciertos-count-${t}`);n&&(n.textContent=a);const s=b.get(),o=R.ROUNDS[s.rondaActual]||{minimoPasar:2},l=e.querySelector("span.rounded-full");l&&!l.textContent.includes("Eliminado")&&(a>=o.minimoPasar?(l.className="text-xs px-2.5 py-1 rounded-full font-medium bg-emerald-900/80 text-emerald-200 border border-emerald-500",l.textContent=`Clasificado (${a})`):(l.className="text-xs px-2.5 py-1 rounded-full font-medium bg-blue-900/60 text-blue-200 border border-blue-400/30",l.textContent="En competencia"))}function ce(e,t){Object.entries(t).forEach(([a,n])=>{n&&(a===e?n.className="px-3.5 py-1.5 rounded-lg text-xs font-bold transition border border-yellow-500 bg-yellow-500 text-slate-950 cursor-pointer shadow":n.className="px-3.5 py-1.5 rounded-lg text-xs font-bold transition border border-slate-700 bg-slate-800 text-slate-300 hover:text-white cursor-pointer")})}function U(e){const t=document.getElementById("admin-audio-cache-status");t&&(t.textContent=e)}function Ce(e){j===e&&h.getReproduccionProyector().then(t=>{const a=t.data;if(!(!a||String(a.commandId)!==e)){if(a.stopRequested&&["loading","countdown","playing"].includes(a.status))ie=!0,U("⏳ El proyector está deteniendo la audición...");else if(a.status==="loading")U(`⏳ El proyector está cargando la audición ${a.audicionNum}...`);else if(a.status==="countdown")Se(a),Le(F.startSec,F.endSec),U("✅ Archivo cargado en el proyector. Cuenta regresiva de 5 segundos...");else if(a.status==="playing"){if(Se(a),!se){se=!0;const n=Date.parse(a.startedAt);q=Number.isFinite(n)?new Date(n):new Date,ft()}U("🔊 Audición reproduciéndose desde el proyector.")}else if(a.status==="completed"){const n=Number(a.ronda)||Number(b.get().rondaActual)||1,s=Number(a.audicionNum)||E;Ae(!0,a),we(),_e(n,s),r.showToast(`Audición ${E} finalizada. Ya puedes mostrar el código y guardar respuestas.`,"info",3500);return}else if(a.status==="error"){Ae(!1,a),we(),U(`⚠️ Error en el proyector: ${a.error||"no se pudo reproducir el audio."}`),r.showToast(`Error de reproducción en el proyector: ${a.error||"audio no disponible."}`,"error",5e3),I();return}else if(a.status==="cancelled"){const n=se||Number(a.playedDuration)>0,s=Number(a.ronda)||Number(b.get().rondaActual)||1,o=Number(a.audicionNum)||E;Ae(!1,a),we(),n?_e(s,o):I(),U("Audición detenida.");return}}}).catch(t=>{console.warn("[PROYECTOR] No se pudo consultar el estado:",t),U("⚠️ Sin conexión con el proyector; intentando sincronizar...")}).finally(()=>{j===e&&(ue=setTimeout(()=>Ce(e),500))})}function gt(){const e=j;if(!e||ie)return;ie=!0;const t=r.get("btnPlay");t&&(t.disabled=!0,t.textContent="⏳ Deteniendo en el proyector..."),U("⏳ Enviando orden de detención al proyector..."),h.actualizarReproduccionProyector({commandId:e,status:"stopRequested"}).catch(a=>{console.error("[PROYECTOR] No se pudo solicitar la detención:",a),ie=!1,Oe(),r.showToast("No se pudo detener la reproducción en el proyector.","error",4500)})}function we(){ue&&clearTimeout(ue),ue=null,j=null,se=!1,ie=!1,q=null,ne()}function Se(e){const t=Number(e.startSec),a=Number(e.endSec),n=Number(e.playedDuration!==void 0?e.playedDuration:e.duration),s=Number.isFinite(t)?t:F.startSec,o=Number.isFinite(n)?n:F.duration;F={startSec:s,endSec:Number.isFinite(a)?a:s+o,duration:o}}function Ae(e,t){if(t&&t.startedAt&&!q){const u=Date.parse(t.startedAt);Number.isFinite(u)&&(q=new Date(u))}if(!q&&t){const u=Number(t.playedDuration),m=Date.parse(t.completedAt||"");Number.isFinite(u)&&u>0&&Number.isFinite(m)&&(q=new Date(m-u*1e3))}if(!q||!te)return;const n=b.get().rondaActual||1,s=R.ROUNDS[n]||{duracion:40};Se(t||{});const o=F.startSec,l=Number.isFinite(Number(F.endSec))?Number(F.endSec):o+(e?s.duracion:0),f=Math.max(0,l-o),c=document.getElementById("admin-log-message"),x=document.getElementById("admin-log-range");x&&(x.textContent=`de ${o}s a ${l}s`),c&&(c.textContent="⏳ Audición finalizada. Guardando registro en la base de datos..."),h.registrarReproduccion({ronda:n,audicionNum:E,cancionId:te.cancionId||"",cancionNombre:te.cancionNombre||"",cancionCodigo:te.cancionCodigo||"",segundoInicio:o,segundoFin:l,duracion:f}).then(u=>{console.log("[AUDITORIA] Registrado en la base de datos:",u.data),c&&u.data&&(c.textContent=`✅ Registrado en la base de datos: de ${o}s a ${l}s (${f}s) a las ${u.data.fechaHora.split(" ")[1]}`)}).catch(u=>{console.warn("[AUDITORIA ERROR]",u),c&&(c.textContent="⚠️ No se pudo guardar el registro de reproducción en la base de datos.")}),q=null}function ft(){const e=document.getElementById("admin-log-message");if(!e||!te)return;const t=b.get(),a=Number(F.startSec)||0,n=Number(F.endSec)||a,s=new Intl.DateTimeFormat("es-PE",{timeZone:"America/Lima",hour:"2-digit",minute:"2-digit",second:"2-digit"}).format(q||new Date),o=document.getElementById("admin-log-range");o&&(o.textContent=`de ${a}s a ${n}s`),e.textContent=`⏱ Reproducción iniciada · Ronda ${t.rondaActual||1}, audición ${E} · de ${a}s a ${n}s · ${s}. Se guardará en la base de datos al finalizar.`}function Be(e){const t=r.get("btnPlay");t&&e&&(t.disabled=!0,t.textContent="⏳ Cargando audio...",t.className="bg-yellow-600 text-white text-xl md:text-2xl px-10 py-4 rounded-xl shadow-lg cursor-not-allowed opacity-80")}function Oe(e){const t=r.get("btnPlay");t&&(t.disabled=!1,t.textContent="⏹ DETENER AUDICIÓN",t.className="bg-red-600 hover:bg-red-700 text-white text-xl md:text-2xl font-black px-10 py-4 rounded-xl shadow-xl transition animate-pulse cursor-pointer",document.body.classList.add("is-playing"))}function ne(){P=!1,document.body.classList.remove("is-playing");const e=r.get("btnPlay");e&&(e.disabled=!1,e.textContent="▶ REPRODUCIR AUDICIÓN",e.className="bg-emerald-600 hover:bg-emerald-500 text-white text-xl md:text-2xl font-black px-10 py-4 rounded-xl shadow-xl transition transform active:scale-95 inline-flex items-center space-x-3 cursor-pointer")}let G=null,Ze="rondas",M=[],z=[],pe=[],D=[],L={},ae=[],oe=[];function xt(){Je();const e=document.getElementById("btn-abrir-config");e&&e.addEventListener("click",ht)}function Je(){if(document.getElementById("modal-configuracion"))return;const e=document.createElement("div");e.id="modal-configuracion",e.className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-3 md:p-6 transition-opacity duration-300 hidden opacity-0",e.innerHTML=`
    <div class="bg-slate-900 border border-yellow-500/50 rounded-2xl max-w-4xl w-full max-h-[92vh] flex flex-col shadow-2xl overflow-hidden animate-fade-in text-white">
      
      <!-- Header del Panel -->
      <div class="bg-gradient-to-r from-blue-950 via-slate-900 to-blue-950 p-4 md:p-5 border-b border-slate-800 flex justify-between items-center">
        <div class="flex items-center space-x-3">
          <span class="text-3xl">⚙️</span>
          <div>
            <h2 class="text-xl md:text-2xl font-black text-yellow-400 font-display">
              Panel de Configuración del Certamen
            </h2>
            <p class="text-xs text-slate-300">
              Personaliza el sorteo de canciones, participantes, rondas y parámetros
            </p>
          </div>
        </div>
        <button id="btn-cerrar-config" class="text-slate-400 hover:text-white text-2xl font-black px-3 py-1 rounded-lg hover:bg-slate-800 transition cursor-pointer">
          ✕
        </button>
      </div>

      <!-- Barra de Pestañas / Tabs -->
      <div class="flex border-b border-slate-800 bg-slate-950/70 overflow-x-auto text-xs md:text-sm font-bold">
        <button class="tab-btn px-4 py-3 border-b-2 border-yellow-400 text-yellow-300 flex items-center space-x-2 whitespace-nowrap cursor-pointer" data-tab="rondas">
          <span>1️⃣</span>
          <span>Rondas y reglas</span>
        </button>
        <button class="tab-btn px-4 py-3 border-b-2 border-transparent text-slate-400 hover:text-white flex items-center space-x-2 whitespace-nowrap cursor-pointer" data-tab="canciones">
          <span>🎵</span>
          <span>2. Canciones</span>
        </button>
        <button class="tab-btn px-4 py-3 border-b-2 border-transparent text-slate-400 hover:text-white flex items-center space-x-2 whitespace-nowrap cursor-pointer" data-tab="sorteo">
          <span>3️⃣</span>
          <span>Sorteo de canciones</span>
        </button>
        <button class="tab-btn px-4 py-3 border-b-2 border-transparent text-slate-400 hover:text-white flex items-center space-x-2 whitespace-nowrap cursor-pointer" data-tab="participantes">
          <span>👥</span>
          <span>Participantes</span>
        </button>
      </div>

      <!-- Contenedor del Cuerpo de la Pestaña -->
      <div id="config-tab-content" class="p-4 md:p-6 overflow-y-auto flex-1 text-sm">
        <!-- Render dinámico según tab -->
      </div>

      <!-- Footer del Modal -->
      <div class="bg-slate-950 p-3 md:p-4 border-t border-slate-800 flex justify-between items-center text-xs text-slate-400">
        <span>💡 Todos los cambios se sincronizan con la base de datos</span>
        <button id="btn-cerrar-config-footer" class="bg-slate-800 hover:bg-slate-700 text-white font-bold px-5 py-2 rounded-xl transition cursor-pointer">
          Cerrar
        </button>
      </div>

    </div>
  `,document.body.appendChild(e),G=e,e.querySelector("#btn-cerrar-config").addEventListener("click",Ue),e.querySelector("#btn-cerrar-config-footer").addEventListener("click",Ue),e.querySelectorAll(".tab-btn").forEach(t=>{t.addEventListener("click",a=>{const n=a.currentTarget.dataset.tab;yt(n)})})}async function ht(){G||Je(),r.showLoading("Cargando configuraciones...");try{const[e,t,a,n,s]=await Promise.all([h.getConfig(),h.getCanciones(),h.getAlumnos(),h.getResultados(),h.getRespuestasRonda()]);L=e.data||{},R.syncFromBackend(L),M=t.data||[],D=a.data||[],oe=n.data||[],ae=s.data||[];const o=Array.from({length:R.TOTAL_RONDAS},(f,c)=>c+1);z=(await Promise.all(o.map(f=>h.getAudicionesRonda(f)))).flatMap(f=>f.data||[]),pe=[...z],G.classList.remove("hidden"),setTimeout(()=>G.classList.remove("opacity-0"),10),Qe()}catch(e){console.error("Error al abrir configuración:",e),r.showToast("Error al cargar datos de configuración","error")}finally{r.hideLoading()}}function Ue(){G&&(G.classList.add("opacity-0"),setTimeout(()=>G.classList.add("hidden"),250))}function yt(e){Ze=e,G.querySelectorAll(".tab-btn").forEach(t=>{t.dataset.tab===e?t.className="tab-btn px-4 py-3 border-b-2 border-yellow-400 text-yellow-300 flex items-center space-x-2 whitespace-nowrap cursor-pointer":t.className="tab-btn px-4 py-3 border-b-2 border-transparent text-slate-400 hover:text-white flex items-center space-x-2 whitespace-nowrap cursor-pointer"}),Qe()}function Qe(){const e=document.getElementById("config-tab-content");if(e)switch(Ze){case"rondas":We(e);break;case"canciones":Te(e);break;case"sorteo":Rt(e);break;case"participantes":me(e);break}}function Rt(e){const t=M.filter(n=>n.activa!==!1),a=Object.values(R.ROUNDS).reduce((n,s)=>n+s.audiciones,0);e.innerHTML=`
    <div class="space-y-4">
      <div class="bg-blue-950/60 border border-blue-800 p-4 rounded-xl">
        <h3 class="font-bold text-base text-yellow-300 flex items-center gap-2">
          <span>🎲</span> Sorteo Aleatorio de Repertorio por Rondas
        </h3>
        <p class="text-xs text-slate-300 mt-1">
          Distribuye las canciones activas entre las ${R.TOTAL_RONDAS} rondas. No se repite una obra dentro de la misma ronda; puede volver a aparecer en otra ronda.
        </p>
        <div class="mt-3 flex flex-wrap gap-3">
          <button id="btn-generar-sorteo" class="bg-yellow-500 hover:bg-yellow-400 text-slate-950 font-black px-5 py-2.5 rounded-xl shadow-lg transition flex items-center space-x-2 cursor-pointer">
            <span>🎲</span>
            <span>Generar Nuevo Sorteo Aleatorio</span>
          </button>
          <button id="btn-guardar-sorteo" class="bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-5 py-2.5 rounded-xl shadow-lg transition flex items-center space-x-2 cursor-pointer">
            <span>💾</span>
            <span>Guardar sorteo en la base de datos</span>
          </button>
        </div>
      </div>

      <div class="text-xs text-slate-400 flex items-center justify-between">
        <span>Canciones activas para el sorteo: <strong class="text-white">${t.length}</strong></span>
        <span>Total audiciones programadas: <strong class="text-white">${z.length||a}</strong></span>
      </div>

      <!-- Tabla previa del sorteo -->
      <div class="overflow-x-auto rounded-xl border border-slate-800 bg-slate-950/60 max-h-[50vh]">
        <table class="w-full text-left text-xs md:text-sm">
          <thead>
            <tr class="bg-slate-950 text-slate-400 uppercase text-xs border-b border-slate-800">
              <th class="p-2.5 text-center w-16">Ronda</th>
              <th class="p-2.5 text-center w-20">Audición</th>
              <th class="p-2.5">Obra Asignada</th>
              <th class="p-2.5 text-center w-28">Código</th>
              <th class="p-2.5 text-center w-24">Duración</th>
            </tr>
          </thead>
          <tbody id="sorteo-preview-body">
            ${ze(z)}
          </tbody>
        </table>
      </div>
    </div>
  `,e.querySelector("#btn-generar-sorteo").addEventListener("click",()=>{if(t.length===0){r.showToast("No hay canciones activas para sortear","error");return}const n=[];let s=1;for(let o=1;o<=R.TOTAL_RONDAS;o++){const l=R.ROUNDS[o].audiciones;if(l>t.length){r.showToast(`La Ronda ${o} requiere ${l} canciones distintas, pero solo hay ${t.length} activas.`,"error",5e3);return}const f=vt(t);for(let c=1;c<=l;c++){const x=f[c-1];n.push({ronda:o,audicionNum:c,cancionId:x.id,cancionNombre:x.nombre,cancionCodigo:x.codigo,orden:s++})}}z=n,e.querySelector("#sorteo-preview-body").innerHTML=ze(n),r.showToast("¡Nuevo sorteo aleatorio generado con éxito!","success",2500)}),e.querySelector("#btn-guardar-sorteo").addEventListener("click",async()=>{if(z.length===0){r.showToast("Genera un sorteo antes de guardar","warning");return}const n=!wt(pe,z),s=oe.length>0||ae.length>0,o=n&&s;if(!(o&&!window.confirm("El sorteo actual ya tiene respuestas o resultados. Si guardas este nuevo sorteo, se borrarán los resultados y respuestas de todas las rondas. ¿Continuar?"))){r.showLoading("Guardando orden de audiciones en la base de datos...");try{const l=await h.guardarAudicionesRonda(z,o),f=!!(l.data&&l.data.reinicioRealizado),c=b.get(),x=f?1:c.rondaActual||1,[u,m,$]=await Promise.all([h.getAudicionesRonda(x),h.getResultados(),h.getRespuestasRonda(x)]);oe=m.data||[],ae=$.data||[],pe=[...z],await h.ocultarCodigoProyector().catch(()=>{}),b.set({rondaActual:x,rondaCerrada:f?!1:!!c.rondaCerrada,audicionActual:1,audicionesRonda:u.data||[],resultados:oe.filter(i=>Number(i.ronda)===x),respuestasAudicion:ae,audicionesReproducidas:{},codigoRevelado:!1,codigoReveladoRonda:null,codigoReveladoAudicion:null});const d=document.getElementById("select-ronda");d&&(d.value=String(x)),k(b.get()),H(b.get()),r.showToast("✅ Sorteo de canciones guardado correctamente en la nube","success")}catch(l){console.error("Error al guardar sorteo:",l),r.showToast("Error al guardar sorteo: "+l.message,"error")}finally{r.hideLoading()}}})}function ze(e){return!e||e.length===0?'<tr><td colspan="5" class="p-4 text-center text-slate-500">No hay sorteo cargado. Pulsa "Generar Nuevo Sorteo Aleatorio".</td></tr>':e.map(t=>{var a;return`
    <tr class="border-b border-slate-800/80 hover:bg-slate-800/40">
      <td class="p-2.5 text-center font-bold text-yellow-400">R${t.ronda}</td>
      <td class="p-2.5 text-center text-slate-300">Aud ${t.audicionNum}</td>
      <td class="p-2.5 font-semibold text-white">${O(t.cancionNombre||`Composición #${t.cancionId}`)}</td>
      <td class="p-2.5 text-center font-mono font-bold text-yellow-300">${O(t.cancionCodigo||"----")}</td>
      <td class="p-2.5 text-center text-slate-400">${((a=R.ROUNDS[t.ronda])==null?void 0:a.duracion)||0}s</td>
    </tr>
  `}).join("")}function vt(e){const t=[...e];for(let a=t.length-1;a>0;a--){const n=Math.floor(Math.random()*(a+1));[t[a],t[n]]=[t[n],t[a]]}return t}function wt(e,t){if(e.length!==t.length)return!1;const a=new Map(e.map(n=>[`${n.ronda}:${n.audicionNum}`,String(n.cancionId)]));return t.every(n=>a.get(`${n.ronda}:${n.audicionNum}`)===String(n.cancionId))}function Te(e){e.innerHTML=`
    <div class="space-y-4">
      
      <!-- Formulario para Agregar Canción -->
      <div class="bg-blue-950/60 border border-blue-800 p-4 rounded-xl">
        <h3 class="font-bold text-sm text-yellow-300 mb-2">➕ Agregar Nueva Composición de Strauss</h3>
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
          <input type="text" id="add-cancion-nombre" placeholder="Nombre (ej: SANGRE VIENESA)" class="bg-slate-900 border border-slate-700 rounded-lg p-2 text-xs text-white uppercase focus:ring-1 focus:ring-yellow-400 focus:outline-none">
          <input type="text" id="add-cancion-codigo" placeholder="Código (ej: SV1200)" class="bg-slate-900 border border-slate-700 rounded-lg p-2 text-xs text-white uppercase font-mono focus:ring-1 focus:ring-yellow-400 focus:outline-none">
          <input type="text" id="add-cancion-drive" placeholder="ID de archivo o enlace" class="bg-slate-900 border border-slate-700 rounded-lg p-2 text-xs text-white focus:ring-1 focus:ring-yellow-400 focus:outline-none">
        </div>
        <div class="mt-2.5 flex justify-end">
          <button id="btn-add-cancion" class="bg-yellow-500 hover:bg-yellow-400 text-slate-950 font-bold px-4 py-1.5 rounded-lg text-xs shadow transition cursor-pointer">
            + Agregar a la Lista
          </button>
        </div>
      </div>

      <div class="flex justify-between items-center text-xs">
        <span class="text-slate-400">Total canciones en repertorio: <strong class="text-white">${M.length}</strong></span>
        <button id="btn-guardar-todas-canciones" class="bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-4 py-2 rounded-xl text-xs shadow transition cursor-pointer">
          💾 Guardar canciones en la base de datos
        </button>
      </div>

      <!-- Tabla de Canciones -->
      <div class="overflow-x-auto rounded-xl border border-slate-800 bg-slate-950/60 max-h-[45vh]">
        <table class="w-full text-left text-xs">
          <thead>
            <tr class="bg-slate-950 text-slate-400 uppercase border-b border-slate-800">
              <th class="p-2.5 text-center w-12">ID</th>
              <th class="p-2.5">Título de la Obra</th>
              <th class="p-2.5 text-center w-24">Código</th>
              <th class="p-2.5">ID de archivo</th>
              <th class="p-2.5 text-center w-16">Acción</th>
            </tr>
          </thead>
          <tbody id="canciones-list-body">
            ${M.map((t,a)=>`
              <tr class="border-b border-slate-800/80 hover:bg-slate-800/30">
                <td class="p-2.5 text-center font-bold text-yellow-400">${t.id||a+1}</td>
                <td class="p-2.5 font-semibold text-white">${t.nombre||""}</td>
                <td class="p-2.5 text-center font-mono font-bold text-yellow-300">${t.codigo||""}</td>
                <td class="p-2.5 font-mono text-slate-400 truncate max-w-xs">${t.driveId||t.archivoDriveId||'<span class="text-amber-500">Sin ID</span>'}</td>
                <td class="p-2.5 text-center">
                  <button class="btn-eliminar-cancion text-rose-400 hover:text-rose-300 font-bold px-2 py-1 rounded hover:bg-rose-950/50 transition cursor-pointer" data-id="${t.id}">
                    🗑
                  </button>
                </td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>

    </div>
  `,e.querySelector("#btn-add-cancion").addEventListener("click",()=>{const t=e.querySelector("#add-cancion-nombre").value.trim(),a=e.querySelector("#add-cancion-codigo").value.trim(),n=e.querySelector("#add-cancion-drive").value.trim(),s=qe(n);if(!t){r.showToast("Ingresa el nombre de la obra","warning");return}const o=M.length>0?Math.max(...M.map(l=>Number(l.id)||0))+1:1;M.push({id:o,nombre:t.toUpperCase(),codigo:a.toUpperCase()||`ST${o.toString().padStart(4,"0")}`,driveId:s,archivoDriveId:s,anio:2026,activa:!0}),Te(e),r.showToast(`Obra "${t}" agregada a la lista`,"info",2e3)}),e.querySelectorAll(".btn-eliminar-cancion").forEach(t=>{t.addEventListener("click",a=>{const n=a.currentTarget.dataset.id;M=M.filter(s=>String(s.id)!==String(n)),Te(e)})}),e.querySelector("#btn-guardar-todas-canciones").addEventListener("click",async()=>{r.showLoading("Guardando lista de canciones en la base de datos...");try{await h.guardarCanciones(M),b.set({canciones:M}),r.showToast("✅ Lista de canciones guardada exitosamente en la nube","success")}catch(t){r.showToast("Error al guardar canciones: "+t.message,"error")}finally{r.hideLoading()}})}function me(e){e.innerHTML=`
    <div class="space-y-4">
      
      <!-- Sección de Carga Masiva -->
      <div class="bg-blue-950/60 border border-blue-800 p-4 rounded-xl">
        <h3 class="font-bold text-sm text-yellow-300 flex items-center gap-2">
          <span>📥</span> Carga Masiva de Alumnos (Pega desde Excel o texto)
        </h3>
        <p class="text-xs text-slate-300 mt-1">
          Pega los participantes directamente en formato: <strong>Nombre, Grado, Nivel</strong> (uno por línea o tabulado desde Excel).
        </p>
        <textarea 
          id="textarea-alumnos-masivo" 
          rows="4" 
          placeholder="Ejemplo:&#10;Valeria Sánchez, 5to, Primaria&#10;Mateo Quispe, 6to, Primaria&#10;Camila Flores, 1ro, Secundaria"
          class="w-full mt-2 bg-slate-900 border border-slate-700 rounded-lg p-2.5 text-xs text-white font-mono focus:ring-1 focus:ring-yellow-400 focus:outline-none"
        ></textarea>
        
        <div class="mt-3 flex flex-wrap justify-between items-center gap-2">
          <label class="flex items-center space-x-2 text-xs text-slate-300 cursor-pointer">
            <input type="checkbox" id="chk-reemplazar-alumnos" class="w-4 h-4 text-yellow-500 rounded bg-slate-900 border-slate-700">
            <span>Reemplazar toda la lista actual</span>
          </label>
          <div class="flex gap-2">
            <button id="btn-importar-masivo" class="bg-yellow-500 hover:bg-yellow-400 text-slate-950 font-bold px-4 py-2 rounded-xl text-xs shadow transition cursor-pointer">
              📥 Importar Alumnos
            </button>
            <button id="btn-vaciar-alumnos" class="bg-rose-800 hover:bg-rose-700 text-white font-bold px-3 py-2 rounded-xl text-xs transition cursor-pointer">
              🗑 Vaciar Lista
            </button>
          </div>
        </div>
      </div>

      <div class="flex justify-between items-center text-xs">
        <span class="text-slate-400">Total participantes registrados: <strong class="text-white">${D.length}</strong></span>
        <button id="btn-guardar-alumnos-cloud" class="bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-4 py-2 rounded-xl text-xs shadow transition cursor-pointer">
          💾 Guardar participantes en la base de datos
        </button>
      </div>

      <!-- Tabla de Participantes -->
      <div class="overflow-x-auto rounded-xl border border-slate-800 bg-slate-950/60 max-h-[42vh]">
        <table class="w-full text-left text-xs">
          <thead>
            <tr class="bg-slate-950 text-slate-400 uppercase border-b border-slate-800">
              <th class="p-2.5 text-center w-12">ID</th>
              <th class="p-2.5">Nombre Completo</th>
              <th class="p-2.5">Grado</th>
              <th class="p-2.5">Nivel</th>
              <th class="p-2.5 text-center w-16">Acción</th>
            </tr>
          </thead>
          <tbody id="alumnos-list-body">
            ${D.map((t,a)=>`
              <tr class="border-b border-slate-800/80 hover:bg-slate-800/30">
                <td class="p-2.5 text-center font-bold text-yellow-400">${t.id||a+1}</td>
                <td class="p-2.5 font-semibold text-white">${t.nombre||""}</td>
                <td class="p-2.5 text-slate-300">${t.grado||""}</td>
                <td class="p-2.5 text-slate-400">${t.nivel||""}</td>
                <td class="p-2.5 text-center">
                  <button class="btn-eliminar-alumno text-rose-400 hover:text-rose-300 font-bold px-2 py-1 rounded hover:bg-rose-950/50 transition cursor-pointer" data-id="${t.id}">
                    🗑
                  </button>
                </td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>

    </div>
  `,e.querySelector("#btn-importar-masivo").addEventListener("click",()=>{const t=e.querySelector("#textarea-alumnos-masivo").value.trim();if(!t){r.showToast("Pega al menos una línea con datos de alumnos","warning");return}const a=e.querySelector("#chk-reemplazar-alumnos").checked,n=t.split(`
`),s=[];let o=a?1:D.length>0?Math.max(...D.map(l=>Number(l.id)||0))+1:1;n.forEach(l=>{const f=l.trim();if(!f)return;const c=f.includes("	")?f.split("	"):f.split(","),x=(c[0]||"").trim(),u=(c[1]||"").trim(),m=(c[2]||"").trim();x&&s.push({id:o++,nombre:x,grado:u||"",nivel:m||"",anio:2026,activo:!0})}),a?D=s:D=[...D,...s],me(e),r.showToast(`Se procesaron ${s.length} participantes`,"success")}),e.querySelector("#btn-vaciar-alumnos").addEventListener("click",()=>{confirm("¿Deseas vaciar la lista temporal de participantes?")&&(D=[],me(e))}),e.querySelectorAll(".btn-eliminar-alumno").forEach(t=>{t.addEventListener("click",a=>{const n=a.currentTarget.dataset.id;D=D.filter(s=>String(s.id)!==String(n)),me(e)})}),e.querySelector("#btn-guardar-alumnos-cloud").addEventListener("click",async()=>{r.showLoading("Guardando participantes en la base de datos...");try{await h.guardarAlumnosLote(D,!0),b.set({alumnos:D}),H(b.get()),r.showToast("✅ Participantes guardados exitosamente en la nube","success")}catch(t){r.showToast("Error al guardar participantes: "+t.message,"error")}finally{r.hideLoading()}})}function We(e){const t=L,a=Number(t.TOTAL_RONDAS)||R.TOTAL_RONDAS,n=Array.from({length:a},(s,o)=>o+1);e.innerHTML=`
    <div class="space-y-4">
      
      <div class="bg-yellow-950/30 border border-yellow-500/40 p-4 rounded-xl">
        <h3 class="font-bold text-base text-yellow-300">Paso 1: definir las rondas</h3>
        <p class="text-xs text-slate-300 mt-1">Configura primero cuántas rondas habrá y, para cada una, cuántas audiciones, cuánto dura cada fragmento y cuántos aciertos se necesitan para clasificar.</p>
        <div class="mt-3 max-w-xs">
          <label class="block text-xs text-slate-300 mb-1" for="cfg-total-rondas">Cantidad total de rondas (1–20):</label>
          <input type="number" id="cfg-total-rondas" min="1" max="20" step="1" value="${a}" class="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-sm text-white">
        </div>
      </div>

      <!-- Datos Generales del Evento -->
      <div class="bg-blue-950/60 border border-blue-800 p-4 rounded-xl">
        <h3 class="font-bold text-sm text-yellow-300 mb-3">🏛 Datos Oficiales del Evento</h3>
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label class="block text-xs text-slate-300 mb-1">Nombre Oficial del Evento:</label>
            <input type="text" id="cfg-nombre-evento" value="${O(t.NOMBRE_EVENTO||"Certamen Audición Musical 2026")}" class="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-xs text-white">
          </div>
          <div>
            <label class="block text-xs text-slate-300 mb-1">Compositor Homenajeado:</label>
            <input type="text" id="cfg-homenajeado" value="${O(t.HOMENAJEADO||"Johann Strauss")}" class="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-xs text-white">
          </div>
          <div>
            <label class="block text-xs text-slate-300 mb-1">Año del Certamen:</label>
            <input type="number" id="cfg-anio" min="2000" max="2100" value="${Number(t.ANIO_CERTAMEN)||2026}" class="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-xs text-white">
          </div>
        </div>
      </div>

      <!-- Configuración dinámica de rondas -->
      <div class="bg-blue-950/60 border border-blue-800 p-4 rounded-xl">
        <h3 class="font-bold text-sm text-yellow-300 mb-2">⏱ Parámetros por ronda</h3>
        <p class="text-xs text-slate-400 mb-3">Configura los puntos por cada acierto y el bonus único al alcanzar el mínimo para clasificar (en la final, para ganar).</p>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
          ${n.map(s=>{const o=Ne(s,a),l=R.ROUNDS[s]||{duracion:Math.max(2,Math.round(40/Math.pow(2,s-1))),audiciones:s<=2?4:3,minimoPasar:s===a?3:2,puntosPorAcierto:1,bonusClasificar:0},f=Number(t[`DURACION_RONDA_${o}`]??t[`DURACION_RONDA_${s}`]??l.duracion),c=Number(t[`NUM_AUDICIONES_RONDA_${o}`]??t[`NUM_AUDICIONES_RONDA_${s}`]??l.audiciones),x=Number(t[`MINIMO_PASAR_RONDA_${o}`]??t[`MINIMO_PASAR_RONDA_${s}`]??l.minimoPasar),u=Number(t[`PUNTOS_POR_ACIERTO_RONDA_${o}`]??t[`PUNTOS_POR_ACIERTO_RONDA_${s}`]??l.puntosPorAcierto),m=Number(t[`BONUS_POR_CLASIFICAR_RONDA_${o}`]??t[`BONUS_POR_CLASIFICAR_RONDA_${s}`]??l.bonusClasificar);return`
              <div class="bg-slate-900/90 border border-slate-700 p-3 rounded-xl space-y-2">
                <span class="font-bold text-yellow-400 block text-center border-b border-slate-700 pb-1">
                  ${s===a?"Ronda Final":`Ronda ${s}`}
                </span>
                <div>
                  <label class="text-[10px] text-slate-400 block">Duración (seg):</label>
                  <input type="number" id="cfg-dur-${s}" min="1" max="3600" step="1" value="${f}" class="w-full bg-slate-950 border border-slate-700 rounded p-1 text-center font-bold text-white">
                </div>
                <div>
                  <label class="text-[10px] text-slate-400 block">Audiciones:</label>
                  <input type="number" id="cfg-aud-${s}" min="1" max="100" step="1" value="${c}" class="w-full bg-slate-950 border border-slate-700 rounded p-1 text-center font-bold text-white">
                </div>
                <div>
                  <label class="text-[10px] text-slate-400 block">Mínimo clasificar:</label>
                  <input type="number" id="cfg-min-${s}" min="1" max="${c}" step="1" value="${x}" class="w-full bg-slate-950 border border-slate-700 rounded p-1 text-center font-bold text-yellow-300">
                </div>
                <div>
                  <label class="text-[10px] text-slate-400 block">Puntos por acierto:</label>
                  <input type="number" id="cfg-puntos-${s}" min="0" max="10000" step="1" value="${u}" class="w-full bg-slate-950 border border-slate-700 rounded p-1 text-center font-bold text-emerald-300">
                </div>
                <div>
                  <label class="text-[10px] text-slate-400 block">Bonus al clasificar:</label>
                  <input type="number" id="cfg-bonus-${s}" min="0" max="10000" step="1" value="${m}" class="w-full bg-slate-950 border border-slate-700 rounded p-1 text-center font-bold text-emerald-300">
                </div>
              </div>
            `}).join("")}
        </div>
      </div>

      <!-- Premios -->
      <div class="bg-blue-950/60 border border-blue-800 p-4 rounded-xl">
        <h3 class="font-bold text-sm text-yellow-300 mb-2">🎁 Premios Oficiales</h3>
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div>
            <label class="block text-slate-400 mb-1">🥇 Primer Puesto:</label>
            <input type="text" id="cfg-premio-1" value="${O(t.PREMIOS_PRIMER_PUESTO||"Diploma, medalla y premio sorpresa")}" class="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-white">
          </div>
          <div>
            <label class="block text-slate-400 mb-1">🥈 Segundo Puesto:</label>
            <input type="text" id="cfg-premio-2" value="${O(t.PREMIOS_SEGUNDO_PUESTO||"Diploma, medalla y premio sorpresa")}" class="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-white">
          </div>
          <div>
            <label class="block text-slate-400 mb-1">🥉 Tercer Puesto:</label>
            <input type="text" id="cfg-premio-3" value="${O(t.PREMIOS_TERCER_PUESTO||"Diploma y medalla")}" class="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-white">
          </div>
        </div>
      </div>

      <div class="flex justify-end pt-2">
        <button id="btn-guardar-reglas-cloud" class="bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-6 py-2.5 rounded-xl shadow-lg transition flex items-center space-x-2 cursor-pointer text-xs">
          <span>💾</span>
          <span>Guardar paso 1 y continuar</span>
        </button>
      </div>

    </div>
  `,e.querySelector("#cfg-total-rondas").addEventListener("change",s=>{const o=Number(s.currentTarget.value);if(!Number.isInteger(o)||o<1||o>20){r.showToast("La cantidad de rondas debe ser un entero entre 1 y 20.","warning"),s.currentTarget.value=String(a);return}At(e,a),L.TOTAL_RONDAS=o,We(e)}),e.querySelector("#btn-guardar-reglas-cloud").addEventListener("click",async()=>{const s=Number(e.querySelector("#cfg-total-rondas").value);if(!Number.isInteger(s)||s<1||s>20){r.showToast("La cantidad de rondas debe ser un entero entre 1 y 20.","warning");return}const o={TOTAL_RONDAS:s,NOMBRE_EVENTO:e.querySelector("#cfg-nombre-evento").value.trim(),HOMENAJEADO:e.querySelector("#cfg-homenajeado").value.trim(),ANIO_CERTAMEN:Number(e.querySelector("#cfg-anio").value),PREMIOS_PRIMER_PUESTO:e.querySelector("#cfg-premio-1").value.trim(),PREMIOS_SEGUNDO_PUESTO:e.querySelector("#cfg-premio-2").value.trim(),PREMIOS_TERCER_PUESTO:e.querySelector("#cfg-premio-3").value.trim()};if(!Number.isInteger(o.ANIO_CERTAMEN)||o.ANIO_CERTAMEN<2e3||o.ANIO_CERTAMEN>2100){r.showToast("El año del certamen debe estar entre 2000 y 2100.","warning");return}for(let m=1;m<=s;m++){const $=Number(e.querySelector(`#cfg-dur-${m}`).value),d=Number(e.querySelector(`#cfg-aud-${m}`).value),i=Number(e.querySelector(`#cfg-min-${m}`).value),p=Number(e.querySelector(`#cfg-puntos-${m}`).value),v=Number(e.querySelector(`#cfg-bonus-${m}`).value);if(!Number.isInteger($)||$<1||$>3600||!Number.isInteger(d)||d<1||d>100||!Number.isInteger(i)||i<1||i>d||!Number.isInteger(p)||p<0||p>1e4||!Number.isInteger(v)||v<0||v>1e4){r.showToast(`Revisa los valores de la Ronda ${m}: duración 1–3600, audiciones 1–100, mínimo 1–audiciones y puntos/bonus 0–10000.`,"warning",5e3);return}const A=Ne(m,s);o[`DURACION_RONDA_${A}`]=$,o[`NUM_AUDICIONES_RONDA_${A}`]=d,o[`MINIMO_PASAR_RONDA_${A}`]=i,o[`PUNTOS_POR_ACIERTO_RONDA_${A}`]=p,o[`BONUS_POR_CLASIFICAR_RONDA_${A}`]=v}const l=s!==R.TOTAL_RONDAS||Object.entries(o).some(([m,$])=>/^(DURACION_RONDA_|NUM_AUDICIONES_RONDA_|MINIMO_PASAR_RONDA_)/.test(m)&&String(L[m]===void 0?"":L[m])!==String($)),f=Object.entries(o).some(([m,$])=>/^(PUNTOS_POR_ACIERTO_RONDA_|BONUS_POR_CLASIFICAR_RONDA_)/.test(m)&&String(L[m]===void 0?m.indexOf("PUNTOS_POR_ACIERTO_")===0?1:0:L[m])!==String($)),c=l||f,x=oe.length>0||ae.length>0,u=c&&x;if(!(u&&!window.confirm("Cambiar las reglas o los puntajes reiniciará las respuestas y los resultados guardados de todas las rondas. Si cambias la cantidad o los parámetros de las audiciones, también se reiniciará el sorteo. ¿Continuar?"))){r.showLoading("Actualizando parámetros en la base de datos...");try{if(await h.guardarConfigLote(o,u),L={...L,...o},R.syncFromBackend(L),l&&(z=[],pe=[]),u){ae=[],oe=[];for(let p=1;p<=R.TOTAL_RONDAS;p++)L[`RONDA_CERRADA_${p}`]=!1,R.COMPLETED_ROUNDS[p]=!1}const m=b.get(),$=Number(m.rondaActual)||1,d=u||$>s?1:$;(l||u)&&(await h.ocultarCodigoProyector().catch(()=>{}),b.set({rondaActual:d,rondaVista:d,rondaHistorial:null,rondaCerrada:!1,audicionActual:1,audicionesRonda:l?[]:m.audicionesRonda,resultados:u?[]:(m.resultados||[]).filter(p=>Number(p.ronda)===d),respuestasAudicion:[],audicionesReproducidas:{},codigoRevelado:!1,codigoReveladoRonda:null,codigoReveladoAudicion:null})),Nt();const i=document.getElementById("select-ronda");i&&(i.value=String(d)),Q(),k(b.get()),H(b.get()),r.showToast("✅ Paso 1 guardado. Continúa con canciones y luego realiza el sorteo.","success",4500)}catch(m){r.showToast("Error al actualizar configuración: "+m.message,"error")}finally{r.hideLoading()}}})}function At(e,t){for(let a=1;a<=t;a++){const n=e.querySelector(`#cfg-dur-${a}`),s=e.querySelector(`#cfg-aud-${a}`),o=e.querySelector(`#cfg-min-${a}`),l=e.querySelector(`#cfg-puntos-${a}`),f=e.querySelector(`#cfg-bonus-${a}`),c=Ne(a,t);n&&(L[`DURACION_RONDA_${c}`]=Number(n.value)),s&&(L[`NUM_AUDICIONES_RONDA_${c}`]=Number(s.value)),o&&(L[`MINIMO_PASAR_RONDA_${c}`]=Number(o.value)),l&&(L[`PUNTOS_POR_ACIERTO_RONDA_${c}`]=Number(l.value)),f&&(L[`BONUS_POR_CLASIFICAR_RONDA_${c}`]=Number(f.value))}}function Nt(){const e=document.getElementById("select-ronda");if(!e)return;const t=Number(e.value);e.innerHTML=Object.entries(R.ROUNDS).map(([a,n])=>`<option value="${a}">${O(be(a,n))}</option>`).join(""),e.value=String(t<=R.TOTAL_RONDAS?t:1)}async function Fe(){r.init(),r.showLoading("Conectando con el certamen...");try{let e=[],t=[],a=[],n=[],s=[],o=1,l=!1,f=null,c={};try{await h.ocultarCodigoProyector()}catch(u){console.error("[APP] No se pudo ocultar la información de una sesión anterior:",u),r.showToast("No se pudo limpiar la información anterior del proyector.","warning",5e3)}try{const[u,m,$,d]=await Promise.all([h.getConfig().catch(A=>(console.warn("[APP] No se pudo cargar configuración del backend:",A),{data:{}})),h.getCanciones().catch(()=>({data:[]})),h.getAlumnos().catch(()=>({data:[]})),h.getEstadoCertamen().catch(()=>({data:null}))]);c=u.data||{},R.syncFromBackend(c),e=m.data||[],t=$.data||[],d&&d.data&&(f=d.data,o=d.data.rondaActual||1,l=!!d.data.rondaCerrada),R.ROUNDS[o]||(o=1);const[i,p,v]=await Promise.all([h.getAudicionesRonda(o).catch(()=>({data:[]})),h.getResultados(o).catch(()=>({data:[]})),h.getRespuestasRonda(o).catch(A=>(console.warn("[APP] Backend aún no expone las respuestas por audición:",A),{data:[]}))]);a=i.data||[],n=p.data||[],s=v.data||[]}catch(u){console.warn("[APP] Aviso de red al conectar el servicio de datos:",u),r.showToast("Modo sin conexión o dirección del servicio de datos pendiente. Cargando vista.","warning",4e3)}b.set({canciones:e,alumnos:t,rondaActual:o,rondaVista:o,rondaHistorial:null,rondaCerrada:l,audicionActual:1,audicionesRonda:a,resultados:n,respuestasAudicion:s,audicionesReproducidas:{},vozProyectorActiva:Et(c.VOZ_PROYECTOR_ACTIVA,!0),codigoRevelado:!1,codigoReveladoRonda:null,codigoReveladoAudicion:null,isLoading:!1}),bt(),xt();const x=r.get("selectRonda");x&&(x.innerHTML=Object.entries(R.ROUNDS).map(([u,m])=>`<option value="${u}">${be(u,m)}</option>`).join(""),x.value=String(o)),Q(),k(b.get()),H(b.get()),console.log("✅ Aplicación inicializada correctamente"),r.showToast("Certamen listo para audición","success",2500)}catch(e){console.error("❌ Error al inicializar:",e),r.showToast("Error al conectar con la base de datos.","error",5e3)}finally{r.hideLoading()}}function Et(e,t){return e==null||e===""?t:e===!0||String(e).toUpperCase()==="TRUE"}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",Fe):Fe();
