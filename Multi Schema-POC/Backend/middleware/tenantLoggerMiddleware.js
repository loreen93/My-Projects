
const createTenantLogger = require("../utils/logger");

function tenantLoggerMiddleware(req, res, next) {
   const tenantId = req.headers["x-tenant-id"] || req.subdomains[0] || "default";
  req.logger = createTenantLogger(tenantId);
  req.logger.info(`Logger initialized for tenant: ${tenantId}`);
  next();
}

module.exports = tenantLoggerMiddleware;
