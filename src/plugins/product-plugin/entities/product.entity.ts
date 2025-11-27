import { DeepPartial, VendureEntity } from "@vendure/core";
import { ProductItem } from "../../productItem-plugin/entities/item.entity";
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class CustomProduct extends VendureEntity{
    constructor(input?: DeepPartial<CustomProduct>){
        super(input);
    }

    @Column("text",{
        nullable: false
    })
    description: string;

    @Column({
        nullable: false
    })
    name: string;

    @OneToMany(() => ProductItem, (item) => item.product)
    items: ProductItem[]
}
