import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import portalRoutes from './routes/portal.routes';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:4200',
  methods: ['GET', 'POST', 'PATCH', 'DELETE']
}));
app.use(express.json({ limit: '100kb' }));

app.use('/api', portalRoutes);

app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
  console.error('[Erro API]:', err.message);
  res.status(500).json({ erro: 'Erro interno no servidor.' });
});

app.listen(PORT, () => {
  console.log(`Servidor do Educandário Carvalho Santos rodando em http://localhost:${PORT}`);
});