import { GraphQLEnumType, GraphQLInt, GraphQLObjectType, GraphQLString } from "graphql";


export const UserType = new GraphQLObjectType({

    name: "getUsers",
    fields: {
      id: { type: GraphQLInt },
      age: { type: GraphQLInt },
      name: { type: GraphQLString },
      gender: { type: GraphQLString },
    },
  });

  
export  const UserGender = new GraphQLEnumType({
    name:"UserGender",
    values:{
        male:{value:"male"},
        female:{value:"female"},
    }
  })