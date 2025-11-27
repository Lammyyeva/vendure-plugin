import { PluginCommonModule, VendureEntity, VendurePlugin } from "@vendure/core";
import { ProductItem } from "./entities/item.entity";
import { ItemsResolver } from "./api/items.resolver";
import { ItemsService } from "./services/item.service";
import { adminApiExtensions } from "./api/api-extension";

@VendurePlugin({
    imports: [PluginCommonModule],
    entities: [ProductItem],
    providers: [ItemsService],
    adminApiExtensions: {
        schema: adminApiExtensions,
        resolvers: [ItemsResolver]
    },
    compatibility: '^3.0.0',
})

export class ProductItemPlugin{}