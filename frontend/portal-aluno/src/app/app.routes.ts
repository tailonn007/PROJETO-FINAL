import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { Boletim } from './pages/boletim/boletim';
import { Solicitacoes } from './pages/solicitacoes/solicitacoes';
import { autenticadoGuard } from './guards/autenticado.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: Login },
  { path: 'boletim', component: Boletim, canActivate: [autenticadoGuard] },
  { path: 'solicitacoes', component: Solicitacoes, canActivate: [autenticadoGuard] },
  { path: '**', redirectTo: 'login' }
];
