const sequelize = require("../database"); // your Sequelize instance
const defineUser = require("../models/User");

module.exports = async (req, res, next) => {
  const tenantId = req.headers["x-tenant-id"];
  if (!tenantId) return res.status(400).send("Missing X-Tenant-ID header");

  try {
    const schemas = await sequelize.showAllSchemas();
    if (!schemas.includes(tenantId)) {
      await sequelize.createSchema(tenantId);
    }

    // Define tenant-scoped User model
    const User = defineUser(sequelize, sequelize.Sequelize.DataTypes).schema(
      tenantId
    );

    // **Sync the model—create table if it doesn't exist**
    await User.sync();

    // Attach models to request for controllers to use
    req.models = { User };

    next();
  } catch (err) {
    console.error("Tenant setup error:", err);
    res.status(500).send("Tenant initialization failed");
  }
};
