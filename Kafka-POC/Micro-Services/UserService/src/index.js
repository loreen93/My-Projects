const express = require("express");
const { connectProducer, emitUserCreated } = require("./kafka/producer");
const bodyParser = require("body-parser");

const app = express();
app.use(bodyParser.json());

const PORT = process.env.PORT || 3001;

async function start() {
  await connectProducer();

  app.post("/users", async (req, res) => {
    // Save user to user‑service DB
    const user = { id: Date.now(), name: req.body.name, email: req.body.email };
    // emit event
    await emitUserCreated(user);
    res.status(201).json({ user });
  });

  app.listen(PORT, () => {
    console.log(`User service listening on ${PORT}`);
  });
}

start().catch((err) => {
  console.error("Error starting user‑service:", err);
  process.exit(1);
});
