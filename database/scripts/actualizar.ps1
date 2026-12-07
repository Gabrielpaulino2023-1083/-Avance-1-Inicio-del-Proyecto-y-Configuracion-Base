[CmdletBinding()]
param(
 [Parameter(Mandatory=$true)][string]$BaseDatos,
 [Parameter(Mandatory=$true)][ValidateRange(3,11)][int]$Desde,
 [Parameter(Mandatory=$true)][string]$RespaldoPrevio,
 [string]$Servidor='127.0.0.1',[int]$Puerto=5432,[string]$Usuario='postgres',[string]$BinPostgres,
 [switch]$CerrarRegistroDirecto
)
$ErrorActionPreference='Stop'
$raizBD=(Resolve-Path (Join-Path $PSScriptRoot '..')).Path
. (Join-Path $raizBD 'operacion/lib/Sesion.ps1')
Assert-BdNombre $BaseDatos
$psql=Get-BdBin 'psql' $BinPostgres;$restore=Get-BdBin 'pg_restore' $BinPostgres
if (-not (Test-Path -LiteralPath $RespaldoPrevio)) { throw 'Se requiere un respaldo previo existente.' }
& $restore --list $RespaldoPrevio | Out-Null
if ($LASTEXITCODE -ne 0) { throw 'Respaldo ilegible.' }
Invoke-BdAdmin -Servidor $Servidor -Puerto $Puerto -Usuario $Usuario -BinPostgres $BinPostgres -Trabajo {
 Assert-BdServidor18 $psql
 if ($Desde -lt 11) {
  foreach ($n in (($Desde+1)..11)) {
   $patron=('{0:D3}_*.sql' -f $n)
   $archivos=@(Get-ChildItem -LiteralPath (Join-Path $raizBD 'migrations') -Filter $patron)
   if($archivos.Count -ne 1){throw "Migracion ambigua/ausente: $n"}
   & $psql -X -h $Servidor -p $Puerto -U $env:PGUSER -w -d $BaseDatos -v ON_ERROR_STOP=1 -f $archivos[0].FullName
   if($LASTEXITCODE -ne 0){throw "Fallo $n. No repetir las que ya terminaron; revisar el estado."}
  }
 }
 & $psql -X -h $Servidor -p $Puerto -U $env:PGUSER -w -d $BaseDatos -v ON_ERROR_STOP=1 -f (Join-Path $raizBD 'seeds/catalogos_roles.sql')
 if($LASTEXITCODE -ne 0){throw 'Fallo catalogo de roles.'}
 & $psql -X -h $Servidor -p $Puerto -U $env:PGUSER -w -d $BaseDatos -v ON_ERROR_STOP=1 -f (Join-Path $raizBD 'security/003_rol_worker.sql')
 if($LASTEXITCODE -ne 0){throw 'Fallo comprobacion del worker.'}
 if($CerrarRegistroDirecto){
  & $psql -X -h $Servidor -p $Puerto -U $env:PGUSER -w -d $BaseDatos -v ON_ERROR_STOP=1 -v registro_backend_migrado=true -f (Join-Path $raizBD 'security/002_cerrar_registro_directo.sql')
  if($LASTEXITCODE -ne 0){throw 'Fallo cierre de registro.'}
 }
 Write-Host 'ACTUALIZACION COMPLETADA. No se han cargado seeds ni cambiado contraseñas.'
}
