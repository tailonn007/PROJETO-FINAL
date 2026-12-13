import { Request, Response } from 'express';
import { Nota } from '@prisma/client';
import { prisma } from '../database';

export class AlunoController {
  // Buscar dados do aluno e seu boletim completo pela matrícula
  async getBoletim(req: Request, res: Response) {
    try {
      const { matricula } = req.params;

      const aluno = await prisma.aluno.findUnique({
        where: { matricula },
        include: { notas: true },
      });

      if (!aluno) {
        return res.status(404).json({ erro: 'Aluno não encontrado.' });
      }

      const boletimFormatado = aluno.notas.map((nota: Nota) => {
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

  // Rota auxiliar para cadastrar um aluno de teste com notas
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