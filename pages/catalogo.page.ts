import {Page, Locator} from "@playwright/test";
import { LoginPage } from "./login_page";
import { KathflixApi } from "../api_helper/kathflix_api";
import { filme } from "../TesteDataAdmin/filmes";

export class catalogoPage {

    readonly page: Page
    readonly titulo: Locator
    readonly categoria: Locator
    readonly tipo: Locator
    readonly ano: Locator
    readonly descricao: Locator
    readonly imagemdecapa: Locator
    readonly linkdovideo: Locator
    readonly adicionar: Locator


    constructor (page: Page) {
        this.page = page
        this.titulo = page.getByTestId('title-name')
        this.categoria = page.getByTestId('title-genre')
        this.tipo = page.getByTestId('title-type')
        this.ano = page.getByTestId('title-year')
        this.descricao = page.getByTestId('title-description')
        this.imagemdecapa = page.getByTestId('title-cover-file')
        this.linkdovideo = page.getByTestId('title-video-url')
        this.adicionar = page.getByTestId('admin-add-title')

    }

    async buscarFilme(){
        await this.page.getByPlaceholder('Buscar').fill('Tarzan')
    }

    async favoritarFilme(){
        
    }
}
