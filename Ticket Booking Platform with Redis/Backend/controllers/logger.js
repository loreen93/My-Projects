const { createLogger, format, transports, config } = require("winston");
const { combine, timestamp, json } = format;
require("winston-daily-rotate-file");
const path = require("path");
const logconfig = require("../config/log.config");

exports.coreLogger = createLogger({
  defaultMeta: { component: "core-service" },
  handleExceptions: true,
  format: combine(
    timestamp({
      format: "YYYY-MM-DD HH:mm:ss",
    }),
    json()
  ),

  transports: [
    new transports.Console(),
    new transports.DailyRotateFile({
      name: "file",
      datePattern: "YYYY-MM-DD",
      filename: path.join(
        logconfig.logConfig.logFolder,
        logconfig.logConfig.coreFile
      ),
      maxSize: "5m",
      maxFiles: "10d",
    }),
  ],
});

