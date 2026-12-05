import { test, expect, TestInfo } from '@playwright/test';
import { LoginPage } from '../pages/login_page';
import { HomePage } from '../pages/home_page';
import { ADMIN, KathflixApi } from '../api_helper/kathflix_api';
import { filme } from '../TesteDataAdmin/filmes';
import { catalogoPage } from '../pages/catalogo.page';

const SENHA_USUARIO_TESTE = 'Senha123'

// Apenas os cenários listados aqui (pelo nome do texto) precisam de um usuário criado
const CENARIOS_COM_USUARIO = ['login com sucesso', 'acessar perfil']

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

test.afterEach(async ({}, testInfo) => {
    if(precisaDeUsuario(testInfo)) {
        await api.limparPorPrefixo(prefixo)
    }

})

test('login com sucesso', async({page}) => {
    //ACT
    await loginPage.login(creatUser, SENHA_USUARIO_TESTE)
    //ASSERT
    await expect(page).toHaveURL(/home.html/)
    await expect(homePage.username).toHaveText(`Usuário Automacao`)
})

test('login com senha inválida', async({page}) => {

    await loginPage.login(ADMIN.email, 'senhaerrada')
    await expect(loginPage.error).toHaveText('E-mail ou senha inválidos')
})

test('acessar perfil', async({page}) => {
    await loginPage.login(creatUser, SENHA_USUARIO_TESTE)
    await expect(page).toHaveURL(/home.html/)
    await expect(homePage.profile).toBeVisible()
    await homePage.acessarPerfil()
    await expect(page).toHaveURL(/profile.html/)
})

 let idFilme: number
 let catagolo: catalogoPage

 test.beforeAll(async () => {

    await api.loginAdmin()
    
    const resposta = await api.criarTitulo(filme)
    idFilme = resposta.id
})

  test.afterAll(async ({}) => {

    if (idFilme !== undefined) {
        await api.removerTitulo(idFilme)
    }
    
 })

 test('verificar se o catalogo está preenchido', async ({page}) => {
    await loginPage.login(ADMIN.email, ADMIN.password)
    await expect(page).toHaveURL(/home.html/)

    const mensagem = page.getByText('Nenhum título encontrado')

     await expect(mensagem).toBeHidden()

 })

 test('Verificar cadastro de filme via API', async ({page}) => {

    await loginPage.login(ADMIN.email, ADMIN.password)
    await expect(page).toHaveURL(/home.html/)

    catagolo = new catalogoPage(page)

    await catagolo.buscarFilme(filme.title)

    const card = page.locator('article.card').filter({
        hasText: filme.title
    }).first()

    await expect(card).toBeVisible()

 })

test('favoritar Tarzan', async ({ page }) => {
    await loginPage.login(ADMIN.email, ADMIN.password)

    await expect(page).toHaveURL(/home.html/)

    catagolo = new catalogoPage(page)

    await catagolo.favoritarFilme()
})
