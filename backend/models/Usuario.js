const {DataTypes} = require('sequelize')
const db = require('../db/conn')

const Usuario = db.define('usuario', {
    idUsuario: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
    },nome:{
        type: DataTypes.STRING(50),
        allowNull: false
    },cpf:{
        type: DataTypes.STRING(11),
        unique: true,
        allowNull: false
    },telefone:{
        type: DataTypes.STRING(11),
        unique: true,
        allowNull: false
    },email:{
        type: DataTypes.STRING(100),
        unique: true,
        allowNull: false
    }
},{
    timestamps: false,
    tableName: 'usuario'
})

module.exports = Usuario 