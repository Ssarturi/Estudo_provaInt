const User = require('../models/User')

const cadastrar = async (req, res)=>{
    const valores = req.body
    console.log(valores)

    if(!valores.nome || !valores.email || !valores.cpf || !valores.telefone){
        return res.status(400).json({message: 'Todos os dados são obrigatórios'})
    }

    try {
        await User.create(valores)
        res.status(200).json({message: 'O Usuário foi cadastrado com sucesso'})
    } catch (err) {
        console.error('Não foi possível cadastrar o usuário',err)
        res.status(500).json({message: 'Não foi possível cadastrar o usuário'})
    }
}

const listar = async (req, res)=>{
    try {
        const dados = await User.findAll()
        res.status(200).json(dados)
    } catch (err) {
        console.error('Não foi possível listar os dados dos usuários',err)
        res.status(500).json({message: 'Não foi possível listar os dados dos usuários'})
    }
}

const buscarPorId = async (req, res)=>{
    const id = req.params.id
    try {
        const dados = await User.findByPk(id)

        if(!dados){
            res.status(500).json({message: 'Não foi possível achar os dados do usuário'})
        }else{
            res.status(200).json(dados)
        }
    } catch (err) {
        console.error('Não foi possível buscar os dados do usuário', err)
        res.status(500).json({message: 'Não foi possível buscar os dados do usuário'})
    }
}

const excluir = async (req, res)=>{
    const id = req.params.id
    try {
        const dados = await User.findByPk(id)
        if(!dados){
            return res.status(500).json({message: 'Não foi possível achar os dados do usuário'})
        }else{
            await User.destroy({where: {idUsuario: id}})
            return res.status(200).json({message: 'Usuário excluído com sucesso!'})
        }
    } catch (err) {
        console.error('Não foi possível excluir os dados do usuário', err)
        res.status(500).json({message: 'Não foi possível excluir os dados do usuário'})
    }
}

const atualizar = async (req,res)=>{
    const id = req.params.id
    const valores = req.body
    try {
        let dados = await User.findByPk(id)
        if(!dados){
            return res.status(500).json({message: 'Não foi possível achar os dados do usuário'})
        }
        await User.update(valores, {where: {idUsuario: id}})
        dados = await User.findByPk(id)
        res.status(200).json(dados)
    } catch (err) {
        console.error('Não foi possível buscar os dados do usuário', err)
        res.status(500).json({message: 'Não foi possível buscar os dados do usuário'})
    }
}

module.exports = {cadastrar, listar, buscarPorId, excluir, atualizar}