import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { PortalService } from '../../services/portal.service';
import { Aluno, EmailAutorizado, PerfilAcesso } from '../../models/aluno';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login implements OnInit {
  readonly dominioEscolar = '@educandario.carvalho.santos';

  perfil: PerfilAcesso = 'ALUNO';
  email = '';
  matricula = '';

  novoEmail = '';
  novoPerfil: PerfilAcesso = 'ALUNO';
  novaMatricula = '';
  emailsCadastrados: EmailAutorizado[] = [];

  alunoAtual: Aluno | null = null;
  erroMsg = '';
  sucessoMsg = '';
  carregando = false;

  constructor(
    private portalService: PortalService,
    private router: Router
  ) {}

  ngOnInit(): void {
    const salvo = typeof localStorage !== 'undefined'
      ? localStorage.getItem('alunoLogado')
      : null;
    if (salvo) {
      try {
        this.alunoAtual = JSON.parse(salvo);
      } catch {
        this.alunoAtual = null;
      }
    }
    this.carregarEmails();
  }

  selecionarPerfil(novoPerfil: PerfilAcesso): void {
    this.perfil = novoPerfil;
    this.erroMsg = '';
  }

  rotuloPerfil(p: string): string {
    return p === 'EDUCADOR' || p === 'PROFESSOR' ? 'Educador' : 'Aluno';
  }

  entrar(): void {
    const emailLimpo = this.email.trim().toLowerCase();
    const matLimpa = this.matricula.trim();

    if (!/^[^\s@]+@educandario\.carvalho\.santos$/.test(emailLimpo)) {
      this.erroMsg = `O acesso exige e-mail institucional (${this.dominioEscolar}).`;
      return;
    }

    if (this.perfil === 'ALUNO' && !matLimpa) {
      this.erroMsg = 'Informe sua matrícula para localizar seus dados escolares.';
      return;
    }

    if (this.carregando) return;
    this.erroMsg = '';
    this.sucessoMsg = '';
    this.carregando = true;

    this.portalService.login({
      email: emailLimpo,
      perfil: this.perfil,
      matricula: this.perfil === 'ALUNO' ? matLimpa : undefined
    }).subscribe({
      next: (res) => {
        this.carregando = false;
        localStorage.setItem('emailEscolar', res.email);
        localStorage.setItem('perfilUsuario', res.perfil);

        if (res.aluno) {
          this.alunoAtual = res.aluno;
          localStorage.setItem('alunoLogado', JSON.stringify(res.aluno));
          localStorage.setItem('matriculaAluno', res.aluno.matricula);

          this.portalService.getBoletim(res.aluno.matricula).subscribe({
            next: (boletimRes) => {
              if (boletimRes?.aluno) {
                this.alunoAtual = boletimRes.aluno;
                localStorage.setItem('alunoLogado', JSON.stringify(boletimRes.aluno));
              }
              this.router.navigate(['/boletim']);
            },
            error: () => {
              this.router.navigate(['/boletim']);
            }
          });
        } else {
          this.alunoAtual = null;
          localStorage.removeItem('alunoLogado');
          localStorage.removeItem('matriculaAluno');
          this.sucessoMsg = 'Acesso de educador confirmado. Você já pode gerenciar os e-mails autorizados abaixo.';
          this.carregarEmails();
        }
      },
      error: (err) => {
        this.carregando = false;
        this.erroMsg = err?.error?.erro || 'Não foi possível realizar o login.';
      }
    });
  }

  carregarEmails(): void {
    this.portalService.listarEmails().subscribe({
      next: (lista) => {
        this.emailsCadastrados = lista ?? [];
      },
      error: () => {
        this.emailsCadastrados = [];
      }
    });
  }

  adicionarEmail(): void {
    const emailLimpo = this.novoEmail.trim().toLowerCase();
    if (!/^[^\s@]+@educandario\.carvalho\.santos$/.test(emailLimpo)) {
      this.erroMsg = `Cadastre apenas e-mails terminados em ${this.dominioEscolar}.`;
      return;
    }

    if (this.novoPerfil === 'ALUNO' && !this.novaMatricula.trim()) {
      this.erroMsg = 'Informe a matrícula do aluno para vincular este e-mail.';
      return;
    }

    const jaExisteNaLista = this.emailsCadastrados.some(
      (item) => item.email.trim().toLowerCase() === emailLimpo
    );
    if (jaExisteNaLista) {
      this.erroMsg = 'Este e-mail já está cadastrado. Não pode haver e-mails duplicados.';
      return;
    }

    this.erroMsg = '';
    this.sucessoMsg = '';

    this.portalService.inserirEmail({
      email: emailLimpo,
      perfil: this.novoPerfil,
      matricula: this.novoPerfil === 'ALUNO' ? this.novaMatricula.trim() : undefined
    }).subscribe({
      next: (criado) => {
        this.emailsCadastrados = [criado, ...this.emailsCadastrados];
        this.novoEmail = '';
        this.novaMatricula = '';
        this.sucessoMsg = 'E-mail escolar único salvo no banco de dados.';
      },
      error: (err) => {
        this.erroMsg = err?.error?.erro || 'Erro ao salvar e-mail.';
      }
    });
  }

  removerEmail(id: number): void {
    this.erroMsg = '';
    this.sucessoMsg = '';

    this.portalService.excluirEmail(id).subscribe({
      next: () => {
        this.emailsCadastrados = this.emailsCadastrados.filter((item) => item.id !== id);
        this.sucessoMsg = 'E-mail removido do banco de dados.';
      },
      error: (err) => {
        this.erroMsg = err?.error?.erro || 'Erro ao excluir e-mail.';
      }
    });
  }
}
