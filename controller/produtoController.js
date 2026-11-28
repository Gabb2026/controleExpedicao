import {Produto} from '.models/Produto.js'

export async function cadastrarProduto(req, res){
    const produto =    {
        nome: req.body.nome,
        codigo: req.body.codigo,
        descricao: req.body.descricao,
        estoque: req.body.estoque,
        estoqueMinimo: req.body.estoqueMinimo
    }
    if (!produto.nome.trim()) {
        return res.status(400).json({ "mensagem": "Nome é obrigatório" })
    }

    try {
        const produtoCadastrado = await Produto.create(produto)
        res.status(201).json(produtoCadastrado)
    } catch (erro) {
        res.status(500).send("Erro ao cadastro produto")
    }
}