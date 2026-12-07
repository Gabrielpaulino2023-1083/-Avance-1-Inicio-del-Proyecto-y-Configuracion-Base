[CmdletBinding()]
param(
 [Parameter(Mandatory=$true)][ValidateSet('Generar','Validar','Preparar')][string]$Accion,
 [string]$Manifiesto='D:\BD_Piloto_Privado\qa_piloto.json',
 [string]$BaseDatos='proyectofinal_central',
 [string]$AdministradorEmail='administrador.demo@example.com',
 [int]$Puerto=5432
)
$ErrorActionPreference='Stop'
$scriptNode=Join-Path $PSScriptRoot 'preparar_qa.cjs'
if ($Accion -eq 'Generar') {
 & node $scriptNode --generar $Manifiesto
 if ($LASTEXITCODE -ne 0) { throw 'Fallo la generacion. No reemplazar archivos existentes.' }
 return
}
$vars=@('PGHOST','PGPORT','PGDATABASE','PGUSER','PGPASSWORD','PGOPTIONS','PGSERVICE','PGSERVICEFILE','DATABASE_URL')
$prev=@{};foreach ($v in $vars) { $prev[$v]=[Environment]::GetEnvironmentVariable($v,'Process') }
$cred=Get-Credential -UserName postgres -Message 'Postgres local para cuenta QA del piloto'
if (-not $cred) { throw 'No se recibieron credenciales.' }
try {
 foreach ($v in @('PGOPTIONS','PGSERVICE','PGSERVICEFILE','DATABASE_URL')) { [Environment]::SetEnvironmentVariable($v,$null,'Process') }
 $env:PGHOST='127.0.0.1';$env:PGPORT=[string]$Puerto;$env:PGDATABASE=$BaseDatos;$env:PGUSER=$cred.UserName;$env:PGPASSWORD=$cred.GetNetworkCredential().Password
 $modo=if ($Accion -eq 'Validar') { '--validar' } else { '--preparar' }
 & node $scriptNode $modo $Manifiesto $AdministradorEmail
 if ($LASTEXITCODE -ne 0) { throw 'Fallo la operacion QA. Conservar el manifiesto y revisar.' }
} finally {
 foreach ($v in $vars) { [Environment]::SetEnvironmentVariable($v,$prev[$v],'Process') }
 $cred=$null
}
