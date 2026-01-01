#!/bin/bash

# Script para empaquetar la aplicación Tizen Netflix

echo "==================================="
echo "Tizen Netflix - Package Builder"
echo "==================================="

# Verificar si tizen-cli está instalado
if ! command -v tizen &> /dev/null
then
    echo "Error: Tizen CLI no está instalado"
    echo "Por favor instala Tizen Studio primero"
    echo "https://developer.samsung.com/tizen/studio"
    exit 1
fi

# Nombre del paquete
PACKAGE_NAME="TizenNetflix"
OUTPUT_DIR="./build"

echo ""
echo "1. Creando directorio de salida..."
mkdir -p $OUTPUT_DIR

echo "2. Limpiando build anterior..."
rm -f $OUTPUT_DIR/*.wgt

echo "3. Verificando archivos necesarios..."
if [ ! -f "config.xml" ]; then
    echo "Error: config.xml no encontrado"
    exit 1
fi

if [ ! -f "index.html" ]; then
    echo "Error: index.html no encontrado"
    exit 1
fi

echo "4. Empaquetando aplicación..."
tizen package -t wgt -o $OUTPUT_DIR -- .

if [ $? -eq 0 ]; then
    echo ""
    echo "✓ Aplicación empaquetada exitosamente"
    echo "Ubicación: $OUTPUT_DIR/$PACKAGE_NAME.wgt"
    echo ""
    echo "Siguiente paso:"
    echo "Instala en tu TV con:"
    echo "  tizen install -n $PACKAGE_NAME.wgt -t [TV_ID]"
else
    echo ""
    echo "✗ Error al empaquetar la aplicación"
    exit 1
fi
