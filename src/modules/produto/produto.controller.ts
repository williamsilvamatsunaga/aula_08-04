import { Controller, Get, Render } from "@nestjs/common";
import { ProdutoServise } from "./produto.service";
import { promises } from "dns";

@Controller('produtos')
export class ProdutoController {

    constructor(private produtoService: ProdutoServise){}

    @Get()
    @Render('produto/inicial')
    async inicial(): Promise<object> {

        const listaProdutos = await this.produtoService.findAll();

        return {
            titulo: 'Consulta de Produtos',
            produtos: listaProdutos
        }
    }
}