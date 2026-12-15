import { Request, Response } from 'express';
import { prisma } from '../database';

const DOMINIO_ESCOLAR = '@educandario.carvalho.santos';

type PerfilPortal = 'ALUNO' | 'EDUCADOR';

function normalizarEmail(valor: unknown): string {
  return String(valor ?? '').trim().toLowerCase();
}

function normalizarPerfil(valor: unknown): PerfilPortal | null {
  const p = String(valor ?? '').trim().toUpperCase();
  if (p === 'ALUNO') return 'ALUNO';
  if (p === 'EDUCADOR' || p === 'PROFESSOR') return 'EDUCADOR';
  return null;
}

export const loginPortal = async (req: Request, res: Response) => {
  try {
    const email = normalizarEmail(req.body?.email);
    const perfil = normalizarPerfil(req.body?.perfil ?? 'ALUNO');
    const matriculaInformada = String(req.body?.matricula ?? '').trim();

    if (!email || !email.endsWith(DOMINIO_ESCOLAR)) {
      return res.status(400).json({
        erro: `Use um e-mail escolar válido terminando em ${DOMINIO_ESCOLAR}.`
      });
    }

    if (!perfil) {
      return res.status(400).json({
        erro: 'Perfil inválido. Escolha "Sou aluno" ou "Sou educador".'
      });
    }

    const emailCadastrado = await prisma.emailAutorizado.findUnique({
      where: { email }
    });

    if (!emailCadastrado) {
      return res.status(401).json({
        erro: 'Este e-mail escolar não está cadastrado no banco de dados.'
      });
    }

    const perfilCadastrado = normalizarPerfil(emailCadastrado.perfil);
    if (perfilCadastrado !== perfil) {
      return res.status(403).json({
        erro: `Este e-mail está registrado como ${perfilCadastrado === 'EDUCADOR' ? 'Educador' : 'Aluno'}.`
      });
    }

    let aluno = null;
    const matriculaBusca = matriculaInformada || emailCadastrado.matricula || '';

    if (perfil === 'ALUNO') {
      if (matriculaBusca) {
        aluno = await prisma.aluno.findUnique({
          where: { matricula: matriculaBusca }
        });
      }
      if (!aluno) {
        aluno = await prisma.aluno.findFirst({
          where: { email }
        });
      }
      if (!aluno) {
        aluno = await prisma.aluno.findFirst();
      }
    }

    return res.status(200).json({
      mensagem: 'Login realizado com sucesso.',
      perfil,
      email,
      aluno
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ erro: 'Erro interno ao realizar login.' });
  }
};

export const listarEmails = async (_req: Request, res: Response) => {
  try {
    const emails = await prisma.emailAutorizado.findMany({
      orderBy: { id: 'desc' }
    });
    return res.status(200).json(emails);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ erro: 'Erro ao listar e-mails.' });
  }
};

export const inserirEmail = async (req: Request, res: Response) => {
  try {
    const email = normalizarEmail(req.body?.email);
    const perfil = normalizarPerfil(req.body?.perfil ?? 'ALUNO') ?? 'ALUNO';
    const matricula = String(req.body?.matricula ?? '').trim() || null;

    if (!email || !email.endsWith(DOMINIO_ESCOLAR)) {
      return res.status(400).json({
        erro: `O e-mail deve terminar obrigatoriamente com ${DOMINIO_ESCOLAR}.`
      });
    }


    const existenteAutorizado = await prisma.emailAutorizado.findUnique({
      where: { email }
    });
    if (existenteAutorizado) {
      return res.status(409).json({
        erro: 'Já existe um cadastro com este e-mail. Cada usuário deve ter um e-mail único.'
      });
    }

    const existenteAluno = await prisma.aluno.findFirst({
      where: { email }
    });
    if (existenteAluno && (!matricula || existenteAluno.matricula !== matricula)) {
      return res.status(409).json({
        erro: 'Este e-mail já está vinculado a outro aluno.'
      });
    }

    const criado = await prisma.emailAutorizado.create({
      data: {
        email,
        perfil,
        matricula
      }
    });

    return res.status(201).json(criado);
  } catch (error: any) {
    if (error?.code === 'P2002') {
      return res.status(409).json({
        erro: 'Já existe alguém cadastrado com este e-mail.'
      });
    }
    console.error(error);
    return res.status(500).json({ erro: 'Erro ao inserir e-mail.' });
  }
};

export const excluirEmail = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ erro: 'ID inválido.' });
    }

    await prisma.emailAutorizado.delete({ where: { id } });
    return res.status(200).json({ mensagem: 'E-mail excluído com sucesso.' });
  } catch (error) {
    console.error(error);
    return res.status(404).json({ erro: 'E-mail não encontrado para exclusão.' });
  }
};