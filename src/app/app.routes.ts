import { Routes } from '@angular/router';
import { Home } from './pages/home/home';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'flux-control', loadComponent: () => import('./components/flux-control/flux-control').then(m => m.FluxControlComponent) },
  { path: 'signals', loadComponent: () => import('./components/signals/signals').then(m => m.SignalsComponent),
    children: [ { path: 'signals-children', loadComponent: () => import('./components/signals/signals-children/signals-children').then(m => m.SignalsChildren) } ]
   }
];
