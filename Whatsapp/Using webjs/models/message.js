const { Model, DataTypes } = require("sequelize");
const sequelize = require("../config/db");
const client = require("../whatsappClient"); // Import the WhatsApp client (make sure it's initialized)

class Message extends Model {
  static associate(models) {
    // Define any associations here if needed
  }
}

Message.init(
  {
    phone_number: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    message: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    status: {
      type: DataTypes.STRING,
      defaultValue: "pending",
    },
  },
  {
    sequelize,
    modelName: "Message",
  }
);

// Add the afterCreate hook
Message.addHook("afterCreate", async (message, options) => {
  try {
    console.log("Sending WhatsApp message...");
    const phoneNumber = message.phone_number;
    const textMessage = message.message;

    // Wait for client to be ready before sending a message
    client.on("ready", async () => {
      try {
        console.log(`Sending message to ${phoneNumber}...`);

        // Send the WhatsApp message
        await client.sendMessage(phoneNumber, textMessage);

        // After the message is sent, update the status
        message.status = "sent";
        await message.save();

        console.log("Message sent successfully to", phoneNumber);
      } catch (err) {
        console.error("Error sending WhatsApp message:", err);
      }
    });
  } catch (error) {
    console.error("Error in afterCreate hook:", error);
  }
});

module.exports = Message;
