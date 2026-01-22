const express = require("express");
const router = express.Router();
const userController = require("../controllers/userController");
const tenantMiddleware = require("../middleware/tenantMiddleware");
const tenantLoggerMiddleware = require("../middleware/tenantLoggerMiddleware");

router.use(tenantMiddleware); 
router.use(tenantLoggerMiddleware);
router.post("/add_user", userController.createUser);
router.get("/users", userController.getUsers);

module.exports = router;
