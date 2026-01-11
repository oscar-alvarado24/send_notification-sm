/**
 * Module that contains the templates for message in SMS
 */

const MESSAGE_TEMPLATES = {
  medical_appointment_reminder: {
    message: `Hola {patient_name}! Recordatorio de cita medica:
Fecha: {date} a las {hour}
Doctor: {doctor_name}
Lugar: {location}
Consultorio: {consulting_room}
IMPORTANTE: Llegue 15 min antes`,
    variables: [
      'patient_name', 'date', 'hour', 'doctor_name',
      'location', 'consulting_room'
    ],
    encrypted_fields: [
      'patient_name', 'doctor_name',
      'location'
    ],
    category: 'citas',
    priority: 'alta',
    max_length: 160
  },

  appointment_scheduled: {
    message: `CITA CONFIRMADA
Hola {patient_name}, su cita esta agendada:
Fecha: {date}
Hora: {hour}
Doctor: {doctor_name}
Lugar: {location}
Llegue 15 min antes.`,
    variables: [
      'patient_name', 'date', 'hour', 'doctor_name', 'location'
    ],
    encrypted_fields: [
      'patient_name', 'doctor_name',
      'location'
    ],
    category: 'citas',
    priority: 'normal',
    max_length: 160
  },

  appointment_cancelled: {
    message: `CITA CANCELADA
{patient_name}, lamentamos informar que su cita del {date} a las {hour} ha sido cancelada.
Motivo: {reason_for_cancellation}`,
    variables: [
      'patient_name', 'date', 'hour', 'reason_for_cancellation'
    ],
    encrypted_fields: [
      'patient_name'
    ],
    category: 'citas',
    priority: 'alta',
    max_length: 160
  },

  available_results: {
    message: `RESULTADOS DISPONIBLES
{patient_name}, sus resultados de {exam_type} del {date} ya estan listos.
Agende cita para analisis.
Ingrese a: {url_eps}`,
    variables: [
      'patient_name', 'exam_type', 'date', 'url_eps'
    ],
    encrypted_fields: [
      'patient_name', 'exam_type'
    ],
    category: 'resultados',
    priority: 'alta',
    max_length: 160
  },

  login: {
    message: `ALERTA DE SEGURIDAD
{patient_name}, nuevo inicio de sesion detectado:
Fecha: {date_hour}
Ubicacion: {geographic_location}
IP: {ip}
Si no fue usted, cambie su contrasena ahora.`,
    variables: [
      'patient_name', 'date_hour', 'geographic_location', 'ip'
    ],
    encrypted_fields: [
      'patient_name', 'ip', 'geographic_location'
    ],
    category: 'seguridad',
    priority: 'alta',
    max_length: 160
  },

  schedule_opening: {
    message: `NUEVA AGENDA DISPONIBLE
{patient_name}, el Dr/a. {doctor_name} ({specialty}) tiene cupos desde {date_start_schedule}.
Lugar: {location}
Jornada: {workday}
Cupos limitados! Agende: {url_eps}`,
    variables: [
      'patient_name', 'doctor_name', 'specialty',
      'date_start_schedule', 'location', 'workday', 'url_eps'
    ],
    encrypted_fields: [
      'patient_name', 'doctor_name',
      'specialty', 'location'
    ],
    category: 'citas',
    priority: 'alta',
    max_length: 160
  }
};

const CATEGORIAS = {
  citas: [
    'medical_appointment_reminder',
    'appointment_scheduled',
    'appointment_cancelled',
    'schedule_opening'
  ],
  resultados: ['available_results'],
  seguridad: ['login']
};

module.exports = {
  MESSAGE_TEMPLATES,
  CATEGORIAS
};