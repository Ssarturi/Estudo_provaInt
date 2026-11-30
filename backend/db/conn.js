const {Sequelize} = require('sequelize')

const db = new Sequelize('db_testes', 'root', 'SUA_SENHA_AQUI', {
    host: 'localhost',
    dialect: 'mysql',
    port: 3306
})

module.exports = db