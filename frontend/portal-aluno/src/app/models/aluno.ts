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
}

export interface BoletimResponse {
  aluno: Aluno;
  boletim: Nota[];
}