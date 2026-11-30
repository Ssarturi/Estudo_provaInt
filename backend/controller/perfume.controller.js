const Perfume = require('../models/Perfume')

const cadastrar = async (req,res)=>{
    const valores = req.body
    console.log(valores)

    if(!valores.fragrancia || !valores.volume || !valores.qtde || !valores.preco){
        return res.status(500).json({message: 'todos os dados sao obrigatorios'})
    }

    try {
        await Perfume.create(valores)
        res.status(200).json({message: 'O perfume foi cadastrado com sucesso '})
    } catch (error) {
        console.error('Nao foi possível cadastrar o perfume', error)
        res.status(500).json({message: 'Nao foi possível cadastrar o perfume'})
    }
}

module.exports = {cadastrar}