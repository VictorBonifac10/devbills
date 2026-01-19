import app from "./app.js" //importando app
import dotenv from "dotenv"
dotenv.config();

const PORT = Number(process.env.PORT);

const startServer = async () => { //função que inicia o servidor (é assíncrona pois pode demorar)

    try {
        await app.listen({ port: PORT }).then(() => { //sobe o servidor na porta 3001 através do app.listen(fastify)
            console.log(`Servidor rodando na ${PORT}`) //servidor rodando
        })

    } catch (error) {
        console.error(error) //caso de erro
    }
}

startServer() //chamando a funcao