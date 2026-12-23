# Instala as skills do Arado na pasta do seu agente (Windows PowerShell).
# Uso:
#   powershell -File scripts/install.ps1                         # tudo, em ~/.claude/skills e ~/.agents/skills
#   powershell -File scripts/install.ps1 -Grupo nucleo           # só um grupo (nucleo, design, stack, equipe)
#   powershell -File scripts/install.ps1 -Skills dev-fluxo,dev-design
#   powershell -File scripts/install.ps1 -Destino .\.claude\skills
# Skill que já existe no destino é copiada para <destino>\.backup-<data>\ antes de ser trocada.
param(
  [string[]]$Skills = @(),
  [string]$Grupo = '',
  [string[]]$Destino = @()
)
$ErrorActionPreference = 'Stop'
$raiz = Split-Path -Parent $PSScriptRoot
$origem = Join-Path $raiz 'skills'

$grupos = @{}
foreach ($linha in Get-Content -Encoding UTF8 (Join-Path $PSScriptRoot 'grupos.txt')) {
  $partes = $linha -split ' '
  $grupos[$partes[0]] = $partes[1..($partes.Count - 1)]
}

# Com -File, '-Skills a,b' chega como um texto só; separe pelas vírgulas.
$lista = @($Skills | ForEach-Object { $_ -split ',' } | Where-Object { $_ })
if ($Grupo) {
  if (-not $grupos.ContainsKey($Grupo)) { throw "Grupo desconhecido: $Grupo (veja scripts/grupos.txt)" }
  $lista += $grupos[$Grupo]
}
if ($lista.Count -eq 0) { $lista = (Get-ChildItem -Directory $origem).Name }
if ($Destino.Count -eq 0) {
  $Destino = (Join-Path $HOME '.claude\skills'), (Join-Path $HOME '.agents\skills')
}

$carimbo = Get-Date -Format 'yyyyMMdd-HHmmss'
foreach ($pasta in $Destino) {
  New-Item -ItemType Directory -Force $pasta | Out-Null
  foreach ($skill in $lista) {
    $de = Join-Path $origem $skill
    if (-not (Test-Path (Join-Path $de 'SKILL.md'))) { Write-Output "Pulei ${skill}: não existe em skills/"; continue }
    $para = Join-Path $pasta $skill
    if (Test-Path $para) {
      $backup = Join-Path $pasta ".backup-$carimbo"
      New-Item -ItemType Directory -Force $backup | Out-Null
      Copy-Item -Recurse $para $backup
      Remove-Item -Recurse -Force $para
    }
    Copy-Item -Recurse $de $pasta
  }
  Write-Output "Instalado em ${pasta}: $($lista.Count) skill(s)."
}
