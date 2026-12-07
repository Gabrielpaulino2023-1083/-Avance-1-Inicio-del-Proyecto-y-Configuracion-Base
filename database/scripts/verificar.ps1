[CmdletBinding()]
param([Parameter(Mandatory=$true)][string]$BaseDatos,[string]$Servidor='127.0.0.1',[int]$Puerto=5432,[string]$Usuario='postgres',[string]$BinPostgres)
$ErrorActionPreference='Stop';$raizBD=(Resolve-Path (Join-Path $PSScriptRoot '..')).Path
. (Join-Path $raizBD 'operacion/lib/Sesion.ps1')
Assert-BdNombre $BaseDatos;$psql=Get-BdBin 'psql' $BinPostgres
Invoke-BdAdmin -Servidor $Servidor -Puerto $Puerto -Usuario $Usuario -Trabajo {
 & $psql -X -h $Servidor -p $Puerto -U $env:PGUSER -w -d $BaseDatos -v ON_ERROR_STOP=1 -P pager=off -f (Join-Path $raizBD 'test/verificar_instalacion.sql')
 if($LASTEXITCODE -ne 0){throw 'Fallo la verificacion de estructura y permisos.'}
}
