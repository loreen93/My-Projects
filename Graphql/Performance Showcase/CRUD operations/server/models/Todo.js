// models/Todo.js
const { DataTypes } = require("sequelize");
const db = require("../config/config");

const Todo = db.sequelize.define("Todo", {
  id: {
    allowNull: false,
    autoIncrement: true,
    primaryKey: true,
    type: DataTypes.INTEGER,
  },
  title: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  description: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  userId: {
    type: DataTypes.INTEGER,
    allowNull: true,
    references: {
      model: "User",
      key: "id",
    },
  },
});

module.exports = Todo;
