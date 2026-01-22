const express = require("express");
const { ApolloServer } = require("@apollo/server");
const { expressMiddleware } = require("@apollo/server/express4");
const bodyParser = require("body-parser");
const cors = require("cors");
const { default: axios } = require("axios");

const { USERS } = require("./user");
const { TODOS } = require("./todo");

async function startServer() {
  const app = express();
  const server = new ApolloServer({
    typeDefs: `
  type Address {
      street: String!
      suite: String
      city: String!
      zipcode: String!
  }
  type  User {
    id: ID!
    name:String!
    username:String!
    email:String!
    website:String!
    phone:String!
    address:Address!
  }
  type Todo {
    id: ID!
    title: String!
    completed: Boolean
    user:User!
  }
  type Query {
    getAllUsers: [User]
    getUser(id:ID!): User
    getTodos: [Todo]
    getTodoById(id: ID!): Todo 
  }
`,

    resolvers: {
      Todo: {
        user: (todo) => USERS.find((e) => e.id == todo.id),
      },

      Query: {
        getAllUsers: () => USERS,
        getUser: (parent, { id }) => USERS.find((e) => e.id == id),
        getTodos: () => TODOS,
        getTodoById: (parent, { id }) => {
          const todo = TODOS.find((t) => t.id == id);
          if (todo) {
            return {
              ...todo,
              user: USERS.find((u) => u.id == todo.userId),
            };
          }
          return null; // Return null if no todo is found
        },
      },
    },
  });
  app.use(bodyParser.json()); //Middleware
  app.use(cors()); //Middleware
  await server.start();
  app.get("/", (req, res) => {
    res.send("Welcome to GraphQL");
  });
  app.use("/graphql", expressMiddleware(server));
  app.listen(8000, () => console.log(`Server is running at 8000`));
}
startServer();
//https://www.youtube.com/watch?v=DWFKT64BzTM
