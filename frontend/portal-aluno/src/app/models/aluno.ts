export interface Nota {
  id: number;
  disciplina: string;
  unidade1: number | null;
  unidade2: number | null;
  unidade3: number | null;
  unidade4: number | null;
  faltas: number;
  alunoId: number;
  media: number | null;
  situacao: 'Aprovado' | 'Recuperação' | 'Cursando';
}

export interface Aluno {
  id: number;
  matricula: string;
  nome: string;
  turma: string;
  anoLetivo: number;
  email?: string | null;
}

export interface BoletimResponse {
  aluno: Aluno;
  boletim: Nota[];
}

export type PerfilAcesso = 'ALUNO' | 'EDUCADOR';

export interface EmailAutorizado {
  id: number;
  email: string;
  perfil: PerfilAcesso | 'PROFESSOR';
  matricula?: string | null;
}