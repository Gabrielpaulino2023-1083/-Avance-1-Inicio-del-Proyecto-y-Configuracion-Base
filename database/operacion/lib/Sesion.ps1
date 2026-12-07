function Invoke-BdAdmin {
 param([scriptblock]$Trabajo,[string]$Servidor='127.0.0.1',[int]$Puerto=5432,[string]$Usuario='postgres',[string]$BinPostgres)
 $ErrorActionPreference='Stop'
 $cred=Get-Credential -UserName $Usuario -Message "Administracion PostgreSQL ${Servidor}:$Puerto"
 if (-not $cred) { throw 'No se recibieron credenciales.' }
 $vars=@('PGHOST','PGPORT','PGUSER','PGPASSWORD','PGOPTIONS','PGSERVICE','PGSERVICEFILE','DATABASE_URL','PGCLIENTENCODING')
 $prev=@{};foreach ($v in $vars) { $prev[$v]=[Environment]::GetEnvironmentVariable($v,'Process') }
 try {
  foreach ($v in @('PGOPTIONS','PGSERVICE','PGSERVICEFILE','DATABASE_URL')) { [Environment]::SetEnvironmentVariable($v,$null,'Process') }
  $env:PGHOST=$Servidor;$env:PGPORT=[string]$Puerto;$env:PGUSER=$cred.UserName;$env:PGPASSWORD=$cred.GetNetworkCredential().Password;$env:PGCLIENTENCODING='UTF8'
  & $Trabajo
 } finally { foreach ($v in $vars) { [Environment]::SetEnvironmentVariable($v,$prev[$v],'Process') };$cred=$null }
}
function Get-BdBin {
 param([string]$Nombre,[string]$BinPostgres)
 if ($BinPostgres) { $p=Join-Path $BinPostgres ($Nombre+'.exe');if(-not(Test-Path $p)){throw "Falta $p"};return $p }
 $p=Get-Command $Nombre -ErrorAction Stop;return $p.Source
}
function Assert-BdNombre {
 param([string]$Nombre)
 if ($Nombre -notmatch '^[a-zA-Z_][a-zA-Z0-9_]{0,62}$' -or $Nombre -in @('postgres','template0','template1')) { throw 'Nombre de base no permitido. Usar letras, digitos y guion bajo.' }
}

function Assert-BdServidor18 {
 param([string]$Psql)
 $v=& $Psql -X -w -d postgres -At -c "SELECT current_setting('server_version_num')"
 if($LASTEXITCODE -ne 0){throw 'No se pudo comprobar el servidor.'}
 $n=0
 if(-not [int]::TryParse(($v -join '').Trim(),[ref]$n) -or $n -lt 180000 -or $n -ge 190000){throw 'Se requiere servidor PostgreSQL 18.'}
}
