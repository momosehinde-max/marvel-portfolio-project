
$ErrorActionPreference = 'Stop'

$project = (Get-Location).Path.TrimEnd('\')
$zipFile = Join-Path $project 'deploy.zip'

Add-Type -AssemblyName System.IO.Compression
Add-Type -AssemblyName System.IO.Compression.FileSystem

if (Test-Path $zipFile) {
    Remove-Item $zipFile -Force
}

$archive = [System.IO.Compression.ZipFile]::Open(
    $zipFile,
    [System.IO.Compression.ZipArchiveMode]::Create
)

try {
    $items = @(
        'saver.js',
        'database.js',
        'package.json',
        'package-lock.json',
        'controllers',
        'Routfol'
    )

    foreach ($item in $items) {
        if (Test-Path -LiteralPath $item -PathType Leaf) {
            $files = @(Get-Item -LiteralPath $item)
        }
        elseif (Test-Path -LiteralPath $item -PathType Container) {
            $files = @(Get-ChildItem -LiteralPath $item -File -Recurse)
        }
        else {
            continue
        }

        foreach ($file in $files) {
            $entryName = $file.FullName.Substring(
                $project.Length + 1
            ).Replace('\', '/')

            [System.IO.Compression.ZipFileExtensions]::CreateEntryFromFile(
                $archive,
                $file.FullName,
                $entryName,
                [System.IO.Compression.CompressionLevel]::Optimal
            ) | Out-Null
        }
    }
}
finally {
    $archive.Dispose()
}

Write-Host 'Deployment ZIP created successfully!'
Write-Host "Location: $zipFile"

$check = [System.IO.Compression.ZipFile]::OpenRead($zipFile)

try {
    Write-Host "`nZIP contents:"
    foreach ($entry in $check.Entries) {
        Write-Host $entry.FullName
    }
}
finally {
    $check.Dispose()
}
