const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  service: 'gmail', // o 'outlook', 'yahoo', etc.
  auth: {
    user: process.env.SENDER_EMAIL,
    pass: process.env.SENDER_EMAIL_PASSWORD
  }
});

/**
 * Función para enviar emails
 * @param {Object} options - Opciones del email
 * @param {string} options.sender - Email del remitente
 * @param {string} options.receiver - Email del destinatario
 * @param {string} options.subject - Asunto del email
 * @param {string} options.body - Contenido en HTML
 * @returns {Promise} Promesa con el resultado del envío
 */
async function sendEmail(options) {
  console.log('Opciones recibidas:', JSON.stringify(options, null, 2));
  const mailOptions = {
    from: options.sender,
    to: options.receiver,
    subject: options.subject,
    html: options.body || ''
  };


  try {
    console.log('Email enviado usando Nodemailer');
    const info = await transporter.sendMail(mailOptions);
    console.log('Email enviado exitosamente:', info.messageId);
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error('Error al enviar email:', error);
    return { success: false, error: error.message };
  }
}
module.exports = { sendEmail };