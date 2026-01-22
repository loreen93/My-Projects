// to check database connection
const db = require('./config/config');

db.sequelize.sync({ force: true }).then(() => {
  console.log('Database & tables created!');
}).catch((error) => {
  console.log('Error syncing database:', error);
});
