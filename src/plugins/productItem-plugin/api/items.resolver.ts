import { Ctx, RequestContext, Transaction } from "@vendure/core";
import { ItemsService } from "../services/item.service";
import { ProductItem } from "../entities/item.entity";
import {Resolver, Mutation, Args} from  '@nestjs/graphql'
import { CreateItemInput } from "../types/item";


@Resolver()
export class ItemsResolver {
    constructor(
        private readonly itemsService: ItemsService
    ){}

    @Mutation()
    @Transaction()
    async addItem(
        @Ctx() ctx: RequestContext,
        @Args('input', {type: () => String}) input: CreateItemInput
    ){

        const data = {
            price: input.price,
            discount: input.discount,
            quantity: input.quantity,
            productId: input.productId
        };

        const item = this.itemsService.addItem(ctx, data);
        return item;
    }

}