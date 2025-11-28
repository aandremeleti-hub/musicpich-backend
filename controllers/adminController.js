const MusicasModels = require("../models/musicaModel")

class adminController {

    static async listarMusicas(req, res) {//metodo para listar todas as musicas
        const musicas = await MusicasModels.findAll()//lista todas as musicas do banco de dados, await usado pq é uma operação assincrona
        res.json(musicas)
    }

    static async cadastrarMusica(req, res) {//metodo para adicionar uma musica
        try {

            const { nome, cantor, link, capa } = req.body//pega os dados do corpo da requisição

            const novaMusica = await MusicasModels.create({ nome, cantor, link, capa })//cria uma nova musica no banco de dados
            res.json({ message: 'Musica cadastrada com sucesso!', dados: novaMusica })

        } catch (err) {
            res.json({ message: 'Erro ao cadastrar musica' })
        }

    }

    static async alterarMusica(req, res) {
        try {

            const id = req.params.id
            const novaMusica = req.body

            const musicaSelecionada = await MusicasModels.findByPk(id)

            const musicaAlterada = await musicaSelecionada.update(novaMusica)

            res.json({ message: 'Musica alterada com sucesso!', dados: musicaAlterada })
        }
        catch (err) {

            res.json({ message: 'Erro ao alterar musica' })

        }
    }

    static async deletarMusica(req, res) {
        try{
            const id = req.params.id

            const musicaSelecionada = await MusicasModels.findByPk(id)//busca a musica pelo id

            await musicaSelecionada.destroy()//deleta a musica selecionada

            res.json({message: 'Musica deletada com sucesso!'})
            
        } catch(err){
            res.json({message: 'Erro ao deletar musica'})
        }
    }
}
module.exports = adminController