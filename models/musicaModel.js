const {DataTypes} = require('sequelize')
const conexao = require('../config/dbConfig')

const Musicas = conexao.define('Musicas',{//definindo o modelo Musicas
    id:{
        type: DataTypes.INTEGER,
        primaryKey: true,//usamos para definir id como chave primaria
        autoIncrement: true
    },
    nome:{
        type: DataTypes.STRING
    },
    cantor:{
        type: DataTypes.STRING
    },
    link:{
        type: DataTypes.STRING
    },
    capa:{
        type: DataTypes.STRING
    }
})

Musicas.sync()//cria a tabela no banco de dados

module.exports = Musicas