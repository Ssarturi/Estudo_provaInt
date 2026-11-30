const Usuario = require('./Usuario')
const Perfume = require('./Perfume')

Usuario.hasMany(Perfume, {
    foreignKey: { name: 'idUsuario', allowNull: true },
    as: 'usuarioPerfume',
    onDelete: 'SET NULL'
})

Perfume.belongsTo(Usuario, {
    foreignKey: { name: 'idUsuario', allowNull: true },
    as: 'perfumeUsuario'
})

module.exports = {Usuario, Perfume}