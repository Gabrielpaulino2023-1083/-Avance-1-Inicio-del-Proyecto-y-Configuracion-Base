# Recuperar este paquete en otra computadora

Conservar juntos el dump, respaldo.json y los tres SQL de verificación/roles, además de Restaurar_Segunda_PC.ps1. Esta carpeta debe ser privada. No incluye contraseñas PostgreSQL ni el código de backend/frontend.

1. Instalar PostgreSQL 18 y disponer de la contraseña postgres del equipo destino.
2. Comprobar SHA-256 del dump contra respaldo.json; el script también lo comprueba. Utilizar únicamente el respaldo propio de confianza.
3. Ejecutar Restaurar_Segunda_PC.ps1. Si la ruta de PostgreSQL difiere, pasar -BinPostgres. Si el archivo está marcado como descargado, Unblock-File solo sobre ese script, sin cambiar permanentemente la política del equipo.
4. El script prepara los roles plataforma_backend, plataforma_operaciones y plataforma_worker, crea una base NUEVA y restaura con propietarios/ACL. Si falla, conservar salida y no repetir encima de la base parcialmente creada.
5. Revisar el informe resultado_*.json. incluyeQA=true exige cuenta QA activa y sus cinco inscripciones; se conservan los intentos de todos los usuarios. Las quince cuentas de participantes se verifican por separado de QA.
6. Para roles LOGIN recién creados, definir contraseñas propias con `\password plataforma_backend` y, si un proceso lo utiliza, `\password plataforma_worker`, desde psql como postgres. No divulgar estas claves ni usar la de postgres en la aplicación. Si los roles ya existen y otras bases los usan, coordinar antes de cambiar contraseñas.
7. Comprobar conexión TCP con plataforma_backend y probar un backend de ensayo. SET ROLE solo valida SQL; no prueba red ni password. Consultar el nombre de base generado para configurar DB_NAME del backend.

No ejecutar migraciones o security/001 de nuevo sobre la restauración. No eliminar ACL ni propietarios para forzarla. Mantener locale del origen; si no está disponible, revisar el error. Si la fecha de las actividades ya pasó, acordar otra ventana de ensayo sin borrar resultados auténticos.

Para activar como central, coordinar una única base con escrituras, actualizar el backend y verificar antes de reanudar. El dump conserva datos hasta su fecha; no reemplazar resultados más recientes por un respaldo inicial. Configurar red privada y acceso de equipos autorizados si se requiere acceso remoto, sin publicar PostgreSQL en Internet.

La documentación extensa de la entrega está en database/docs/RESPALDO_Y_RECUPERACION.md del repositorio. No afirmar que la segunda PC está operativa hasta confirmar restauración, conexión TCP y prueba HTTP.
