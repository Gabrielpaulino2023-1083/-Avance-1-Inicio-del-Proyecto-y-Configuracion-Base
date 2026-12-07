# Instalación y actualización

## Orden y requisitos

PostgreSQL 18.6 es la referencia comprobada. El orden es 001 → 002 → 003 → security/001 → 004 → … → 011 → catálogo mínimo → worker → cierre del registro directo para el backend actual. Las migraciones publicadas se aplican una vez y no se reescriben. Cada archivo tiene su propia transacción cuando corresponde; un fallo intermedio no implica que se hayan revertido archivos anteriores. Registrar lo aplicado antes de reintentar.

Node 22 y `npm ci` en backend proporcionan pg y bcryptjs a las herramientas operativas. Los lanzadores Windows usan credenciales pedidas por Get-Credential, no por argumentos. -BinPostgres permite indicar el directorio que contiene las herramientas. Si se omite, se utiliza PATH. Especificar -Servidor y -Puerto si no se utiliza el servidor local 5432.

## Nueva base

Desde la raíz, ejecutar scripts/instalar.ps1 con -CrearBase y un nombre nuevo. No se sobrescribe una base existente. Si la base ya fue creada vacía, omitir -CrearBase: el instalador SQL exige que no existan tablas públicas.

El estado por defecto es registro mediante registrar_estudiante sin INSERT directo del backend en usuarios/usuario_roles. -MantenerRegistroDirecto conserva temporalmente la compatibilidad para pruebas de un backend antiguo; no es la configuración recomendada de la entrega final. El cierre es `security/002_cerrar_registro_directo.sql -v registro_backend_migrado=true`, no una afirmación automática de que cualquier backend esté actualizado.

`seeds/catalogos_roles.sql` crea los tres códigos sin datos académicos ni cuentas. `security/003_rol_worker.sql` reproduce los atributos comprobados del rol auxiliar. No inventa permisos sobre tablas/funciones para procesos que no están declarados en este repositorio. Las ACL adicionales que pudiera tener un entorno se conservan en su dump y deben revisarse si se migra ese proceso.

## Contraseña y backend

Abrir psql como postgres y usar `\password plataforma_backend`. El rol PostgreSQL es global al servidor; no cambiar la clave de un rol existente que otras bases utilizan sin coordinar. Crear una contraseña propia para cada entorno. El password de un usuario de la plataforma es distinto al del rol PostgreSQL.

Configurar privadamente DB_HOST, DB_PORT, DB_NAME, DB_USER y DB_PASSWORD del backend. config/conexion.example.env es una plantilla, no se carga por sí misma. El frontend se conecta al backend; no recibe credenciales PostgreSQL. Usar SSL según el transporte configurado; la instalación local de referencia utiliza conexión local y la central privada utiliza Tailscale.

## Base existente

Respaldar antes y comprobar objetos/versiones en la base correcta. No inferir el historial solo porque exista una tabla. No aplicar el instalador nuevo sobre la central.

```sql
SELECT current_database(), current_user, version();
SELECT to_regprocedure('public.publicar_actividad(integer,integer)') AS gestion_010,
       to_regprocedure('public.registrar_estudiante(text,text,text,text)') AS registro_011,
       to_regtype('public.usuario_resumen_011') AS tipo_011;
```

scripts/actualizar.ps1 exige -Desde (última migración aplicada, 3–11) y -RespaldoPrevio existente y legible. Ejemplo para una base confirmada hasta 010:

```powershell
& .\database\scripts\actualizar.ps1 -BaseDatos BD_DESTINO -Desde 10 `
    -RespaldoPrevio 'RUTA_PRIVADA\antes.dump' -BinPostgres 'D:\PostgreSQL\18\bin'
```

Requiere que seguridad 001 ya estuviera preparada. No intenta adivinar migraciones parciales ni elimina objetos para forzar instalación. -CerrarRegistroDirecto aplica la segunda fase cuando se confirmó registro/login mediante la función. No se reaplica security/001 después del cierre, porque volvería a conceder INSERT heredados.

Para una base con 001–011 y worker ya correctos, reorganizar archivos no exige ejecutar este actualizador. La demostración nueva genera los nombres simplificados; la herramienta histórica de renombrado no forma parte de esta entrega. No regenerar manifiestos ni contraseñas por haber movido scripts.

## Verificación y rutas

scripts/verificar.ps1 comprueba catálogo, funciones y permisos sin cargar datos. La demostración se prepara separadamente. Los instaladores históricos de test se conservan porque las carreras 010 requieren una base solo hasta 010, mientras las de 011 usan otra base hasta 011.