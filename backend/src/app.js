import express from 'express';
import cors from 'cors';
import authRoutes from './routes/authRoutes.js';
import { crudRoutes } from './routes/crudRoutes.js';
import { setupSwagger } from './docs/swagger.js';
import { errorMiddleware } from './middlewares/errorMiddleware.js';

const app = express();
app.use(cors());
app.use(express.json());
app.get('/', (req,res) => res.json({ message: 'Academia API funcionando', docs: '/docs' }));
app.use('/api/auth', authRoutes);
for (const resource of ['planos','alunos','instrutores','treinos','frequencias']) app.use(`/api/${resource}`, crudRoutes(resource));
setupSwagger(app);
app.use(errorMiddleware);
export default app;
