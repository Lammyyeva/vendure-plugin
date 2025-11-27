import { Ctx, RequestContext, Transaction } from "@vendure/core";
import { ProductService } from "../services/product.service";
import {Resolver, Mutation, Args, Query} from  '@nestjs/graphql'
import { CreateProductInput, IPaginationOption, ISearchOption } from "../types/product";
import { CustomProduct } from "../entities/product.entity";

@Resolver()
export class ProductsResolver{
    constructor(
        private readonly productsService: ProductService
    ){}

    @Query()
    @Transaction()
    async getProductsWithItems(@Args('option', {type: () => String}) option: IPaginationOption, @Ctx() ctx: RequestContext,): Promise<CustomProduct[]>{
        const pagination = {
            skip: option.skip,
            take: option.take
        }
        console.log('optiono: ', option);
        console.log('pagination: ', pagination);

        
        return await this.productsService.getProducts(ctx, pagination);
    }

    @Query()
    @Transaction()
    async searchProduct(@Ctx() ctx: RequestContext, @Args('input', {type: () => String}) input: ISearchOption): Promise<CustomProduct[]>{
        const data = {
            skip: input.pagination.skip,
            take: input.pagination.take,
            search: input.search
        }
        console.log('searchOptions: ', data);
        
        return await this.productsService.search(ctx, data);
    }

    @Mutation()
    @Transaction()
    async addProduct(@Ctx() ctx: RequestContext,
    @Args('input', { type: () => String }) input: CreateProductInput ){

                const data = {
            name: input.name,
            description: input.description
        }

        const product = await this.productsService.addProduct(ctx, data);        

        return product;
    }
}