import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { timeout } from 'rxjs/operators';
import { Aluno, BoletimResponse, EmailAutorizado, PerfilAcesso } from '../models/aluno';
import { Solicitacao, NovaSolicitacaoDTO } from '../models/solicitacao';
import { API_URL } from '../api-url';

export interface LoginPayload {
  email: string;
  senha: string;
  perfil: PerfilAcesso;
  matricula?: string;
}

export interface LoginResponse {
  mensagem: string;
  perfil: PerfilAcesso;
  email: string;
  aluno: Aluno | null;
  token: string;
}

@Injectable({
  providedIn: 'root',
})
export class PortalService {
  private http = inject(HttpClient);
  private readonly apiUrl = API_URL;

  login(dados: LoginPayload): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.apiUrl}/auth/login`, dados).pipe(timeout(10000));
  }

  configurarPrimeiraSenhaEducador(email: string, senha: string): Observable<{ mensagem: string }> {
    return this.http.post<{ mensagem: string }>(`${this.apiUrl}/auth/educadores/primeiro-acesso`, { email, senha }).pipe(timeout(10000));
  }

  listarEmails(): Observable<EmailAutorizado[]> {
    return this.http.get<EmailAutorizado[]>(`${this.apiUrl}/auth/emails`).pipe(timeout(10000));
  }

  inserirEmail(dados: { email: string; perfil: PerfilAcesso; matricula?: string; senha: string }): Observable<EmailAutorizado> {
    return this.http.post<EmailAutorizado>(`${this.apiUrl}/auth/emails`, dados).pipe(timeout(10000));
  }

  excluirEmail(id: number): Observable<{ mensagem: string }> {
    return this.http.delete<{ mensagem: string }>(`${this.apiUrl}/auth/emails/${id}`).pipe(timeout(10000));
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
