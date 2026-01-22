const UserModel = require("./user");

const loadModelsForSchema = async (schemaName, sequelize) => {
  // Create schema if not exists
  await sequelize.createSchema(schemaName, { ifNotExists: true });

  // Define models scoped to the schema
  const User = UserModel(sequelize).schema(schemaName);

  await sequelize.sync({ alter: true }); // Sync only for POC
  return { User };
};

module.exports = loadModelsForSchema;
