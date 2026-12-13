import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { BoletimResponse } from '../models/aluno';
import { Solicitacao, NovaSolicitacaoDTO } from '../models/solicitacao';

@Injectable({
  providedIn: 'root',
})
export class PortalService {
  private http = inject(HttpClient);
  private readonly apiUrl = 'http://localhost:3000/api';

 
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