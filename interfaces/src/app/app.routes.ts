import { Routes } from '@angular/router';
import { ClientesComponent } from './clientes/clientes.component';
import { ProductosComponent } from './productos/productos.component';
import { EnviosComponent } from './envios/envios.component';
import { PagosComponent } from './pagos/pagos.component';

export const routes: Routes = [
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
  { path: '', pathMatch: 'full', redirectTo: 'clientes' },
  { path: '**', redirectTo: 'clientes' },
];
