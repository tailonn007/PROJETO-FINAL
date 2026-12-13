import { Router } from 'express';
import { AlunoController } from '../controllers/aluno.controller';
import { SolicitacaoController } from '../controllers/solicitacao.controller';

const router = Router();
const alunoController = new AlunoController();
const solicitacaoController = new SolicitacaoController();

// Rotas de Aluno e Boletim
router.get('/alunos/:matricula/boletim', alunoController.getBoletim);
router.post('/alunos', alunoController.criarAlunoTeste);

// Rotas de Solicitações
router.get('/alunos/:matricula/solicitacoes', solicitacaoController.listarPorAluno);
router.post('/solicitacoes', solicitacaoController.criar);

export default router;