const Message = require("./models/message"); // Correct path to the model
const sequelize = require("./config/db"); // Sequelize instance

async function createMessage() {
  try {
    // Ensure that the Message model is synced with the database
    await sequelize.sync(); // This ensures that tables are created if they don't exist

    const newMessage = await Message.create({
      phone_number: "9976917222",
      message:
        "Hello, this is an automated message from Sequelize and WhatsApp Web!",
    });
    console.log("New message record created");
    // console.log("New message record created:", newMessage);
  } catch (error) {
    console.error("Error creating message:", error);
  }
}

createMessage();
