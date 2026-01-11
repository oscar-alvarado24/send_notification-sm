/**
 * Module with the NotificationService class that contains functions for
 * processing SQS messages, determining the type and method
 */
const AWS = require('aws-sdk');
const { sendEmail: emailBySes } = require('./ses-service');
const { sendEmail: emailByNodemailer } = require('./node-mailer-service');
const { createMessage } = require('./twilio-service');
const { sendToNotificationsApi } = require('./api-notifications-service');
const {
    getEmailTemplate,
    getMessageTemplate,
    renderTemplateWithDecryption
} = require('../helper/auxiliary-functions');
const { EMAIL_TEMPLATES } = require('../helper/email-templates');
const { MESSAGE_TEMPLATES } = require('../helper/message-templates');
const CryptoService = require('../helper/crypto');

class NotificationService {
    constructor() {
        this.cryptoService = new CryptoService();
        this.sqs = new AWS.SQS();
    }

    /**
     * Processes a single SQS message and sends the corresponding notification
     * @param {Object} message - SQS message object
     */
    async processSqsMessage(message) {
        try {
            let body;
            try {
                body = JSON.parse(message.body);
            } catch (parseError) {
                throw new Error(`Invalid JSON in message body: ${parseError.message}`);
            }

            const messageType = body.message_type;
            const channels = body.channels;

            if (!messageType) {
                throw new Error('message_type is required');
            }

            if (!channels) {
                throw new Error('channels is required');
            }

            const channelsToProcess = channels.split('-');
            console.log(`Processing ${channelsToProcess.length} channels`);

            const data = this.buildDataStructure(body, messageType);

            for (const channel of channelsToProcess) {
                try {
                    const response = await this._processChannel(channel, body, messageType, data);
                    console.log('Response obtained:', response);
                    if (!response.success) {
                        await this.sendToDlq(message, response.error || '');
                    }
                } catch (error) {
                    console.error(`❌ Error processing channel ${channel}:`, error.message);
                    await this.sendToDlq(message, error.message);
                }
            }
        } catch (error) {
            console.error(`❌ Error processing message ${message.messageId}:`, error.message);
            await this.sendToDlq(message, error.message);
        }
    }

    /**
     * Dispatches processing for a given channel
     * @param {string} channel - Channel type (email, cellphone, notification)
     * @param {Object} body - Message body
     * @param {string} messageType - Type of message
     * @param {Object} data - Processed data
     * @returns {Promise<Object>} Response object
     */
    async _processChannel(channel, body, messageType, data) {
        switch (channel) {
            case 'email':
                return await this._processEmailChannel(body, messageType, data);
            case 'cellphone':
                return await this._processCellphoneChannel(body, messageType, data);
            case 'notification':
                return await this._processNotificationChannel(body, messageType, data);
            default:
                throw new Error(`The option ${channel} is not valid`);
        }
    }

    /**
     * Process email channel
     * @param {Object} body - Message body
     * @param {string} messageType - Type of message
     * @param {Object} data - Processed data
     * @returns {Promise<Object>} Response object
     */
    async _processEmailChannel(body, messageType, data) {
        console.log('Processing email channel');

        if (!EMAIL_TEMPLATES[messageType]) {
            throw new Error(`Template '${messageType}' not found`);
        }

        // Decrypt patient email if encrypted
        const patientEmail = await this.cryptoService.decrypt(body.email);
        if (!patientEmail) {
            throw new Error('email is required');
        }

        const senderEmail = process.env.SENDER_EMAIL;
        if (!senderEmail) {
            throw new Error('sender email is required');
        }

        const template = getEmailTemplate(messageType);

        // IMPORTANT: await the renderTemplateWithDecryption call
        const dataEmailToSend = await renderTemplateWithDecryption(
            this.cryptoService,
            template,
            'email',
            data
        );

        const sesVerified = body.ses_verified;

        if (sesVerified) {
            // Random selection between SES and Nodemailer (90% Nodemailer, 10% SES)
            const waysToSendEmail = {
                email_by_nodemailer: emailByNodemailer,
                email_by_ses: emailBySes
            };

            const random = Math.random();
            const wayToSend = random < 0.9 ? 'email_by_nodemailer' : 'email_by_ses';

            return await waysToSendEmail[wayToSend]({
                sender: senderEmail,
                receiver: patientEmail,
                subject: dataEmailToSend.subject,
                body: dataEmailToSend.body
            });
        }

        return await emailByNodemailer({
            sender: senderEmail,
            receiver: patientEmail,
            subject: dataEmailToSend.subject,
            body: dataEmailToSend.body
        });
    }

    /**
     * Process cellphone channel (SMS)
     * @param {Object} body - Message body
     * @param {string} messageType - Type of message
     * @param {Object} data - Processed data
     * @returns {Promise<Object>} Response object
     */
    async _processCellphoneChannel(body, messageType, data) {
        console.log('Processing cellphone channel');

        if (!MESSAGE_TEMPLATES[messageType]) {
            throw new Error(`Template '${messageType}' not found`);
        }

        // Decrypt patient number if encrypted
        const patientNumber = await this.cryptoService.decrypt(body.cellphone);
        if (!patientNumber) {
            throw new Error('Patient number is required');
        }

        const template = getMessageTemplate(messageType);

        // IMPORTANT: await the renderTemplateWithDecryption call
        const dataSmsToSend = await renderTemplateWithDecryption(
            this.cryptoService,
            template,
            'message',
            data
        );

        return await createMessage(dataSmsToSend.message, patientNumber);
    }

    /**
     * Process notification channel
     * @param {Object} body - Message body
     * @param {string} messageType - Type of message
     * @param {Object} data - Processed data
     * @returns {Promise<Object>} Response object
     */
    async _processNotificationChannel(body, messageType, data) {
        console.log('Processing notification channel');

        if (!MESSAGE_TEMPLATES[messageType]) {
            throw new Error(`Template '${messageType}' not found`);
        }

        const patientEmail = body.patient_email;
        if (!patientEmail) {
            throw new Error('patient_email is required');
        }

        const template = getMessageTemplate(messageType);

        // IMPORTANT: await the renderTemplateWithDecryption call
        const dataNotificationToSend = await renderTemplateWithDecryption(
            this.cryptoService,
            template,
            'message',
            data
        );

        return await sendToNotificationsApi({ body: dataNotificationToSend.message });
    }

    /**
     * Build data structure based on message type
     * @param {Object} body - Message body
     * @param {string} messageType - Type of message
     * @returns {Object} Structured data
     */
    buildDataStructure(body, messageType) {
        const data = {};

        switch (messageType) {
            case 'medical_appointment_reminder':
                Object.assign(data, {
                    patient_name: body.patient_name,
                    date: body.date,
                    hour: body.hour,
                    doctor_name: body.doctor_name,
                    specialty: body.specialty,
                    location: body.location,
                    consulting_room: body.consulting_room
                });
                break;

            case 'appointment_scheduled':
                Object.assign(data, {
                    patient_name: body.patient_name,
                    date: body.date,
                    hour: body.hour,
                    doctor_name: body.doctor_name,
                    location: body.location
                });
                break;

            case 'appointment_cancelled':
                Object.assign(data, {
                    patient_name: body.patient_name,
                    date: body.date,
                    hour: body.hour,
                    reason_for_cancellation: body.reason_for_cancellation
                });
                break;

            case 'available_results':
                Object.assign(data, {
                    patient_name: body.patient_name,
                    date: body.date,
                    exam_type: body.exam_type,
                    url_eps: body.url_eps
                });
                break;

            case 'login':
                Object.assign(data, {
                    patient_name: body.patient_name,
                    date_hour: body.date_hour,
                    ip: body.ip,
                    geographic_location: body.geographic_location
                });
                break;

            case 'schedule_opening':
                Object.assign(data, {
                    patient_name: body.patient_name,
                    doctor_name: body.doctor_name,
                    specialty: body.specialty,
                    date_start_schedule: body.date_start_schedule,
                    location: body.location,
                    workday: body.workday,
                    url_eps: body.url_eps
                });
                break;
            case 'welcome_patient':
                Object.assign(data, {
                    patient_name: body.patient_name,
                    identification_number: body.identification_number,
                    affiliation_date: body.affiliation_date,
                    plan_type: body.plan_type,
                });
                break;
        }

        return data;
    }

    /**
     * Send failed message to Dead Letter Queue
     * @param {Object} originalMessage - Original SQS message
     * @param {string} error - Error message
     */
    async sendToDlq(originalMessage, error) {
        const dlqUrl = process.env.DLQ_URL;
        if (!dlqUrl) {
            console.log('DLQ URL not configured, skipping');
            return;
        }

        const dlqMessage = {
            original_message: originalMessage,
            error: error,
            timestamp: new Date().toISOString()
        };

        try {
            await this.sqs.sendMessage({
                QueueUrl: dlqUrl,
                MessageBody: JSON.stringify(dlqMessage)
            }).promise();

            console.log('✅ Message sent to DLQ');
        } catch (err) {
            console.error('❌ Failed to send to DLQ:', err.message);
        }
    }
}

module.exports = NotificationService;