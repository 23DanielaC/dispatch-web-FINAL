/* ═══════════════════════════════════════════
   DISPATCH · storage.js
   Manejo de datos en localStorage (simula backend)
═══════════════════════════════════════════ */

const K = 'dsp_';

// Funciones de acceso a localStorage
const lg  = k => { try { return JSON.parse(localStorage.getItem(K+k) || '[]') } catch { return [] } };
const ls  = (k,v) => localStorage.setItem(K+k, JSON.stringify(v));
const lo  = k => { try { return JSON.parse(localStorage.getItem(K+k) || 'null') } catch { return null } };
const lso = (k,v) => localStorage.setItem(K+k, JSON.stringify(v));
const nid = a => a.length ? Math.max(...a.map(x => x.id||0))+1 : 1;
const td  = () => new Date().toISOString().split('T')[0];

/* ── Seed Data (datos iniciales de demostración) ── */
function seed() {
  if (!lg('categorias').length)
    ls('categorias', [
      {id:1,nombre:'Electrónica',descripcion:'Dispositivos y componentes'},
      {id:2,nombre:'Ropa',descripcion:'Prendas de vestir'},
      {id:3,nombre:'Herramientas',descripcion:'Herramientas industriales'}
    ]);
  if (!lg('subcategorias').length)
    ls('subcategorias', [
      {id:1,nombre:'Memorias RAM',descripcion:'Módulos de memoria',cantidad:50,categoria_id:1},
      {id:2,nombre:'Camisetas',descripcion:'Algodón',cantidad:120,categoria_id:2}
    ]);
  if (!lg('mercancias').length)
    ls('mercancias', [
      {id:1,nombre:'DDR5 16GB Kingston',descripcion:'Memoria RAM',precio:320000,stock:20,fecha_ingreso:td(),subcategoria_id:1},
      {id:2,nombre:'Camiseta básica azul',descripcion:'Talla M',precio:35000,stock:50,fecha_ingreso:td(),subcategoria_id:2}
    ]);
  if (!lg('usuarios').length)
    ls('usuarios', [
      {id:1,name:'Ana García',apellidos:'García',email:'admin@dispatch.com',password:'admin123',role:'Administrador'},
      {id:2,name:'Carlos Mesa',apellidos:'Mesa',email:'bodega@dispatch.com',password:'bodega123',role:'Bodeguero'},
      {id:3,name:'Luis Ruiz',apellidos:'Ruiz',email:'conductor@dispatch.com',password:'conductor123',role:'Conductor'}
    ]);
  if (!lg('entregas').length)
    ls('entregas', [
      {id:1,id_entregador:'Luis Ruiz',numero_recibe:'Juan Pérez · 3001234567',mercancia:'DDR5 16GB x2',fecha_entrega:td(),recibido:'Sí',observaciones:null}
    ]);
  if (!lg('despachos').length)
    ls('despachos', [
      {id:1,mercancia_despachada:'DDR5 16GB Kingston x5',descripcion:'Despacho urgente',placa_carro:'ABC-123',id_conductor:'Luis Ruiz',id_encargado:'Carlos Mesa',fecha_despacho:td(),ciudad_destino:'Medellín',direccion_destino:'Calle 50 # 40-30',cliente:'Tecnología S.A.',estado:'En ruta',observaciones:'Llamar al llegar'},
      {id:2,mercancia_despachada:'Camiseta básica azul x20',descripcion:'',placa_carro:'XYZ-789',id_conductor:'Luis Ruiz',id_encargado:'Carlos Mesa',fecha_despacho:td(),ciudad_destino:'Cali',direccion_destino:'Av. 6N # 23-10',cliente:'Moda Retail',estado:'Pendiente',observaciones:''},
      {id:3,mercancia_despachada:'Kit herramientas x3',descripcion:'',placa_carro:'DEF-456',id_conductor:'',id_encargado:'Carlos Mesa',fecha_despacho:td(),ciudad_destino:'Bogotá',direccion_destino:'Cra 7 # 32-16',cliente:'Construtech',estado:'Entregado',observaciones:''}
    ]);
  if (!lg('devoluciones').length)
    ls('devoluciones', [
      {id:1,fecha_devolucion:td(),razon_devolucion:'Producto defectuoso',mercancia:'DDR5 16GB Kingston',id_usuario:3}
    ]);
}
