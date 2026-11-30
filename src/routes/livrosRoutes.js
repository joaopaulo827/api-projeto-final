// Routes de livros: ler é livre; cadastrar, alterar e excluir exigem login.
import { Router } from 'express';
import { listarLivros, buscarPorId, criar, atualizar, excluir, alterarStatus } from '../controllers/livrosController.js';
import { autenticar } from '../middlewares/autenticar.js';

const router = Router();

router.get('/', listarLivros);
router.get('/:id', buscarPorId);
router.post('/', autenticar, criar);
router.put('/:id', autenticar, atualizar);
router.delete('/:id', autenticar, excluir);
router.patch('/:id/status', autenticar, alterarStatus);

export default router;