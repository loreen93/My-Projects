const { Kafka } = require("kafkajs");
require("dotenv").config();

const kafka = new Kafka({
  clientId: "user-service",
  brokers: [process.env.KAFKA_BROKER],
});

const producer = kafka.producer();

async function connectProducer() {
  await producer.connect();
}

async function emitUserCreated(user) {
  await producer.send({
    topic: "user.created",
    messages: [
      {
        key: user.id.toString(),
        value: JSON.stringify({
          id: user.id,
          email: user.email,
          name: user.name,
        }),
      },
    ],
  });
}

module.exports = {
  connectProducer,
  emitUserCreated,
};
