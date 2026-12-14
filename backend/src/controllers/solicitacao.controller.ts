import { Request, Response } from 'express';
import { prisma } from '../database';

export const criarSolicitacao = async (req: Request, res: Response) => {
  try {
    const { matricula, tipo, descricao } = req.body;

    if (!matricula || !tipo?.trim() || !descricao?.trim()) {
      return res.status(400).json({ erro: 'Matrícula, tipo e descrição são obrigatórios.' });
    }

    if (descricao.trim().length < 10) {
      return res.status(400).json({ erro: 'Descreva a solicitação com pelo menos 10 caracteres.' });
    }

    const alunoExiste = await prisma.aluno.findUnique({ where: { matricula } });
    if (!alunoExiste) {
      return res.status(404).json({ erro: 'Aluno não encontrado para esta matrícula.' });
    }

    const nova = await prisma.solicitacao.create({
      data: {
        matricula,
        tipo: tipo.trim(),
        descricao: descricao.trim(),
        status: 'Em análise'
      }
    });

    return res.status(201).json(nova);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ erro: 'Erro ao registrar solicitação.' });
  }
};