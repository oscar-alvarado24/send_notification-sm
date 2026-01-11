/**
 * Module that contains the Lambda handler function
 */
const NotificationService = require('./src/service/send_notifications_service');

const sendNotificationsService = new NotificationService();

/**
 * AWS Lambda handler function triggered by SQS events
 * @param {Object} event - Lambda event containing SQS messages
 * @param {Object} context - Lambda context object
 * @returns {Promise<Object>} Response dictionary with processing results
 */
exports.handler = async (event, context) => {
  try {
    console.log(`Received ${event.Records.length} messages from SQS`);
    console.log('Event:', JSON.stringify(event));
    const promises = event.Records.map(record =>
      sendNotificationsService.processSqsMessage(record)
    );

    await Promise.all(promises);

    return {
      statusCode: 200,
      body: JSON.stringify({
        message: `Successfully processed ${event.Records.length} messages`
      })
    };
  } catch (error) {
    console.error('Error in lambda_handler:', error.message);
    console.error(error.stack);

    return {
      statusCode: 500,
      body: JSON.stringify({
        message: `Error processing messages: ${error.message}`
      })
    };
  }
};