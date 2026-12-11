const C=window.CURSO,$=s=>document.querySelector(s),app=$('#app');
$('#fuentes').textContent=C.fuentes;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
function nav(cur){$('#nav').innerHTML=C.uds.map(u=>`<a href="#/${u.id}" class="${cur===u.id?'on':''}">UD${u.n}</a>`).join('')+`<a href="#/examen" class="${cur==='examen'?'on':''}">Examen</a><a href="#/documentos" class="${cur==='documentos'?'on':''}">Documentos</a><a href="#/plan-diabetes" class="${cur==='plan-diabetes'?'on':''}">Plan andaluz</a>`}
function home(){nav('');
 const best=JSON.parse(localStorage.getItem('best')||'{}');
 app.innerHTML=`<a class="card" href="https://notebook.google.com/notebook/4e8e5e5b-f90d-4510-bbf5-45d76d250ee0" target="_blank" rel="noopener noreferrer" style="display:block;margin-bottom:22px;border-color:var(--or);border-width:2px;background:#f28c2826"><span class="tag">CUADERNO DESTACADO</span><h3>📓 EPA diabetes · cuaderno de estudio</h3><p class="sub">Abre el cuaderno de NotebookLM con los materiales sobre diabetes (se abre en una pestaña nueva).</p><span class="btn" style="margin-top:8px">Abrir cuaderno →</span></a><h1>${esc(C.titulo)}</h1><p class="sub">${esc(C.sub)}</p>
 <div class="grid"><a class="card" href="#/plan-diabetes"><span class="tag">RECURSOS DE CONSULTA</span><h3>Plan Andaluz de Diabetes 2026–2030</h3><p class="sub">Plan vigente, antecedentes y revisión de enfermería en Atención Primaria.</p></a>${C.uds.map(u=>`<a class="card" href="#/${u.id}"><div class="ic">${u.icon}</div><span class="tag">UNIDAD ${u.n}</span><h3>${esc(u.t)}</h3><p class="sub">Resumen · mapa · juegos · test${best[u.id]!=null?` · mejor: ${best[u.id]}%`:''}</p></a>`).join('')}
 <a class="card" href="#/examen"><div class="ic">📝</div><span class="tag">REPASO</span><h3>Examen global</h3><p class="sub">Preguntas de todas las unidades, en orden aleatorio.</p></a><a class="card" href="#/documentos"><div class="ic">📚</div><span class="tag">MATERIAL</span><h3>Documentos del curso</h3><p class="sub">Abre las guías y artículos originales (Drive).</p></a></div>`}
function mapSVG(m){const n=m.ramas.length,W=900,H=520,cx=W/2,cy=H/2;let s=`<svg class="map" viewBox="0 0 ${W} ${H}" role="img" aria-label="Mapa conceptual: ${esc(m.centro)}">`;
 const pos=m.ramas.map((r,i)=>{const a=-Math.PI/2+i*2*Math.PI/n;return[cx+Math.cos(a)*300,cy+Math.sin(a)*185]});
 pos.forEach(p=>s+=`<line x1="${cx}" y1="${cy}" x2="${p[0]}" y2="${p[1]}" stroke="#f28c28" stroke-width="2" stroke-dasharray="6 5"/>`);
 s+=`<ellipse cx="${cx}" cy="${cy}" rx="120" ry="54" fill="#f28c28"/><foreignObject x="${cx-110}" y="${cy-44}" width="220" height="88"><div xmlns="http://www.w3.org/1999/xhtml" style="height:88px;display:flex;align-items:center;justify-content:center;text-align:center;font:800 17px system-ui;color:#111">${esc(m.centro)}</div></foreignObject>`;
 m.ramas.forEach((r,i)=>{const[x,y]=pos[i];s+=`<rect x="${x-110}" y="${y-38}" width="220" height="76" rx="14" fill="#16306a" stroke="#fff" stroke-opacity=".25"/><foreignObject x="${x-106}" y="${y-36}" width="212" height="72"><div xmlns="http://www.w3.org/1999/xhtml" style="height:72px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;color:#eef3ff;font:13px/1.25 system-ui"><b style="color:#f28c28;font-size:14px">${esc(r[0])}</b>${esc(r[1])}</div></foreignObject>`});
 return s+'</svg>'}
function quiz(host,qs,key,title){let i=0,ok=0;const Q=shuffle(qs).map(q=>{const idx=shuffle(q.o.map((t,k)=>k));return{q:q.q,o:idx.map(k=>q.o[k]),c:idx.indexOf(q.c)}});
 function show(){if(i>=Q.length){const p=Math.round(ok*100/Q.length);if(key){const b=JSON.parse(localStorage.getItem('best')||'{}');if(b[key]==null||p>b[key])b[key]=p;localStorage.setItem('best',JSON.stringify(b))}
  host.innerHTML=`<p class="score">${ok} / ${Q.length} (${p}%)</p><p>${p>=80?'¡Muy bien!':p>=50?'Vas bien, repasa los fallos.':'Repasa el resumen y vuelve a intentarlo.'}</p><button class="btn" id="rs">Repetir</button>`;host.querySelector('#rs').onclick=()=>quiz(host,qs,key,title);return}
  const q=Q[i];host.innerHTML=`<div class="bar"><i style="width:${i*100/Q.length}%"></i></div><p class="sub">${title||'Test'} · pregunta ${i+1} de ${Q.length}</p><h3>${esc(q.q)}</h3>${q.o.map((t,k)=>`<button class="opt" data-k="${k}">${esc(t)}</button>`).join('')}<p id="fb"></p>`;
  host.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{const k=+b.dataset.k;host.querySelectorAll('.opt').forEach(x=>{x.disabled=true;if(+x.dataset.k===q.c)x.classList.add('ok')});if(k===q.c)ok++;else b.classList.add('ko');host.querySelector('#fb').innerHTML=`<button class="btn" id="nxq">${i+1<Q.length?'Siguiente':'Ver resultado'}</button>`;host.querySelector('#nxq').onclick=()=>{i++;show()}})}
 show()}
function cards(host,fc){let i=0,order=shuffle(fc);function show(){const c=order[i%order.length];host.innerHTML=`<p class="sub">Tarjeta ${i%order.length+1} de ${order.length}. Toca para girar.</p><div class="fc" id="fcard"><div class="in"><div class="f">${esc(c[0])}</div><div class="b">${esc(c[1])}</div></div></div><div class="row" style="justify-content:center"><button class="btn sec" id="pv">←</button><button class="btn" id="nx">Siguiente →</button></div>`;host.querySelector('#fcard').onclick=e=>e.currentTarget.classList.toggle('flip');host.querySelector('#nx').onclick=()=>{i++;show()};host.querySelector('#pv').onclick=()=>{i=i-1<0?order.length-1:i-1;show()}}show()}
function vfGame(host,vf){host.innerHTML=shuffle(vf).map((v,k)=>`<div class="vf"><p>${esc(v[0])}</p><div class="row"><button class="btn sec" data-k="${k}" data-a="1">Verdadero</button><button class="btn sec" data-k="${k}" data-a="0">Falso</button><span class="res"></span></div></div>`).join('');
 const L=shuffle(vf);host.innerHTML=L.map((v,k)=>`<div class="vf" data-v="${v[1]?1:0}"><p>${esc(v[0])}</p><div class="row"><button class="btn sec" data-a="1">Verdadero</button><button class="btn sec" data-a="0">Falso</button><b class="res"></b></div></div>`).join('');
 host.querySelectorAll('.vf').forEach(d=>d.querySelectorAll('button').forEach(b=>b.onclick=()=>{const r=d.querySelector('.res'),good=b.dataset.a===d.dataset.v;r.textContent=good?'✅ Correcto':'❌ Era '+(d.dataset.v==='1'?'verdadero':'falso');r.style.color=good?'var(--ok)':'var(--ko)'}))}
function unit(id){const u=C.uds.find(x=>x.id===id);if(!u)return home();nav(id);
 app.innerHTML=`<p class="sub">Unidad ${u.n}</p><h1>${u.icon} ${esc(u.t)}</h1>
 <div class="tabs">${['Resumen','Mapa','Vídeo','Tarjetas','V/F','Test'].map((t,k)=>`<button data-p="${k}" class="${k?'':'on'}">${t}</button>`).join('')}</div>
 <section class="panel on"><ul class="sum">${u.resumen.map(r=>`<li>${esc(r)}</li>`).join('')}</ul><h3>📄 Documentos de esta unidad</h3><ul class="sum">${(C.docs||[]).filter(d=>d.u==='UD'+u.n).map(d=>`<li><a href="${esc(d.url)}" target="_blank" rel="noopener noreferrer">${esc(d.t)}</a></li>`).join('')}</ul></section>
 <section class="panel">${mapSVG(u.mapa)}</section>
 <section class="panel">${u.video?(Array.isArray(u.video)?`<video class="vid" controls preload="auto" id="vd" poster=""></video><p class="sub" id="vdm">Cargando vídeo…</p>`:`<video class="vid" controls preload="metadata" src="${esc(u.video)}"></video>`):`<div class="ph">Vídeo de la unidad en preparación</div>`}</section>
 <section class="panel" id="p3"></section><section class="panel" id="p4"></section><section class="panel" id="p5"></section>
 <div class="row" style="margin-top:24px">${(()=>{const k=C.uds.indexOf(u);return(k>0?`<a class="btn sec" href="#/${C.uds[k-1].id}">← UD${C.uds[k-1].n}</a>`:'')+(k<C.uds.length-1?`<a class="btn" href="#/${C.uds[k+1].id}">UD${C.uds[k+1].n} →</a>`:'<a class="btn" href="#/examen">Examen global →</a>')})()}</div>`;
 if(Array.isArray(u.video)){const v=$('#vd');Promise.all(u.video.map(p=>fetch(p).then(r=>r.arrayBuffer()))).then(b=>{v.src=URL.createObjectURL(new Blob(b,{type:'video/mp4'}));$('#vdm').remove()}).catch(()=>{$('#vdm').textContent='No se pudo cargar el vídeo.'})}
 cards($('#p3'),u.fc);vfGame($('#p4'),u.vf);quiz($('#p5'),u.test,u.id,'Test UD'+u.n);
 const P=app.querySelectorAll('.panel');app.querySelectorAll('.tabs button').forEach(b=>b.onclick=()=>{app.querySelectorAll('.tabs button').forEach(x=>x.classList.remove('on'));b.classList.add('on');P.forEach((p,k)=>p.classList.toggle('on',k===+b.dataset.p))})}
function exam(){nav('examen');const all=C.uds.flatMap(u=>u.test);app.innerHTML=`<h1>📝 Examen global</h1><p class="sub">${all.length} preguntas de todas las unidades.</p><div id="q"></div>`;quiz($('#q'),all,'examen','Examen')}
function docsPage(){nav('documentos');const g=(k,t)=>`<h3>${t}</h3><ul class="sum">${(C.docs||[]).filter(d=>k(d.u)).map(d=>`<li><a href="${esc(d.url)}" target="_blank" rel="noopener noreferrer">${esc(d.t)}</a></li>`).join('')}</ul>`;app.innerHTML=`<h1>📚 Documentos del curso</h1><p class="sub">Material original de terceros (EASP, SEMERGEN, ADA). Las unidades se abren por el campus de la EASP (requiere acceso); el resto son enlaces oficiales.</p>${g(u=>/^UD/.test(u),'Unidades didácticas')}${g(u=>u==='ADA','Guías ADA 2026 y SEMERGEN')}`}
function planDiabetes(){nav('plan-diabetes');app.innerHTML=`
 <p class="tag">RECURSOS DE CONSULTA</p><h1>Plan Andaluz de Diabetes</h1>
 <p class="sub">Material de apoyo formativo. No sustituye los protocolos ni los circuitos asistenciales del SAS.</p>
 <h2>III Plan Integral de Diabetes de Andalucía · 2026–2030</h2>
 <ul class="sum">
  <li><a href="https://www.juntadeandalucia.es/organismos/presidenciasanidadyemergencias/consejeria/transparencia/planificacion-evaluacion-estadistica/planes/detalle/679528.html">Ficha oficial del plan vigente</a></li>
  <li><a href="https://www.juntadeandalucia.es/sites/default/files/inline-files/2026/11/PIDMA_v5%20maquetado.pdf">Texto íntegro del III Plan (PDF)</a></li>
  <li><a href="https://www.juntadeandalucia.es/sites/default/files/inline-files/2026/11/Orden%20aprobaci%C3%B3n%20%288%29.pdf">Orden de aprobación (PDF)</a></li>
 </ul>
 <section class="card" id="video-pidma" aria-labelledby="video-pidma-titulo">
   <h2 id="video-pidma-titulo" style="margin-top:0">Vídeo · El Plan Andaluz de Diabetes en 10 minutos</h2>
   <p class="sub">Resumen formativo no oficial (9 min 48 s). No es una pieza emitida por la Junta de Andalucía. <a href="https://www.juntadeandalucia.es/organismos/presidenciasanidadyemergencias/consejeria/transparencia/planificacion-evaluacion-estadistica/planes/detalle/679528.html">Consulta el plan vigente</a>.</p>
   <video class="vid" style="width:100%;aspect-ratio:16/9;background:#091731" controls playsinline preload="metadata" poster="pidma-2026-portada.jpg" aria-label="Resumen formativo del III Plan Andaluz de Diabetes"><source src="pidma-2026-video.mp4" type="video/mp4"></video>
   <p><a href="pidma-2026-video.mp4">Abrir el vídeo MP4</a></p>
 </section>
<style>
.pidma-slide{display:block;width:100%;border:0;padding:0;background:transparent;cursor:pointer;border-radius:8px;color:inherit}.pidma-slide:focus-visible,.pidma-viewer:focus-visible{outline:2px solid #ffa523;outline-offset:3px}.pidma-viewer:fullscreen,.pidma-viewer.pidma-expanded{display:grid;grid-template-rows:auto minmax(0,1fr) auto;gap:6px;width:100%;height:100%;max-width:none!important;margin:0!important;padding:10px;box-sizing:border-box;background:#091731;color:#fff}.pidma-viewer.pidma-expanded{position:fixed;inset:0;z-index:10000;height:100dvh}.pidma-lock{overflow:hidden}.pidma-viewer:fullscreen .pidma-slide,.pidma-viewer.pidma-expanded .pidma-slide{display:grid;place-items:center;grid-row:2;min-height:0}.pidma-viewer:fullscreen img,.pidma-viewer.pidma-expanded img{height:100%!important;width:100%!important;min-height:0;object-fit:contain}.pidma-viewer:fullscreen .row,.pidma-viewer.pidma-expanded .row{grid-row:3;justify-content:center}.pidma-viewer:fullscreen [role=status],.pidma-viewer.pidma-expanded [role=status]{grid-row:1;max-height:25vh;overflow:auto;margin:0}.pidma-viewer:not(:fullscreen):not(.pidma-expanded) .pidma-slide:hover{filter:brightness(1.05)}

.pidma-mobile-hint{display:none}.pidma-hidden-exit{position:absolute!important;width:1px!important;height:1px!important;overflow:hidden!important;clip-path:inset(50%);white-space:nowrap}
@media (any-pointer:coarse),(max-width:700px){
.pidma-mobile-hint{display:block}.pidma-viewer:fullscreen,.pidma-viewer.pidma-expanded{display:grid;grid-template:1fr / 1fr;gap:0;padding:0;background:#000;touch-action:none}.pidma-viewer.pidma-expanded{width:100vw!important;height:100dvh}.pidma-viewer:fullscreen .pidma-slide,.pidma-viewer.pidma-expanded .pidma-slide{grid-area:1/1;width:min(100%,calc(100dvh * var(--pidma-ratio)));max-height:100%;aspect-ratio:var(--pidma-ratio);height:auto;place-self:center;border-radius:0;min-width:0;-webkit-tap-highlight-color:transparent}.pidma-viewer:fullscreen img,.pidma-viewer.pidma-expanded img{border-radius:0!important}.pidma-viewer:fullscreen .row,.pidma-viewer.pidma-expanded .row{display:none}.pidma-viewer:fullscreen [role=status],.pidma-viewer.pidma-expanded [role=status]{position:absolute;left:max(8px,env(safe-area-inset-left));right:max(8px,env(safe-area-inset-right));bottom:max(8px,env(safe-area-inset-bottom));padding:.7rem;background:#091731f5;color:#fff;border:1px solid #8598b6;border-radius:8px;max-height:42dvh;z-index:1;pointer-events:none;opacity:0}.pidma-viewer.pidma-show-note [role=status]:not([hidden]){opacity:1}.pidma-viewer:fullscreen .pidma-hidden-exit:focus-visible,.pidma-viewer.pidma-expanded .pidma-hidden-exit:focus-visible{clip-path:none;width:auto!important;height:auto!important;z-index:2;inset:8px auto auto 8px}.pidma-viewer:not(:fullscreen):not(.pidma-expanded) .pidma-hidden-exit{display:none}
}
@media (any-pointer:fine) and (min-width:701px){.pidma-hidden-exit{display:none}}
</style>
 <section class="card" aria-labelledby="pidma-presentacion-larga" style="margin-top:20px">
 <h2 id="pidma-presentacion-larga" style="margin-top:0">Presentación completa · 30 diapositivas</h2>
 <p class="sub">Material formativo no oficial generado en NotebookLM. No sustituye los protocolos del SAS ni la valoración clínica individual. Las aclaraciones del visor acompañan al original allí donde hacen falta.</p>
 <p class="sub pidma-mobile-hint">A pantalla completa: toca la imagen para avanzar, desliza hacia abajo para salir o hacia arriba para ver la aclaración. También puedes tocar un margen negro para salir.</p>
 <div id="pidma-30-visor" class="pidma-viewer" tabindex="0" aria-label="Visor de 30 diapositivas. Flecha derecha para avanzar, izquierda para retroceder." style="max-width:900px">
 <p id="pidma-30-note" class="sub" role="status" hidden></p>
 <button type="button" class="btn pidma-hidden-exit">Salir de pantalla completa</button>
 <button type="button" class="pidma-slide" aria-label="Avanzar diapositiva">
 <img id="pidma-30-img" src="pidma-30/01.jpg" width="1217" height="685" loading="lazy" alt="Portada: III Plan Integral de Diabetes de Andalucía 2026–2030" style="display:block;width:100%;height:auto;border-radius:8px">
 </button>
 <div class="row" style="margin-top:10px"><button class="btn sec" id="pidma-30-prev" disabled>Anterior</button><span class="sub" id="pidma-30-count" aria-live="polite">Diapositiva 1 de 30</span><button class="btn sec" id="pidma-30-next">Siguiente</button><button type="button" class="btn sec" id="pidma-30-full" aria-pressed="false">Pantalla completa</button></div>
 </div>
 </section>
 <section class="card" aria-labelledby="pidma-presentacion-breve" style="margin-top:20px">
 <h2 id="pidma-presentacion-breve" style="margin-top:0">Presentación breve · 13 diapositivas</h2>
 <p class="sub">Versión de consulta del PowerPoint original. Material formativo no oficial.</p>
 <p class="sub pidma-mobile-hint">A pantalla completa: toca la imagen para avanzar, desliza hacia abajo para salir o hacia arriba para ver la aclaración. También puedes tocar un margen negro para salir.</p>
 <div id="pidma-13-visor" class="pidma-viewer" tabindex="0" aria-label="Visor de 13 diapositivas. Flecha derecha para avanzar, izquierda para retroceder." style="max-width:900px;margin-bottom:14px">
 <p id="pidma-13-note" class="sub" role="status" hidden></p>
 <button type="button" class="btn pidma-hidden-exit">Salir de pantalla completa</button>
 <button type="button" class="pidma-slide" aria-label="Avanzar diapositiva">
 <img id="pidma-13-img" src="pidma-13/01.jpg" width="1024" height="576" loading="lazy" alt="Portada: III Plan Integral de Diabetes de Andalucía 2026–2030" style="display:block;width:100%;height:auto;border-radius:8px">
 </button>
 <div class="row" style="margin-top:10px"><button class="btn sec" id="pidma-13-prev" disabled>Anterior</button><span class="sub" id="pidma-13-count" aria-live="polite">Diapositiva 1 de 13</span><button class="btn sec" id="pidma-13-next">Siguiente</button><button type="button" class="btn sec" id="pidma-13-full" aria-pressed="false">Pantalla completa</button></div>

 </div>
 <div class="row"><a class="btn" href="pidma-presentacion-13-consulta.pdf">Abrir presentación (PDF)</a><a class="btn sec" href="pidma-presentacion-13.pptx" download>Descargar PowerPoint original</a></div>
 </section>
 <h2>Revisión rápida · 2024–2026</h2>
 <div class="card"><h3>Actuación enfermera en diabetes en Atención Primaria</h3>
 <p class="sub">Publicada el 11 de diciembre de 2026. Síntesis de ocho referencias sobre autocuidado, seguimiento y complicaciones, con foco en adultos con diabetes tipo 2. No es una revisión sistemática.</p>
 <a class="btn" href="1-diabetes-enfermeria-revision-2024-2026.pdf">Abrir revisión rápida (PDF)</a></div>
 <h2>Revisión de alcance · cinco años</h2>
 <div class="card"><h3>III PIDMA 2026–2030: evidencia de los últimos cinco años</h3>
 <p class="sub">Del 11 de diciembre de 2021 al 11 de diciembre de 2026. Incluye 38 referencias en APA 7, una matriz de aplicación en Atención Primaria y el registro reproducible de las búsquedas. No es una revisión exhaustiva.</p>
 <div class="row"><a class="btn" href="2-revision-pidma-cinco-anos.html">Leer el informe</a><a class="btn sec" href="1-revision-pidma-cinco-anos.pdf">Abrir informe (PDF)</a></div></div>
 <h2>Antecedentes</h2><p class="sub">Ediciones anteriores, separadas del plan vigente.</p>
 <ul class="sum">
  <li><a href="https://www.juntadeandalucia.es/export/drupaljda/salud_5af065335c108_pidma3.pdf">Actualización de 2016 (PDF)</a></li>
  <li><a href="https://www.juntadeandalucia.es/export/drupaljda/salud_5af065335c151_pidma3_informe_ejecutivo.pdf">Informe ejecutivo de 2016 (PDF)</a></li>
  <li><a href="https://www.juntadeandalucia.es/organismos/presidenciasanidadyemergencias/areas/sanidad/planificacion/planes-integrales/paginas/pidma-2009-2013.html">Archivo oficial del II Plan (2009–2013)</a></li>
 </ul>`;
 const completeSlides=['Portada','Alcance y carácter programático','Evolución de los planes','Población destinataria y equidad','Carga de la diabetes','Diagnóstico estratégico','Tres líneas y diez programas','Línea I','Promoción de hábitos saludables','Prevención y riesgo de DM2','Diagnóstico precoz','Línea II','Educación terapéutica individual','Educación terapéutica grupal','Continuidad entre atención primaria y hospitalaria','Cribado de retinopatía','Pie diabético','Cribado renal','Tecnología y monitorización','Infancia y transición','Diabetes y gestación','Seguridad en situaciones complejas','Investigación e innovación','Formación y acreditación','Pacientes y cuidadores','Calendario y gobernanza','Seguimiento y evaluación','Cuadro de mando','Aplicación formativa en atención primaria','Fuentes y aviso formativo'];
 const completeNotes={3:'La integración entre atención primaria y hospitalaria es una línea de trabajo del nuevo plan; esta presentación no acredita que la red esté ya plenamente integrada.',5:'El dato de 668.188 diagnósticos es de 2015. El plan también recoge para 2024 844.524 personas de todas las edades (9,57 %). La estimación de diabetes tipo 1 usa un indicador indirecto. Las cifras no tienen el mismo año, población ni método (pp. 34 y 43 del plan).',11:'Aclaración: la UE autorizó teplizumab el 8 de enero de 2026 para retrasar el estadio 3 de la diabetes tipo 1 a partir de los 8 años, con diagnóstico en estadio 2. La autorización europea, la financiación en España y la disponibilidad local son cuestiones distintas. Un cribado positivo no equivale a una indicación.',16:'El plan informa de un descenso histórico aproximado del 70 % en afiliación a la ONCE debida a retinopatía y en frecuencia de retinopatía entre sus miembros desde el inicio del programa. No es una estimación causal ni un resultado del plan 2026–2030 (plan, p. 69).',20:'La medida 6.1.6 incluye una comisión y una consulta conjunta de transición, con recaptación proactiva. El plan la describe como medida prevista, no acredita que ya se aplique en todos los centros.',21:'El acceso a sistemas automatizados se recoge como medida del plan para gestantes con DM1 o en programación activa de embarazo. La diapositiva no acredita su disponibilidad en todos los centros ni sustituye la valoración clínica.',26:'Corrección: el plan fue aprobado por Orden firmada el 13/11/2026. El Acuerdo del Consejo de Gobierno del 18/11/2026 tomó conocimiento de la aprobación.',28:'Los umbrales de HbA1c del cuadro de mando son indicadores de evaluación del plan, no metas aplicables a todos los pacientes.',29:'Estos datos históricos describen asociaciones; no prueban por sí solos que el cribado o el uso de sensores causaran los cambios, ni son resultados del plan 2026–2030.'};
 function viewer(id,slides,notes){
  let pos=0;const prev=$('#pidma-'+id+'-prev'),next=$('#pidma-'+id+'-next'),image=$('#pidma-'+id+'-img'),count=$('#pidma-'+id+'-count'),note=$('#pidma-'+id+'-note');
  function move(n){box.classList.remove('pidma-show-note');pos=Math.max(0,Math.min(slides.length-1,n));image.src='pidma-'+id+'/'+String(pos+1).padStart(2,'0')+'.jpg';image.alt=slides[pos];count.textContent='Diapositiva '+(pos+1)+' de '+slides.length;prev.disabled=pos===0;next.disabled=pos===slides.length-1;note.textContent=notes[pos+1]||'';note.hidden=!note.textContent;}
  const box=$('#pidma-'+id+'-visor'), full=$('#pidma-'+id+'-full'),slide=image.closest('button');
  const cleanMobile=matchMedia('(any-pointer:coarse),(max-width:700px)');let sw=null,noClickUntil=0;
  box.style.setProperty('--pidma-ratio',Number(image.getAttribute('width'))/Number(image.getAttribute('height')));
  box.querySelector('.pidma-hidden-exit').onclick=exit;
  box.addEventListener('click',e=>{if(active()&&cleanMobile.matches&&e.target===box&&performance.now()>=noClickUntil)exit();});
  box.addEventListener('touchstart',e=>{if(active()&&cleanMobile.matches&&e.touches.length===1){const t=e.touches[0];sw=[t.clientX,t.clientY];}else sw=null;},{passive:true});
  box.addEventListener('touchend',e=>{if(!sw)return;const [x,y]=sw;sw=null;const t=e.changedTouches[0],dy=t.clientY-y,dx=t.clientX-x;if(Math.abs(dy)<45||Math.abs(dy)<Math.abs(dx))return;noClickUntil=performance.now()+450;if(e.cancelable)e.preventDefault();if(dy>0)exit();else if(!note.hidden)box.classList.toggle('pidma-show-note');},{passive:false});
  box.addEventListener('touchcancel',()=>{sw=null;},{passive:true});
  function active(){return document.fullscreenElement===box||box.classList.contains('pidma-expanded');}
  function sync(){const on=active();if(!on)box.classList.remove('pidma-show-note');full.textContent=on?'Salir de pantalla completa':'Pantalla completa';full.setAttribute('aria-pressed',String(on));document.body.classList.toggle('pidma-lock',!!document.querySelector('.pidma-expanded'));}
  function exit(){if(document.fullscreenElement===box){document.exitFullscreen().catch(()=>sync());}else{box.classList.remove('pidma-expanded');sync();full.focus({preventScroll:true});}}
  box.addEventListener('fullscreenchange',sync);
  full.onclick=async()=>{if(active()){exit();return;}try{if(!box.requestFullscreen)throw Error();await box.requestFullscreen();}catch{box.classList.add('pidma-expanded');}sync();box.focus({preventScroll:true});};
  function nextSlide(){if(pos<slides.length-1)move(pos+1);}
  slide.onclick=()=>{if(performance.now()>=noClickUntil)nextSlide();};
  box.addEventListener('keydown',e=>{if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;if(e.key.toLowerCase()==='n'&&active()&&cleanMobile.matches&&!note.hidden){box.classList.toggle('pidma-show-note');}else if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();move(pos+(e.key==='ArrowRight'?1:-1));}else if(e.key==='Escape'&&box.classList.contains('pidma-expanded')){e.preventDefault();exit();}});
  prev.onclick=()=>move(pos-1);next.onclick=nextSlide;
 }
 const briefSlides=['Portada','Antecedentes','Alcance y destinatarios','Tres líneas y diez programas','Prevención y diagnóstico','Educación terapéutica','Coordinación de cuidados','Cribado de complicaciones','Tecnología y complejidad','Desarrollo profesional','Indicadores del plan','Contexto y acciones previstas','Fuentes y aviso formativo'];
 const briefNotes={4:'La línea III agrupa la formación y el desarrollo profesional, la investigación y la innovación (programas 8–10). El seguimiento, la evaluación y el cuadro de mando tienen un apartado propio en el plan oficial (pp. 119–121).',8:'Fuente: III PIDMA 2026–2030, p. 112 (medidas 4.2.3 a 4.2.6 y 4.3.3) y p. 120 (tabla 7, indicadores). El plan prevé estas medidas; la diapositiva no acredita que estén implantadas. La sigla oficial es PDPRD.',11:'El título de la diapositiva sitúa el cuadro de mando en la línea III. En el plan oficial pertenece al apartado independiente «Seguimiento y evaluación» (pp. 119–121). Los valores de HbA1c que se muestran son indicadores de evaluación del plan, no objetivos terapéuticos individuales.'};
 viewer(30,completeSlides,completeNotes);
 viewer(13,briefSlides,briefNotes);
}
function route(){document.body.classList.remove('pidma-lock');const h=location.hash.replace(/^#\/?/,'');window.scrollTo(0,0);if(!h)home();else if(h==='examen')exam();else if(h==='documentos')docsPage();else if(h==='plan-diabetes')planDiabetes();else unit(h)}
addEventListener('hashchange',route);route();
