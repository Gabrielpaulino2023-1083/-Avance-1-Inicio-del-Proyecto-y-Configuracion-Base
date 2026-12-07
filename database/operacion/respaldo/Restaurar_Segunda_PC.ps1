[CmdletBinding()]
param(
 [string]$BinPostgres='C:\Program Files\PostgreSQL\18\bin',
 [int]$Puerto=5432,
 [string]$BaseDestino=('proyectofinal_contingencia_'+(Get-Date -Format 'yyyyMMdd_HHmmss_fff'))
)
$ErrorActionPreference='Stop'
if ($BaseDestino -notmatch '^proyectofinal_(contingencia|restauracion)_[a-zA-Z0-9_]+$') { throw 'Usar un nombre nuevo de contingencia o restauracion. Nunca la central existente.' }
$m=Get-Content -LiteralPath (Join-Path $PSScriptRoot 'respaldo.json') -Raw -Encoding UTF8 | ConvertFrom-Json
if ($m.version -ne 1 -or [IO.Path]::GetFileName($m.archivo) -ne $m.archivo) { throw 'Manifiesto invalido.' }
$dump=Join-Path $PSScriptRoot $m.archivo
if ((Get-FileHash -LiteralPath $dump -Algorithm SHA256).Hash -ne $m.sha256) { throw 'SHA256 distinto. No restaurar.' }
$psql=Join-Path $BinPostgres 'psql.exe';$restore=Join-Path $BinPostgres 'pg_restore.exe';$createdb=Join-Path $BinPostgres 'createdb.exe'
foreach ($p in @($psql,$restore,$createdb)) { if (-not (Test-Path -LiteralPath $p)) { throw "No se encontro $p. Instalar PostgreSQL 18 y ajustar BinPostgres." } }
$version=& $restore --version
if ($LASTEXITCODE -ne 0 -or $version -notmatch '\b18\.') { throw 'Usar herramientas PostgreSQL 18.' }
foreach ($rol in $m.inventario.roles) { if ($rol -notin @('postgres','plataforma_backend','plataforma_operaciones','plataforma_worker')) { throw 'Rol de propietario adicional no contemplado.' } }
$cred=Get-Credential -UserName 'postgres' -Message 'Postgres local del equipo donde se restaura (ensayo o segunda PC)'
if (-not $cred -or $cred.UserName -ne 'postgres') { throw 'Usar postgres del destino.' }
$vars=@('PGPASSWORD','PGOPTIONS','PGSERVICE','PGSERVICEFILE','PGCLIENTENCODING')
$prev=@{};foreach ($v in $vars) { $prev[$v]=[Environment]::GetEnvironmentVariable($v,'Process') }
try {
 $env:PGPASSWORD=$cred.GetNetworkCredential().Password;$env:PGCLIENTENCODING='UTF8'
 foreach ($v in @('PGOPTIONS','PGSERVICE','PGSERVICEFILE')) { [Environment]::SetEnvironmentVariable($v,$null,'Process') }
 $conexion=@('-X','-h','127.0.0.1','-p',[string]$Puerto,'-U','postgres','-w','-v','ON_ERROR_STOP=1')
 $existe=& $psql @conexion -d postgres -At -c "SELECT count(*) FROM pg_database WHERE datname='$BaseDestino'"
 if ($LASTEXITCODE -ne 0) { throw 'No se pudo consultar PostgreSQL local.' }
 if (($existe -join '').Trim() -ne '0') { throw 'La base destino ya existe. No se sobrescribe ni elimina.' }
 & $psql @conexion -d postgres -f (Join-Path $PSScriptRoot '001_roles_destino.sql')
 if ($LASTEXITCODE -ne 0) { throw 'Fallo la preparacion de roles. No continuar.' }
 $locale=@();$i=$m.inventario
 switch ($i.proveedor_locale) {
  'c' { $locale=@('--locale-provider=libc',"--lc-collate=$($i.lc_collate)","--lc-ctype=$($i.lc_ctype)") }
  'b' { $locale=@('--locale-provider=builtin',"--builtin-locale=$($i.locale)") }
  'i' { $locale=@('--locale-provider=icu',"--icu-locale=$($i.locale)") }
  default { throw 'Proveedor de locale no contemplado. Revisar antes de continuar.' }
 }
 & $createdb -h 127.0.0.1 -p $Puerto -U postgres -w -T template0 -E $i.encoding @locale $BaseDestino
 if ($LASTEXITCODE -ne 0) { throw 'No se pudo crear la base. Revisar locale/version. No se sustituye por otro locale automaticamente.' }
 & $restore -h 127.0.0.1 -p $Puerto -U postgres -w --exit-on-error --single-transaction -d $BaseDestino $dump
 if ($LASTEXITCODE -ne 0) { throw 'Fallo la restauracion. La base creada se conserva para revisar; no reintentar encima.' }
 $grant='GRANT CONNECT ON DATABASE "'+$BaseDestino+'" TO plataforma_backend,plataforma_worker;'
 & $psql @conexion -d $BaseDestino -c $grant
 if ($LASTEXITCODE -ne 0) { throw 'Fallo CONNECT para el backend.' }
 & $psql @conexion -d $BaseDestino -P pager=off -f (Join-Path $PSScriptRoot '002_verificar_restauracion.sql')
 if ($LASTEXITCODE -ne 0) { throw 'Restaurada, pero no aprobada: fallo la comprobacion de datos o permisos.' }
 if ($m.incluyeQA -eq $true) {
  & $psql @conexion -d $BaseDestino -P pager=off -f (Join-Path $PSScriptRoot '003_verificar_qa.sql')
  if ($LASTEXITCODE -ne 0) { throw 'Restaurada, pero QA no coincide con el respaldo esperado.' }
 }
 @{estado='RESTAURACION_SQL_VERIFICADA';base=$BaseDestino;incluyeQA=($m.incluyeQA -eq $true);sha256=$m.sha256;fecha=(Get-Date).ToString('o');pendiente='Password propia del rol, conexion TCP del backend y prueba HTTP en la segunda PC.'} |
  ConvertTo-Json | Set-Content -LiteralPath (Join-Path $PSScriptRoot ('resultado_'+$BaseDestino+'.json')) -Encoding UTF8
 Write-Host "RESTAURACION SQL VERIFICADA EN: $BaseDestino. Falta prueba de la plataforma en la segunda PC."
} finally {
 foreach ($v in $vars) { [Environment]::SetEnvironmentVariable($v,$prev[$v],'Process') }
 $cred=$null
}
