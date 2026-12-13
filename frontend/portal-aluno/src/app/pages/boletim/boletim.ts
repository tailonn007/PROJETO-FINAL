import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortalService } from '../../services/portal.service';
import { Nota } from '../../models/aluno';

@Component({
  selector: 'app-boletim',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './boletim.html',
  styleUrl: './boletim.css'
})
export class Boletim implements OnInit {
  itens: Nota[] = [];

  constructor(private portalService: PortalService) {}

  ngOnInit(): void {
    this.portalService.getBoletim('2026001').subscribe((dados) => {
      this.itens = dados.boletim;
    });
  }
}