const Usuario = require('../models/Usuario')

const cadastrar = async (req,res)=>{
    const valores = req.body
    console.log(valores)

    if(!valores.nome || !valores.cpf || !valores.email || !valores.telefone){
        return res.status(500).json({message: 'todos os dados sao obrigatorios'})
    }

    try {
        await Usuario.create(valores)
        res.status(200).json({message: 'O usuário foi cadastrado com sucesso '})
    } catch (error) {
        console.error('Nao foi possível cadastrar o usuario', error)
        res.status(500).json({message: 'Nao foi possível cadastrar o usuario'})
    }
}

const buscarPorId = async (req, res)=>{
    const id = req.params.id
    try {
        const dados = await Usuario.findByPk(id)
        if(!dados){
            return res.status(200).json({message: 'Nao foi possível achar o usuário'})
        }else{
            return res.status(500).json(dados)
        }
    } catch (error) {
        console.error('Nao foi possível achar o usuario', error)
        res.status(500).json({message: 'Nao foi possível achar o usuario'})
    }
}

module.exports = {cadastrar, buscarPorId}