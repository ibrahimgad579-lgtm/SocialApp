import { GraphQLInt, GraphQLNonNull, GraphQLString } from "graphql";
import { UserGender } from "./auth.type";


export const createUserArgs = {
    
    id: { type: new GraphQLNonNull(GraphQLInt) },
    name: { type: new GraphQLNonNull(GraphQLString) },
    age: { type: new GraphQLNonNull(GraphQLInt) },
    gender: {
      type: new GraphQLNonNull(UserGender)

    },
}