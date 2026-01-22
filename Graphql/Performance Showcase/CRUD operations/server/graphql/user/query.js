const { GraphQLInt, GraphQLList } = require("graphql");
const User = require("../../models/User");
const UserType = require("./typeDef");

const getUser = {
  type: UserType,
  args: {
    id: { type: GraphQLInt },
  },
  resolve: async (parent, args, context, info) => {
    const user = await User.findByPk(args.id, {
      include: ["todos"],
    });
    return user;
  },
};

const getAllUsers = {
  type: new GraphQLList(UserType),
  resolve: async () => {
    try {
      const users = await User.findAll();
      return users;
    } catch (error) {
      console.log("Unable to get all users", error.message);
    }
  },
};

module.exports = { getUser, getAllUsers };
