const sequelize = require('sequelize')//

const conexao = new sequelize ('defaultdb','avnadmin','AVNS_xxq_D5cIMfk-N8H6hlY',{
    host: 'musicpich-aandremeleti-b64b.g.aivencloud.com',
    port: 14263,
    dialect: 'mysql',
    dialectOptions:{
        ssl:{
            require: true,
            rejectUnauthorized: false        }
    },
    logging: false
})

async function testarConexão(){
    try{
        await conexao.authenticate()
        console.log('Conexão bem sucedida!')
    }
    catch(err){
        console.log('Erro de conexão:')
    }  
}

testarConexão()

module.exports = conexao