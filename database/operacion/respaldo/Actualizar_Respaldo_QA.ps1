[CmdletBinding()]
param(
 [string]$BinPostgres='D:\PostgreSQL\18\bin',
 [string]$CarpetaRespaldos='D:\BD_RespaldosProyecto',
 [string]$CarpetaOneDrive
)
$ErrorActionPreference='Stop'
if (-not $CarpetaOneDrive) {
 $raiz=$env:OneDriveConsumer;if (-not $raiz) { $raiz=$env:OneDrive }
 if (-not $raiz) { throw 'Indicar -CarpetaOneDrive con la ruta real de OneDrive.' }
 $CarpetaOneDrive=Join-Path $raiz 'Respaldo_Privado_BD'
}
foreach ($f in @('pg_dump.exe','pg_restore.exe','psql.exe','createdb.exe')) {
 if (-not (Test-Path (Join-Path $BinPostgres $f))) { throw "No se encontro $f." }
}
foreach ($f in @('inventario_origen.sql','001_roles_destino.sql','002_verificar_restauracion.sql','003_verificar_qa.sql','Restaurar_Segunda_PC.ps1','RECUPERACION.md')) {
 if (-not (Test-Path (Join-Path $PSScriptRoot $f))) { throw "Falta $f. Extraer el paquete completo actualizado." }
}
$version=& (Join-Path $BinPostgres 'pg_dump.exe') --version
if ($LASTEXITCODE -ne 0 -or $version -notmatch '\b18\.') { throw 'Usar herramientas PostgreSQL 18.' }
$cred=Get-Credential -UserName postgres -Message 'Postgres local para respaldo actualizado con QA'
if (-not $cred -or $cred.UserName -ne 'postgres') { throw 'Se requiere postgres local.' }
$vars=@('PGPASSWORD','PGOPTIONS','PGSERVICE','PGSERVICEFILE','PGCLIENTENCODING')
$prev=@{};foreach ($v in $vars) { $prev[$v]=[Environment]::GetEnvironmentVariable($v,'Process') }
try {
 $env:PGPASSWORD=$cred.GetNetworkCredential().Password;$env:PGCLIENTENCODING='UTF8'
 foreach ($v in @('PGOPTIONS','PGSERVICE','PGSERVICEFILE')) { [Environment]::SetEnvironmentVariable($v,$null,'Process') }
 $psql=Join-Path $BinPostgres 'psql.exe'
 $conexion=@('-X','-h','127.0.0.1','-p','5432','-U','postgres','-w','-v','ON_ERROR_STOP=1')
 & $psql @conexion -d proyectofinal_central -P pager=off -f (Join-Path $PSScriptRoot '003_verificar_qa.sql')
 if ($LASTEXITCODE -ne 0) { throw 'Fallo la comprobacion QA de la central. No se crea el respaldo.' }
 $json=& $psql @conexion -d proyectofinal_central -At -f (Join-Path $PSScriptRoot 'inventario_origen.sql')
 if ($LASTEXITCODE -ne 0) { throw 'Fallo el inventario del origen.' }
 $info=($json -join "`n") | ConvertFrom-Json
 if ($info.server_version_num -lt 180000 -or $info.server_version_num -ge 190000) { throw 'Origen debe ser PostgreSQL 18.' }
 foreach ($rol in $info.roles) { if ($rol -notin @('postgres','plataforma_backend','plataforma_operaciones','plataforma_worker')) { throw "Rol adicional no contemplado: $rol." } }
 $marca=Get-Date -Format 'yyyyMMdd_HHmmss_fff'
 $carpeta=Join-Path $CarpetaRespaldos ('piloto_con_qa_'+$marca)
 New-Item -ItemType Directory -Path $carpeta -ErrorAction Stop | Out-Null
 $nombre='central_piloto_con_qa_'+$marca+'.dump';$dump=Join-Path $carpeta $nombre
 & (Join-Path $BinPostgres 'pg_dump.exe') -h 127.0.0.1 -p 5432 -U postgres -w -d proyectofinal_central -Fc -f $dump
 if ($LASTEXITCODE -ne 0) { throw 'Fallo pg_dump. No se copia a OneDrive.' }
 & (Join-Path $BinPostgres 'pg_restore.exe') --list $dump | Out-Null
 if ($LASTEXITCODE -ne 0) { throw 'Respaldo ilegible. No continuar.' }
 $hash=(Get-FileHash -LiteralPath $dump -Algorithm SHA256).Hash
 foreach ($f in @('001_roles_destino.sql','002_verificar_restauracion.sql','003_verificar_qa.sql','Restaurar_Segunda_PC.ps1','RECUPERACION.md')) {
  Copy-Item -LiteralPath (Join-Path $PSScriptRoot $f) -Destination $carpeta
 }
 @{version=1;archivo=$nombre;sha256=$hash;bytes=(Get-Item -LiteralPath $dump).Length;inventario=$info;incluyeQA=$true;creadoEn=(Get-Date).ToString('o')} |
  ConvertTo-Json -Depth 12 | Set-Content -LiteralPath (Join-Path $carpeta 'respaldo.json') -Encoding UTF8
 $basePrueba='proyectofinal_restauracion_qa_'+$marca
 $restaurador=Join-Path $carpeta 'Restaurar_Segunda_PC.ps1'
 Unblock-File -LiteralPath $restaurador
 & $restaurador -BinPostgres $BinPostgres -BaseDestino $basePrueba
 if (-not $?) { throw 'No se aprobo la restauracion de ensayo. No se copia a OneDrive.' }
 $informe=Join-Path $carpeta ('resultado_'+$basePrueba+'.json')
 if (-not (Test-Path -LiteralPath $informe)) { throw 'No se genero informe de restauracion. No copiar.' }
 $r=Get-Content -LiteralPath $informe -Raw -Encoding UTF8 | ConvertFrom-Json
 if ($r.estado -ne 'RESTAURACION_SQL_VERIFICADA' -or $r.incluyeQA -ne $true -or $r.sha256 -ne $hash) { throw 'Informe de ensayo incompatible.' }
 New-Item -ItemType Directory -Path $CarpetaOneDrive -Force | Out-Null
 $nube=Join-Path $CarpetaOneDrive ('piloto_con_qa_'+$marca)
 New-Item -ItemType Directory -Path $nube -ErrorAction Stop | Out-Null
 foreach ($archivo in Get-ChildItem -LiteralPath $carpeta -File) { Copy-Item -LiteralPath $archivo.FullName -Destination $nube }
 if ((Get-FileHash -LiteralPath (Join-Path $nube $nombre) -Algorithm SHA256).Hash -ne $hash) { throw 'La copia en carpeta OneDrive no coincide.' }
 Write-Host 'RESPALDO CON QA CREADO, RESTAURADO Y COPIADO A LA CARPETA ONEDRIVE.'
 Write-Host "Base de ensayo: $basePrueba"
 Write-Host "Carpeta de recuperacion nueva: $nube"
 Write-Host "SHA256: $hash"
 Get-Item -LiteralPath $dump | Select-Object FullName,Length
 Write-Host 'Confirmar subida y descarga desde OneDrive web. El respaldo inicial se conserva.'
} finally {
 foreach ($v in $vars) { [Environment]::SetEnvironmentVariable($v,$prev[$v],'Process') }
 $cred=$null
}
