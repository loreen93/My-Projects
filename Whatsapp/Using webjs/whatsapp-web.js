const { Client } = require("whatsapp-web.js");
const client = new Client({
  puppeteer: {
    headless: true, // You can set this to `false` if you want to see the browser
  },
});

client.on("qr", (qr) => {
  console.log("QR RECEIVED:", qr);
});

client.on("ready", () => {
  console.log("WhatsApp client is ready!");
});

client.initialize();
