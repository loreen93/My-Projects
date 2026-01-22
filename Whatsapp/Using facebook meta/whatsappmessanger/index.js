require("dotenv").config();
const axios = require("axios");

// Load environment variables
const apiUrl = process.env.WHATSAPP_API_URL;
const accessToken = process.env.ACCESS_TOKEN;
const fromPhoneNumber = process.env.FROM_PHONE_NUMBER;

const url = `https://graph.facebook.com/v21.0/540095349179233/messages`;
/**
 * Send a WhatsApp notification to a given phone number.
 * @param {string} to - The recipient's phone number in international format.
 * @param {string} message - The message to be sent.
 * @param {boolean} useTemplate - Whether to send the message using a template (default: false).
 */
async function sendWhatsAppNotification(to, message, useTemplate) {
  try {
    // console.log(url);
    const response = await axios.post(
      url,
      {
        messaging_product: "WHATSAPP",
        to: to,
        type: "template",
        template: {
          name: "sample", // Use your approved template name here
          // name: "hello_world",
          language: {
            code: "en_US", // Update as per your template language
          },
        },
      },
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
          "Content-Type": "application/json",
        },
      }
    );

    if (response.statusText) {
      console.log("Message sent successfully:", JSON.stringify(response.data));
      return true;
    }
  } catch (error) {
    console.error(
      "Error sending message:",
      error.response ? error.response.data : error.message
    );
  }
}

// Example: Send a message to a recipient
const recipientPhoneNumber = 919445999188; // Recipient's phone number in international format (e.g., +1234567890)
const message = `Dear Customer
Don't get shocked 😱 Its True...

Book your Car's Periodic Maintenance Service 🚗✨ today and get ₹500 𝐎𝐅𝐅  

Service package includes:
⚙ Full Synthetic Castrol Oil
⚙ 100% Digital Diagnostics
⚙ Oil Filter Replacement 
⚙ Brake Oil & Coolant Top-up
⚙ Air Filter & AC Filter Cleaning
⚙ Dashboard Polish & Interior Vacuum
⚙ Exterior Wash & Tyre Polish

But that's not all! Here's more: 🎁
👨‍✈ FREE Pick-up and drop 🚗
✅ Certified Parts
🧑‍🔧 Make & Model Specific Technicians
🛡 6-month Service Warranty
🌐 24x7 Emergency Assistance`;

sendWhatsAppNotification(recipientPhoneNumber, message);
