const express = require("express");
const app = express();
const cors = require("cors");
const db = require("./config/config");
const { graphqlHTTP } = require("express-graphql"); //Middleware to handle GraphQL requests.
const { GraphQLObjectType, GraphQLSchema } = require("graphql"); //GraphQL utilities to define schema.
const userMutations = require("./graphql/user/mutations");
const userQuery = require("./graphql/user/query");
const todoMutations = require("./graphql/todo/mutations");
const todoQuery = require("./graphql/todo/query");

// CORS configuration
app.use(
  cors({
    origin: "http://localhost:3000", // Replace with our client's origin
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

//GraphQL Schema Objects:
const Query = new GraphQLObjectType({
  name: "Query",
  fields: {
    ...userQuery,
    ...todoQuery,
  },
});
const Mutation = new GraphQLObjectType({
  name: "Mutation",
  fields: () => ({
    ...userMutations,
    ...todoMutations,
  }),
});

//Setting Up GraphQL Middleware
app.use(
  "/graphql",
  graphqlHTTP({
    graphiql: true, //GraphiQL interface, a tool for testing GraphQL queries.
    schema: new GraphQLSchema({
      query: Query,
      mutation: Mutation,
    }),
  })
);
db.sequelize.sync().then(() => {
  app.listen(8000, () => {
    console.log(`Server is running on port 8000 .`);
  });
});
