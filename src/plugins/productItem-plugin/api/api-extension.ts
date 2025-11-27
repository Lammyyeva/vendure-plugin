import { gql } from 'graphql-tag';

export const adminApiExtensions = gql`

type ProductItem implements Node{
id: ID!
createdAt: DateTime!
updatedAt: DateTime!
price: Int!
discount: Int!
quantity: Int!
productId: Int!
}

extend type Mutation{
addItem(input: CreateItemInput!): ProductItem!
}

input CreateItemInput{
price: Int!
discount: Int!
quantity: Int!
productId: Int!
}
`;