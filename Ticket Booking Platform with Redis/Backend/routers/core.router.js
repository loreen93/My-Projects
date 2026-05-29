const controllers = require("../controllers/core.controller");
const { cache } = require("../middleware/cache");
const auth = require("../middleware/auth");

module.exports = (app) => {
  const router = require("express").Router();

  router.get("/", (req, res) => {
    res.send("This is core router");
  });

  router.post("/register_user", controllers.register_user);
  router.post("/customer_login", controllers.customer_login);
  router.post("/add_event", auth, controllers.add_event);
  router.post("/register_event", auth, controllers.register_event);
  // router.get("/get_all_events", auth, controllers.get_all_events);
  router.get("/get_all_events", auth, cache(600), controllers.get_all_events);
  router.post(
    "/get_registered_events",
    auth,
    controllers.get_registered_events,
  );
  router.put("/update_event/:id", auth, controllers.update_event);
  app.use("/coreApi", router);
};
