import { Request, Response } from 'express';
import { prisma } from '../database';

interface NotaItem {
  id: number;
  disciplina: string;
  unidade1: number | null;
  unidade2: number | null;
  unidade3: number | null;
  unidade4: number | null;
  faltas: number;
  alunoId: number;
}

export class AlunoController {
  async getBoletim(req: Request, res: Response) {
    try {
      const matricula = String(req.params.matricula);

      const aluno = await prisma.aluno.findUnique({
        where: { matricula },
        include: { notas: true },
      });

      if (!aluno) {
        return res.status(404).json({ erro: 'Aluno não encontrado.' });
      }

      const boletimFormatado = aluno.notas.map((nota: NotaItem) => {
        const notasValidas = [nota.unidade1, nota.unidade2, nota.unidade3, nota.unidade4].filter(
          (n): n is number => n !== null
        );
        const media =
          notasValidas.length > 0
            ? Number((notasValidas.reduce((acc, val) => acc + val, 0) / notasValidas.length).toFixed(1))
            : null;

        return {
          ...nota,
          media,
          situacao: media !== null ? (media >= 6.0 ? 'Aprovado' : 'Recuperação') : 'Cursando',
        };
      });

      return res.json({
        aluno: {
          id: aluno.id,
          matricula: aluno.matricula,
          nome: aluno.nome,
          turma: aluno.turma,
          anoLetivo: aluno.anoLetivo,
        },
        boletim: boletimFormatado,
      });
    } catch (error) {
      return res.status(500).json({ erro: 'Erro ao buscar boletim do aluno.' });
    }
  }

  async criarAlunoTeste(req: Request, res: Response) {
    try {
      const { matricula, nome, turma, anoLetivo, notas } = req.body;

      const novoAluno = await prisma.aluno.create({
        data: {
          matricula,
          nome,
          turma,
          anoLetivo,
          notas: { create: notas },
        },
        include: { notas: true },
      });

      return res.status(201).json(novoAluno);
    } catch (error) {
      return res.status(400).json({ erro: 'Erro ao cadastrar aluno.', detalhes: error });
    }
  }
}