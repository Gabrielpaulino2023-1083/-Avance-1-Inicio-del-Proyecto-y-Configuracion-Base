# Demostración reproducible

## Preparar un entorno de evaluación

Instalar una base nueva con scripts/instalar.ps1 y definir la contraseña de plataforma_backend. Ejecutar npm ci en backend. Después usar scripts/demostracion.ps1 con -BaseDatos, -CarpetaPrivada, -Desde y -Hasta. La carpeta privada debe estar fuera del repositorio. Las fechas son obligatorias, ISO 8601 con zona; el fin es exclusivo. El código de edición identifica el escenario y no impide elegir fechas de otra evaluación.

El preparador hace estas etapas comprobables:

1. Genera un manifiesto privado de administrador.demo@example.com, docente.demo@example.com y estudiante.demo@example.com. En una base vacía, crea el primer administrador como dato de instalación; las demás cuentas se crean con las funciones 011. No promueve ni restablece cuentas ajenas.
2. Crea cinco cursos ACTIVO, dos módulos PUBLICADO por curso y un tema del mismo nombre dentro de cada módulo.
3. Carga diez actividades PUBLICADO, cien preguntas y cuatrocientas opciones, con quince estudiantes inscritos en las cinco secciones.
4. Asigna el docente demo como editor de los cinco cursos y docente de sus secciones e inscribe al estudiante demo.
5. Prepara qa.estudiante@example.com con cinco inscripciones propias.

Cada etapa es transaccional; el proceso completo tiene varias etapas. Si una falla, conserva lo ya confirmado y usa los mismos archivos privados para repetir sin duplicar. Una cuenta existente con otra clave/rol se rechaza sin resetearla. No ejecutar el preparador de evaluación sobre la central con otros manifiestos.

## Contenido final

| Curso | Código | Bloques |
|---|---|---|
| Ciencias Sociales | CIENCIAS-SOCIALES | Historia dominicana; Geografía dominicana |
| Lengua Española | LENGUA-ESPANOLA | Ortografía; Comprensión lectora |
| Matemática | MATEMATICA | Aritmética; Álgebra básica |
| Física | FISICA | Movimiento; Fuerza y energía |
| Educación Física | EDUCACION-FISICA | Baloncesto; Atletismo |

Los títulos tienen formato «Materia — Bloque». La correspondencia con códigos antiguos PDF100-* está en operacion/piloto/identidad_piloto.cjs. IDs de curso, tema, sección e inscripción se resuelven en la base destino, no se copian de otra computadora.

Dificultades de las actividades: tres BAJA, cuatro MEDIA y tres ALTA, fijadas una vez en banco_100.json. No son un sorteo por ejecución ni una clasificación pedagógica validada. Cada bloque del PDF tiene diez preguntas de selección única, cuatro opciones y diez puntos por pregunta: cien puntos por actividad. El texto de lectura de Lengua Española forma parte de sus instrucciones.

## Cuentas y cohorte

Credenciales en los .json.md de la carpeta privada. El código no contiene las claves actuales de la central. Los generadores de esta entrega producen claves nuevas; no modifican contraseñas de manifiestos existentes al copiarlos o reorganizar scripts.

- Administrador demo: gestión administrativa.
- Docente demo: gestión autorizada de contenido de cinco cursos/secciones.
- Estudiante demo: recorrido individual de demostración.
- Quince participantes: estudiante1@gmail.com a estudiante15@gmail.com, con 75 inscripciones en total.
- QA: cuenta técnica con cinco inscripciones, fuera de la muestra.

Los correos son identificadores internos de prueba, no buzones creados. No enviar bienvenida o recuperación a los Gmail. Usar solo las quince cuentas o sus IDs al calcular los resultados del piloto. El estudiante demo y QA también consumen cupo de sección, pero no forman parte de esa muestra. La exclusión de informes globales requiere un filtro explícito, como consultas_control_piloto.sql.

## Recorrido para los evaluadores

1. Iniciar sesión con administrador; consultar usuarios/cursos y probar una operación administrativa de prueba.
2. Con docente, consultar sus cursos y gestionar un módulo/tema de demostración sin eliminar contenido con historial.
3. Con QA o estudiante demo, abrir un curso, tema y actividad disponible; obtener el cuestionario sin claves.
4. Responder, entregar y mostrar la calificación calculada en el servidor.
5. Consultar resultados/progreso y solicitar una recomendación basada en intentos calificados.
6. Mostrar la cuenta o rol sin autorización recibiendo rechazo, y un caso sin datos suficientes recibiendo la respuesta prevista del backend.

Antes del primer intento no hay interacciones calificadas para recomendar. Cada actividad permite tres intentos de treinta minutos según la configuración de ejemplo. No ejecutar pruebas técnicas con participantes reales antes de su sesión. Para repetir muchos escenarios, usar otra base de ensayo, sin borrar sus datos auténticos.

La gestión de actividades y cuestionarios existe en SQL (010). Que todas esas operaciones tengan una pantalla depende del cliente HTTP de la versión del proyecto. El motor v1 es de reglas y la disponibilidad de una actividad sugerida depende de candidatas del mismo tema/sección. Repartir dificultades entre temas distintos no garantiza una alternativa de otro nivel dentro de cada tema.
