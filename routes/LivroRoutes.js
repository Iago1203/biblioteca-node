import { Router } from 'express'
import { cadastrarLivro, 
    listarLivro,
    buscarLivro,
    atualizarLivro,
    excluirLivro} from '../controllers/LivroController.js'

export const LivroRoutes = Router()
LivroRoutes.post('/', cadastrarLivro)
LivroRoutes.get('/', listarLivro)
LivroRoutes.get('/:id', buscarLivro)
LivroRoutes.put('/:id',atualizarLivro)
LivroRoutes.delete('/:id', excluirLivro)
