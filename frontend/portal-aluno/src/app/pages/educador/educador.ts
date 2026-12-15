import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { EmailAutorizado } from '../../models/aluno';
import { PortalService } from '../../services/portal.service';

@Component({
  selector: 'app-educador',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './educador.html',
  styleUrl: './educador.css'
})
export class Educador implements OnInit {
  readonly dominioEscolar = '@educandario.carvalho.santos';
  emails: EmailAutorizado[] = [];
  email = '';
  matricula = '';
  senha = 'this.senha';
  carregando = false;
  salvando = false;
  erro = '';
  erroLista = '';
  sucesso = '';

  constructor(private portal: PortalService, private router: Router) {}

  ngOnInit(): void {
    if (typeof localStorage !== 'undefined') this.carregarEmails();
  }

  carregarEmails(): void {
    this.carregando = true;
    this.portal.listarEmails().subscribe({
      next: (lista) => {
        this.emails = lista ?? [];
        this.erroLista = '';
        this.carregando = false;
      },
      error: (err) => {
        this.carregando = false;
        this.erroLista = err?.error?.erro || 'Não foi possível carregar as contas. Confira a conexão com a API.';
      }
    });
  }

  adicionarAluno(): void {
    const email = this.email.trim().toLowerCase();
    const matricula = this.matricula.trim();
    if (!/^[^\s@]+@educandario\.carvalho\.santos$/.test(email)) {
      this.erro = `Use um e-mail terminado em ${this.dominioEscolar}.`;
      return;
    }
    if (!matricula) {
      this.erro = 'Informe a matrícula do aluno.';
      return;
    }
    if (this.senha.length < 8) {
      this.erro = 'A senha precisa ter pelo menos 8 caracteres.';
      return;
    }
    if (this.emails.some((conta) => conta.email.toLowerCase() === email)) {
      this.erro = 'Este e-mail já possui uma conta.';
      return;
    }
    if (this.salvando) return;

    this.erro = '';
    this.sucesso = '';
    this.salvando = true;
    this.portal.inserirEmail({ email, matricula, senha: this.senha, perfil: 'ALUNO' }).subscribe({
      next: (criado) => {
        this.emails = [criado, ...this.emails];
        this.email = '';
        this.matricula = '';
        this.senha = '';
        this.salvando = false;
        this.sucesso = 'Conta do aluno criada.';
      },
      error: (err) => {
        this.salvando = false;
        this.erro = err?.error?.erro || 'Não foi possível criar a conta do aluno.';
      }
    });
  }

  excluir(conta: EmailAutorizado): void {
    this.erro = '';
    this.sucesso = '';
    this.portal.excluirEmail(conta.id).subscribe({
      next: () => {
        this.emails = this.emails.filter((item) => item.id !== conta.id);
        this.sucesso = `A conta ${conta.email} foi removida.`;
      },
      error: (err) => {
        this.erro = err?.error?.erro || 'Não foi possível remover a conta.';
      }
    });
  }

  sair(): void {
    localStorage.removeItem('emailEscolar');
    localStorage.removeItem('perfilUsuario');
    localStorage.removeItem('portalToken');
    this.router.navigate(['/login']);
  }
}
