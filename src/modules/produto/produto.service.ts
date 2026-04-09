import{Injectable} from "@nestjs/common"

import { Produto } from "./produto.entity";

@Injectable()
export class ProdutoServise{
    async findAll(): Promise<Produto[]> {
        return Produto.find();
    }
}