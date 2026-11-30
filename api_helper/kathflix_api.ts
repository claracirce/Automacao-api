import { ApiBase, json } from "./common_api.js";
import { catalogoPage } from "../pages/catalogo.page.js";
import { filme } from "../TesteDataAdmin/filmes.js";

export const BASE_URL = process.env.KATHFLIX_URL ?? 'http://localhost:3000'
export const ADMIN = {email: 'admin@kathflix.com', password: 'admin123'}

export class KathflixApi extends ApiBase {
    constructor(baseUrl: string = BASE_URL) {
        super(baseUrl)
    }
    // ---- autenticação ----
    async login(email: string, password: string): Promise<string>{
        const r = await this.post<{token: string}>('/api/auth/login', {email, password})
        this.token = r.token
        return r.token
    }

    loginAdmin() {
        return this.login(ADMIN.email, ADMIN.password)
    }
    // setup / teardown

    resetBanco(){
        return this.post('/api/test/reset')
    }

    // cria usuário comum e devolve um email, o email começa com prefixo, para o clearup achar depois

    async criarUsuario(prefixo: string, password: string, extra: json = {}): Promise<string>{
            const email = `${prefixo}user@KathflixApi.com`
        await this.post('/api/test/seed', {
            users: [{
                name: 'Usuário Automacao',
                email,
                password,
                role: 'user',
                ...extra
            }]
        })
        return email
    }

    // Remove usuários que começam com o prefixo.
    limparPorPrefixo(prefixo: string) {
        return this.delete('/api/test/clearup', {prefix: prefixo})
    }

    criarTitulo(filme: json){
        return this.post('/api/adimin/titles', {filme})

    }

    removeTitulo(prefixo: string){
        return this.delete('/api/adimin/titles', {prefix: prefixo})
    }

    favoritarFilme(filme: json){
        return this.post('/api/favorites', {filme})
    }

}