const sequelize = require("./config/db");

// Test the database connection
sequelize
  .authenticate()
  .then(() => {
    console.log("Connection to the database successful!");
  })
  .catch((err) => {
    console.error("Unable to connect to the database:", err);
  });
