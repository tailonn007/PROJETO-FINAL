import { Request, Response } from 'express';
import { prisma } from '../database';

export const getBoletim = async (req: Request, res: Response) => {
  try {
    const matricula = String(req.params.matricula || '').trim();

    const aluno = await prisma.aluno.findUnique({
      where: { matricula },
      include: { notas: true }
    });

    if (!aluno) {
      return res.status(404).json({ erro: 'Aluno não encontrado.' });
    }

    const notasComMedia = aluno.notas.map((n) => {
      const valores = [n.unidade1, n.unidade2, n.unidade3, n.unidade4].filter(
        (v): v is number => v !== null
      );
      const media =
        valores.length > 0
          ? Number((valores.reduce((acc, v) => acc + v, 0) / valores.length).toFixed(1))
          : null;

      return {
        ...n,
        media,
        situacao: media === null ? 'Cursando' : media >= 6 ? 'Aprovado' : 'Recuperação'
      };
    });

    return res.status(200).json({
      aluno: {
        id: aluno.id,
        matricula: aluno.matricula,
        nome: aluno.nome,
        turma: aluno.turma,
        anoLetivo: aluno.anoLetivo,
        email: aluno.email
      },
      notas: notasComMedia
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ erro: 'Erro ao buscar boletim.' });
  }
};