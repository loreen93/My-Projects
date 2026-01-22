const { Sequelize } = require('sequelize');

const sequelize = new Sequelize('Student', 'postgres', 'postgres', {
  host: 'localhost',
  dialect: 'postgres', 
  logging: false, // Disable logging; default: console.log
});

const db = {};
db.Sequelize = Sequelize;
db.sequelize = sequelize;

module.exports = db;



