const { Client } = require("whatsapp-web.js");
const client = new Client();

client.on("qr", (qr) => {
  // This will print the QR code string that you can use to scan with WhatsApp mobile app.
  console.log("QR RECEIVED:");
  // Optionally, you can use a library to display or generate a QR image.
});

client.on("ready", () => {
  // This should be printed when the client is fully connected and ready.
  console.log("WhatsApp client is ready!");
});

client.on("auth_failure", (msg) => {
  // Logs authentication failures (e.g., if the QR code was not scanned or the session expired).
  console.error("Authentication failure:", msg);
});

client.on("disconnected", (reason) => {
  // Logs when the client disconnects (e.g., WhatsApp Web session is closed or disconnected).
  console.log("Client disconnected. Reason:", reason);
});

client.on("error", (err) => {
  // This will catch and log any general errors.
  console.error("WhatsApp client error:", err);
});

// Initialize the client
client.initialize();

// Export the client for use in other files
module.exports = client;
