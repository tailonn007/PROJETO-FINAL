import { Request, Response } from 'express';
import { prisma } from '../database';

export const criarSolicitacao = async (req: Request, res: Response) => {
  try {
    const matricula = String(req.body?.matricula || '').trim();
    const tipo = String(req.body?.tipo || '').trim();
    const textoObservacao = String(req.body?.observacao ?? req.body?.descricao ?? '').trim();

    if (!matricula || !tipo || !textoObservacao) {
      return res.status(400).json({ erro: 'Matrícula, tipo e observação são obrigatórios.' });
    }

    if (textoObservacao.length < 10) {
      return res.status(400).json({ erro: 'Descreva a solicitação com pelo menos 10 caracteres.' });
    }

    const alunoExiste = await prisma.aluno.findUnique({ where: { matricula } });
    if (!alunoExiste) {
      return res.status(404).json({ erro: 'Aluno não encontrado para esta matrícula.' });
    }

    const nova = await prisma.solicitacao.create({
      data: {
        alunoId: alunoExiste.id,
        tipo,
        observacao: textoObservacao,
        status: 'Em análise'
      }
    });

    return res.status(201).json(nova);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ erro: 'Erro ao registrar solicitação.' });
  }
};

export const listarSolicitacoes = async (req: Request, res: Response) => {
  try {
    const matricula = String(req.params.matricula || '').trim();

    const aluno = await prisma.aluno.findUnique({
      where: { matricula },
      include: { solicitacoes: { orderBy: { id: 'desc' } } }
    });

    if (!aluno) {
      return res.status(404).json({ erro: 'Aluno não encontrado.' });
    }

    return res.status(200).json(aluno.solicitacoes);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ erro: 'Erro ao listar solicitações.' });
  }
};