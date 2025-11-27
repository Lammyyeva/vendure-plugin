import { DeepPartial, EntityId, ID, VendureEntity } from "@vendure/core";
import { CustomProduct } from "../../product-plugin/entities/product.entity";
import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class ProductItem extends VendureEntity{
    constructor(input?: DeepPartial<ProductItem>){
        super(input)
    
}

    @Column({
        nullable: false
    })
    discount: number;

    @Column({
        nullable: false
    })
    price: number;

    @Column({
        nullable: false
    })
    quantity: number;

    @ManyToOne(() => CustomProduct, (product) => product.items, {nullable: false})
    product: CustomProduct;

    @EntityId({nullable: false})
    productId: ID;
}