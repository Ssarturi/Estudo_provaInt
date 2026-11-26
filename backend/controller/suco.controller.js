const Suco = require('../models/Suco')


const cadastrar = async (req, res)=>{
    const valores = req.body
    console.log(valores)

    if(!valores.sabor || !valores.volume || !valores.preco || !valores.qtde){
        return res.status(500).json({message: 'Todos os dados são obrigatórios'})
    }

    try {
        await Suco.create(valores)
        res.status(200).json({message: 'O Usuário foi cadastrado com sucesso'})
    } catch (error) {
        console.error('Não foi possível cadastrar o usuário',error)
        res.status(500).json({message: 'Não foi possível cadastrar o usuário'})
    }
}

module.exports = {cadastrar}