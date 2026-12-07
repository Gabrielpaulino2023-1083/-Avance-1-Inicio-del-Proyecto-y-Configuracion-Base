# Operación y mantenimiento

## Preparación e inspección

operacion/piloto contiene creación de estructura, carga de contenido/participantes, QA y consultas de control. Los operadores usan las dependencias del backend y parámetros explícitos de conexión. Los manifiestos se guardan fuera del repositorio y quedan vinculados a host/puerto/base. No eliminar ese vínculo para reutilizarlos en otra base; generar una copia de configuración/credenciales específica antes de iniciar el ensayo.

Los seeds y preparadores reejecutables conservan cuentas e historial. No son herramientas para reiniciar intentos. Generar credenciales se hace una vez; perder un archivo privado no justifica crear otra clave y sobrescribir cuentas.

## Nombres del contenido

Las demostraciones nuevas ya crean códigos y títulos simplificados. La central fue actualizada previamente, según confirmación del responsable. La herramienta puntual de renombrado y sus pruebas específicas quedan fuera de esta entrega final. No se necesita ejecutar una conversión para instalar o usar la BD. Conservar la herramienta histórica por separado si se requiere transformar un respaldo antiguo.

## Resultados y evidencias

Conservar resultados reales. Las vistas y funciones calculan promedios, progreso, eventos y minutos desde intentos; escribir cero en una nota no representa «sin datos». No incluir QA ni estudiante demo en la muestra de quince participantes. No reiniciar secuencias compartidas para ocultar pruebas.

Las intervenciones técnicas anteriores del estudiante 1 fueron confirmadas en su momento y no se incluyen como una herramienta de borrado en esta entrega. Las capturas y respaldos previos sirven como evidencia separada, sin que sus intentos técnicos formen parte de la muestra del piloto.

## Ventanas y disponibilidad

Inscripción administrativa y disponibilidad de actividades son ventanas diferentes. El cargador puede preparar una sesión futura: abre la inscripción de sus ediciones nuevas desde el momento de preparación si es anterior al inicio y mantiene los intentos bloqueados hasta disponible_desde. No cambia automáticamente una edición existente para saltarse su ventana.

No modificar una configuración vinculada a una carga confirmada para alterar actividades con intentos. Preparar una nueva versión o escenario autorizado. Evitar ventanas sin fin o límites eliminados por comodidad de pruebas.

## Registro de incidentes

Anotar fecha, entorno, operación, resultado esperado/observado, SQLSTATE o HTTP, evidencias y resolución. No registrar contraseñas, JWT o hashes reales. Separar pruebas SQL, HTTP, interfaz y recuperación. Un problema de texto entre Python y Node no se corrige masivamente reemplazando cadenas en PostgreSQL sin verificar primero la codificación real.
