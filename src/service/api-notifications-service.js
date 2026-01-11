/**
 * Consumir API con axios
 * @param {string} url - URL del endpoint
 * @param {Object} opciones - Opciones de la petición
 */
async function sendToNotificationsApi( opciones = {}) {
  try {
    const response = await axios({
      url: process.env.API_NOTIFICATIONS_URL,
      method: 'POST',
      headers: opciones.headers || {},
      data: opciones.body || undefined
    });

    return { success: true, data: response.data };
  } catch (error) {
    console.error('Error en la petición:', error.message);
    return {
      success: false,
      error: error.message,
      status: error.response?.status
    };
  }
}
module.exports = {
  sendToNotificationsApi
};