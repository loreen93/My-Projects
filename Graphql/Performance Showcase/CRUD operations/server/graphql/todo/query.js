const { GraphQLInt, GraphQLList } = require("graphql");
const Todo = require("../../models/Todo");
const TodoType = require("./typeDef");

const getTodo = {
  type: TodoType,
  args: {
    id: { type: GraphQLInt },
  },
  resolve: async (parent, args, context, info) => {
    const get_todo = await Todo.findByPk(args.id);
    return get_todo;
  },
};

const getAllTodos = {
  type: new GraphQLList(TodoType),
  resolve: async () => {
    try {
      const get_todo = await Todo.findAll();
      return get_todo;
    } catch (error) {
      console.log("Unable to get all todos", error.message);
    }
  },
};

module.exports = { getTodo, getAllTodos };
