/* ═══════════════════════════════════════════
   DISPATCH · renders.js
   Renderizado de listas y vistas de cada módulo
═══════════════════════════════════════════ */

const ICO_CAL = `<svg viewBox="0 0 24 24"><path d="M20 3h-1V1h-2v2H7V1H5v2H4c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 18H4V8h16v13z"/></svg>`;
const ICO_ED  = `<svg viewBox="0 0 24 24"><path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a1 1 0 000-1.41l-2.34-2.34a1 1 0 00-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/></svg>`;
const ICO_DL  = `<svg viewBox="0 0 24 24"><path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/></svg>`;
const ICO_VW  = `<svg viewBox="0 0 24 24"><path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/></svg>`;

/* ── Panel ── */
function rPanel() {
  const u = Sess.d||{};
  const role = (u.role||u.rol||'').toLowerCase();
  const arr_d = lg('despachos');
  const arr_e = lg('entregas');
  const arr_m = lg('mercancias');
  const sRow = document.getElementById('statsRow');
  if(role!=='conductor'){
    sRow.innerHTML=`
      <div class="stat-c"><div class="stat-n">${arr_d.length}</div><div class="stat-l">Despachos totales</div></div>
      <div class="stat-c"><div class="stat-n">${arr_d.filter(d=>d.estado==='En ruta').length}</div><div class="stat-l">En ruta ahora</div></div>
      <div class="stat-c"><div class="stat-n">${arr_e.filter(e=>e.recibido==='No').length}</div><div class="stat-l">Entregas pendientes</div></div>
      <div class="stat-c"><div class="stat-n">${arr_m.reduce((s,m)=>s+m.stock,0)}</div><div class="stat-l">Unidades en stock</div></div>`;
  } else {
    const misDesps = arr_d.filter(d=>d.id_conductor===(u.name||u.nombre));
    sRow.innerHTML=`
      <div class="stat-c"><div class="stat-n">${misDesps.length}</div><div class="stat-l">Mis despachos</div></div>
      <div class="stat-c"><div class="stat-n">${misDesps.filter(d=>d.estado==='En ruta').length}</div><div class="stat-l">En ruta</div></div>
      <div class="stat-c"><div class="stat-n">${misDesps.filter(d=>d.estado==='Entregado').length}</div><div class="stat-l">Entregados</div></div>
      <div class="stat-c"><div class="stat-n">${misDesps.filter(d=>d.estado==='Pendiente').length}</div><div class="stat-l">Pendientes</div></div>`;
  }
  const allCards = [
    {id:'usuarios',    icon:`<path d="M16 11c1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3 1.34 3 3 3zm-8 0c1.66 0 3-1.34 3-3S9.66 5 8 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/>`,    label:'Usuarios',     sub:'Equipo',        roles:['administrador']},
    {id:'categorias',  icon:`<path d="M12 2l-5.5 9h11L12 2zm0 3.84L13.93 9h-3.87L12 5.84zM17.5 13c-2.49 0-4.5 2.01-4.5 4.5S15.01 22 17.5 22s4.5-2.01 4.5-4.5S19.99 13 17.5 13zm0 7a2.5 2.5 0 010-5 2.5 2.5 0 010 5zM3 21.5h8v-8H3v8zm2-6h4v4H5v-4z"/>`, label:'Categorías',   sub:'Catálogo',      roles:['administrador','bodeguero']},
    {id:'subcategorias',icon:`<path d="M4 6H2v14c0 1.1.9 2 2 2h14v-2H4V6zm16-4H8c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-1 9H9V9h10v2zm-4 4H9v-2h6v2zm4-8H9V5h10v2z"/>`,label:'Subcategorías',sub:'Sub-catálogo',  roles:['administrador','bodeguero']},
    {id:'mercancias',  icon:`<path d="M20 4H4v2l8 5 8-5V4zM4 13v7h16v-7l-8 5-8-5z"/>`,                                                                                                                                                                                                                                                            label:'Mercancía',    sub:'Inventario',    roles:['administrador','bodeguero']},
    {id:'entregas',    icon:`<path d="M20 8h-3V4H3c-1.1 0-2 .9-2 2v11h2c0 1.66 1.34 3 3 3s3-1.34 3-3h6c0 1.66 1.34 3 3 3s3-1.34 3-3h2v-5l-3-4zM6 18.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm11 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z"/>`,  label:'Entregas',     sub:'Envíos',        roles:['administrador','bodeguero','conductor']},
    {id:'despachos',   icon:`<path d="M18 18.5c.83 0 1.49-.67 1.49-1.5S18.83 15.5 18 15.5c-.84 0-1.5.67-1.5 1.5s.66 1.5 1.5 1.5zm1.5-9l-1.53-2H15V9h4.5zM6 18.5c.83 0 1.49-.67 1.49-1.5S6.83 15.5 6 15.5c-.84 0-1.5.67-1.5 1.5s.66 1.5 1.5 1.5zM20 8l3 4v5h-2c0 1.66-1.34 3-3 3s-3-1.34-3-3H9c0 1.66-1.34 3-3 3s-3-1.34-3-3H1V6c0-1.11.89-2 2-2h14v4h3z"/>`, label:'Despachos',    sub:'Rutas',         roles:['administrador','bodeguero','conductor']},
    {id:'devoluciones',icon:`<path d="M12 5V1L7 6l5 5V7c3.31 0 6 2.69 6 6s-2.69 6-6 6-6-2.69-6-6H4c0 4.42 3.58 8 8 8s8-3.58 8-8-3.58-8-8-8z"/>`,                                                                                                                                                                                                  label:'Devoluciones', sub:'Retornos',       roles:['administrador','bodeguero','conductor']},
    {id:'perfil',      icon:`<path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>`,                                                                                                                                                                                           label:'Mi Perfil',    sub:'Datos',         roles:['administrador','bodeguero','conductor']},
  ];
  const visible = allCards.filter(c=>c.roles.includes(role));
  document.getElementById('panelCards').innerHTML = visible.map((c,i)=>
    `<div class="dc ${i===0?'ro':'wh'} afu" style="animation-delay:${i*.04}s" onclick="gT('${c.id}')">
      <div class="di"><svg viewBox="0 0 24 24">${c.icon}</svg></div>
      <h3>${c.label}</h3><p>${c.sub}</p>
    </div>`).join('');
}

/* ── Usuarios ── */
function rU() {
  const q = (document.getElementById('srchU')?.value||'').toLowerCase();
  let a = lg('usuarios');
  if(q) a = a.filter(u=>(u.name||u.nombre||'').toLowerCase().includes(q)||(u.email||'').toLowerCase().includes(q));
  const el = document.getElementById('lu');
  if(!a.length) { el.innerHTML=emp('No hay usuarios registrados'); return; }
  const rc = r=> r==='Administrador'?'ba2':r==='Conductor'?'bc':'bb';
  el.innerHTML = a.map((u,i)=>`
    <div class="ic afu" style="animation-delay:${i*.04}s">
      <div class="rw" style="gap:12px;align-items:flex-start">
        <div class="uav">${(u.name||u.nombre||'?')[0].toUpperCase()}</div>
        <div style="flex:1;min-width:0">
          <div class="iti">${esc(u.name||u.nombre)}</div>
          <p class="isb">${esc(u.email)}</p>
          <span class="bdg ${rc(u.role||u.rol)}" style="display:inline-block;margin-top:5px">${esc(u.role||u.rol)}</span>
        </div>
        <div class="bact">
          <button class="bi ed" onclick='oM("u",${jstr(u)})'>${ICO_ED}</button>
          <button class="bi dl" onclick='delC("usuarios",${u.id},"¿Eliminar a <b>${esc(u.name||u.nombre)}</b>?")'>${ICO_DL}</button>
        </div>
      </div>
    </div>`).join('');
}

/* ── Categorías ── */
function rC() {
  const a=lg('categorias'), el=document.getElementById('lc');
  if(!a.length){el.innerHTML=emp('No hay categorías registradas');return;}
  el.innerHTML=a.map((c,i)=>`
    <div class="ic afu" style="animation-delay:${i*.04}s">
      <div class="rw"><span class="iti">${esc(c.nombre)}</span>
        <div class="bact">
          <button class="bi ed" onclick='oM("c",${jstr(c)})'>${ICO_ED}</button>
          <button class="bi dl" onclick='delC("categorias",${c.id},"¿Eliminar la categoría <b>${esc(c.nombre)}</b>?")'>${ICO_DL}</button>
        </div>
      </div>
      ${c.descripcion?`<p class="isb">${esc(c.descripcion)}</p>`:''}
    </div>`).join('');
}

/* ── Subcategorías ── */
function rSC() {
  const a=lg('subcategorias'), cats=lg('categorias'), el=document.getElementById('lsc');
  if(!a.length){el.innerHTML=emp('No hay subcategorías registradas');return;}
  el.innerHTML=a.map((s,i)=>{
    const ct=cats.find(c=>c.id===s.categoria_id);
    return`<div class="ic afu" style="animation-delay:${i*.04}s">
      <div class="rw"><span class="iti">${esc(s.nombre)}</span><span class="bdg ba2">${ct?esc(ct.nombre):'—'}</span>
        <div class="bact">
          <button class="bi ed" onclick='oM("sc",${jstr(s)})'>${ICO_ED}</button>
          <button class="bi dl" onclick='delC("subcategorias",${s.id},"¿Eliminar <b>${esc(s.nombre)}</b>?")'>${ICO_DL}</button>
        </div>
      </div>
      <div class="ift"><span class="isb">${s.descripcion?esc(s.descripcion):'Sin descripción'}</span><span class="bdg bk">Stock: ${s.cantidad}</span></div>
    </div>`;}).join('');
}

/* ── Mercancía ── */
function rM() {
  const q=(document.getElementById('srchM')?.value||'').toLowerCase();
  let a=lg('mercancias'); if(q) a=a.filter(m=>m.nombre.toLowerCase().includes(q));
  const subs=lg('subcategorias'), el=document.getElementById('lm');
  if(!a.length){el.innerHTML=emp('No hay mercancía registrada');return;}
  el.innerHTML=a.map((m,i)=>{
    const sb=subs.find(s=>s.id===m.subcategoria_id);
    return`<div class="ic afu" style="animation-delay:${i*.04}s">
      <div class="rw">
        <div style="flex:1;min-width:0">
          <span class="iti">${esc(m.nombre)}</span>
          <p class="isb">${sb?esc(sb.nombre):'—'} · Stock: <strong>${m.stock}</strong> · <strong>$${Number(m.precio).toLocaleString('es-CO')}</strong></p>
        </div>
        <span class="bdg ${m.stock>0?'bs':'bn'}" style="flex-shrink:0">${m.stock>0?'En stock':'Sin stock'}</span>
        <div class="bact">
          <button class="bi ed" onclick='oM("m",${jstr(m)})'>${ICO_ED}</button>
          <button class="bi dl" onclick='delC("mercancias",${m.id},"¿Eliminar <b>${esc(m.nombre)}</b>?")'>${ICO_DL}</button>
        </div>
      </div>
      <div class="ift"><span class="idt">${ICO_CAL}${esc(m.fecha_ingreso)}</span></div>
    </div>`;}).join('');
}

/* ── Entregas ── */
function rE() {
  const f=document.getElementById('fltE')?.value||'';
  let a=lg('entregas'); if(f) a=a.filter(e=>e.recibido===f);
  const el=document.getElementById('le');
  if(!a.length){el.innerHTML=emp('No hay entregas registradas');return;}
  el.innerHTML=a.map((e,i)=>`
    <div class="ic afu" style="animation-delay:${i*.04}s">
      <div class="rw">
        <div style="flex:1;min-width:0"><span class="iti">${esc(e.mercancia)}</span>
          <p class="isb">${e.id_entregador?'Entregador: '+esc(e.id_entregador)+' · ':''} Recibe: ${esc(e.numero_recibe||'—')}</p>
        </div>
        <span class="bdg ${e.recibido==='Sí'?'bs':'bn'}">${esc(e.recibido)}</span>
        <div class="bact">
          <button class="bi ed" onclick='oM("e",${jstr(e)})'>${ICO_ED}</button>
          <button class="bi dl" onclick='delC("entregas",${e.id},"¿Eliminar entrega de <b>${esc(e.mercancia)}</b>?")'>${ICO_DL}</button>
        </div>
      </div>
      ${e.observaciones?`<p class="isb" style="font-style:italic;margin-top:4px">${esc(e.observaciones)}</p>`:''}
      <div class="ift"><span class="idt">${ICO_CAL}${esc(e.fecha_entrega)}</span></div>
    </div>`).join('');
}

/* ── Despachos ── */
function rD() {
  const q = (document.getElementById('srchD')?.value||'').toLowerCase();
  let a = lg('despachos');
  if(_despFiltro) a = a.filter(d=>d.estado===_despFiltro);
  if(q) a = a.filter(d=>
    (d.mercancia_despachada||'').toLowerCase().includes(q) ||
    (d.placa_carro||'').toLowerCase().includes(q) ||
    (d.cliente||'').toLowerCase().includes(q) ||
    (d.ciudad_destino||'').toLowerCase().includes(q)
  );
  const el = document.getElementById('ld');
  const all = lg('despachos');
  document.getElementById('cntAll').textContent  = all.length;
  document.getElementById('cntPend').textContent = all.filter(d=>d.estado==='Pendiente').length;
  document.getElementById('cntRuta').textContent = all.filter(d=>d.estado==='En ruta').length;
  document.getElementById('cntEntr').textContent = all.filter(d=>d.estado==='Entregado').length;
  document.getElementById('cntCan').textContent  = all.filter(d=>d.estado==='Cancelado').length;

  if(!a.length){
    el.innerHTML=`<div class="emp"><div class="emp-icon">🚛</div><p>${_despFiltro?'No hay despachos con estado "'+_despFiltro+'"':'No hay despachos registrados'}</p></div>`;
    return;
  }

  const estadoBdg = {'Pendiente':'ba2','En ruta':'bc','Entregado':'bs','Cancelado':'bn'};
  const estadoClase = {'Pendiente':'','En ruta':'estado-en-ruta','Entregado':'estado-entregado','Cancelado':'estado-cancelado'};

  const u = Sess.d||{};
  const role = (u.role||u.rol||'').toLowerCase();
  const canEdit = role !== 'conductor';

  el.innerHTML = a.map((d,i)=>`
    <div class="ic despacho ${estadoClase[d.estado]||''} afu" style="animation-delay:${i*.04}s">
      <div class="rw">
        <div style="flex:1;min-width:0">
          <span class="iti">${esc(d.mercancia_despachada)}</span>
          ${d.cliente?`<p class="isb" style="margin-top:2px">Cliente: <strong>${esc(d.cliente)}</strong></p>`:''}
        </div>
        <span class="bdg ${estadoBdg[d.estado]||'ba2'}">${esc(d.estado||'Pendiente')}</span>
        <div class="bact">
          <button class="bi vw" onclick='verDesp(${d.id})' title="Ver detalle">${ICO_VW}</button>
          ${canEdit?`<button class="bi ed" onclick='oM("d",${jstr(d)})' title="Editar">${ICO_ED}</button>`:''}
          ${canEdit?`<button class="bi dl" onclick='delC("despachos",${d.id},"¿Eliminar despacho de <b>${esc(d.mercancia_despachada)}</b>?")' title="Eliminar">${ICO_DL}</button>`:''}
        </div>
      </div>
      <div class="desp-meta">
        <span class="desp-chip"><svg viewBox="0 0 24 24"><path d="M18 18.5c.83 0 1.49-.67 1.49-1.5S18.83 15.5 18 15.5c-.84 0-1.5.67-1.5 1.5s.66 1.5 1.5 1.5zM20 8l3 4v5h-2c0 1.66-1.34 3-3 3s-3-1.34-3-3H9c0 1.66-1.34 3-3 3s-3-1.34-3-3H1V6c0-1.11.89-2 2-2h14v4h3z"/></svg><strong>${esc(d.placa_carro)}</strong></span>
        ${d.id_conductor?`<span class="desp-chip"><svg viewBox="0 0 24 24"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>${esc(d.id_conductor)}</span>`:''}
        ${d.ciudad_destino?`<span class="desp-chip"><svg viewBox="0 0 24 24"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>${esc(d.ciudad_destino)}</span>`:''}
        <span class="desp-chip">${ICO_CAL}${esc(d.fecha_despacho)}</span>
      </div>
      ${role==='conductor'?`
      <div style="margin-top:10px;display:flex;align-items:center;gap:8px;flex-wrap:wrap">
        <span style="font-size:12px;color:var(--th)">Cambiar estado:</span>
        ${['Pendiente','En ruta','Entregado'].map(st=>
          `<button onclick="cambiarEstadoDesp(${d.id},'${st}')" style="padding:4px 10px;border-radius:20px;border:1.5px solid;font-size:11px;font-weight:700;cursor:pointer;font-family:'Lato',sans-serif;background:${d.estado===st?'var(--rd)':'transparent'};color:${d.estado===st?'#fff':'var(--rd)'};border-color:var(--rm)">${st}</button>`
        ).join('')}
      </div>`:''}
    </div>`).join('');
}

/* ── Ver despacho en modal ── */
function verDesp(id) {
  const d = lg('despachos').find(x=>x.id===id);
  if(!d) return;
  const estadoBdg={'Pendiente':'ba2','En ruta':'bc','Entregado':'bs','Cancelado':'bn'};
  document.getElementById('mviewContent').innerHTML=`
    <button class="mo-close" onclick="cM('mview')"><svg viewBox="0 0 24 24"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/></svg></button>
    <h3 class="pf" style="padding-right:32px">Despacho #${d.id}</h3>
    <span class="bdg ${estadoBdg[d.estado]||'ba2'}" style="font-size:13px;padding:5px 14px;border-radius:20px;display:inline-block;margin-bottom:16px">${esc(d.estado)}</span>
    <div class="ms-title">📦 Mercancía</div>
    <p style="font-size:14px;color:var(--td);font-weight:700">${esc(d.mercancia_despachada)}</p>
    ${d.descripcion?`<p style="font-size:12.5px;color:var(--th);margin-top:4px">${esc(d.descripcion)}</p>`:''}
    <div class="ms-title">🚛 Transporte</div>
    <div class="pfr">
      <div class="pff"><label>PLACA</label><p>${esc(d.placa_carro)}</p></div>
      <div class="pff"><label>CONDUCTOR</label><p>${esc(d.id_conductor||'—')}</p></div>
      <div class="pff"><label>ENCARGADO</label><p>${esc(d.id_encargado||'—')}</p></div>
      <div class="pff"><label>FECHA</label><p>${esc(d.fecha_despacho)}</p></div>
    </div>
    <div class="ms-title">📍 Destino</div>
    <div class="pfr">
      <div class="pff"><label>CIUDAD</label><p>${esc(d.ciudad_destino||'—')}</p></div>
      <div class="pff"><label>DIRECCIÓN</label><p>${esc(d.direccion_destino||'—')}</p></div>
      <div class="pff" style="grid-column:1/-1"><label>CLIENTE</label><p>${esc(d.cliente||'—')}</p></div>
    </div>
    ${d.observaciones?`<div class="ms-title">📝 Observaciones</div><p style="font-size:13px;color:var(--th);line-height:1.6">${esc(d.observaciones)}</p>`:''}
    <div style="margin-top:20px;display:flex;gap:8px">
      <button class="bo" onclick="cM('mview')" style="flex:1">Cerrar</button>
      <button class="bp" onclick="cM('mview');oM('d',${jstr(d)})" style="flex:1;height:44px;font-size:13px">Editar</button>
    </div>`;
  document.getElementById('mview').classList.add('on');
}

/* ── Devoluciones ── */
function rDV() {
  const a=lg('devoluciones'), el=document.getElementById('ldv');
  if(!a.length){el.innerHTML=emp('No hay devoluciones registradas');return;}
  el.innerHTML=a.map((d,i)=>`
    <div class="ic afu" style="animation-delay:${i*.04}s">
      <div class="rw">
        <div style="flex:1;min-width:0"><span class="iti">${esc(d.mercancia)}</span>
          <p class="isb" style="margin-top:3px">${esc(d.razon_devolucion)}</p>
        </div>
        <div class="bact">
          <button class="bi ed" onclick='oM("dv",${jstr(d)})'>${ICO_ED}</button>
          <button class="bi dl" onclick='delC("devoluciones",${d.id},"¿Eliminar devolución de <b>${esc(d.mercancia)}</b>?")'>${ICO_DL}</button>
        </div>
      </div>
      <div class="ift"><span class="idt">${ICO_CAL}${esc(d.fecha_devolucion)}</span></div>
    </div>`).join('');
}

/* ── Perfil ── */
function rPerfil() {
  const p=lo('pfdata');
  const u=Sess.d||{};
  const n=(u.name||u.nombre||'');
  document.getElementById('pfNom').textContent = p ? ((p.nombres||n)+' '+(p.apellidos||'')) : n;
  const sf=(id,val)=>{const e=document.getElementById(id);if(e){e.textContent=val||'Sin datos';e.className=val?'':'ef'}};
  if(p){sf('pfd',p.direccion);sf('pft',p.telefono);sf('pfe',p.eps);sf('pff2',p.fondo_pensiones);sf('pfl',p.referencias_laborales);sf('pfp',p.referencias_personales);}
}
