const User = require('./User')
const Suco = require('./Suco')

User.hasMany(Suco,{
    foreignKey: 'idUser',
    as: 'usuarioSuco',
    onDelete: 'CASCADE'
})

Suco.belongsTo(User,{
    foreignKey: 'idUser',
    as: 'sucoUsuario',
    allowNull: false
})

module.exports = {User, Suco}