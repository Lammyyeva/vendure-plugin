import {MigrationInterface, QueryRunner} from "typeorm";

export class Generate1764225823236 implements MigrationInterface {

   public async up(queryRunner: QueryRunner): Promise<any> {
        await queryRunner.query(`CREATE TABLE "product_item" ("createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), "id" SERIAL NOT NULL, "discount" integer NOT NULL, "price" integer NOT NULL, "quantity" integer NOT NULL, "productId" integer NOT NULL, CONSTRAINT "PK_83c3b7a80f6fe1d5ad7fa05a2a2" PRIMARY KEY ("id"))`, undefined);
        await queryRunner.query(`CREATE TABLE "custom_product" ("createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), "id" SERIAL NOT NULL, "description" text NOT NULL, "name" character varying NOT NULL, CONSTRAINT "PK_d07c98f94059df5929e26718445" PRIMARY KEY ("id"))`, undefined);
        await queryRunner.query(`ALTER TABLE "product_item" ADD CONSTRAINT "FK_5be351f01d190ba6c78adc013a9" FOREIGN KEY ("productId") REFERENCES "custom_product"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`, undefined);
   }

   public async down(queryRunner: QueryRunner): Promise<any> {
        await queryRunner.query(`ALTER TABLE "product_item" DROP CONSTRAINT "FK_5be351f01d190ba6c78adc013a9"`, undefined);
        await queryRunner.query(`DROP TABLE "custom_product"`, undefined);
        await queryRunner.query(`DROP TABLE "product_item"`, undefined);
   }

}
