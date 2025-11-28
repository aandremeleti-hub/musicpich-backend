const express = require('express')//importa o express
const cors = require('cors')//importa o cors
const router = require('./routes/router')//importa as rotas

const app = express()//cria a aplicação express

app.use(cors())//habilita o cors
app.use(express.json())//habilita o json nas requisições
app.use('/', router)//habilita as rotas

const port = 8081
app.listen(port, () => {
  console.log(`Servidor rodando  http://localhost:${port}`)
})