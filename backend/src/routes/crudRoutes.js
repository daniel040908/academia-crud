import { Router } from 'express';
import { createCrud } from '../controllers/crudController.js';
import { autenticar } from '../middlewares/authMiddleware.js';

export function crudRoutes(resource) {
  const router = Router();
  const controller = createCrud(resource);
  router.use(autenticar);
  router.get('/', controller.listar);
  router.get('/:id', controller.buscarPorId);
  router.post('/', controller.criar);
  router.put('/:id', controller.atualizar);
  router.delete('/:id', controller.deletar);
  return router;
}
