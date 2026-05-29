const jwt = require("jsonwebtoken");
const config = require("../config/jwt.config.js");

module.exports = (req, res, next) => {
  try {
    const token = req.headers.token || req.headers.authorization?.split(" ")[1];

    if (!token) {
      return res.status(401).json({
        status: 0,
        message: "Token not provided",
      });
    }

    jwt.verify(token, config.secret, (err, decoded) => {
      if (err) {
        return res.status(401).json({
          status: 0,
          message: "Unauthorized user",
          error: err.message,
        });
      }

      req.user = decoded;
      next();
    });
  } catch (error) {
    return res.status(500).json({
      status: 0,
      message: "Authentication failed",
    });
  }
};
