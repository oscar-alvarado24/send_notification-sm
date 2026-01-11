const { SESClient, SendEmailCommand } = require("@aws-sdk/client-ses");

const sesClient = new SESClient({ region: "us-east-1" });

async function sendEmail(options) {
  const params = {
    Source: options.sender,
    Destination: {
      ToAddresses: [options.receiver]
    },
    Message: {
      Subject: {
        Data: options.subject,
        Charset: "UTF-8"
      },
      Body: {
        Html: {
          Data: options.body,
          Charset: "UTF-8"
        }
      }
    }
  };

  try {
    console.log('Email enviado usando SES');
    const command = new SendEmailCommand(params);
    const result = await sesClient.send(command);
    return { success: true, messageId: result.MessageId }
  } catch (error) {
    return { success: false, error: error.message };
  }
}

module.exports = { sendEmail };
