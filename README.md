# Sistema Automatizado de Gestión de Inasistencias

## Introducción

En el contexto educativo, la gestión de inasistencias es un proceso manual lento y propenso a errores. Este proyecto desarrolla un sistema automatizado que utiliza n8n, inteligencia artificial y Telegram para gestionar justificaciones de inasistencia de manera eficiente, optimizando tiempos y reduciendo carga operativa.

## Objetivos Principales

- Desarrollar un formulario web para recepción de solicitudes de justificación.
- Automatizar el almacenamiento de datos en Google Sheets.
- Implementar análisis automático con IA para clasificar justificaciones (válidas, inválidas o dudosas).
- Integrar un bot de Telegram para consultas de estado y notificaciones en tiempo real.

## Cómo Funciona

1. El estudiante llena el formulario web con datos personales y adjunta documento de soporte.
2. Los datos se envían vía webhook a n8n para procesamiento.
3. n8n analiza el archivo con IA (extracción de texto, OCR si es imagen).
4. La IA clasifica la justificación y asigna un nivel de confianza.
5. El sistema toma decisiones automáticas o deriva a revisión manual según la confianza.
6. Se actualiza Google Sheets y se notifica al usuario vía Telegram.

## Arquitectura del Sistema

- **Formulario Web**: Interfaz simple para estudiantes (Frontend/).
- **Motor de Automatización (n8n)**: Workflows en telegram.json y webhook.json para orquestar el flujo.
- **Módulo IA**: Análisis y clasificación automática.
- **Almacenamiento**: Google Sheets para registros.
- **Bot Telegram**: Consultas y notificaciones.

## Flujo del Sistema

```mermaid
graph TD;
    A[Estudiante envía formulario] --> B[Webhook recibe datos];
    B --> C[n8n procesa archivo];
    C --> D[IA analiza y clasifica];
    D --> E[Actualiza Google Sheets];
    E --> F[Notificación Telegram];
```

## Captura de Pantalla del Flujo

![Flujo del Sistema](screenshot.png)


## Automatizacion de mensajes
Este flujo automatiza el proceso de registro de estudiantes utilizando un formulario en n8n, validaciones de datos, verificación de archivos, normalización de información y almacenamiento en Google Sheets. También envía notificaciones de error por Telegram cuando los datos no son válidos.

![flujo de automatizacion](imab.png)