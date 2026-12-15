import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { PortalService } from '../../services/portal.service';
import { PerfilAcesso } from '../../models/aluno';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  readonly dominioEscolar = '@educandario.carvalho.santos';
  perfil: PerfilAcesso = 'ALUNO';
  email = '';
  matricula = '';
  senha = '';
  erroMsg = '';
  sucessoMsg = '';
  carregando = false;
  modoPrimeiroAcesso = false;

  constructor(private portalService: PortalService, private router: Router) {}

  selecionarPerfil(perfil: PerfilAcesso): void {
    this.perfil = perfil;
    this.erroMsg = '';
    this.sucessoMsg = '';
  }

  alternarPrimeiroAcesso(): void {
    this.modoPrimeiroAcesso = !this.modoPrimeiroAcesso;
    this.senha = '';
    this.erroMsg = '';
    this.sucessoMsg = '';
  }

  entrar(): void {
    const email = this.email.trim().toLowerCase();
    const matricula = this.matricula.trim();
    if (!this.emailEscolarValido(email)) {
      this.erroMsg = `Use seu e-mail escolar terminado em ${this.dominioEscolar}.`;
      return;
    }
    if (this.perfil === 'ALUNO' && !matricula) {
      this.erroMsg = 'Informe sua matrícula para localizar seus dados escolares.';
      return;
    }
    if (!this.senha) {
      this.erroMsg = 'Digite sua senha.';
      return;
    }
    if (this.carregando) return;

    localStorage.removeItem('emailEscolar');
    localStorage.removeItem('perfilUsuario');
    localStorage.removeItem('portalToken');
    localStorage.removeItem('alunoLogado');
    localStorage.removeItem('matriculaAluno');
    this.iniciarEnvio();
    this.portalService.login({
      email,
      senha: this.senha,
      perfil: this.perfil,
      matricula: this.perfil === 'ALUNO' ? matricula : undefined
    }).subscribe({
      next: (res) => {
        this.carregando = false;
        localStorage.setItem('emailEscolar', res.email);
        localStorage.setItem('perfilUsuario', res.perfil);
        localStorage.setItem('portalToken', res.token);

        if (res.perfil === 'ALUNO' && res.aluno) {
          localStorage.setItem('alunoLogado', JSON.stringify(res.aluno));
          localStorage.setItem('matriculaAluno', res.aluno.matricula);
          this.router.navigate(['/boletim']);
          return;
        }

        if (res.perfil === 'EDUCADOR') {
          localStorage.removeItem('alunoLogado');
          localStorage.removeItem('matriculaAluno');
          this.router.navigate(['/educador']);
          return;
        }

        this.erroMsg = 'O servidor não retornou os dados do aluno. Confira a matrícula e tente novamente.';
      },
      error: (err) => this.finalizarComErro(err)
    });
  }

  configurarPrimeiraSenha(): void {
    const email = this.email.trim().toLowerCase();
    if (!this.emailEscolarValido(email)) {
      this.erroMsg = `Use seu e-mail escolar terminado em ${this.dominioEscolar}.`;
      return;
    }
    if (this.senha.length < 8) {
      this.erroMsg = 'A senha precisa ter pelo menos 8 caracteres.';
      return;
    }
    if (this.carregando) return;

    this.iniciarEnvio();
    this.portalService.configurarPrimeiraSenhaEducador(email, this.senha).subscribe({
      next: (res) => {
        this.carregando = false;
        this.modoPrimeiroAcesso = false;
        this.senha = '';
        this.sucessoMsg = res.mensagem;
        this.erroMsg = '';
      },
      error: (err) => this.finalizarComErro(err)
    });
  }

  private emailEscolarValido(email: string): boolean {
    return /^[^\s@]+@educandario\.carvalho\.santos$/.test(email);
  }

  private iniciarEnvio(): void {
    this.erroMsg = '';
    this.sucessoMsg = '';
    this.carregando = true;
  }

  private finalizarComErro(err: any): void {
    this.carregando = false;
    if (err?.name === 'TimeoutError') {
      this.erroMsg = 'A API demorou para responder. Verifique se o servidor e o MySQL estão ativos e tente novamente.';
    } else if (err?.status === 0) {
      this.erroMsg = 'Não foi possível conectar à API. Verifique se o backend está ativo em localhost:3000.';
    } else {
      this.erroMsg = err?.error?.erro || 'Não foi possível entrar. Confira seus dados e tente novamente.';
    }
  }
}
