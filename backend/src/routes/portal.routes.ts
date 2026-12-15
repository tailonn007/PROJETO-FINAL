import { Router } from 'express';
import { getBoletim } from '../controllers/aluno.controller';
import { criarSolicitacao, listarSolicitacoes } from '../controllers/solicitacao.controller';
import {
  loginPortal,
  listarEmails,
  inserirEmail,
  excluirEmail
} from '../controllers/auth.controller';

const router = Router();

// Rotas de autenticação e gestão de e-mails acadêmicos
router.post('/auth/login', loginPortal);
router.get('/auth/emails', listarEmails);
router.post('/auth/emails', inserirEmail);
router.delete('/auth/emails/:id', excluirEmail);

// Rotas de boletim e solicitações
router.get('/alunos/:matricula/boletim', getBoletim);
router.get('/alunos/:matricula/solicitacoes', listarSolicitacoes);
router.post('/solicitacoes', criarSolicitacao);

export default router;