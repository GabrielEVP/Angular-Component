#!/bin/bash

echo "Building Cashly Components Library..."

# Clean dist directory
rm -rf dist

# Build with Angular compiler
npx ng-packagr -p ng-package.json

echo "Build completed successfully!"
echo "Library files are in the 'dist' directory"