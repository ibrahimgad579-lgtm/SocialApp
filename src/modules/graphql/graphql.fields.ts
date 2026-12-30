import { GraphQLSchema, GraphQLObjectType, } from 'graphql';
import { AuthFields } from '../auth/graphql/auth,field';
const authFields = new AuthFields()


  
 
  export const graphql_schema = new GraphQLSchema({
    query: new GraphQLObjectType({
      name: "query",
      fields: {
        ...authFields.query()
      }
    }),
    mutation: new GraphQLObjectType({
      name: "mutation",
      fields: {
        ...authFields.mutation()
    }
})
  })
