const express = require('express')
const cors = require('cors')
const app = express()

const userController = require('./controller/user.controller')
const sucoController = require('./controller/suco.controller')
const db = require('./db/conn')

const hostname =  'localhost' 
const PORT = 3000

//-----------------MIDDLEWARE---------------
app.use(express.urlencoded({extended: true}))
app.use(express.json())
app.use(cors())
//------------------------------------------
//----------------ROTAS---------------------
app.post('/usuario', userController.cadastrar)
app.get('/usuarios', userController.listar)
app.get('/usuario/:id', userController.buscarPorId)
app.delete('/usuario/:id', userController.excluir)
app.put('/usuario/:id', userController.atualizar)

app.post('/suco', sucoController.cadastrar)

app.get('/',(req,res)=>{
    res.status(200).json({message: 'Aplicação rodando!!!'})
})
//------------------------------------------
//-------------SERVER-----------------------
require('./models/rel')
db.sync()
.then(()=>{
    app.listen(PORT, hostname, ()=>{
        console.log(`Servidor rodando em http://${hostname}:${PORT}`)
    })
})
.catch((err)=>{
    console.error('Erro de conexão com o banco de dados!',err)
})