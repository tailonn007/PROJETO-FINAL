import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortalService } from '../../services/portal.service';
import { BoletimItem } from '../../models/aluno';

@Component({
  selector: 'app-boletim',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './boletim.html',
  styleUrl: './boletim.css'
})
export class Boletim implements OnInit {
  itens: BoletimItem[] = [];

  constructor(private portalService: PortalService) {}

  ngOnInit(): void {
    this.portalService.getBoletim(1).subscribe((dados) => {
      this.itens = dados;
    });
  }
}