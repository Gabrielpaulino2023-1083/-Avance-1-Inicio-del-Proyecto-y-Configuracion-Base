[CmdletBinding()]
param(
 [Parameter(Mandatory=$true)][string]$BaseDatos,
 [Parameter(Mandatory=$true)][string]$CarpetaPrivada,
 [Parameter(Mandatory=$true)][string]$Desde,
 [Parameter(Mandatory=$true)][string]$Hasta,
 [string]$Servidor='127.0.0.1',[int]$Puerto=5432,[string]$Usuario='postgres'
)
$ErrorActionPreference='Stop';$raizBD=(Resolve-Path (Join-Path $PSScriptRoot '..')).Path
. (Join-Path $raizBD 'operacion/lib/Sesion.ps1')
Assert-BdNombre $BaseDatos
if($Desde -notmatch '(Z|[+-]\d\d:\d\d)$' -or $Hasta -notmatch '(Z|[+-]\d\d:\d\d)$'){throw 'Usar fechas ISO con zona, por ejemplo AAAA-MM-DDTHH:mm:ss-04:00.'}
New-Item -ItemType Directory -Path $CarpetaPrivada -Force | Out-Null
$demo=Join-Path $CarpetaPrivada 'demo.json';$config=Join-Path $CarpetaPrivada 'demostracion.json';$participantes=Join-Path $CarpetaPrivada 'participantes.json';$qa=Join-Path $CarpetaPrivada 'qa.json'
$piloto=Join-Path $raizBD 'operacion/piloto'
Invoke-BdAdmin -Servidor $Servidor -Puerto $Puerto -Usuario $Usuario -Trabajo {
 $prevBase=$env:PGDATABASE;$env:PGDATABASE=$BaseDatos
 try{
  if(-not(Test-Path $demo)){& node (Join-Path $piloto 'cuentas_demo.cjs') --generar $demo;if($LASTEXITCODE -ne 0){throw 'Fallo credencial demo.'}}
  & node (Join-Path $piloto 'cuentas_demo.cjs') --preparar $demo
  if($LASTEXITCODE -ne 0){throw 'Fallo preparar cuentas demo.'}
  & node (Join-Path $piloto 'preparar_estructura.cjs') --crear $config
  if($LASTEXITCODE -ne 0){throw 'Fallo preparar estructura.'}
  $cfg=Get-Content $config -Raw -Encoding UTF8|ConvertFrom-Json
  $cfg.inicio=$Desde;$cfg.fin=$Hasta;$cfg.disponibleDesde=$Desde;$cfg.disponibleHasta=$Hasta
  $cfg|ConvertTo-Json -Depth 20|Set-Content $config -Encoding UTF8
  if(-not(Test-Path $participantes)){& node (Join-Path $piloto 'cargar_piloto100.cjs') --generar-credenciales $participantes;if($LASTEXITCODE -ne 0){throw 'Fallo credenciales participantes.'}}
  & node (Join-Path $piloto 'cargar_piloto100.cjs') --cargar $config $participantes
  if($LASTEXITCODE -ne 0){throw 'Fallo contenido e inscripciones.'}
  & node (Join-Path $piloto 'cuentas_demo.cjs') --vincular $demo
  if($LASTEXITCODE -ne 0){throw 'Fallo vincular docente/estudiante demo.'}
  if(-not(Test-Path $qa)){& node (Join-Path $piloto 'preparar_qa.cjs') --generar $qa;if($LASTEXITCODE -ne 0){throw 'Fallo credencial QA.'}}
  & node (Join-Path $piloto 'preparar_qa.cjs') --preparar $qa
  if($LASTEXITCODE -ne 0){throw 'Fallo QA.'}
  Write-Host 'DEMOSTRACION PREPARADA. Credenciales en carpeta privada; no se generaron intentos ni notas.'
 }finally{$env:PGDATABASE=$prevBase}
}
