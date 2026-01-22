// models/Todo.js
const { DataTypes } = require('sequelize');
const db = require('../config/config');

const Todo = db.sequelize.define('Todo', {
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
});

module.exports = Todo;

// const {DataTypes}=require('sequelize')
// const db=require('../config/config');

// const Todo=db.sequelize.define("todos",{
//     id:{
//         allowNull: false,
//         autoIncrement: true,
//         primaryKey: true,
//         type: DataTypes.INTEGER
//     },
//     title:DataTypes.STRING,
//     description:DataTypes.STRING,
   
// });

// module.exports=Todo