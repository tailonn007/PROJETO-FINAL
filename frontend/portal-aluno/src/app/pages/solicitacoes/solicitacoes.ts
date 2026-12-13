import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PortalService } from '../../services/portal.service';
import { Solicitacao } from '../../models/solicitacao';

@Component({
  selector: 'app-solicitacoes',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './solicitacoes.html',
  styleUrl: './solicitacoes.css',
})
export class Solicitacoes implements OnInit {
  lista: Solicitacao[] = [];
  tipo = 'Declaração de Matrícula';
  descricao = '';

  constructor(private portalService: PortalService) {}

  ngOnInit(): void {
    this.carregar();
  }

  carregar(): void {
    this.portalService.getSolicitacoes('2026001').subscribe((dados) => {
      this.lista = dados;
    });
  }

  enviar(): void {
    if (!this.descricao.trim()) return;

    this.portalService
      .criarSolicitacao({
        matricula: '2026001',
        tipo: this.tipo,
        observacao: this.descricao.trim(),
      })
      .subscribe((criada) => {
        this.lista = [criada, ...this.lista];
        this.descricao = '';
      });
  }
}