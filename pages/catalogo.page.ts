import {Page, Locator} from "@playwright/test";
import { LoginPage } from "./login_page";
import { filme } from "../TesteDataAdmin/filmes";

export class catalogoPage {

    readonly page: Page
    readonly buscar: Locator
    readonly categoria: Locator
    readonly ordenar: Locator
    readonly favorito: Locator
    

    constructor (page: Page) {
        this.page = page
        this.buscar = page.getByTestId('search-input')
        this.categoria = page.getByTestId('category-select')
        this.ordenar = page.getByTestId('sort-select')
        this.favorito = page.getByTestId('fav-toggle')
       
    }

    async buscarFilme(Filme: string){
        await this.page.getByPlaceholder('Buscar').fill('Tarzan')
    }

    async favoritarFilme(){
        await this.favorito.click()
    }
}
