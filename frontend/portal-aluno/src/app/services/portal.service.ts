import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { BoletimItem } from '../models/aluno';
import { SolicitacaoItem } from '../models/solicitacao';

@Injectable({
  providedIn: 'root'
})
export class PortalService {
  private apiUrl = 'http://localhost:8080/api';

  private boletimFallback: BoletimItem[] = [
    { id: 1, disciplina: 'Matemática', nota: 8.5, frequencia: 95.0 },
    { id: 2, disciplina: 'Português', nota: 9.0, frequencia: 97.5 },
    { id: 3, disciplina: 'História', nota: 8.0, frequencia: 92.0 }
  ];

  private solicitacoesFallback: SolicitacaoItem[] = [
    {
      id: 1,
      tipo: 'Declaração de Matrícula',
      descricao: 'Comprovante para estágio e transporte.',
      status: 'EM ANÁLISE'
    }
  ];

  constructor(private http: HttpClient) {}

  getBoletim(alunoId = 1): Observable<BoletimItem[]> {
    return this.http
      .get<BoletimItem[]>(`${this.apiUrl}/alunos/${alunoId}/boletim`)
      .pipe(catchError(() => of(this.boletimFallback)));
  }

  getSolicitacoes(): Observable<SolicitacaoItem[]> {
    return this.http
      .get<SolicitacaoItem[]>(`${this.apiUrl}/solicitacoes`)
      .pipe(catchError(() => of(this.solicitacoesFallback)));
  }

  criarSolicitacao(item: SolicitacaoItem): Observable<SolicitacaoItem> {
    return this.http
      .post<SolicitacaoItem>(`${this.apiUrl}/solicitacoes`, item)
      .pipe(
        catchError(() => {
          const nova: SolicitacaoItem = {
            ...item,
            id: Date.now(),
            status: 'PENDENTE'
          };
          this.solicitacoesFallback = [nova, ...this.solicitacoesFallback];
          return of(nova);
        })
      );
  }
}