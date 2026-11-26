const {DataTypes} = require('sequelize')
const db = require('../db/conn')

const User = db.define('usuario', {
    idUsuario:{
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },nome:{
        type:DataTypes.STRING(30),
        allowNull: false
    },email:{
        type: DataTypes.STRING(100),
        allowNull: false,
        unique: true
    },cpf:{
        type: DataTypes.STRING(11),
        allowNull: false,
        unique: true
    },telefone:{
        type: DataTypes.STRING(11),
        allowNull: false,
        unique: true
    }
},{
    timestamps: false,
    tableName: 'Usuários'
})

module.exports = User 