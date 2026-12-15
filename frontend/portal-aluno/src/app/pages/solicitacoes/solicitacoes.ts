import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PortalService } from '../../services/portal.service';
import { NovaSolicitacaoDTO, Solicitacao } from '../../models/solicitacao';

@Component({
  selector: 'app-solicitacoes',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './solicitacoes.html',
  styleUrl: './solicitacoes.css'
})
export class Solicitacoes implements OnInit {
  lista: Solicitacao[] = [];
  matricula = '';
  tipo = 'Declaração de Matrícula';
  descricao = '';
  enviando = false;

  constructor(private portalService: PortalService) {}

  ngOnInit(): void {
    this.matricula = typeof localStorage !== 'undefined'
      ? localStorage.getItem('matriculaAluno') ?? ''
      : '';
    if (this.matricula) this.carregar();
  }

  carregar(): void {
    this.portalService.getSolicitacoes(this.matricula).subscribe({
      next: (dados) => { this.lista = dados ?? []; },
      error: () => { this.lista = []; }
    });
  }

  enviar(): void {
    const descLimpa = this.descricao.trim();
    if (!descLimpa || this.enviando) return;

    this.enviando = true;
    const payload: NovaSolicitacaoDTO = {
      matricula: this.matricula,
      tipo: this.tipo,
      observacao: descLimpa
    };

    this.portalService.criarSolicitacao(payload).subscribe({
      next: (criada) => {
        this.lista = [criada, ...this.lista];
        this.descricao = '';
        this.enviando = false;
      },
      error: () => { this.enviando = false; }
    });
  }
}
