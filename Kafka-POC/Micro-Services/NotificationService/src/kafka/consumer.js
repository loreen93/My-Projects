const { Kafka } = require("kafkajs");
require("dotenv").config();

const kafka = new Kafka({
  clientId: "notification-service",
  brokers: [process.env.KAFKA_BROKER],
});

const consumer = kafka.consumer({ groupId: "notification-service-group" });

async function start() {
  await consumer.connect();
  await consumer.subscribe({ topic: "user.created", fromBeginning: false });
  await consumer.run({
    eachMessage: async ({ topic, partition, message }) => {
      const user = JSON.parse(message.value.toString());
      console.log("Notification Service: send welcome email to", user.email);
      // send email logic or call some external email microservice
    },
  });
}

module.exports = { start };
