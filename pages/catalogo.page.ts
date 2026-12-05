import {Page, Locator, expect } from "@playwright/test";
import { LoginPage } from "./login_page";
import { filme } from "../TesteDataAdmin/filmes";


export class catalogoPage {

    readonly page: Page
    readonly buscar: Locator
    readonly card: Locator
    readonly favorito: Locator
    

    constructor (page: Page) {
        this.page = page
        this.buscar = page.getByTestId('search-input')
        this.card = page.getByRole('article');
        this.favorito = page.getByTestId('fav-toggle')
       
    }

    async buscarFilme(filme: string) {
    await this.buscar.fill(filme)
}

 async favoritarFilme() {
    const cardTarzan = this.page.locator('article.card').filter({
        hasText: 'Tarzan'
    }).first()

    await expect(cardTarzan).toBeVisible()

    const botaoFavorito = cardTarzan.locator('#fav-toggle')

    await botaoFavorito.click()
}}
