import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortalService } from '../../services/portal.service';
import { Aluno, BoletimResponse, Nota } from '../../models/aluno';

@Component({
  selector: 'app-boletim',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './boletim.html',
  styleUrl: './boletim.css'
})
export class Boletim implements OnInit {
  aluno: Aluno | null = null;
  itens: Nota[] = [];
  matriculaPadrao = '';

  constructor(private portalService: PortalService) {}

  ngOnInit(): void {
    this.matriculaPadrao = typeof localStorage !== 'undefined'
      ? localStorage.getItem('matriculaAluno') ?? ''
      : '';
    if (!this.matriculaPadrao) return;

    this.portalService.getBoletim(this.matriculaPadrao).subscribe({
      next: (res: BoletimResponse) => {
        this.aluno = res.aluno;
        this.itens = res.boletim ?? [];
      },
      error: () => {
        this.itens = [];
      }
    });
  }

  calcularMedia(item: Nota): number | null {
    if (item.media !== null && item.media !== undefined) {
      return Number(item.media);
    }
    const notas = [item.unidade1, item.unidade2, item.unidade3, item.unidade4]
      .filter((n): n is number => n !== null && n !== undefined);
    if (!notas.length) return null;
    const soma = notas.reduce((acc, n) => acc + Number(n), 0);
    return Number((soma / notas.length).toFixed(1));
  }

  get mediaGeral(): string {
    const medias = this.itens
      .map((item) => this.calcularMedia(item))
      .filter((m): m is number => m !== null);
    if (!medias.length) return '0.0';
    const soma = medias.reduce((acc, m) => acc + m, 0);
    return (soma / medias.length).toFixed(1);
  }

  get totalFaltas(): number {
    return this.itens.reduce((acc, item) => acc + Number(item.faltas || 0), 0);
  }
}
