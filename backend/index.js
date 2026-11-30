const express = require('express')
const cors = require('cors')
const app = express()

const UsuarioController = require('./controller/usuario.controller')
const PerfumeController = require('./controller/perfume.controller')
const db = require('./db/conn')

const hostname =  'localhost' 
const PORT = 3000

//-----------------MIDDLEWARE---------------
app.use(express.urlencoded({extended: true}))
app.use(express.json())
app.use(cors())
//------------------------------------------
//-----------------ROTAS--------------------
app.post('/usuario', UsuarioController.cadastrar)
app.get('/usuario/:id', UsuarioController.buscarPorId)

app.post('/perfume', PerfumeController.cadastrar)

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