import { gql } from 'graphql-tag';

export const adminApiExtensions = gql`
type CustomProduct implements Node{
id: ID!
createdAt: DateTime!
updatedAt: DateTime!
description: String!
items: [ProductItem!]!
name: String!
}

extend type Query{
getProductsWithItems(option: CustomProductOptions!): [CustomProduct!]!
searchProduct(input: SearchOption!): [CustomProduct!]
}

input CustomProductOptions{
skip: Int!
take: Int!
}

input SearchOption{
pagination: CustomProductOptions!
search: String!
}

extend type Mutation{
addProduct(input: CreateCustomProductInput!): CustomProduct!
}


input CreateCustomProductInput{
name: String!
description: String!
}
`;