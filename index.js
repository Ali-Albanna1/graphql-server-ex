import { ApolloServer } from "@apollo/server";

import { startStandaloneServer } from "@apollo/server/standalone";

//db 
import db from './_db.js'

// types
import { typeDefs } from "./schema.js";

const resolvers = {
    // match type name in typedefs (Query)
    Query: {
        games(){
            return db.games
        }, 
        game(_, args){
            return db.games.find((game)=> game.id === args.id ) 
        },
        authors(){
            return db.authors
        },
        author(_, args){
            return db.authors.find((author)=> author.id === args.id ) 
        },
        reviews(){
            return db.reviews
        },
        review(_, args){
            return db.reviews.find((review)=> review.id === args.id ) 
        },
        
    },

    // nested queries for relations not inside Query in schema 
    // not an entry points so put outside Query in resolver
    // new property 

   Game: {
        // parent reference to access id from to the parent resolver (game) above 

        // to return reviews associated with the id

        reviews(parent) {
            return db.reviews.filter((rev)=>rev.game_id === parent.id)

        }

    },
    Author: {
        reviews(parent){
             return db.reviews.filter((rev)=>rev.author_id === parent.id)
        }
    },

    Review: {
        author(parent){
            return db.authors.find((au)=> au.id === parent.author_id)
        },
        game(parent){
            return db.games.find((game)=> game.id === parent.game_id)
        }
    },

    Mutation: {

        
        deleteGame(_, args){
            db.deletedGames = db.games.filter((game)=> game.id !== args.id)

            return db.deletedGames
        },

         addGame(_,args){
          let game= {
            ...args.game, //game is variable in mutation 
            id: Math.floor(Math.random()* 10000).toString()
          }   
          db.games.push(game)

          return game 
        },
        updateGame(_, args){

            db.games = db.games.map((g)=>{
                if (g.id === args.id){
                    return{...g, ...args.edits}
                }

                return g
            })
            return db.games.find((g) => g.id === args.id)
        }

       

    }
    


}

// server setup
// The ApolloServer constructor requires two parameters: your schema
// definition and your set of resolvers.
const server = new ApolloServer({

    // typeDefs  description of the relationship and data types (schema) 
    typeDefs,
     
    // resolvers functions determine how to respond to query's returning data (handle queries)
    resolvers
})


// Passing an ApolloServer instance to the `startStandaloneServer` function:
//  1. creates an Express app
//  2. installs your ApolloServer instance as middleware
//  3. prepares your app to handle incoming requests
const {url} = await startStandaloneServer(server, {
    listen: { port: 4000},

})

console.log(`🚀  Server ready at: ${url}`)