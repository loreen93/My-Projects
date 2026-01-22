require("dotenv").config();
const { ClientSecretCredential } = require("@azure/identity");
const { Client } = require("@microsoft/microsoft-graph-client");
require("isomorphic-fetch");
// const log = require("../controllers/logger");
console.log("Client secret starts with:", process.env.AZURE_CLIENT_SECRET);

const credential = new ClientSecretCredential(
  process.env.AZURE_TENANT_ID,
  process.env.AZURE_CLIENT_ID,
  process.env.AZURE_CLIENT_SECRET
);

const graphClient = Client.initWithMiddleware({
  authProvider: {
    getAccessToken: async () => {
      const token = await credential.getToken(
        "https://graph.microsoft.com/.default"
      );
      return token.token;
    },
  },
});

const sendEmailWithPromise = async (
  smtpEmail,
  smtpPassword, // Not used in Graph API but kept for API compatibility
  userEmail,
  subject,
  emailContent
) => {
  try {
     console.log(
      `Attempting to send email to ${userEmail} with subject: ${subject}`
    );
    console.log("smtpEmail133311==>", smtpEmail);
    const fullEmailBody = `
      <div>
        <p>Dear Customer,</p>
        ${emailContent}
        <p>Best regards,<br/>Your Company Name</p>
      </div>
    `;
    console.log("smtpEmail12==>", smtpEmail);

    const mail = {
      message: {
        subject: subject || "No Subject Provided",
        body: {
          contentType: "HTML",
          content: fullEmailBody,
        },
        toRecipients: [
          {
            emailAddress: {
              address: userEmail,
            },
          },
        ],
        from: {
          emailAddress: {
            address: smtpEmail,
            // address: "durai.e@6solve.com",
          },
        },
      },
      saveToSentItems: true,
    };
    console.log("smtpEmail13==>", smtpEmail);

    await graphClient.api(`/users/${smtpEmail}/sendMail`).post(mail);
    console.log("smtpEmail14==>", smtpEmail);

     console.log(
      `Email sent successfully to ${userEmail} with subject: ${subject}`
    );
    console.log("smtpEmail==>", smtpEmail);
    console.log("smtpPassword==>", smtpPassword);
    return { success: true };
  } catch (error) {
    console.error("Error sending email:", error);
    // log.emailLogger.error(
    //   `Unable to send email to ${userEmail} with subject: ${subject}. Error: ${error}`
    // );
    throw error;
  }
};
sendEmailWithPromise(
  "exports@harinco.in",
// "durai.e@6solve.com",
  "$Rfvtyui8#",
  "juliet.v@6solve.com",
  "Hai",
  "Happy to help you"
);
module.exports = { sendEmailWithPromise };
