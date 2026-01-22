// // to check database connection
// const db = require('./config/config');

// db.sequelize.sync({ force: true }).then(() => {
//   console.log('Database & tables created!');
// }).catch((error) => {
//   console.log('Error syncing database:', error);
// });

// sync.js
const db = require("./config/config"); // Adjust the path as necessary
const User = require("./models/User"); // Adjust the path as necessary

async function syncDatabase() {
  try {
    // Authenticate and connect to the database
    await db.sequelize.authenticate();
    console.log("Connection has been established successfully.");

    // Sync the User model with the database
    await db.sequelize.sync(); // This will create the table if it doesn't exist
    console.log("User table created successfully.");
  } catch (error) {
    console.error("Unable to sync the database:", error);
  } finally {
    await db.sequelize.close();
  }
}

syncDatabase();
