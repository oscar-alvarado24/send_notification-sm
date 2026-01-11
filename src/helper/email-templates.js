/**
 * Module that contains the HTML templates used for sending emails.
 * Each template includes its subject, HTML content, variables, and category.
 */

const EPS_CONFIG = {
  name: "EPS de Colombia",
  contact: {
    phone_number: "01 8000 123 456",
    whatsapp_number: "+57 300 123 4567",
    support_email: "soporte@epsdecolombia.com.co",
    attention_hours: "Lunes a Viernes 7:00 AM - 7:00 PM | Sábados 8:00 AM - 1:00 PM"
  },
  address: "Calle 123 #45-67, Bogotá D.C., Colombia",
  portal_url: ""
};

const EMAIL_TEMPLATES = {
    medical_appointment_reminder: {
        subject: 'Recordatorio: Cita Médica - {date}',
        html: `
    <!DOCTYPE html>
    <html lang="es">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
    </head>
    <body style="margin: 0; padding: 0; font-family: Arial, sans-serif; background-color: #f4f7f9;">
        <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%"
            style="background-color: #f4f7f9; padding: 20px 0;">
            <tr>
                <td align="center">
                    <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="600"
                        style="max-width: 600px; background-color: #ffffff;">
                        <!-- Header -->
                        <tr>
                            <td
                                style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); background-color: #667eea; padding: 30px 20px; text-align: center;">
                                <h1 style="color: #ffffff; margin: 0; font-size: 24px;">🏥 Recordatorio de Cita
                                    Médica</h1>
                            </td>
                        </tr>
                        <!-- Content -->
                        <tr>
                            <td style="padding: 40px 30px;">
                                <p style="font-size: 16px; color: #333333; margin-bottom: 20px;">Estimado/a
                                    <strong>{patient_name}</strong>,</p>
                                <p style="color: #333333;">Le recordamos que tiene una cita médica próximamente. Por favor,
                                    revise los detalles a continuación:</p>

                                <!-- Appointment Card -->
                                <table width="100%" cellpadding="0" cellspacing="0"
                                    style="background-color: #f8f9fa; border-left: 4px solid #667eea; padding: 25px; margin: 25px 0; border-radius: 4px;">
                                    <tr>
                                        <td>
                                            <h2
                                                style="color: #667eea; margin-top: 0; margin-bottom: 20px; font-size: 20px;">
                                                Detalles de su Cita</h2>

                                            <div style="margin-bottom: 15px;">
                                                <span style="font-weight: bold; color: #555555;">📅 Fecha:</span>
                                                <span style="color: #333333;"> {date}</span>
                                            </div>

                                            <div style="margin-bottom: 15px;">
                                                <span style="font-weight: bold; color: #555555;">🕐 Hora:</span>
                                                <span style="color: #333333;"> {hour}</span>
                                            </div>

                                            <div style="margin-bottom: 15px;">
                                                <span
                                                    style="font-weight: bold; color: #555555;">👨‍⚕️
                                                    Doctor/a:</span>
                                                <span style="color: #333333;"> {doctor_name}</span>
                                            </div>

                                            <div style="margin-bottom: 15px;">
                                                <span style="font-weight: bold; color: #555555;">🏥
                                                    Especialidad:</span>
                                                <span style="color: #333333;"> {specialty}</span>
                                            </div>

                                            <div style="margin-bottom: 15px;">
                                                <span style="font-weight: bold; color: #555555;">📍 Ubicación:</span>
                                                <span style="color: #333333;"> {location}</span>
                                            </div>

                                            <div style="margin-bottom: 15px;">
                                                <span style="font-weight: bold; color: #555555;">🏢
                                                    Consultorio:</span>
                                                <span style="color: #333333;"> {consulting_room}</span>
                                            </div>
                                        </td>
                                    </tr>
                                </table>

                                <!-- Important Note -->
                                <table width="100%" cellpadding="0" cellspacing="0"
                                    style="background-color: #fff3cd; border-left: 4px solid #ffc107; padding: 15px; margin: 25px 0; border-radius: 4px;">
                                    <tr>
                                        <td>
                                            <strong style="color: #856404;">⚠️ Importante:</strong>
                                            <span style="color: #856404;"> Por favor, llegue 15 minutos antes de su
                                                cita.</span>
                                        </td>
                                    </tr>
                                </table>
                            </td>
                        </tr>

                    </table>
                </td>
            </tr>
        </table>
    </body>
    </html>
    `,
        variables: [
            'patient_name', 'date', 'hour', 'doctor_name',
            'specialty', 'location', 'consulting_room'
        ],
        encrypted_fields: [
            'patient_name', 'doctor_name',
            'specialty', 'location'
        ],
        category: 'citas',
        priority: 'alta'
    },

    appointment_scheduled: {
        subject: 'Cita Confirmada - {date}',
        html: `
    <!DOCTYPE html>
    <html lang="es">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
    </head>
    <body style="margin: 0; padding: 0; font-family: Arial, sans-serif; background-color: #f4f7f9;">
        <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%"
            style="background-color: #f4f7f9; padding: 20px 0;">
            <tr>
                <td align="center">
                    <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="600"
                        style="max-width: 600px; background-color: #ffffff; border-radius: 8px; overflow: hidden;">
                        <!-- Header -->
                        <tr>
                            <td style="background-color: #28a745; color: #ffffff; padding: 30px; text-align: center;">
                                <h1 style="margin: 0; font-size: 24px; color: #ffffff;">¡Cita agendada!</h1>
                            </td>
                        </tr>
                        <!-- Content -->
                        <tr>
                            <td style="padding: 40px 30px;">
                                <div style="font-size: 48px; text-align: center; margin-bottom: 20px;">✅</div>

                                <p style="color: #333333; margin-bottom: 10px;">Estimado/a
                                    <strong>{patient_name}</strong>,</p>
                                <p style="color: #333333; margin-bottom: 20px;">Su cita ha sido confirmada exitosamente.</p>

                                <!-- Info Box -->
                                <table width="100%" cellpadding="0" cellspacing="0"
                                    style="background-color: #f8f9fa; border-radius: 6px; padding: 20px; margin: 20px 0;">
                                    <tr>
                                        <td>
                                            <div style="margin: 10px 0; padding: 8px 0; border-bottom: 1px solid #e9ecef;">
                                                <span style="font-weight: bold; color: #495057;">📅 Fecha:</span>
                                                <span style="color: #333333;"> {date}</span>
                                            </div>
                                            <div style="margin: 10px 0; padding: 8px 0; border-bottom: 1px solid #e9ecef;">
                                                <span style="font-weight: bold; color: #495057;">🕐 Hora:</span>
                                                <span style="color: #333333;"> {hour}</span>
                                            </div>
                                            <div style="margin: 10px 0; padding: 8px 0; border-bottom: 1px solid #e9ecef;">
                                                <span
                                                    style="font-weight: bold; color: #495057;">👨‍⚕️
                                                    Doctor/a:</span>
                                                <span style="color: #333333;"> {doctor_name}</span>
                                            </div>
                                            <div style="margin: 10px 0; padding: 8px 0;">
                                                <span style="font-weight: bold; color: #495057;">📍 Ubicación:</span>
                                                <span style="color: #333333;"> {location}</span>
                                            </div>
                                        </td>
                                    </tr>
                                </table>

                                <!-- Confirmation Number -->
                                <table width="100%" cellpadding="0" cellspacing="0"
                                    style="background-color: #fff3cd; border-left: 4px solid #ffc107; padding: 15px; margin: 25px 0; border-radius: 4px;">
                                    <tr>
                                        <td>
                                            <strong style="color: #856404;">⚠️ Importante:</strong>
                                            <span style="color: #856404;"> Por favor, llegue 15 minutos antes de su
                                                cita.</span>
                                        </td>
                                    </tr>
                                </table>
                            </td>
                        </tr>
                    </table>
                </td>
            </tr>
        </table>
    </body>
    </html>
    `,
        variables: [
            'patient_name', 'date', 'hour', 'doctor_name',
            'location'
        ],
        encrypted_fields: [
            'patient_name', 'doctor_name',
            'location'
        ],
        category: 'citas',
        priority: 'normal'
    },

    appointment_cancelled: {
        subject: 'Cita Cancelada - {date}',
        html: `
    <!DOCTYPE html>
    <html lang="es">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
    </head>
    <body style="margin: 0; padding: 0; font-family: Arial, sans-serif; background-color: #f4f7f9;">
        <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="background-color: #f4f7f9; padding: 20px 0;">
            <tr>
                <td align="center">
                    <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="600" style="max-width: 600px; background-color: #ffffff; border-radius: 8px; overflow: hidden;">
                        <!-- Header -->
                        <tr>
                            <td style="background-color: #dc3545; color: #ffffff; padding: 30px; text-align: center;">
                                <h1 style="margin: 0; font-size: 24px; color: #ffffff;">❌ Cita Cancelada</h1>
                            </td>
                        </tr>
                        <!-- Content -->
                        <tr>
                            <td style="padding: 40px 30px;">
                                <p style="color: #333333; margin-bottom: 10px;">Estimado/a <strong>{patient_name}</strong>,</p>
                                <p style="color: #333333; margin-bottom: 20px;">Lamentamos informarle que su cita ha sido cancelada.</p>

                                <p style="color: #333333; font-weight: bold; margin-top: 20px; margin-bottom: 10px;">Detalles de la cita cancelada:</p>
                                <ul style="color: #333333; line-height: 1.8;">
                                    <li>📅 Fecha: {date}</li>
                                    <li>🕐 Hora: {hour}</li>
                                    <li>📝 Motivo: {reason_for_cancellation}</li>
                                </ul>
                            </td>
                        </tr>
                    </table>
                </td>
            </tr>
        </table>
    </body>
    </html>
    `,
        variables: [
            'patient_name', 'date', 'hour', 'reason_for_cancellation'
        ],
        encrypted_fields: [
            'patient_name'
        ],
        category: 'citas',
        priority: 'alta'
    },

    available_results: {
        subject: 'Resultados de Laboratorio Disponibles',
        html: `
    <!DOCTYPE html>
    <html lang="es">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
    </head>
    <body style="margin: 0; padding: 0; font-family: Arial, sans-serif; background-color: #f4f7f9;">
        <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%"
            style="background-color: #f4f7f9; padding: 20px 0;">
            <tr>
                <td align="center">
                    <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="600"
                        style="max-width: 600px; background-color: #ffffff; border-radius: 8px; overflow: hidden;">
                        <!-- Header -->
                        <tr>
                            <td style="background-color: #17a2b8; color: #ffffff; padding: 30px; text-align: center;">
                                <h1 style="margin: 0; font-size: 24px; color: #ffffff;">🧪 Resultados Disponibles
                                </h1>
                            </td>
                        </tr>
                        <!-- Content -->
                        <tr>
                            <td style="padding: 40px 30px;">
                                <p style="color: #333333; margin-bottom: 10px;">Estimado/a <strong>{patient_name}</strong>,
                                </p>
                                <p style="color: #333333; margin-bottom: 20px;">Sus resultados de laboratorio ya están
                                    disponibles.</p>

                                <p style="color: #333333; font-weight: bold; margin-top: 20px; margin-bottom: 10px;">
                                    Detalles del examen:</p>
                                <ul style="color: #333333; line-height: 1.8;">
                                    <li>🧪 Tipo de examen: {exam_type}</li>
                                    <li>📅 Fecha del examen: {date}</li>
                                </ul>

                                <!-- Code Box -->
                                <table width="100%" cellpadding="0" cellspacing="0"
                                    style="background-color: #e7f3ff; border: 2px solid #007bff; padding: 20px; margin: 20px 0; border-radius: 6px;">
                                    <tr>
                                        <td style="text-align: center;">
                                            <p style="margin: 0 0 0px 0; color: #333333;">Recuerda agendar la cita para el analisis de los resultados por tu doctor</p>
                                        </td>
                                    </tr>
                                </table>

                                <table width="100%" cellpadding="0" cellspacing="0" style="margin: 25px 0 5px 0;">
                                    <tr>
                                        <td align="center">
                                            <a href="{url_eps}"
                                                style="display: inline-block; padding: 16px 40px; background-color: #4CAF50; color: #ffffff; text-decoration: none; border-radius: 6px; font-weight: bold; font-size: 18px; box-shadow: 0 4px 6px rgba(76, 175, 80, 0.3);">
                                                Ingresar a la plataforma
                                            </a>
                                        </td>
                                    </tr>
                                </table>
                            </td>
                        </tr>
                    </table>
                </td>
            </tr>
        </table>
    </body>
    </html>
    `,
        variables: [
            'patient_name', 'exam_type', 'date',
            'url_eps'
        ],
        encrypted_fields: [
            'patient_name', 'exam_type'
        ],
        category: 'resultados',
        priority: 'alta'
    },

    login: {
        subject: 'Nuevo inicio de sesión en tu cuenta',
        html: `
    <!DOCTYPE html>
    <html lang="es">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
    </head>
    <body style="margin: 0; padding: 0; font-family: Arial, sans-serif; background-color: #f4f7f9;">
        <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="background-color: #f4f7f9; padding: 20px 0;">
            <tr>
                <td align="center">
                    <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="600" style="max-width: 600px; background-color: #ffffff; border-radius: 8px; overflow: hidden;">
                        <!-- Header -->
                        <tr>
                            <td style="background-color: #6c757d; color: #ffffff; padding: 30px; text-align: center;">
                                <h1 style="margin: 0; font-size: 24px; color: #ffffff;">🔒 Notificación de Inicio de Sesión</h1>
                            </td>
                        </tr>
                        <!-- Content -->
                        <tr>
                            <td style="padding: 20px 30px;">
                                <p style="color: #333333; margin-bottom: 10px;">Hola <strong>{patient_name}</strong>,</p>
                                <p style="color: #333333; margin-bottom: 20px;">Se ha detectado un nuevo inicio de sesión en tu cuenta.</p>

                                <!-- Info Box -->
                                <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #f8f9fa; border-left: 4px solid #6c757d; padding: 20px; margin: 25px 0; border-radius: 4px;">
                                    <tr>
                                        <td>
                                            <p style="margin: 0 0 15px 0; color: #333333; font-weight: bold;">Detalles del inicio de sesión:</p>

                                            <div style="margin-bottom: 12px;">
                                                <span style="font-weight: bold; color: #555555;">📅 Fecha:</span>
                                                <span style="color: #333333;"> {date_hour}</span>
                                            </div>

                                            <div style="margin-bottom: 12px;">
                                                <span style="font-weight: bold; color: #555555;">🌐 Dirección IP:</span>
                                                <span style="color: #333333;"> {ip}</span>
                                            </div>

                                            <div style="margin-bottom: 12px;">
                                                <span style="font-weight: bold; color: #555555;">🌍 Ubicación:</span>
                                                <span style="color: #333333;"> {geographic_location}</span>
                                            </div>
                                        </td>
                                    </tr>
                                </table>

                                <!-- Success Message -->
                                <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #d4edda; border-left: 4px solid #28a745; padding: 15px; margin: 20px 0; border-radius: 4px;">
                                    <tr>
                                        <td>
                                            <p style="margin: 0; color: #155724;">
                                                <strong>✅ ¿Fuiste tú?</strong><br>
                                                Si reconoces este inicio de sesión, no necesitas hacer nada. Tu cuenta está segura.
                                            </p>
                                        </td>
                                    </tr>
                                </table>

                                <!-- Alert Message -->
                                <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #fff3cd; border-left: 4px solid #ffc107; padding: 15px; margin: 20px 0; border-radius: 4px;">
                                    <tr>
                                        <td>
                                            <p style="margin: 0 0 10px 0; color: #856404;">
                                                <strong>⚠️ ¿No fuiste tú?</strong><br>
                                                Si no reconoces esta actividad, te recomendamos tomar acción inmediata.
                                            </p>
                                        </td>
                                    </tr>
                                </table>

                                <!-- Security Tips -->
                                <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #e7f3ff; padding: 10px; margin: 5px 0; border-radius: 4px;">
                                    <tr>
                                        <td>
                                            <p style="margin: 0 0 10px 0; color: #004085; font-weight: bold;">💡 Consejos de seguridad:</p>
                                            <ul style="margin: 0; padding-left: 20px; color: #004085; line-height: 1.6;">
                                                <li>Usa contraseñas únicas y seguras</li>
                                                <li>Nunca compartas tu contraseña</li>
                                                <li>Activa la autenticación de dos factores</li>
                                                <li>Cierra sesión en dispositivos compartidos</li>
                                            </ul>
                                        </td>
                                    </tr>
                                </table>
                            </td>
                        </tr>
                        <!-- Footer -->
                        <tr>
                            <td style="background-color: #f8f9fa; padding: 20px; text-align: center; font-size: 14px; color: #6c757d; border-top: 1px solid #e0e0e0;">
                                <p style="margin: 15px 0 8px 0; font-size: 12px; color: #999999;">
                                    Este es un correo automático de seguridad. Si no solicitaste esta notificación,
                                    por favor ignóralo o contacta con soporte.
                                </p>
                            </td>
                        </tr>
                    </table>
                </td>
            </tr>
        </table>
    </body>
    </html>
    `,
        variables: [
            'patient_name',
            'date_hour',
            'ip',
            'geographic_location'
        ],
        encrypted_fields: [
            'patient_name', 'ip', 'geographic_location'
        ],
        category: 'seguridad',
        priority: 'alta'
    },

    schedule_opening: {
        subject: '¡Nueva agenda disponible! {specialty} - Dr/a. {doctor_name}',
        html: `
    <!DOCTYPE html>
    <html lang="es">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
    </head>
    <body style="margin: 0; padding: 0; font-family: Arial, sans-serif; background-color: #f4f7f9;">
        <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="background-color: #f4f7f9; padding: 20px 0;">
            <tr>
                <td align="center">
                    <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="600" style="max-width: 600px; background-color: #ffffff; border-radius: 8px; overflow: hidden;">
                        <tr>
                            <td style="background: linear-gradient(135deg, #4CAF50 0%, #45a049 100%); background-color: #4CAF50; padding: 35px 20px; text-align: center;">
                                <div style="font-size: 50px; margin-bottom: 10px;">📅</div>
                                <h1 style="margin: 0; font-size: 26px; color: #ffffff;">¡Agenda Disponible!</h1>
                                <p style="margin: 10px 0 0 0; font-size: 16px; color: #e8f5e9;">Reserve su cita ahora</p>
                            </td>
                        </tr>

                        <tr>
                            <td style="padding: 20px 20px;">
                                <p style="color: #333333; margin-bottom: 10px; font-size: 16px;">Estimado/a <strong>{patient_name}</strong>,</p>
                                <p style="color: #333333; margin-bottom: 25px; font-size: 16px; line-height: 1.6;">
                                    ¡Excelentes noticias! Hemos abierto una nueva agenda para la specialty que ha estado buscando.
                                </p>

                                <table width="100%" cellpadding="0" cellspacing="0" style="background: linear-gradient(135deg, #e3f2fd 0%, #bbdefb 100%); background-color: #e3f2fd; border-radius: 8px; padding: 25px; margin: 25px 0;">
                                    <tr>
                                        <td>
                                            <div style="text-align: center; margin-bottom: 20px;">
                                                <div style="display: inline-block; width: 80px; height: 80px; background-color: #2196F3; border-radius: 50%; line-height: 80px; font-size: 40px; color: #ffffff;">
                                                    👨‍⚕️
                                                </div>
                                            </div>

                                            <h2 style="color: #1565C0; margin: 0 0 15px 0; font-size: 24px; text-align: center;">{doctor_name}</h2>

                                            <div style="text-align: center; margin-bottom: 20px;">
                                                <span style="display: inline-block; background-color: #2196F3; color: #ffffff; padding: 8px 20px; border-radius: 20px; font-size: 14px; font-weight: bold;">
                                                    {specialty}
                                                </span>
                                            </div>

                                            <div style="margin-top: 20px; padding-top: 20px; border-top: 2px dashed #90CAF9;">

                                                <div style="margin-bottom: 12px;">
                                                    <span style="font-weight: bold; color: #1565C0;">📅 Disponibilidad desde:</span>
                                                    <span style="color: #333333;"> {date_start_schedule}</span>
                                                </div>

                                                <div style="margin-bottom: 12px;">
                                                    <span style="font-weight: bold; color: #1565C0;">📍 Ubicación:</span>
                                                    <span style="color: #333333;"> {location}</span>
                                                </div>

                                                <div>
                                                    <span style="font-weight: bold; color: #1565C0;">🕒 Jornada:</span>
                                                    <span style="color: #333333;"> {workday}</span>
                                                </div>
                                            </div>
                                        </td>
                                    </tr>
                                </table>

                                <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #fff3cd; border-left: 4px solid #ffc107; padding: 15px; margin: 25px 0; border-radius: 4px;">
                                    <tr>
                                        <td>
                                            <p style="margin: 0; color: #856404;">
                                                <strong>⚡ ¡Cupos limitados!</strong><br>
                                                Las citas se asignan por orden de llegada. Reserve lo antes posible para garantizar su espacio.
                                            </p>
                                        </td>
                                    </tr>
                                </table>

                                <table width="100%" cellpadding="0" cellspacing="0" style="margin: 35px 0 25px 0;">
                                    <tr>
                                        <td align="center">
                                            <a href="{url_eps}" style="display: inline-block; padding: 16px 40px; background-color: #4CAF50; color: #ffffff; text-decoration: none; border-radius: 6px; font-weight: bold; font-size: 18px; box-shadow: 0 4px 6px rgba(76, 175, 80, 0.3);">
                                                📅 Agendar Cita Ahora
                                            </a>
                                        </td>
                                    </tr>
                                </table>

                                <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #f5f5f5; padding: 20px; margin: 25px 0; border-radius: 6px;">
                                    <tr>
                                        <td>
                                            <p style="margin: 0 0 10px 0; color: #333333; font-weight: bold;">💡 Información adicional:</p>
                                            <ul style="margin: 0; padding-left: 20px; color: #666666; line-height: 1.8;">
                                                <li>Recuerde llevar su documento de identidad y carnet de seguro</li>
                                                <li>Llegue 15 minutos antes de su cita</li>
                                                <li>Si tiene exámenes previos, tráigalos a su consulta</li>
                                                <li>Puede cancelar o reagendar hasta 24 horas antes</li>
                                            </ul>
                                        </td>
                                    </tr>
                                </table>
                            </td>
                        </tr>

                        <tr>
                            <td style="background-color: #f8f9fa; padding: 25px; text-align: center; font-size: 14px; color: #6c757d; border-top: 1px solid #e0e0e0;">
                                <p style="margin: 20px 0 8px 0; font-size: 12px; color: #999999;">
                                    Este correo es de tipo informativo, por favor no responder a este mensaje.
                                </p>
                            </td>
                        </tr>
                    </table>
                </td>
            </tr>
        </table>
    </body>
    </html>
    `,
        variables: [
            'patient_name',
            'doctor_name',
            'specialty',
            'date_start_schedule',
            'location',
            'workday',
            'url_eps'
        ],
        encrypted_fields: [
            'patient_name', 'doctor_name',
            'specialty', 'location'
        ],
        category: 'citas',
        priority: 'alta'
    },
  welcome_patient : {
        subject: `¡Bienvenido/a a ${EPS_CONFIG.name}! - Tu salud es nuestra prioridad`,
        html: `
  <!DOCTYPE html>
  <html lang="es">
  <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
  </head>
  <body style="margin: 0; padding: 0; font-family: Arial, sans-serif; background-color: #f4f7f9;">
      <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="background-color: #f4f7f9; padding: 20px 0;">
          <tr>
              <td align="center">
                  <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="600" style="max-width: 600px; background-color: #ffffff; border-radius: 8px; overflow: hidden;">
                      <!-- Header -->
                      <tr>
                          <td style="background: linear-gradient(135deg, #2196F3 0%, #1976D2 100%); background-color: #2196F3; padding: 40px 20px; text-align: center;">
                              <div style="font-size: 60px; margin-bottom: 15px;">🏥</div>
                              <h1 style="margin: 0; font-size: 28px; color: #ffffff;">¡Bienvenido/a!</h1>
                              <p style="margin: 10px 0 0 0; font-size: 16px; color: #E3F2FD;">Tu salud está en buenas manos</p>
                          </td>
                      </tr>

                      <!-- Content -->
                      <tr>
                          <td style="padding: 40px 30px;">
                              <p style="color: #333333; margin-bottom: 10px; font-size: 18px;">Estimado/a <strong>{patient_name}</strong>,</p>
                              <p style="color: #333333; margin-bottom: 25px; font-size: 16px; line-height: 1.6;">
                                  Es un placer darte la bienvenida a <strong>${EPS_CONFIG.name}</strong>. A partir de ahora,
                                  cuentas con acceso a nuestra amplia red de servicios de salud de calidad.
                              </p>

                              <!-- User Info Card -->
                              <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #E3F2FD; border-radius: 8px; padding: 25px; margin: 25px 0;">
                                  <tr>
                                      <td>
                                          <h2 style="color: #1565C0; margin: 0 0 20px 0; font-size: 20px; text-align: center;">
                                              📋 Tus Datos de Afiliación
                                          </h2>

                                          <div style="margin-bottom: 15px;">
                                              <span style="font-weight: bold; color: #1565C0;">👤 Nombre completo:</span>
                                              <span style="color: #333333;"> {patient_name}</span>
                                          </div>

                                          <div style="margin-bottom: 15px;">
                                              <span style="font-weight: bold; color: #1565C0;">🆔 Número de identificación:</span>
                                              <span style="color: #333333;"> {identification_number}</span>
                                          </div>

                                          <div style="margin-bottom: 15px;">
                                              <span style="font-weight: bold; color: #1565C0;">📅 Fecha de afiliación:</span>
                                              <span style="color: #333333;"> {affiliation_date}</span>
                                          </div>

                                          <div>
                                              <span style="font-weight: bold; color: #1565C0;">📦 Tipo de plan:</span>
                                              <span style="color: #333333;"> {plan_type}</span>
                                          </div>
                                      </td>
                                  </tr>
                              </table>

                              <!-- Services Section -->
                              <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #F1F8E9; border-radius: 8px; padding: 25px; margin: 25px 0;">
                                  <tr>
                                      <td>
                                          <h2 style="color: #33691E; margin: 0 0 20px 0; font-size: 20px; text-align: center;">
                                              ✨ Servicios Disponibles
                                          </h2>

                                          <div style="margin-bottom: 12px; padding-left: 10px;">
                                              <span style="color: #33691E; font-size: 18px;">✓</span>
                                              <span style="color: #333333; margin-left: 8px;">Consultas médicas generales y especializadas</span>
                                          </div>

                                          <div style="margin-bottom: 12px; padding-left: 10px;">
                                              <span style="color: #33691E; font-size: 18px;">✓</span>
                                              <span style="color: #333333; margin-left: 8px;">Servicios de urgencias 24/7</span>
                                          </div>

                                          <div style="margin-bottom: 12px; padding-left: 10px;">
                                              <span style="color: #33691E; font-size: 18px;">✓</span>
                                              <span style="color: #333333; margin-left: 8px;">Exámenes de laboratorio y diagnóstico</span>
                                          </div>

                                          <div style="margin-bottom: 12px; padding-left: 10px;">
                                              <span style="color: #33691E; font-size: 18px;">✓</span>
                                              <span style="color: #333333; margin-left: 8px;">Medicamentos POS (Plan Obligatorio de Salud)</span>
                                          </div>

                                          <div style="margin-bottom: 12px; padding-left: 10px;">
                                              <span style="color: #33691E; font-size: 18px;">✓</span>
                                              <span style="color: #333333; margin-left: 8px;">Hospitalización y cirugías</span>
                                          </div>

                                          <div style="padding-left: 10px;">
                                              <span style="color: #33691E; font-size: 18px;">✓</span>
                                              <span style="color: #333333; margin-left: 8px;">Programas de promoción y prevención</span>
                                          </div>
                                      </td>
                                  </tr>
                              </table>

                              <!-- Call to Action -->
                              <table width="100%" cellpadding="0" cellspacing="0" style="margin: 35px 0 25px 0;">
                                  <tr>
                                      <td align="center">
                                          <a href="${EPS_CONFIG.portal_url}" style="display: inline-block; padding: 16px 40px; background-color: #4CAF50; color: #ffffff; text-decoration: none; border-radius: 6px; font-weight: bold; font-size: 18px; box-shadow: 0 4px 6px rgba(76, 175, 80, 0.3);">
                                              🌐 Acceder al Portal
                                          </a>
                                      </td>
                                  </tr>
                              </table>

                              <!-- Important Info -->
                              <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #FFF3E0; border-left: 4px solid #FF9800; padding: 20px; margin: 25px 0; border-radius: 4px;">
                                  <tr>
                                      <td>
                                          <p style="margin: 0 0 10px 0; color: #E65100; font-weight: bold;">
                                              📱 Primeros Pasos
                                          </p>
                                          <ol style="margin: 0; padding-left: 20px; color: #E65100; line-height: 1.8;">
                                              <li>Ingresa al portal web con tu correo electrónico</li>
                                              <li>Tu contraseña temporal es: <strong>PRIMER_NOMBRE + Primer_Apellido + 4 últimos dígitos de tu cédula + *</strong></li>
                                              <li>Completa tu información de contacto</li>
                                              <li>Descarga tu carné digital</li>
                                              <li>Agenda tu primera cita de valoración</li>
                                          </ol>
                                      </td>
                                  </tr>
                              </table>

                              <!-- AWS Verification Note -->
                              <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #E3F2FD; border-left: 4px solid #2196F3; padding: 20px; margin: 25px 0; border-radius: 4px;">
                                  <tr>
                                      <td>
                                          <p style="margin: 0 0 10px 0; color: #0D47A1; font-weight: bold;">
                                              ☁️ Nota Importante - Verificación de Correo
                                          </p>
                                          <p style="margin: 0; color: #0D47A1; line-height: 1.6;">
                                              Recibirás un mensaje de verificación de correo electrónico de nuestro proveedor de servicios en la nube <strong>AWS (Amazon Web Services)</strong>. Es importante que aceptes esta verificación para poder acceder a todos nuestros servicios y recibir notificaciones importantes sobre tu salud.
                                          </p>
                                      </td>
                                  </tr>
                              </table>

                              <!-- Contact Info -->
                              <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #F5F5F5; border-radius: 6px; padding: 20px; margin: 25px 0;">
                                  <tr>
                                      <td>
                                          <h3 style="margin: 0 0 15px 0; color: #333333; font-size: 18px;">
                                              📞 Canales de Atención
                                          </h3>

                                          <div style="margin-bottom: 10px;">
                                              <span style="font-weight: bold; color: #555555;">Línea nacional:</span>
                                              <span style="color: #333333;"> ${EPS_CONFIG.contact.phone_number}</span>
                                          </div>

                                          <div style="margin-bottom: 10px;">
                                              <span style="font-weight: bold; color: #555555;">WhatsApp:</span>
                                              <span style="color: #333333;"> ${EPS_CONFIG.contact.whatsapp_number}</span>
                                          </div>

                                          <div style="margin-bottom: 10px;">
                                              <span style="font-weight: bold; color: #555555;">Correo electrónico:</span>
                                              <span style="color: #333333;"> ${EPS_CONFIG.contact.support_email}</span>
                                          </div>

                                          <div>
                                              <span style="font-weight: bold; color: #555555;">Horario de atención:</span>
                                              <span style="color: #333333;"> ${EPS_CONFIG.contact.attention_hours}</span>
                                          </div>
                                      </td>
                                  </tr>
                              </table>

                              <!-- Success Message -->
                              <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #E8F5E9; border-left: 4px solid #4CAF50; padding: 15px; margin: 25px 0; border-radius: 4px;">
                                  <tr>
                                      <td>
                                          <p style="margin: 0; color: #2E7D32; font-size: 15px; line-height: 1.6;">
                                              <strong>💚 ¡Tu bienestar es nuestra misión!</strong><br>
                                              Estamos comprometidos en brindarte la mejor atención médica. Gracias por confiar en nosotros.
                                          </p>
                                      </td>
                                  </tr>
                              </table>
                          </td>
                      </tr>

                      <!-- Footer -->
                      <tr>
                          <td style="background-color: #f8f9fa; padding: 25px; text-align: center; font-size: 14px; color: #6c757d; border-top: 1px solid #e0e0e0;">
                              <p style="margin: 0 0 10px 0; color: #333333; font-weight: bold;">
                                  ${EPS_CONFIG.name}
                              </p>
                              <p style="margin: 0 0 5px 0;">
                                  ${EPS_CONFIG.address}
                              </p>
                              <p style="margin: 15px 0 8px 0; font-size: 12px; color: #999999;">
                                  Este es un correo automático. Por favor, no responder directamente a este mensaje.
                                  Para soporte, utiliza nuestros canales oficiales de atención.
                              </p>
                          </td>
                      </tr>
                  </table>
              </td>
          </tr>
      </table>
  </body>
  </html>
  `,
        variables: [
            'patient_name',
            'identification_number',
            'affiliation_date',
            'plan_type'
        ],
        encrypted_fields: [
            'patient_name',
            'identification_number'
        ],
        category: 'bienvenida',
        priority: 'alta'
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
    seguridad: ['login'],
    bienvenida: ['welcome_patient']
};

module.exports = {
    EMAIL_TEMPLATES,
    CATEGORIAS
};