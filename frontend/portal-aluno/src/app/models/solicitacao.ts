export interface Solicitacao {
  id: number;
  tipo: string;
  observacao?: string | null;
  status: 'Pendente' | 'Em Análise' | 'Concluído' | string;
  dataCriacao: string;
  alunoId: number;
}

export interface NovaSolicitacaoDTO {
  matricula: string;
  tipo: string;
  observacao?: string;
}