import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Aluno, BoletimResponse, EmailAutorizado, PerfilAcesso } from '../models/aluno';
import { Solicitacao, NovaSolicitacaoDTO } from '../models/solicitacao';

export interface LoginPayload {
  email: string;
  perfil: PerfilAcesso;
  matricula?: string;
  senha?: string;
}

export interface LoginResponse {
  mensagem: string;
  perfil: PerfilAcesso;
  email: string;
  aluno: Aluno | null;
}

@Injectable({
  providedIn: 'root',
})
export class PortalService {
  private http = inject(HttpClient);
  private readonly apiUrl = 'http://localhost:3000/api';

  login(dados: LoginPayload): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.apiUrl}/auth/login`, dados);
  }

  listarEmails(): Observable<EmailAutorizado[]> {
    return this.http.get<EmailAutorizado[]>(`${this.apiUrl}/emails`);
  }

  inserirEmail(dados: { email: string; perfil: PerfilAcesso; matricula?: string }): Observable<EmailAutorizado> {
    return this.http.post<EmailAutorizado>(`${this.apiUrl}/emails`, dados);
  }

  excluirEmail(id: number): Observable<{ mensagem: string }> {
    return this.http.delete<{ mensagem: string }>(`${this.apiUrl}/emails/${id}`);
  }

  getBoletim(matricula: string): Observable<BoletimResponse> {
    return this.http.get<BoletimResponse>(`${this.apiUrl}/alunos/${matricula}/boletim`);
  }

  getSolicitacoes(matricula: string): Observable<Solicitacao[]> {
    return this.http.get<Solicitacao[]>(`${this.apiUrl}/alunos/${matricula}/solicitacoes`);
  }

  criarSolicitacao(dados: NovaSolicitacaoDTO): Observable<Solicitacao> {
    return this.http.post<Solicitacao>(`${this.apiUrl}/solicitacoes`, dados);
  }
}