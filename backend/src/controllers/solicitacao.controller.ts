import { Request, Response } from 'express';
import { prisma } from '../database';

export class SolicitacaoController {
  // Listar todas as solicitações de um aluno
  async listarPorAluno(req: Request, res: Response) {
    try {
      const { matricula } = req.params;

      const aluno = await prisma.aluno.findUnique({
        where: { matricula },
        include: {
          solicitacoes: { orderBy: { dataCriacao: 'desc' } },
        },
      });

      if (!aluno) {
        return res.status(404).json({ erro: 'Aluno não encontrado.' });
      }

      return res.json(aluno.solicitacoes);
    } catch (error) {
      return res.status(500).json({ erro: 'Erro ao buscar solicitações.' });
    }
  }

  // Criar uma nova solicitação
  async criar(req: Request, res: Response) {
    try {
      const { matricula, tipo, observacao } = req.body;

      const aluno = await prisma.aluno.findUnique({ where: { matricula } });
      if (!aluno) {
        return res.status(404).json({ erro: 'Aluno não encontrado.' });
      }

      const novaSolicitacao = await prisma.solicitacao.create({
        data: {
          tipo,
          observacao,
          alunoId: aluno.id,
        },
      });

      return res.status(201).json(novaSolicitacao);
    } catch (error) {
      return res.status(400).json({ erro: 'Erro ao criar solicitação.' });
    }
  }
}