# Script para copiar y renombrar las imágenes del catálogo
# Ejecutar desde la raíz del proyecto: react-page-flip-main

Write-Host "Buscando imágenes del catálogo..." -ForegroundColor Green

# Buscar la carpeta elementos
$elementosPath = Get-ChildItem -Recurse -Directory -Name "*elementos*" | Select-Object -First 1

if (-not $elementosPath) {
    Write-Host "No se encontró la carpeta 'elementos'. Buscando imágenes en todo el proyecto..." -ForegroundColor Yellow
    $elementosPath = "."
}

Write-Host "Copiando imágenes desde: $elementosPath" -ForegroundColor Green

# Crear la carpeta de destino si no existe
$destinoPath = "src\assets\catalog"
if (-not (Test-Path $destinoPath)) {
    New-Item -ItemType Directory -Path $destinoPath -Force
    Write-Host "Creada carpeta: $destinoPath" -ForegroundColor Green
}

# Buscar y copiar las imágenes
$imagenes = Get-ChildItem -Path $elementosPath -Filter "*pages-to-jpg-*.jpg" | Sort-Object Name

if ($imagenes.Count -eq 0) {
    Write-Host "No se encontraron imágenes con el patrón '*pages-to-jpg-*.jpg'" -ForegroundColor Red
    Write-Host "Verifica que las imágenes estén en la carpeta correcta" -ForegroundColor Yellow
    exit 1
}

Write-Host "Encontradas $($imagenes.Count) imágenes" -ForegroundColor Green

# Copiar y renombrar cada imagen
$contador = 1
foreach ($imagen in $imagenes) {
    $nombreOriginal = $imagen.Name
    $nombreNuevo = "imagen$contador.jpg"
    $rutaDestino = Join-Path $destinoPath $nombreNuevo
    
    try {
        Copy-Item -Path $imagen.FullName -Destination $rutaDestino -Force
        Write-Host "✓ Copiado: $nombreOriginal → $nombreNuevo" -ForegroundColor Green
    } catch {
        Write-Host "✗ Error copiando: $nombreOriginal" -ForegroundColor Red
    }
    
    $contador++
}

Write-Host "`n¡Proceso completado!" -ForegroundColor Green
Write-Host "Imágenes copiadas en: $destinoPath" -ForegroundColor Cyan
Write-Host "`nAhora actualiza el archivo Book.jsx con las importaciones de las imágenes." -ForegroundColor Yellow
