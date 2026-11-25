import { test, expect, TestInfo } from '@playwright/test';
import { LoginPage } from '../pages/login_page';
import { HomePage } from '../pages/home_page';
import { KathflixApi } from '../api_helper/kathflix_api';

const SENHA_USUARIO_TESTE = 'Senha123'

// Apenas os cenários listados aqui (pelo nome do texto) precisam de um usuário criado
const CENARIOS_COM_USUARIO = ['login com sucesso']

let loginPage: LoginPage
let homePage: HomePage
const api = new KathflixApi()
let prefixo: string
let creatUser: string

function precisaDeUsuario(testInfo: TestInfo): boolean {
    return CENARIOS_COM_USUARIO.some((nome) => testInfo.title.includes(nome))
}

test.beforeEach(async ({page}, testInfo) => {
    loginPage = new LoginPage(page)
    homePage = new HomePage(page)

    if  (precisaDeUsuario(testInfo)) {
        prefixo = `autologin-${Date.now()}-${testInfo.workerIndex}-`
        creatUser = await api.criarUsuario(prefixo, SENHA_USUARIO_TESTE)
    }

    await loginPage.acessarSite()
})

test('login com sucesso', async({page}) => {
    //ACT
    await loginPage.login(creatUser, SENHA_USUARIO_TESTE)
    //ASSERT
    await expect(page).toHaveURL(/home.html/)
    await expect(homePage.username).toHaveText(`Usuário Automacao`)
})

