const { GraphQLString, GraphQLInt, GraphQLID } = require("graphql");
const UserType = require("./typeDef");
const User = require("../../models/User");

const createUser = {
  type: UserType,
  args: {
    firstname: { type: GraphQLString },
    lastname: { type: GraphQLString },
    phone: { type: GraphQLString },
    email: { type: GraphQLString },
  },
  resolve: async (parent, args, context, info) => {
    const user = await User.create(args);
    return user;
  },
};

const editUser = {
  type: UserType,
  args: {
    id: { type: GraphQLID },
    firstname: { type: GraphQLString },
    lastname: { type: GraphQLString },
    phone: { type: GraphQLString },
    email: { type: GraphQLString },
  },
  resolve: async (parent, args, context, info) => {
    const { id, ...updateArgs } = args;
    console.log(args.id);
    const [rowsUpdated, [updatedUser]] = await User.update(updateArgs, {
      where: { id },
      returning: true,
    });
    if (rowsUpdated === 0) {
      throw new Error("User not found");
    }

    return updatedUser;
  },
};

const deleteUser = {
  type: UserType,
  args: {
    id: { type: GraphQLID },
  },
  resolve: async (parent, args, context, info) => {
    const user = await User.findByPk(args.id);
    if (!user) throw new Error("User not found");
    await user.destroy();
    return user;
  },
};

module.exports = { createUser, editUser, deleteUser };
