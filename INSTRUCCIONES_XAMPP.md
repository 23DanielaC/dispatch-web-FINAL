# 🚛 Dispatch — Cómo abrir con XAMPP (localhost)

## ✅ Pasos para instalar

### 1. Copia la carpeta a htdocs
Copia toda la carpeta `dispatch_xampp/` dentro de:
```
C:\xampp\htdocs\dispatch\
```
Debe quedar así:
```
C:\xampp\htdocs\dispatch\
  ├── index.html           ← archivo principal (ya corregido)
  ├── css\styles.css
  ├── js\
  │   ├── storage.js
  │   ├── auth.js
  │   ├── renders.js
  │   └── app.js
  ├── dispatch_database.sql
  └── INSTRUCCIONES_XAMPP.md
```

### 2. Inicia XAMPP
- Abre el **Panel de Control de XAMPP**
- Haz clic en **Start** en **Apache**
- (Opcional) Haz clic en **Start** en **MySQL** si quieres importar la BD

### 3. Abre la web
En tu navegador ve a:
```
http://localhost/dispatch/
```

---

## 🗄️ Importar la Base de Datos (opcional, para automatización)

1. Inicia **MySQL** desde XAMPP
2. Ve a: `http://localhost/phpmyadmin/`
3. Haz clic en **Nueva** base de datos o directamente en **Importar**
4. Selecciona el archivo: `dispatch_database.sql`
5. Clic en **Continuar**

La base de datos se llamará `dispatch_db` con estas tablas:
- `usuarios` — 3 roles: Administrador, Bodeguero, Conductor
- `categorias` — catálogo de categorías
- `subcategorias` — subcategorías vinculadas
- `mercancias` — inventario con stock y precios
- `entregas` — registro de entregas
- `despachos` — seguimiento de rutas (Pendiente / En ruta / Entregado)
- `devoluciones` — retornos de mercancía

---

## 👤 Usuarios de acceso

| Rol           | Email                      | Contraseña   |
|---------------|----------------------------|--------------|
| Administrador | admin@dispatch.com         | admin123     |
| Bodeguero     | bodega@dispatch.com        | bodega123    |
| Conductor     | conductor@dispatch.com     | conductor123 |

---

> ⚠️ La app actualmente usa `localStorage` del navegador para guardar datos.
> El archivo SQL es la representación relacional para cuando conectes un backend (PHP + MySQL).
