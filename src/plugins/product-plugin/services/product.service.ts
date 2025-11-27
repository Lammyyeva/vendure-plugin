import { RequestContext, TransactionalConnection } from "@vendure/core";
import { CreateProductInput, IPaginationOption, ISearchOption } from "../types/product";
import { Injectable } from '@nestjs/common';
import { CustomProduct } from "../entities/product.entity";
import { ILike } from 'typeorm';

@Injectable()
export class ProductService{
    constructor(
        private readonly connection: TransactionalConnection
    ){}

    async getProducts(ctx: RequestContext, pagination: IPaginationOption){
        const {take, skip} = pagination;
        return await this.connection.getRepository(ctx, CustomProduct).find({
            relations:{
                items: true
            },
            take,
            skip
        });
    }

    async addProduct(ctx: RequestContext, data: CreateProductInput){

        return await this.connection.getRepository(ctx, CustomProduct).save(data);
    }

    async search(ctx: RequestContext, searchData: any){
        const {search, skip, take} = searchData;
        return await this.connection.getRepository(ctx, CustomProduct).find({
            relations: {
                items: true
            },
            where:[ 
                {name: ILike(`%${search}%`)},
                {description: ILike(`%${search}%`)}
            ],
            skip,
            take
        })
    }
}