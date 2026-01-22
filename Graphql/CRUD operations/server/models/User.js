const { DataTypes } = require("sequelize");
const db = require("../config/config");
const Todo = require("./Todo");

const User = db.sequelize.define("users", {
  id: {
    allowNull: false,
    autoIncrement: true,
    primaryKey: true,
    type: DataTypes.INTEGER,
  },
  firstname: DataTypes.STRING,
  lastname: DataTypes.STRING,
  phone: DataTypes.BIGINT,
  email: DataTypes.STRING,
});
User.hasMany(Todo, { as: "todos" });
module.exports = User;
