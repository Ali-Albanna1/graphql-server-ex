export const typeDefs = `#graphql
 
    type Game {
        id: ID!
        title: String!
        platform: [String!]!

        #relationship
        reviews: [Review!] # can be nullable as whole if game dose not have any reviews but if the review it self cant

    }

    type Review {
       
       id: ID!
       rating: Int!
       content: String!

       #relationships
       game: Game!
       author: Author!

    }

    type Author {
       
       id: ID!
       name: String!
       verified: Boolean!

       #relation
       reviews: [Review!]
    }
  

  #   Type query is mandatory 
  #   defines the entry point to the graph 
  # The "Query" type is special: it lists all of the available queries that
  # clients can execute, along with the return type for each.

  type Query {
    reviews: [Review] #return reviews array
    review(id: ID!): Review #to get single review by id
    games: [Game]
    game(id: ID!): Game
    authors: [Author]
    author(id:ID!): Author
  }

  # for add delete or update 
  type Mutation{
    addGame(game: AddGameInput!): Game
    deleteGame(id: ID! ) : [Game]
    updateGame( id:ID!, edits: EditGameInput! ) : Game 

  }
  # collection of fields to create a game instead of passing all fields of game as argument in add mutation
  #single argument 
  input AddGameInput {
    title: String!
    platform: [String!]!
  }
  
   input EditGameInput {
    title: String
    platform: [String!]
  }
  

`



//data types 
// int, float, string, boolean, ID