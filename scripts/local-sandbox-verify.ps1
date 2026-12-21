# Windows PowerShell 5.1+, regular user; no changes to Docker/WSL settings.
[CmdletBinding()]
param([switch]$SelfTest)
$ErrorActionPreference = 'Stop'
if ($SelfTest) { Write-Output 'PowerShell verifier loaded'; return }
$root = Split-Path -Parent $PSScriptRoot
$base = '969277879cdaff0cd0abe2e79ad7681a5ec78765'
if ($env:OS -ne 'Windows_NT' -or -not [Environment]::Is64BitOperatingSystem) {
    throw 'Windows x64 is required.'
}
$commit = (& git -C $root rev-parse HEAD).Trim()
if ($LASTEXITCODE -ne 0 -or $commit -notmatch '^[a-f0-9]{40}$') { throw 'Use a Git checkout.' }
& git -C $root merge-base --is-ancestor $base HEAD
if ($LASTEXITCODE -ne 0) { throw 'Unexpected base commit.' }
& git -C $root diff --quiet
if ($LASTEXITCODE -ne 0) { throw 'Tracked files are modified. Use a clean checkout.' }
& git -C $root diff --cached --quiet
if ($LASTEXITCODE -ne 0) { throw 'Staged files are modified. Use a clean checkout.' }

function Assert-RegularPath([string]$p) {
    if (Test-Path -LiteralPath $p) {
        $item = Get-Item -LiteralPath $p -Force
        if ($item.Attributes -band [IO.FileAttributes]::ReparsePoint) { throw 'Report path is a reparse point.' }
    }
}
$reportDir = Join-Path $root 'reports'
Assert-RegularPath $reportDir
$reportDir = Join-Path $reportDir 'local-verification'
Assert-RegularPath $reportDir
$jsonPath = Join-Path $reportDir 'verification-report.json'
$mdPath = Join-Path $reportDir 'verification-report.md'
Assert-RegularPath $jsonPath
Assert-RegularPath $mdPath
$report = [ordered]@{
    schemaVersion = 1; classification = 'self-reported-local-offline-verification'
    commit = $commit; startedUtc = [DateTime]::UtcNow.ToString('o')
    host = $null; hostSecurityAttested = $false; runtime = 'not-run'
    dependencies = 'not-run'; bundle = 'not-run'; regression = $null
    dockerPreflight = $null; probeStatus = 'not-run'; probe = $null
    temporaryCleanup = 'not-run'; status = 'incomplete'
    modelCalls = 0; liveExecution = 'disabled'; independentValidation = $false
}
$temp = Join-Path ([IO.Path]::GetTempPath()) ('cosmic-local-' + [Guid]::NewGuid().ToString('N'))
$stage = 'host'
# Prevent inherited Node hooks from executing before the verifier starts.
$nodeOptions = [Environment]::GetEnvironmentVariable('NODE_OPTIONS','Process')
$nodePath = [Environment]::GetEnvironmentVariable('NODE_PATH','Process')
[Environment]::SetEnvironmentVariable('NODE_OPTIONS',$null,'Process')
[Environment]::SetEnvironmentVariable('NODE_PATH',$null,'Process')
function Invoke-Runner([string[]]$Arguments) {
    $output = & $node $runner @Arguments
    if ($LASTEXITCODE -ne 0) { throw 'Verification stage failed.' }
    return ($output | Out-String | ConvertFrom-Json)
}
try {
    $os = Get-CimInstance Win32_OperatingSystem
    $cs = Get-CimInstance Win32_ComputerSystem
    $report.host = [ordered]@{
        windowsBuild = [int]$os.BuildNumber
        logicalCpus = [int]$cs.NumberOfLogicalProcessors
        ramMiB = [int][Math]::Floor($cs.TotalPhysicalMemory / 1MB)
    }
    Write-Host 'Read-only host check complete. Only numeric hardware details enter the report.'
    Write-Host 'Keep Windows, Docker Desktop and WSL security updates current. Windows 10 needs applicable security update coverage.'
    $report.hostSecurityAttested = ((Read-Host 'Confirm host security updates and trusted Docker Desktop: type SECURITY CONFIRMED, or Enter to skip Docker') -ceq 'SECURITY CONFIRMED')
    $stage = 'approval'
    Write-Host 'Setup requires the official portable Node 24.24.0 ZIP and one locked npm dependency. No global install. Temporary files will be removed.'
    if ((Read-Host 'Type DOWNLOAD to approve these downloads, or Enter to stop') -cne 'DOWNLOAD') {
        $report.status = 'download-declined'
        return
    }
    $stage = 'runtime'
    New-Item -ItemType Directory -Path $temp | Out-Null
    $archive = Join-Path $temp 'checkout.zip'
    & git -C $root archive --format=zip "--output=$archive" $commit
    if ($LASTEXITCODE -ne 0) { throw 'Snapshot failed.' }
    $snapshot = Join-Path $temp 'checkout'
    Expand-Archive -LiteralPath $archive -DestinationPath $snapshot
    $zip = Join-Path $temp 'node.zip'
    Invoke-WebRequest -UseBasicParsing -Uri 'https://nodejs.org/dist/v24.24.0/node-v24.24.0-win-x64.zip' -OutFile $zip -TimeoutSec 300
    if ((Get-FileHash -LiteralPath $zip -Algorithm SHA256).Hash.ToLowerInvariant() -cne '97cde0e6f2bfc44422cdb37ea507ca06f257b8bd70852ee532d44684e46561fc') { throw 'Portable runtime checksum mismatch.' }
    Expand-Archive -LiteralPath $zip -DestinationPath $temp
    $node = Join-Path $temp 'node-v24.24.0-win-x64/node.exe'
    $runner = Join-Path $snapshot 'local-verification/runner.js'
    if ((& $node --version) -cne 'v24.24.0' -or $LASTEXITCODE -ne 0) { throw 'Runtime version mismatch.' }
    $report.runtime = 'verified-portable-24.24.0'
    $stage = 'bundle'
    $null = Invoke-Runner @('check')
    $report.bundle = 'verified'
    $stage = 'dependencies'
    $null = Invoke-Runner @('prepare')
    $report.dependencies = 'locked-installed-temporarily'
    $stage = 'regression'
    Write-Host 'Running offline regression tests sequentially. This can take several minutes.'
    $report.regression = Invoke-Runner @('tests')
    if (-not $report.regression.passed) { throw 'Offline regression failed.' }
    if (-not $report.hostSecurityAttested) { $report.status = 'host-security-not-confirmed'; return }
    $stage = 'preflight'
    $report.dockerPreflight = Invoke-Runner @('preflight')
    Write-Host 'Docker preflight passed. Fixed benign probe: 1 CPU, 1 GiB RAM, 64 PIDs, 120s maximum, no network or host mounts.'
    $stage = 'deployment-approval'
    if ((Read-Host 'Type DEPLOY to import the verified local image and run one offline container, or Enter to skip') -cne 'DEPLOY') {
        $report.status = 'deployment-declined'
        return
    }
    $stage = 'probe'
    $report.probeStatus = 'attempted'
    $report.probe = Invoke-Runner @('probe','--approved-offline-probe')
    if (-not ($report.probe.evidence.benignProbePassed -and $report.probe.cleanupVerified -and $report.probe.modelCalls -eq 0)) { throw 'Probe evidence incomplete.' }
    $report.probeStatus = 'passed'
    $report.status = 'passed'
} catch {
    $report.status = 'failed-' + $stage
    if ($stage -eq 'probe') {
        $report.probeStatus = 'failed-cleanup-unconfirmed'
        Write-Warning 'Probe did not complete. Inspect Docker Desktop for any retained cosmic-probe container or image before retrying. Do not use global prune.'
    }
    Write-Warning ('Verification stopped at stage: ' + $stage + '. No raw error or personal information is written to the report.')
} finally {
    [Environment]::SetEnvironmentVariable('NODE_OPTIONS',$nodeOptions,'Process')
    [Environment]::SetEnvironmentVariable('NODE_PATH',$nodePath,'Process')
    if (Test-Path -LiteralPath $temp) {
        try { Remove-Item -LiteralPath $temp -Recurse -Force -ErrorAction Stop; $report.temporaryCleanup = 'passed' }
        catch { $report.temporaryCleanup = 'failed'; $report.status = 'failed-temporary-cleanup'; Write-Warning 'Temporary files could not be removed.' }
    }
    $report.finishedUtc = [DateTime]::UtcNow.ToString('o')
    Assert-RegularPath (Split-Path -Parent $reportDir); Assert-RegularPath $reportDir
    New-Item -ItemType Directory -Path $reportDir -Force | Out-Null
    Assert-RegularPath $jsonPath; Assert-RegularPath $mdPath
    $utf8 = New-Object System.Text.UTF8Encoding($false)
    [IO.File]::WriteAllText($jsonPath, ($report | ConvertTo-Json -Depth 12) + "`n", $utf8)
    $regression = if ($null -eq $report.regression) { 'not-run' } elseif ($report.regression.passed) { 'passed' } else { 'failed' }
    $md = @(
        '# Local sandbox verification'
        ''
        ('- Status: ' + $report.status)
        ('- Verified checkout: ' + $report.commit)
        ('- Finished UTC: ' + $report.finishedUtc)
        ('- Portable runtime: ' + $report.runtime)
        ('- Offline regressions: ' + $regression)
        ('- Docker probe: ' + $report.probeStatus)
        ('- Temporary cleanup: ' + $report.temporaryCleanup)
        '- Model calls: 0; live execution disabled.'
        ''
        'Self-reported evidence only; not independent validation or proof of complete host isolation. See verification-report.json for details.'
    ) -join "`n"
    [IO.File]::WriteAllText($mdPath, $md + "`n", $utf8)
    Write-Host ('Result: ' + $report.status)
    Write-Host 'Reports: reports/local-verification/verification-report.json and verification-report.md'
}
