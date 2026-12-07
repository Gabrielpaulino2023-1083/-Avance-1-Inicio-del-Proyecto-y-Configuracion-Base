[CmdletBinding()]
param([Parameter(Mandatory=$true)][string]$BaseDatos,[string]$Servidor='127.0.0.1',[int]$Puerto=5432,[string]$Usuario='postgres',[string]$BinPostgres,[switch]$RegistroCerrado)
$ErrorActionPreference='Stop';$raizBD=(Resolve-Path (Join-Path $PSScriptRoot '..')).Path
. (Join-Path $raizBD 'operacion/lib/Sesion.ps1')
if($BaseDatos -notmatch 'test|prueba|validacion|revision'){throw 'Usar una base aislada de pruebas, nunca la central.'}
$psql=Get-BdBin 'psql' $BinPostgres
Invoke-BdAdmin -Servidor $Servidor -Puerto $Puerto -Usuario $Usuario -Trabajo {
 $ad=& $psql -X -h $Servidor -p $Puerto -U $env:PGUSER -w -d $BaseDatos -At -c "SELECT count(*) FROM public.usuarios u JOIN public.usuario_roles ur ON ur.usuario_id=u.id AND ur.activo JOIN public.roles r ON r.id=ur.rol_id WHERE u.email='admin@example.com' AND u.activo AND r.codigo='ADMINISTRADOR'"
 if($LASTEXITCODE -ne 0 -or ($ad -join '').Trim() -eq '0'){throw 'Falta el seed inicial de regresion. Ver test/README.md; no usar la central.'}
 foreach($n in @(4,5,6,7,9,10,11)){
  $f=Join-Path $PSScriptRoot ('pruebas_migracion_{0:D3}.sql' -f $n)
  & $psql -X -h $Servidor -p $Puerto -U $env:PGUSER -w -d $BaseDatos -v ON_ERROR_STOP=1 -f $f
  if($LASTEXITCODE -ne 0){throw "Fallo la prueba $n. No continuar."}
 }
 if($RegistroCerrado){
  & $psql -X -h $Servidor -p $Puerto -U $env:PGUSER -w -d $BaseDatos -v ON_ERROR_STOP=1 -f (Join-Path $PSScriptRoot 'pruebas_cierre_registro_011.sql')
  if($LASTEXITCODE -ne 0){throw 'Fallo el cierre de registro.'}
 }
 Write-Host 'PRUEBAS SQL AUTOCONTENIDAS COMPLETADAS. 008 y los seeds se prueban con su escenario especifico; ver test/README.md.'
}
