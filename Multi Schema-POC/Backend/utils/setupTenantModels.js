// utils/setupTenantModels.js
const defineUser = require("../models/User");

module.exports = function (sequelize, tenantSchema) {
  const User = defineUser(sequelize, sequelize.Sequelize.DataTypes).schema(
    tenantSchema
  );
 

  return { User };
};
