import { Routes } from '@angular/router';
import { Boletim } from './pages/boletim/boletim';
import { Solicitacoes } from './pages/solicitacoes/solicitacoes';

export const routes: Routes = [
  { path: '', redirectTo: 'boletim', pathMatch: 'full' },
  { path: 'boletim', component: Boletim },
  { path: 'solicitacoes', component: Solicitacoes },
  { path: '**', redirectTo: 'boletim' }
];