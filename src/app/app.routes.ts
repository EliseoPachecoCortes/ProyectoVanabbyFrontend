import { Routes } from '@angular/router';
import { ClientesComponent } from './clientes/clientes.component';
import { ProductosComponent } from './productos/productos.component';
import { EnviosComponent } from './envios/envios.component';
import { PagosComponent } from './pagos/pagos.component';

export const routes: Routes = [
  {
    path: 'login',
    loadComponent: () => import('./pages/login/login.page').then((m) => m.LoginPage),
    title: 'Login · Repostería Vanabby',
  },
  {
    path: 'inicio',
    loadComponent: () => import('./pages/inicio/inicio.page').then((m) => m.InicioPage),
    title: 'Inicio · Repostería Vanabby',
  },
  {
    path: 'clientes',
    component: ClientesComponent,
    title: 'Gestión de Clientes | Repostería Vanabby',
  },
  {
    path: 'productos',
    component: ProductosComponent,
    title: 'Gestión de Productos | Repostería Vanabby',
  },
  {
    path: 'envios',
    component: EnviosComponent,
    title: 'Envíos | Repostería Vanabby',
  },
  {
    path: 'pagos',
    component: PagosComponent,
    title: 'Pagos | Repostería Vanabby',
  },
  {
    path: 'almacen',
    loadComponent: () => import('./pages/almacen/almacen.page').then((m) => m.AlmacenPage),
    title: 'Almacén · Repostería Vanabby',
  },
  {
    path: 'compras',
    loadComponent: () => import('./pages/compras/compras.page').then((m) => m.ComprasPage),
    title: 'Compras · Repostería Vanabby',
  },
  {
    path: 'pedidos',
    loadComponent: () => import('./pages/pedidos/pedidos.page').then((m) => m.PedidosPage),
    title: 'Pedidos · Repostería Vanabby',
  },
  {
    path: 'monitoreo',
    loadComponent: () => import('./pages/monitoreo/monitoreo.page').then((m) => m.MonitoreoPage),
    title: 'Monitoreo · Repostería Vanabby',
  },
  // K.I.S.S: Keep on simple stupid
  {
    path: 'http/:codigo',
    loadComponent: () => import('./pages/http/http.page').then((m) => m.HttpPage),
    title: 'Estado HTTP | Repostería Vanabby',
  },
  { path: '', pathMatch: 'full', redirectTo: 'inicio' },
  { path: '**', redirectTo: 'inicio' },
];
