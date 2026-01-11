/**
 * Module that contains the auxiliary functions for email template management
 */
const { EMAIL_TEMPLATES, CATEGORIAS } = require('./email-templates');
const { MESSAGE_TEMPLATES } = require('./message-templates');

/**
 * Get configuration of a specific email template
 * @param {string} templateName - Name of the template
 * @returns {Object} Template configuration
 */
function getEmailTemplate(templateName) {
  if (!EMAIL_TEMPLATES[templateName]) {
    throw new Error(`Email template '${templateName}' not found`);
  }
  return EMAIL_TEMPLATES[templateName];
}

/**
 * Get configuration of a specific message template
 * @param {string} templateName - Name of the template
 * @returns {Object} Template configuration
 */
function getMessageTemplate(templateName) {
  if (!MESSAGE_TEMPLATES[templateName]) {
    throw new Error(`Message template '${templateName}' not found`);
  }
  return MESSAGE_TEMPLATES[templateName];
}

/**
 * List all available templates
 * @param {string} category - Category to filter (optional)
 * @returns {Array<string>} List of template names
 */
function listarTemplates(category) {
  if (category) {
    return CATEGORIAS[category] || [];
  }
  return Object.keys(EMAIL_TEMPLATES);
}

/**
 * Validate that data contains all required variables
 * @param {Object} template - Template configuration
 * @param {Object} data - Data to validate
 * @returns {Object} { isValid: boolean, missing: Array<string> }
 */
function validateData(template, data) {
  const requiredVariables = new Set(template.variables);
  const providedVariables = new Set(Object.keys(data));
  const missing = [...requiredVariables].filter(v => !providedVariables.has(v));

  return {
    isValid: missing.length === 0,
    missing
  };
}

/**
 * Simple string format function to replace {variable} with values
 * @param {string} str - String with {variable} placeholders
 * @param {Object} data - Data object with variable values
 * @returns {string} Formatted string
 */
function formatString(str, data) {
  return str.replace(/\{(\w+)\}/g, (match, key) => {
    return data.hasOwnProperty(key) ? data[key] : match;
  });
}

/**
 * Render a complete email with provided data
 * @param {Object} template - Template configuration
 * @param {Object} data - Data to render
 * @returns {Object} { subject: string, body: string }
 */
function renderEmail(template, data) {
  console.log('Rendering email');

  const validation = validateData(template, data);
  if (!validation.isValid) {
    const missingVars = validation.missing.join(', ');
    console.log(`Missing ${validation.missing.length} variables`);
    throw new Error(`Missing variables: ${missingVars}`);
  }

  try {
    const subject = formatString(template.subject, data);
    const body = formatString(template.html, data);

    return { subject, body };
  } catch (error) {
    throw new Error(`Error rendering: ${error.message}`);
  }
}

/**
 * Render a complete message with provided data
 * @param {Object} template - Template configuration
 * @param {Object} data - Data to render
 * @returns {Object} { message: string }
 */
function renderMessage(template, data) {
  const validation = validateData(template, data);
  if (!validation.isValid) {
    const missingVars = validation.missing.join(', ');
    throw new Error(`Missing variables: ${missingVars}`);
  }

  try {
    const message = formatString(template.message, data);
    return { message };
  } catch (error) {
    throw new Error(`Error rendering: variable not found - ${error.message}`);
  }
}

/**
 * Decrypt sensitive fields from data dictionary
 * @param {Object} cryptoService - CryptoService instance
 * @param {Object} data - Dictionary with data (some encrypted)
 * @param {Array<string>} fieldsToDecrypt - List of field names to decrypt
 * @returns {Promise<Object>} Dictionary with decrypted fields
 */
async function decryptSensitiveFields(cryptoService, data, fieldsToDecrypt) {
  const decryptedData = { ...data };

  for (const field of fieldsToDecrypt) {
    if (decryptedData[field]) {
      try {
        const encryptedValue = decryptedData[field];
        // IMPORTANT: await the decrypt call
        const decryptedValue = await cryptoService.decrypt(encryptedValue);
        decryptedData[field] = decryptedValue;
        console.log(`✅ Field '${field}' decrypted successfully`);
      } catch (error) {
        console.error(`❌ Error decrypting field '${field}':`, error.message);
        throw new Error(`Error decrypting field '${field}': ${error.message}`);
      }
    } else {
      console.log(`⚠️ Field '${field}' not found or empty in data`);
    }
  }

  return decryptedData;
}

/**
 * Render a template by decrypting sensitive fields first
 * @param {Object} cryptoService - CryptoService instance for decryption
 * @param {Object} template - Template dictionary to use
 * @param {string} typeTemplate - Type of template ('email' or 'message')
 * @param {Object} data - Template data (some encrypted)
 * @returns {Promise<Object>} Dictionary with subject and body rendered (or message)
 */
async function renderTemplateWithDecryption(cryptoService, template, typeTemplate, data) {
  // IMPORTANT: await the decryptSensitiveFields call
  const decryptedData = await decryptSensitiveFields(
    cryptoService,
    data,
    template.encrypted_fields || []
  );

  if (typeTemplate === 'email') {
    return renderEmail(template, decryptedData);
  } else {
    return renderMessage(template, decryptedData);
  }
}

module.exports = {
  getEmailTemplate,
  getMessageTemplate,
  listarTemplates,
  validateData,
  renderEmail,
  renderMessage,
  decryptSensitiveFields,
  renderTemplateWithDecryption
};