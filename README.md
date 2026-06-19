# 🚛 Dispatch — Gestión Logística

Aplicación web de gestión logística con 3 roles de usuario: Administrador, Bodeguero y Conductor.

## 📁 Estructura del proyecto

```
dispatch/
├── frontend/
│   └── index.html       ← Archivo principal (abrir este con Live Server)
├── css/
│   └── styles.css       ← Todos los estilos
├── js/
│   ├── storage.js       ← Capa de datos (localStorage + seed)
│   ├── auth.js          ← Login / Logout / Sesiones
│   ├── renders.js       ← Renderizado de listas y módulos
│   └── app.js           ← Lógica principal: routing, modales, saves
└── README.md
```

## 🚀 Cómo abrir con Visual Studio Code + Live Server

1. Abre la carpeta `dispatch/` en VS Code
2. Instala la extensión **Live Server** (ritwickdey.LiveServer) si no la tienes
3. Click derecho sobre `frontend/index.html` → **"Open with Live Server"**
4. Se abrirá en `http://127.0.0.1:5500/frontend/index.html`

## 👤 Usuarios de demostración

| Rol           | Email                      | Contraseña     |
|---------------|----------------------------|----------------|
| Administrador | admin@dispatch.com         | admin123       |
| Bodeguero     | bodega@dispatch.com        | bodega123      |
| Conductor     | conductor@dispatch.com     | conductor123   |

## 🧩 Módulos disponibles

- **Panel** — Estadísticas y accesos rápidos (todos los roles)
- **Usuarios** — CRUD de usuarios (solo Administrador)
- **Categorías / Subcategorías** — Catálogo (Admin + Bodeguero)
- **Mercancía** — Inventario con stock y precios (Admin + Bodeguero)
- **Entregas** — Registro de entregas con estado recibido/pendiente
- **Despachos** — Seguimiento de rutas con filtros por estado
- **Devoluciones** — Registro de retornos de mercancía
- **Perfil** — Datos personales editables

## 💾 Almacenamiento

Todos los datos se guardan en `localStorage` del navegador.
No se requiere base de datos ni servidor backend.

## 📐 Descripción de archivos JS

| Archivo       | Responsabilidad                                              |
|---------------|--------------------------------------------------------------|
| `storage.js`  | Funciones `lg/ls/lo/lso`, `nid`, `td`, función `seed()`     |
| `auth.js`     | Array `AUTH`, objeto `Sess`, funciones `doLogin/doLogout`    |
| `renders.js`  | Funciones `rPanel, rU, rC, rSC, rM, rE, rD, rDV, rPerfil`  |
| `app.js`      | Routing `gT`, modales `oM/cM`, fills, saves `sv`, utils     |
