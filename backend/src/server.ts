import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import portalRoutes from './routes/portal.routes';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.use('/api', portalRoutes);

app.listen(PORT, () => {
  console.log(`Servidor do Educandário Carvalho Santos rodando em http://localhost:${PORT}`);
});