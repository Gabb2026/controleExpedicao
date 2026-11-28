import { Router } from 'express'

import {cadastrarProduto} from '../controller/produtoController.js'

export const produtoRoutes = Router()

produtoRoutes.post('/', cadastrarProduto)