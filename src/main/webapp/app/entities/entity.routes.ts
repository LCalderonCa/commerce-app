import { Routes } from '@angular/router';

const routes: Routes = [
  {
    path: 'user-management',
    title: 'userManagement.home.title',
    loadChildren: () => import('./admin/user-management/user-management.routes'),
  },
  {
    path: 'authority',
    title: 'commerceApp.adminAuthority.home.title',
    loadChildren: () => import('./admin/authority/authority.routes'),
  },
  {
    path: 'ubigeo',
    title: 'commerceApp.ubigeo.home.title',
    loadChildren: () => import('./ubigeo/ubigeo.routes'),
  },
  {
    path: 'persona',
    title: 'commerceApp.persona.home.title',
    loadChildren: () => import('./persona/persona.routes'),
  },
  {
    path: 'documento-identidad',
    title: 'commerceApp.documentoIdentidad.home.title',
    loadChildren: () => import('./documento-identidad/documento-identidad.routes'),
  },
  {
    path: 'medio-contacto',
    title: 'commerceApp.medioContacto.home.title',
    loadChildren: () => import('./medio-contacto/medio-contacto.routes'),
  },
  {
    path: 'cliente',
    title: 'commerceApp.cliente.home.title',
    loadChildren: () => import('./cliente/cliente.routes'),
  },
  {
    path: 'empleado',
    title: 'commerceApp.empleado.home.title',
    loadChildren: () => import('./empleado/empleado.routes'),
  },
  {
    path: 'direccion',
    title: 'commerceApp.direccion.home.title',
    loadChildren: () => import('./direccion/direccion.routes'),
  },
  {
    path: 'dato-facturacion',
    title: 'commerceApp.datoFacturacion.home.title',
    loadChildren: () => import('./dato-facturacion/dato-facturacion.routes'),
  },
  {
    path: 'categoria',
    title: 'commerceApp.categoria.home.title',
    loadChildren: () => import('./categoria/categoria.routes'),
  },
  {
    path: 'marca',
    title: 'commerceApp.marca.home.title',
    loadChildren: () => import('./marca/marca.routes'),
  },
  {
    path: 'producto',
    title: 'commerceApp.producto.home.title',
    loadChildren: () => import('./producto/producto.routes'),
  },
  {
    path: 'producto-imagen',
    title: 'commerceApp.productoImagen.home.title',
    loadChildren: () => import('./producto-imagen/producto-imagen.routes'),
  },
  {
    path: 'tienda',
    title: 'commerceApp.tienda.home.title',
    loadChildren: () => import('./tienda/tienda.routes'),
  },
  {
    path: 'inventario',
    title: 'commerceApp.inventario.home.title',
    loadChildren: () => import('./inventario/inventario.routes'),
  },
  {
    path: 'carrito',
    title: 'commerceApp.carrito.home.title',
    loadChildren: () => import('./carrito/carrito.routes'),
  },
  {
    path: 'carrito-item',
    title: 'commerceApp.carritoItem.home.title',
    loadChildren: () => import('./carrito-item/carrito-item.routes'),
  },
  {
    path: 'cupon',
    title: 'commerceApp.cupon.home.title',
    loadChildren: () => import('./cupon/cupon.routes'),
  },
  {
    path: 'pedido',
    title: 'commerceApp.pedido.home.title',
    loadChildren: () => import('./pedido/pedido.routes'),
  },
  {
    path: 'pedido-detalle',
    title: 'commerceApp.pedidoDetalle.home.title',
    loadChildren: () => import('./pedido-detalle/pedido-detalle.routes'),
  },
  {
    path: 'pedido-estado-historial',
    title: 'commerceApp.pedidoEstadoHistorial.home.title',
    loadChildren: () => import('./pedido-estado-historial/pedido-estado-historial.routes'),
  },
  {
    path: 'pago',
    title: 'commerceApp.pago.home.title',
    loadChildren: () => import('./pago/pago.routes'),
  },
  {
    path: 'envio',
    title: 'commerceApp.envio.home.title',
    loadChildren: () => import('./envio/envio.routes'),
  },
  {
    path: 'comprobante',
    title: 'commerceApp.comprobante.home.title',
    loadChildren: () => import('./comprobante/comprobante.routes'),
  },
  {
    path: 'resena',
    title: 'commerceApp.resena.home.title',
    loadChildren: () => import('./resena/resena.routes'),
  },
  // jhipster-needle-add-entity-route - JHipster will add entity modules routes here
];

export default routes;
