import Fastify from "fastify"; //importa o fastify para a criação do servidor
import type { FastifyInstance } from "fastify"; //importa apenas o tipo, não código
import routes from "./routes/index.js" //importa as rotas

const app: FastifyInstance = Fastify({ //aqui criamos o servidor e atribuimos a var. app
    logger: true //log automatico (exibe no servidor requesições, respostas e erros)
})

app.register(routes) //Adiciona funcionalidades/plugins ao app, neste caso adicona as rotas

export default app //exporta app