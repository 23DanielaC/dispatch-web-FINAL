/* ═══════════════════════════════════════════
   DISPATCH · app.js
   Lógica principal: routing, sidebar, modales, saves
═══════════════════════════════════════════ */

/* ── Toast ── */
function tst(msg, t='ok') {
  const e = document.getElementById('tst');
  const icons = {ok:'✓', er:'✗', nf:'ℹ', wa:'⚠'};
  e.innerHTML = `<span>${icons[t]||'•'}</span> ${msg}`;
  e.className = `tst sh ${t}`;
  setTimeout(()=> e.classList.remove('sh'), 3200);
}

/* ── Show App (control por rol) ── */
function showApp() {
  const u = Sess.d;
  const role = (u.role||u.rol||'').toLowerCase().replace('é','e').replace('ó','o');
  const rolClass = role === 'administrador' ? 'rol-admin'
                 : role === 'bodeguero'     ? 'rol-bodeguero'
                 : 'rol-conductor';
  document.querySelectorAll('.ni[class*="rol-"],.nl[class*="rol-"]').forEach(el=>{
    const hasRole = el.classList.contains(rolClass);
    el.style.display = hasRole ? '' : 'none';
  });
  document.getElementById('nip').style.display = '';
  document.querySelectorAll('.ni:not([class*="rol-"])').forEach(el=> el.style.display='');
  document.getElementById('btnNuevoDesp').style.display =
    (role === 'conductor') ? 'none' : '';

  document.getElementById('sl').classList.remove('on');
  document.getElementById('sa').classList.add('on');
  document.getElementById('pgG').textContent = 'Hola, '+(u.name||u.nombre||'usuario')+' 👋';
  document.getElementById('pgR').textContent = 'Panel · '+(u.role||u.rol||'');
  document.getElementById('pgBadge').textContent = u.role||u.rol||'';
  document.getElementById('sbn').textContent = u.name||u.nombre||'';
  document.getElementById('sbe').textContent = u.email||'';
  document.getElementById('sbrol').textContent = u.role||u.rol||'';
  document.getElementById('pfAv').textContent = (u.name||u.nombre||'?')[0].toUpperCase();
  document.getElementById('pfEm').textContent = u.email||'';
  document.getElementById('pfRol').textContent = u.role||u.rol||'';
  rPerfil();
  gT('panel');
  updateDespBadge();
}

/* ── Routing ── */
const navMap = {panel:'nip',usuarios:'niu',categorias:'nic',subcategorias:'nisc',mercancias:'nim',entregas:'nie',despachos:'nid',devoluciones:'nidv',perfil:'nipf'};
function gT(pg) {
  document.querySelectorAll('.pg').forEach(p=> p.style.display='none');
  document.querySelectorAll('.ni').forEach(n=> n.classList.remove('on'));
  const p = document.getElementById('pg-'+pg); if(p) p.style.display='block';
  const n = document.getElementById(navMap[pg]); if(n) n.classList.add('on');
  const renders = {usuarios:rU,categorias:rC,subcategorias:rSC,mercancias:rM,entregas:rE,despachos:rD,devoluciones:rDV,perfil:rPerfil,panel:rPanel};
  if(renders[pg]) renders[pg]();
  closeSidebar();
}

/* ── Sidebar Mobile ── */
function toggleSidebar() {
  document.getElementById('sidebar').classList.toggle('open');
  document.getElementById('sbOverlay').classList.toggle('open');
}
function closeSidebar() {
  document.getElementById('sidebar').classList.remove('open');
  document.getElementById('sbOverlay').classList.remove('open');
}

/* ── Modal ── */
let _ed = null;
function oM(mod, item) {
  _ed = {mod, item};
  if(fills[mod]) fills[mod](item);
  const el = document.getElementById('m'+mod);
  if(el) { const er=el.querySelector('.merr'); if(er) er.style.display='none'; el.classList.add('on'); }
}
function cM(id) { document.getElementById(id).classList.remove('on'); }
document.querySelectorAll('.mbk').forEach(b=> b.addEventListener('click', e=>{ if(e.target===b) b.classList.remove('on'); }));

/* ── Fills (poblar formularios de edición) ── */
const fills = {
  u(x) {
    document.getElementById('mtu').textContent = x ? 'Editar usuario' : 'Nuevo usuario';
    document.getElementById('un').value  = x?.name||x?.nombre||'';
    document.getElementById('ua').value  = x?.apellidos||'';
    document.getElementById('ue').value  = x?.email||'';
    document.getElementById('up').value  = '';
    document.getElementById('up').placeholder = x ? 'Dejar vacío para no cambiar' : 'Contraseña';
    document.getElementById('ur').value  = x?.role||x?.rol||'Bodeguero';
    document.getElementById('uph').textContent = x ? '(opcional)' : '*';
  },
  c(x) {
    document.getElementById('mtc').textContent = x ? 'Editar categoría' : 'Nueva categoría';
    document.getElementById('cn').value = x?.nombre||'';
    document.getElementById('cd').value = x?.descripcion||'';
  },
  sc(x) {
    document.getElementById('mtsc').textContent = x ? 'Editar subcategoría' : 'Nueva subcategoría';
    document.getElementById('scn').value = x?.nombre||'';
    document.getElementById('scd').value = x?.descripcion||'';
    document.getElementById('scc').value = x?.cantidad||0;
    const s = document.getElementById('scat');
    s.innerHTML = lg('categorias').map(c=>`<option value="${c.id}"${x?.categoria_id==c.id?' selected':''}>${esc(c.nombre)}</option>`).join('')||'<option>Sin categorías</option>';
  },
  m(x) {
    document.getElementById('mtm').textContent = x ? 'Editar mercancía' : 'Nueva mercancía';
    document.getElementById('mn').value  = x?.nombre||'';
    document.getElementById('md').value  = x?.descripcion||'';
    document.getElementById('mpr').value = x?.precio||'';
    document.getElementById('mst').value = x?.stock||'';
    document.getElementById('mf').value  = x?.fecha_ingreso||td();
    const s = document.getElementById('msc2');
    s.innerHTML = '<option value="">Sin subcategoría</option>' +
      lg('subcategorias').map(c=>`<option value="${c.id}"${x?.subcategoria_id==c.id?' selected':''}>${esc(c.nombre)}</option>`).join('');
  },
  e(x) {
    document.getElementById('mte').textContent = x ? 'Editar entrega' : 'Nueva entrega';
    document.getElementById('eent').value = x?.id_entregador||'';
    document.getElementById('er').value   = x?.numero_recibe||'';
    document.getElementById('em2').value  = x?.mercancia||'';
    document.getElementById('ef').value   = x?.fecha_entrega||td();
    document.getElementById('erec').value = x?.recibido||'No';
    document.getElementById('eob').value  = x?.observaciones||'';
  },
  d(x) {
    document.getElementById('mtd').textContent = x ? 'Editar despacho' : 'Nuevo despacho';
    document.getElementById('dm').value      = x?.mercancia_despachada||'';
    document.getElementById('ddesc').value   = x?.descripcion||'';
    document.getElementById('dp').value      = x?.placa_carro||'';
    document.getElementById('df').value      = x?.fecha_despacho||td();
    document.getElementById('dciudad').value = x?.ciudad_destino||'';
    document.getElementById('ddir').value    = x?.direccion_destino||'';
    document.getElementById('dcliente').value= x?.cliente||'';
    document.getElementById('dest').value    = x?.estado||'Pendiente';
    document.getElementById('dobs').value    = x?.observaciones||'';
    const conductores = lg('usuarios').filter(u=>(u.role||u.rol)==='Conductor');
    const bodegueros  = lg('usuarios').filter(u=>(u.role||u.rol)==='Bodeguero'||(u.role||u.rol)==='Administrador');
    const sCond = document.getElementById('dco');
    sCond.innerHTML = '<option value="">— Ninguno —</option>' +
      conductores.map(u=>`<option value="${esc(u.name||u.nombre)}"${(x?.id_conductor)===(u.name||u.nombre)?' selected':''}>${esc(u.name||u.nombre)}</option>`).join('');
    if (x?.id_conductor) sCond.value = x.id_conductor;
    const sEnc = document.getElementById('den');
    sEnc.innerHTML = '<option value="">— Ninguno —</option>' +
      bodegueros.map(u=>`<option value="${esc(u.name||u.nombre)}"${(x?.id_encargado)===(u.name||u.nombre)?' selected':''}>${esc(u.name||u.nombre)}</option>`).join('');
    if (x?.id_encargado) sEnc.value = x.id_encargado;
  },
  dv(x) {
    document.getElementById('mtdv').textContent = x ? 'Editar devolución' : 'Nueva devolución';
    document.getElementById('dvf').value = x?.fecha_devolucion||td();
    document.getElementById('dvr').value = x?.razon_devolucion||'';
    document.getElementById('dvm').value = x?.mercancia||'';
  },
  pf(x) {
    const p = lo('pfdata')||{};
    document.getElementById('pfn').value  = p.nombres||'';
    document.getElementById('pfa').value  = p.apellidos||'';
    document.getElementById('pfdi').value = p.direccion||'';
    document.getElementById('pfti').value = p.telefono||'';
    document.getElementById('pfei').value = p.eps||'';
    document.getElementById('pffi').value = p.fondo_pensiones||'';
    document.getElementById('pfli').value = p.referencias_laborales||'';
    document.getElementById('pfpi').value = p.referencias_personales||'';
  },
};

/* ── Saves (guardar formularios) ── */
function sv(mod) {
  const saves = {
    u() {
      const n=v('un'), a=v('ua'), em=v('ue'), pw=v('up'), ro=document.getElementById('ur').value, x=_ed.item;
      if(!n||!em) { sE('eu','Nombre y email son obligatorios'); return; }
      if(!x&&!pw) { sE('eu','La contraseña es obligatoria para nuevos usuarios'); return; }
      const arr = lg('usuarios');
      if(x) {
        const i = arr.findIndex(a2=>a2.id===x.id);
        arr[i] = {...arr[i], name:n, nombre:n, apellidos:a, email:em, role:ro, rol:ro, ...(pw?{password:pw}:{})};
        tst('Usuario actualizado ✓');
      } else {
        if(arr.find(u2=>u2.email===em)) { sE('eu','Ya existe un usuario con ese email'); return; }
        arr.push({id:nid(arr), name:n, nombre:n, apellidos:a, email:em, password:pw, role:ro, rol:ro});
        tst('Usuario creado ✓');
      }
      ls('usuarios',arr); cM('mu'); rU();
    },
    c() {
      const n=v('cn'), d=v('cd'), x=_ed.item;
      if(!n) { sE('ec','El nombre es obligatorio'); return; }
      const arr=lg('categorias');
      if(x) { const i=arr.findIndex(a=>a.id===x.id); arr[i]={...arr[i],nombre:n,descripcion:d}; tst('Categoría actualizada ✓'); }
      else { arr.push({id:nid(arr),nombre:n,descripcion:d}); tst('Categoría creada ✓'); }
      ls('categorias',arr); cM('mc'); rC();
    },
    sc() {
      const n=v('scn'), d=v('scd'), ca=parseInt(document.getElementById('scc').value)||0, ci=parseInt(document.getElementById('scat').value)||0, x=_ed.item;
      if(!n) { sE('esc','El nombre es obligatorio'); return; }
      const arr=lg('subcategorias');
      if(x) { const i=arr.findIndex(a=>a.id===x.id); arr[i]={...arr[i],nombre:n,descripcion:d,cantidad:ca,categoria_id:ci}; tst('Subcategoría actualizada ✓'); }
      else { arr.push({id:nid(arr),nombre:n,descripcion:d,cantidad:ca,categoria_id:ci}); tst('Subcategoría creada ✓'); }
      ls('subcategorias',arr); cM('msc'); rSC();
    },
    m() {
      const n=v('mn'), d=v('md'), pr=parseFloat(document.getElementById('mpr').value)||0, st=parseInt(document.getElementById('mst').value)||0, f=v('mf'), si=parseInt(document.getElementById('msc2').value)||0, x=_ed.item;
      if(!n||!f) { sE('em','Nombre y fecha son obligatorios'); return; }
      const arr=lg('mercancias');
      if(x) { const i=arr.findIndex(a=>a.id===x.id); arr[i]={...arr[i],nombre:n,descripcion:d,precio:pr,stock:st,fecha_ingreso:f,subcategoria_id:si}; tst('Mercancía actualizada ✓'); }
      else { arr.push({id:nid(arr),nombre:n,descripcion:d,precio:pr,stock:st,fecha_ingreso:f,subcategoria_id:si}); tst('Mercancía creada ✓'); }
      ls('mercancias',arr); cM('mm'); rM();
    },
    e() {
      const me=v('em2'), f=v('ef'), x=_ed.item;
      if(!me||!f) { sE('ee2','Mercancía y fecha son obligatorias'); return; }
      const obj = {
        id_entregador: v('eent'), numero_recibe: v('er'), mercancia: me,
        fecha_entrega: f, recibido: document.getElementById('erec').value,
        observaciones: v('eob')||null
      };
      const arr=lg('entregas');
      if(x) { const i=arr.findIndex(a=>a.id===x.id); arr[i]={...arr[i],...obj}; tst('Entrega actualizada ✓'); }
      else { arr.push({id:nid(arr),...obj}); tst('Entrega creada ✓'); }
      ls('entregas',arr); cM('me'); rE();
    },
    d() {
      const me=v('dm'), f=v('df'), pl=v('dp').toUpperCase(), x=_ed.item;
      if(!me) { sE('ed','La mercancía es obligatoria'); return; }
      if(!f)  { sE('ed','La fecha es obligatoria'); return; }
      if(!pl) { sE('ed','La placa del vehículo es obligatoria'); return; }
      const obj = {
        mercancia_despachada : me,
        descripcion          : v('ddesc'),
        placa_carro          : pl,
        id_conductor         : document.getElementById('dco').value,
        id_encargado         : document.getElementById('den').value,
        fecha_despacho       : f,
        ciudad_destino       : v('dciudad'),
        direccion_destino    : v('ddir'),
        cliente              : v('dcliente'),
        estado               : document.getElementById('dest').value,
        observaciones        : v('dobs'),
      };
      const arr=lg('despachos');
      if(x) { const i=arr.findIndex(a=>a.id===x.id); arr[i]={...arr[i],...obj}; tst('Despacho actualizado ✓'); }
      else  { arr.push({id:nid(arr),...obj}); tst('Despacho creado ✓ 🚛'); }
      ls('despachos',arr); cM('md'); rD(); updateDespBadge();
    },
    dv() {
      const f=v('dvf'), r=v('dvr'), me=v('dvm'), x=_ed.item;
      if(!f||!r||!me) { sE('edv','Todos los campos son obligatorios'); return; }
      const obj={fecha_devolucion:f, razon_devolucion:r, mercancia:me};
      const arr=lg('devoluciones');
      if(x) { const i=arr.findIndex(a=>a.id===x.id); arr[i]={...arr[i],...obj}; tst('Devolución actualizada ✓'); }
      else  { arr.push({id:nid(arr),...obj}); tst('Devolución creada ✓'); }
      ls('devoluciones',arr); cM('mdv'); rDV();
    },
    pf() {
      const n=v('pfn'),a=v('pfa'),di=v('pfdi'),t=v('pfti'),e=v('pfei'),f=v('pffi'),la=v('pfli'),pe=v('pfpi');
      if(!n||!a||!di||!t||!e||!f) { sE('epf','Los campos * son obligatorios'); return; }
      lso('pfdata',{nombres:n,apellidos:a,direccion:di,telefono:t,eps:e,fondo_pensiones:f,referencias_laborales:la||null,referencias_personales:pe||null});
      document.getElementById('pfNom').textContent = n+' '+a;
      tst('Perfil guardado ✓'); cM('mpf'); rPerfil();
    },
  };
  if(saves[mod]) saves[mod]();
}

/* ── Delete Confirm ── */
const TITLES  = {usuarios:'Eliminar usuario',categorias:'Eliminar categoría',subcategorias:'Eliminar subcategoría',mercancias:'Eliminar mercancía',entregas:'Eliminar entrega',despachos:'Eliminar despacho',devoluciones:'Eliminar devolución'};
const RENDERS = {usuarios:rU,categorias:rC,subcategorias:rSC,mercancias:rM,entregas:rE,despachos:rD,devoluciones:rDV};
function delC(mod, id, msg) {
  document.getElementById('ctit').textContent = TITLES[mod]||'Eliminar';
  document.getElementById('cmsg').innerHTML   = msg;
  document.getElementById('cok').onclick = ()=>{
    ls(mod, lg(mod).filter(x=>x.id!==id));
    tst('Eliminado ✓','nf');
    cM('mconf');
    if(RENDERS[mod]) RENDERS[mod]();
    if(mod==='despachos') updateDespBadge();
  };
  document.getElementById('mconf').classList.add('on');
}

/* ── Despachos: filtro de tabs ── */
let _despFiltro = '';
function filtrarDesp(estado) {
  _despFiltro = estado;
  document.querySelectorAll('.desp-tab').forEach(t=> t.classList.remove('on'));
  const map = {'':'all','Pendiente':'pendiente','En ruta':'en-ruta','Entregado':'entregado','Cancelado':'cancelado'};
  document.querySelectorAll('.desp-tab.'+map[estado]).forEach(t=> t.classList.add('on'));
  rD();
}

function updateDespBadge() {
  const arr=lg('despachos');
  const pending=arr.filter(d=>d.estado==='Pendiente'||d.estado==='En ruta').length;
  const nb=document.getElementById('nbDesp');
  if(pending>0){nb.textContent=pending;nb.style.display='';}else{nb.style.display='none';}
}

function cambiarEstadoDesp(id, nuevoEstado) {
  const arr=lg('despachos');
  const i=arr.findIndex(a=>a.id===id);
  if(i>-1){arr[i].estado=nuevoEstado;ls('despachos',arr);}
  tst(`Estado → ${nuevoEstado}`, 'ok');
  rD(); updateDespBadge();
}

/* ── Utilidades ── */
const v  = id => document.getElementById(id)?.value.trim()||'';
function sE(id,msg){const e=document.getElementById(id);if(e){e.textContent=msg;e.style.display='block';}}
function esc(s){return String(s||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
function jstr(o){return JSON.stringify(o).replace(/"/g,'&quot;');}
function emp(msg){return`<div class="emp"><svg viewBox="0 0 24 24"><path d="M20 6h-2.18c.07-.44.18-.88.18-1.34C18 2.1 15.9 0 13.34 0c-1.3 0-2.43.5-3.34 1.32C9.09.5 7.96 0 6.66 0 4.1 0 2 2.1 2 4.66c0 .46.11.9.18 1.34H0v14h20V6z"/></svg><p>${msg}</p></div>`;}
