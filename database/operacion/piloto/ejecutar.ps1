[CmdletBinding()]
param(
    [Parameter(Mandatory=$true)][ValidateSet('GenerarCredenciales','Validar','Cargar','ValidarEstructura','CrearEstructura')][string]$Accion,
    [string]$Servidor = '127.0.0.1',
    [int]$Puerto = 5432,
    [string]$BaseDatos = 'proyectofinal_central',
    [string]$Usuario = 'postgres',
    [string]$Configuracion,
    [string]$Manifiesto
)
$ErrorActionPreference = 'Stop'
$scriptNode = Join-Path $PSScriptRoot 'cargar_piloto100.cjs'
if ($Accion -eq 'GenerarCredenciales') {
    if (-not $Manifiesto) { throw 'Indicar -Manifiesto.' }
    & node $scriptNode --generar-credenciales $Manifiesto
    if ($LASTEXITCODE -ne 0) { throw 'No se generaron las credenciales.' }
    return
}
if (-not $Configuracion) { throw 'Indicar -Configuracion.' }
if ($Accion -in @('Validar','Cargar') -and -not $Manifiesto) { throw 'Indicar -Manifiesto.' }
$nombres = @('PGHOST','PGPORT','PGDATABASE','PGUSER','PGPASSWORD','PGOPTIONS','PGSERVICE','PGSERVICEFILE','DATABASE_URL','PGCLIENTENCODING')
$previos = @{}
foreach ($nombre in $nombres) { $previos[$nombre] = [Environment]::GetEnvironmentVariable($nombre,'Process') }
$cred = Get-Credential -UserName $Usuario -Message 'Administrador PostgreSQL para la carga del piloto'
if (-not $cred) { throw 'No se recibieron credenciales.' }
try {
    foreach ($nombre in @('PGOPTIONS','PGSERVICE','PGSERVICEFILE','DATABASE_URL')) { [Environment]::SetEnvironmentVariable($nombre,$null,'Process') }
    $env:PGHOST = $Servidor
    $env:PGPORT = [string]$Puerto
    $env:PGDATABASE = $BaseDatos
    $env:PGUSER = $cred.UserName
    $env:PGPASSWORD = $cred.GetNetworkCredential().Password
    $env:PGCLIENTENCODING = 'UTF8'
    if ($Accion -eq 'ValidarEstructura') { & node (Join-Path $PSScriptRoot 'preparar_estructura.cjs') --validar $Configuracion }
    elseif ($Accion -eq 'CrearEstructura') { & node (Join-Path $PSScriptRoot 'preparar_estructura.cjs') --crear $Configuracion }
    elseif ($Accion -eq 'Validar') { & node $scriptNode --validar $Configuracion $Manifiesto }
    else { & node $scriptNode --cargar $Configuracion $Manifiesto }
    if ($LASTEXITCODE -ne 0) { throw 'La operacion fallo. No repartir credenciales hasta confirmar COMMIT.' }
} finally {
    foreach ($nombre in $nombres) { [Environment]::SetEnvironmentVariable($nombre,$previos[$nombre],'Process') }
    $cred = $null
}
