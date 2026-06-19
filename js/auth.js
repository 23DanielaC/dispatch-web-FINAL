/* ═══════════════════════════════════════════
   DISPATCH · auth.js
   Autenticación y manejo de sesiones
═══════════════════════════════════════════ */

const AUTH = [
  {email:'admin@dispatch.com',     password:'admin123',     name:'Ana García',    role:'Administrador', id:1},
  {email:'bodega@dispatch.com',    password:'bodega123',    name:'Carlos Mesa',   role:'Bodeguero',     id:2},
  {email:'conductor@dispatch.com', password:'conductor123', name:'Luis Ruiz',     role:'Conductor',     id:3},
];

const Sess = {
  save : u => lso('sess',u),
  clear: ()=> localStorage.removeItem(K+'sess'),
  get d(){ return lo('sess') },
  get ok(){ return !!this.d },
};

/* ── Login ── */
function doLogin() {
  const em = document.getElementById('lE').value.trim().toLowerCase();
  const pw = document.getElementById('lP').value;
  const er = document.getElementById('lEr');
  const bt = document.getElementById('btnL');
  const tx = document.getElementById('btnT');
  const sp = document.getElementById('lSp');
  er.style.display = 'none';
  if (!em||!pw) { er.textContent='Completa todos los campos'; er.style.display='block'; return; }
  bt.disabled=true; tx.style.display='none'; sp.style.display='block';
  setTimeout(()=>{
    const allUsers = [...AUTH, ...lg('usuarios').filter(u => !AUTH.find(a=>a.email===u.email))
      .map(u => ({...u, name: u.name||u.nombre}))];
    const u = allUsers.find(x => x.email.toLowerCase()===em && x.password===pw);
    bt.disabled=false; tx.style.display='inline'; sp.style.display='none';
    if (u) { Sess.save(u); showApp(); }
    else { er.textContent='Credenciales incorrectas. Verifica tu correo y contraseña.'; er.style.display='block'; }
  }, 600);
}

/* ── Logout ── */
function doLogout() {
  Sess.clear();
  document.getElementById('sa').classList.remove('on');
  document.getElementById('sl').classList.add('on');
  document.getElementById('lE').value='';
  document.getElementById('lP').value='';
  document.getElementById('lEr').style.display='none';
  closeSidebar();
}
