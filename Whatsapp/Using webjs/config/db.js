const { Sequelize } = require("sequelize");

// Your current configuration
const config = {
  username: "postgres",
  password: "postgres",
  database: "Student",
  host: "localhost",
  dialect: "postgres",
  port: 5432,
};

// Create Sequelize instance using the configuration
const sequelize = new Sequelize(
  config.database,
  config.username,
  config.password,
  {
    host: config.host,
    dialect: config.dialect,
    port: config.port,
    logging: false, // Optional: Disable logging SQL queries in the console
    pool: {
      max: 5,
      min: 0,
      acquire: 30000,
      idle: 10000,
    },
  }
);

// Test the connection to the database
sequelize
  .authenticate()
  .then(() => {
    console.log("Database connected successfully!");
  })
  .catch((err) => {
    console.error("Unable to connect to the database:", err);
  });

module.exports = sequelize;
