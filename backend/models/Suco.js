const {DataTypes} = require('sequelize')
const db = require('../db/conn')

const Suco = db.define('suco', {
    idSuco:{
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },sabor:{
        type: DataTypes.ENUM('MORANGO', 'LARANJA', 'UVA'),
        allowNull: false
    },volume:{
        type:DataTypes.FLOAT,
        allowNull: false
    },qtde:{
        type:DataTypes.INTEGER,
        allowNull: false
    },preco:{
        type: DataTypes.DECIMAL(10,2),
        allowNull: false
    }
},{
    timestamps: false,
    tableName: 'Sucos'
})

module.exports = Suco