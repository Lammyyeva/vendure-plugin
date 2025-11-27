import { PluginCommonModule, VendurePlugin } from "@vendure/core";
import { ProductService } from "./services/product.service";
import { adminApiExtensions } from "./api/api-extension";
import { ProductsResolver } from "./api/product.resolver";
import { CustomProduct } from "./entities/product.entity";

@VendurePlugin({
    imports: [PluginCommonModule],
    providers: [ProductService],
    entities: [CustomProduct], 
    adminApiExtensions: {
        schema: adminApiExtensions,
        resolvers: [ProductsResolver]
    },
    compatibility: '^3.0.0',
})

export class ProductPlugin{}