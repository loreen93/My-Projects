const TenantService = require("./tenantService");

// Command line tool to create tenants
async function createTenantFromCLI() {
  const tenantId = process.argv[2];

  if (!tenantId) {
    console.log("Usage: node services/migrationService.js <tenant-id>");
    process.exit(1);
  }

  try {
    await TenantService.createTenant(tenantId);
    console.log(`✅ Tenant "${tenantId}" created successfully`);
  } catch (error) {
    console.error("❌ Error creating tenant:", error.message);
  }

  process.exit(0);
}

// Run if called directly
if (require.main === module) {
  createTenantFromCLI();
}

module.exports = { createTenantFromCLI };
