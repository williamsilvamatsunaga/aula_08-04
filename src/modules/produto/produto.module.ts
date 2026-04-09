import { Module } from "@nestjs/common";
import { ProdutoController } from "./produto.controller";
import { ProdutoServise } from "./produto.service";

@Module({
    imports: [],
    controllers: [ProdutoController],
    providers: [ProdutoServise],
})
export class ProdutoModule {}