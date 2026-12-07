[CmdletBinding()]
param(
 [Parameter(Mandatory=$true)][string]$BaseDatos,
 [string]$Servidor='127.0.0.1',[int]$Puerto=5432,[string]$Usuario='postgres',[string]$BinPostgres,
 [switch]$CrearBase,[switch]$MantenerRegistroDirecto
)
$ErrorActionPreference='Stop'
$raizBD=(Resolve-Path (Join-Path $PSScriptRoot '..')).Path
. (Join-Path $raizBD 'operacion/lib/Sesion.ps1')
Assert-BdNombre $BaseDatos
$psql=Get-BdBin 'psql' $BinPostgres
$createdb=Get-BdBin 'createdb' $BinPostgres
Invoke-BdAdmin -Servidor $Servidor -Puerto $Puerto -Usuario $Usuario -BinPostgres $BinPostgres -Trabajo {
 Assert-BdServidor18 $psql
 if ($CrearBase) {
  & $createdb -h $Servidor -p $Puerto -U $env:PGUSER -w -T template0 -E UTF8 $BaseDatos
  if ($LASTEXITCODE -ne 0) { throw 'No se pudo crear la base; no se sobrescribe ninguna.' }
 }
 & $psql -X -h $Servidor -p $Puerto -U $env:PGUSER -w -d $BaseDatos -v ON_ERROR_STOP=1 -f (Join-Path $raizBD 'test/instalar_revision_011.sql')
 if ($LASTEXITCODE -ne 0) { throw 'Fallo la instalacion; revisar antes de repetir. No se elimina la base.' }
 foreach ($archivo in @('seeds/catalogos_roles.sql','security/003_rol_worker.sql')) {
  & $psql -X -h $Servidor -p $Puerto -U $env:PGUSER -w -d $BaseDatos -v ON_ERROR_STOP=1 -f (Join-Path $raizBD $archivo)
  if ($LASTEXITCODE -ne 0) { throw "Fallo $archivo" }
 }
 if (-not $MantenerRegistroDirecto) {
  & $psql -X -h $Servidor -p $Puerto -U $env:PGUSER -w -d $BaseDatos -v ON_ERROR_STOP=1 -v registro_backend_migrado=true -f (Join-Path $raizBD 'security/002_cerrar_registro_directo.sql')
  if ($LASTEXITCODE -ne 0) { throw 'Fallo el cierre del registro directo.' }
 }
 Write-Host "INSTALACION SQL COMPLETADA: $BaseDatos. Definir password del rol backend y preparar la demostracion por separado."
}
