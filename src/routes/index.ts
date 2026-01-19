import type { FastifyInstance } from 'fastify' //importa o FastifyInstance(tipagem)

async function routes(fastify: FastifyInstance): Promise<void> { //função de rotas

    fastify.get('/health', async () => { //rota get
        return {
            status: 'Ok',
            message: 'DevBills API rodando normalmente'
        }
    })
}

export default routes //exporta a função de rotas