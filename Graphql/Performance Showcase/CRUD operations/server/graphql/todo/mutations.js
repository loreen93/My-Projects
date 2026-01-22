const { GraphQLString, GraphQLInt, GraphQLID } = require("graphql");
const TodoType = require("./typeDef");
const Todo = require("../../models/Todo");

const createTodo = {
  type: TodoType,
  args: {
    title: { type: GraphQLString },
    description: { type: GraphQLString },
    userId: { type: GraphQLInt },
  },
  resolve: async (parent, args, context, info) => {
    const create_todo = await Todo.create(args);
    return create_todo;
  },
};
const editTodo = {
  type: TodoType,
  args: {
    id: { type: GraphQLID },
    title: { type: GraphQLString },
    description: { type: GraphQLString },
    userId: { type: GraphQLInt },
  },
  resolve: async (parent, args, context, info) => {
    const { id, ...updateArgs } = args;
    console.log(args.id);
    const [rowsUpdated, [updatedTodo]] = await Todo.update(updateArgs, {
      where: { id },
      returning: true,
    });
    if (rowsUpdated === 0) {
      throw new Error("Todo not found");
    }

    return updatedTodo;
  },
};
const deleteTodo = {
  type: TodoType,
  args: {
    id: { type: GraphQLID },
  },
  resolve: async (parent, args, context, info) => {
    const get_todo = await Todo.findByPk(args.id);
    if (!get_todo) throw new Error("Todo not found");
    await get_todo.destroy();
    return get_todo;
  },
};
module.exports = { createTodo, editTodo, deleteTodo };
