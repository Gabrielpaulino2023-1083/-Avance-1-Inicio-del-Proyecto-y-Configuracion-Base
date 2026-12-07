# Respaldo y recuperación

## Procedimiento vigente

operacion/respaldo contiene herramientas PowerShell autónomas. Ajustar -BinPostgres, -CarpetaRespaldos y -CarpetaOneDrive según el equipo. No requieren credenciales de la aplicación en argumentos ni incluyen contraseñas PostgreSQL en los manifiestos.

Actualizar_Respaldo_QA.ps1 se ejecuta en la anfitriona con PostgreSQL local. Comprueba QA, genera un dump nuevo de proyectofinal_central, lo restaura en una base nueva de ensayo, comprueba datos/permisos y copia una carpeta nueva a OneDrive comparando SHA-256. Conserva sus intentos reales y las copias anteriores. Si la central tiene otro nombre/host, revisar y parametrizar ese operador antes de usarlo; no apunta automáticamente a un servidor remoto.

Copiar_Respaldo.ps1 acepta un dump propio ya generado y una base de restauración verificada para recoger metadatos. Exige -Respaldo y -BaseVerificada explícitos. No regenera datos ni agrega por sí mismo una cuenta nueva a un dump anterior. La presencia de QA se declara mediante incluyeQA=true en los paquetes creados por el actualizador con QA.

## Archivo y manifiesto

El dump custom contiene esquema, datos, secuencias, propietarios y ACL de objetos. No contiene las contraseñas de roles PostgreSQL, ni .env ni listas privadas de claves de participantes. Sí contiene datos y hashes de cuentas de la plataforma. Guardarlo en almacenamiento privado y fuera de Git.

respaldo.json identifica archivo, bytes, SHA-256, versión/encoding/locale del origen y roles requeridos. Los scripts rechazan roles adicionales no contemplados. La huella detecta cambios en transferencia; no sustituye conocer el origen del respaldo. Restaurar ejecuta código del archivo: utilizar respaldos propios confiables.

## Copia externa

Una copia en una carpeta local OneDrive no prueba que ya esté en la nube. Esperar sincronización, abrir la carpeta desde la web, descargar el dump a otra ubicación y comparar SHA-256 con el del manifiesto. Conservar la carpeta completa con sus scripts, manifiesto e instrucciones correspondientes. No mezclar manifiestos de distintas fechas ni publicar enlaces abiertos.

## Segunda computadora

Instalar PostgreSQL 18 y usar una cuenta administradora postgres propia del destino. Descargar la carpeta completa. Ejecutar Restaurar_Segunda_PC.ps1 con -BinPostgres si la ruta no es C:\Program Files\PostgreSQL\18\bin. Crea una base nueva de contingencia/restauración, no utiliza --clean ni --create y no sobrescribe otra base. Mantiene los propietarios y ACL; no utilizar --no-owner o --no-acl para ocultar errores.

001_roles_destino.sql crea plataforma_backend LOGIN, plataforma_operaciones NOLOGIN y plataforma_worker LOGIN/INHERIT si faltan. Rechaza privilegios administrativos y membresías incompatibles sin cambiarlos. Los permisos de los objetos provienen del dump; no se inventan permisos de negocio para el worker. Locale/encoding se conservan según el manifiesto; un locale no disponible se revisa, no se sustituye silenciosamente.

Se comprueban la muestra de quince participantes, 75 inscripciones, diez actividades, cien preguntas, cuatrocientas opciones, funciones y permisos, junto con QA si el manifiesto lo exige. El verificador no exige que estudiante 1 tenga cero intentos: un respaldo posterior al piloto debe conservar sus entregas legítimas.

Las pruebas SQL con SET ROLE no sustituyen autenticación TCP ni prueba HTTP. Para un rol recién creado, definir contraseña propia con el comando interactivo `\password plataforma_backend` o `\password plataforma_worker` si existe un proceso que realmente lo utiliza. No cambiar una clave existente compartida por otras bases sin coordinar. Probar TCP con el usuario real, después un backend de ensayo, login y recorrido desde la interfaz. No usar postgres como credencial de Express.

## Activar contingencia

El responsable de BD principal es Jeison y Daniel fue designado como respaldo. La restauración en su equipo y su conexión deben registrarse cuando se ejecuten. Ante falla, pausar la sesión y acordar cuál será la única base que recibirá escrituras. Evitar dos centrales divergentes. El responsable del backend cambia su configuración y verifica el servicio antes de reanudar.

Si otros dispositivos acceden al nuevo servidor, configurar Tailscale, pg_hba.conf y firewall para los equipos autorizados. No abrir 5432 a Internet ni copiar todo el pg_hba.conf de otra máquina sin revisar. Este paquete no configura la disponibilidad del frontend, backend o Python ni crea conmutación automática.

Registrar equipo, fecha, SHA, nombre restaurado, prueba TCP/HTTP y punto hasta el que llega el respaldo. El máximo de pérdida de datos y el intervalo de copias durante una sesión se acuerdan según su duración; no hay una tarea programada creada por estos scripts. Generar copias adicionales antes/después de las sesiones y conservar el respaldo inicial como referencia.
