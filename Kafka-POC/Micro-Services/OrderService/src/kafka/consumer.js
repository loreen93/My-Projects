const { Kafka } = require("kafkajs");
require("dotenv").config();

const kafka = new Kafka({
  clientId: "order-service",
  brokers: [process.env.KAFKA_BROKER],
});

const consumer = kafka.consumer({ groupId: "order-service-group" });

async function connectConsumer() {
  await consumer.connect();
  await consumer.subscribe({ topic: "user.created", fromBeginning: true });
  await consumer.run({
    eachMessage: async ({ topic, partition, message }) => {
      const payload = JSON.parse(message.value.toString());
      console.log("Order Service got user.created event:", payload);
      // perhaps create a default user profile in orders DB, etc.
    },
  });
}

module.exports = { connectConsumer };
