import {  GraphQLString, GraphQLInt, GraphQLList, GraphQLNonNull,  } from 'graphql';
import { AppError } from '../../../common/utils/globalErrorHandling';
import { UserGender, UserType } from './auth.type';
import { createUserArgs } from './auth.args';
import authService from '../auth.service';



let users = [
    { id: 1, name: "bahaa", age: 23, gender: "female" },
    { id: 2, name: "nour", age: 23, gender: "female" },
    { id: 3, name: "ali", age: 26, gender: "male" },
    { id: 4, name: "sara", age: 23, gender: "female" },
  ];
  
 
  
  export class AuthFields {
    constructor() {}
  
    query = () => {
      return {
        getUser: {
          type: UserType,
          args: {
            id: { type: new GraphQLNonNull(GraphQLInt) },
          },
          resolve: (parent: any, args: any) => {
            const { id } = args;
            return users.find((user) => user.id == id);
          },
        },
  
        getUsers: {
          type: new GraphQLList(UserType),
          resolve: (parent: any, args: any) => {
            return users;
          },
        },
      };
    };
    mutation = ()=>{
        return {
            createUser: {
                type: UserType,
                args: createUserArgs
                ,
                resolve: (parent:any, args:any) => {
                  return authService.createUser(args,users)
                }
              }
        }
    }
  }