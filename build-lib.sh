#!/bin/bash

echo "Building Cashly Components Library..."

# Clean dist directory
rm -rf dist

# Create dist directory
mkdir -p dist

# Compile TypeScript
npx tsc -p tsconfig.lib.json

# Copy library-specific package.json to dist
cp package-lib.json dist/package.json

# Copy README to dist
cp README.md dist/

# Copy LICENSE to dist
cp LICENSE dist/

echo "Build completed successfully!"
echo "Library files are in the 'dist' directory"