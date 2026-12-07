[CmdletBinding()]
param(
 [Parameter(Mandatory=$true)][string]$CarpetaDestino,
 [Parameter(Mandatory=$true)][string]$Respaldo,
 [string]$BinPostgres='D:\PostgreSQL\18\bin',
 [Parameter(Mandatory=$true)][string]$BaseVerificada
)
$ErrorActionPreference='Stop'
if (-not (Test-Path -LiteralPath $Respaldo -PathType Leaf)) { throw 'No se encontro el respaldo.' }
$psql=Join-Path $BinPostgres 'psql.exe'
$inventario=(& $psql -X -h 127.0.0.1 -p 5432 -U postgres -d $BaseVerificada -v ON_ERROR_STOP=1 -At -f (Join-Path $PSScriptRoot 'inventario_origen.sql'))
if ($LASTEXITCODE -ne 0) { throw 'Fallo el inventario. No se crea paquete incompleto.' }
$info=($inventario -join "`n") | ConvertFrom-Json
if ($info.server_version_num -lt 180000 -or $info.server_version_num -ge 190000) { throw 'Usar PostgreSQL 18.' }
foreach ($rol in $info.roles) { if ($rol -notin @('postgres','plataforma_backend','plataforma_operaciones','plataforma_worker')) { throw "Propietario/rol adicional $rol. Revisar antes de restaurar en otro equipo." } }
$hash=(Get-FileHash -LiteralPath $Respaldo -Algorithm SHA256).Hash
$destino=Join-Path $CarpetaDestino ('piloto_recuperacion_'+(Get-Date -Format 'yyyyMMdd_HHmmss_fff'))
New-Item -ItemType Directory -Path $destino -ErrorAction Stop | Out-Null
$nombre=Split-Path $Respaldo -Leaf
$copia=Join-Path $destino $nombre
Copy-Item -LiteralPath $Respaldo -Destination $copia -ErrorAction Stop
if ((Get-FileHash -LiteralPath $copia -Algorithm SHA256).Hash -ne $hash) { throw 'La copia no coincide. No utilizarla.' }
foreach ($f in @('001_roles_destino.sql','002_verificar_restauracion.sql','Restaurar_Segunda_PC.ps1','RECUPERACION.md')) {
 Copy-Item -LiteralPath (Join-Path $PSScriptRoot $f) -Destination $destino
}
@{ version=1;archivo=$nombre;sha256=$hash;bytes=(Get-Item -LiteralPath $copia).Length;inventario=$info } |
 ConvertTo-Json -Depth 12 | Set-Content -LiteralPath (Join-Path $destino 'respaldo.json') -Encoding UTF8
Write-Host 'COPIA VERIFICADA POR SHA256. Confirmar que este destino esta fuera del disco fisico de la laptop.'
Get-Item -LiteralPath $copia | Select-Object FullName,Length
Write-Host "SHA256: $hash"
