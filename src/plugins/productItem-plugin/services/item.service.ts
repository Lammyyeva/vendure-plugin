import { RequestContext, TransactionalConnection } from "@vendure/core";
import { ProductItem } from "../entities/item.entity";
import { CreateItemInput } from "../types/item";
import { Injectable } from '@nestjs/common';


@Injectable()
export class ItemsService{
    constructor( 
        private readonly connection: TransactionalConnection
    ){}

    async addItem(ctx: RequestContext, data: CreateItemInput){
        const item = await this.connection.getRepository(ctx, ProductItem).save(data);
        console.log('item service: ', item);
        
        return item;
    }
}