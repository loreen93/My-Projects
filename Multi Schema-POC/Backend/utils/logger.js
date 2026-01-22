// /utils/logger.js
const { createLogger, transports, format } = require("winston");
const DailyRotateFile = require("winston-daily-rotate-file");
const path = require("path");
const fs = require("fs");

function createTenantLogger(tenantName) {
  const logDir = path.join(__dirname, "..", "logs", tenantName);
  const logFile = path.join(logDir, "%DATE%.log");

  if (!fs.existsSync(logDir)) {
    fs.mkdirSync(logDir, { recursive: true });
  }

  return createLogger({
    level: "info",
    format: format.combine(
      format.timestamp(),
      format.printf(({ timestamp, level, message }) => {
        return `${timestamp} [${level}]: ${message}`;
      })
    ),
    transports: [
      new DailyRotateFile({
        filename: logFile,
        datePattern: "YYYY-MM-DD",
        maxFiles: "14d",
        zippedArchive: true,
      }),
      new transports.Console({
        format: format.combine(format.colorize(), format.simple()),
      }),
    ],
  });
}

module.exports = createTenantLogger;
