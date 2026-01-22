const SchemaManager = require("../utils/schemaManager");
const { createModels, sequelize } = require("../models");

class TenantService {
  static async createTenant(tenantId) {
    try {
      console.log(`Creating tenant: ${tenantId}`);

      // Create schema
      const schemaCreated = await SchemaManager.createSchema(tenantId);
      if (!schemaCreated) {
        throw new Error("Failed to create schema");
      }

      // Set search path to new schema
      await SchemaManager.setSearchPath(tenantId);

      // Create models for this schema
      const { User, Product } = createModels(tenantId);

      // Sync models (create tables)
      await User.sync({ force: false });
      await Product.sync({ force: false });

      console.log(`Tenant ${tenantId} created successfully`);
      return true;
    } catch (error) {
      console.error("Error creating tenant:", error);
      throw error;
    }
  }

  static async listTenants() {
    try {
      const [results] = await sequelize.query(`
        SELECT schema_name 
        FROM information_schema.schemata 
        WHERE schema_name NOT IN ('information_schema', 'pg_catalog', 'public')
      `);
      return results.map((row) => row.schema_name);
    } catch (error) {
      console.error("Error listing tenants:", error);
      throw error;
    }
  }
}

module.exports = TenantService;
