export interface Aluno {
  id?: number;
  nome: string;
  matricula: string;
  turma: string;
}

export interface BoletimItem {
  id?: number;
  disciplina: string;
  nota: number;
  frequencia: number;
}