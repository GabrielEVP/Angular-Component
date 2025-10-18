#!/bin/bash

#================================================================================================
# CASHLY COMPONENTS - DESIGN SYSTEM REFACTORING SCRIPT
# This script systematically replaces hardcoded Tailwind colors with design system variables
# across ALL components in src/app/components/
#================================================================================================

set -e  # Exit on error

echo "================================================================================"
echo "  CASHLY COMPONENTS - DESIGN SYSTEM REFACTORING"
echo "================================================================================"
echo ""
echo "This script will replace hardcoded colors with design system variables"
echo "in all component files (.ts and .html) under src/app/components/"
echo ""

COMPONENTS_DIR="src/app/components"

# Function to refactor a single file
refactor_file() {
    local file="$1"

    # Background colors
    sed -i 's/\bbg-white\b/bg-ds-primary/g' "$file"
    sed -i 's/\bbg-gray-50\b/bg-ds-secondary/g' "$file"
    sed -i 's/\bbg-gray-100\b/bg-ds-secondary/g' "$file"
    sed -i 's/\bbg-gray-200\b/bg-ds-tertiary/g' "$file"
    sed -i 's/\bbg-gray-300\b/bg-ds-elevated/g' "$file"
    sed -i 's/\bbg-gray-400\b/bg-ds-elevated/g' "$file"
    sed -i 's/\bbg-black\b/bg-ds-primary/g' "$file"

    # Text colors
    sed -i 's/\btext-white\b/text-ds-primary/g' "$file"
    sed -i 's/\btext-black\b/text-ds-primary/g' "$file"
    sed -i 's/\btext-gray-900\b/text-ds-primary/g' "$file"
    sed -i 's/\btext-gray-800\b/text-ds-primary/g' "$file"
    sed -i 's/\btext-gray-700\b/text-ds-primary/g' "$file"
    sed -i 's/\btext-gray-600\b/text-ds-secondary/g' "$file"
    sed -i 's/\btext-gray-500\b/text-ds-secondary/g' "$file"
    sed -i 's/\btext-gray-400\b/text-ds-tertiary/g' "$file"

    # Border colors
    sed -i 's/\bborder-white\b/border-ds-default/g' "$file"
    sed -i 's/\bborder-black\b/border-ds-default/g' "$file"
    sed -i 's/\bborder-gray-100\b/border-ds-default/g' "$file"
    sed -i 's/\bborder-gray-200\b/border-ds-default/g' "$file"
    sed -i 's/\bborder-gray-300\b/border-ds-default/g' "$file"
    sed -i 's/\bborder-gray-400\b/border-ds-hover/g' "$file"

    # Semantic - Success
    sed -i 's/\bbg-green-500\b/bg-ds-success/g' "$file"
    sed -i 's/\bbg-green-600\b/bg-ds-success/g' "$file"
    sed -i 's/\bbg-green-50\b/bg-ds-success\/10/g' "$file"
    sed -i 's/\btext-green-500\b/text-ds-success/g' "$file"
    sed -i 's/\btext-green-600\b/text-ds-success/g' "$file"
    sed -i 's/\bborder-green-200\b/border-ds-success\/30/g' "$file"
    sed -i 's/\bborder-green-300\b/border-ds-success\/50/g' "$file"

    # Semantic - Error
    sed -i 's/\bbg-red-500\b/bg-ds-error/g' "$file"
    sed -i 's/\bbg-red-600\b/bg-ds-error/g' "$file"
    sed -i 's/\bbg-red-50\b/bg-ds-error\/10/g' "$file"
    sed -i 's/\btext-red-500\b/text-ds-error/g' "$file"
    sed -i 's/\btext-red-600\b/text-ds-error/g' "$file"
    sed -i 's/\btext-red-900\b/text-ds-error/g' "$file"
    sed -i 's/\bborder-red-200\b/border-ds-error\/30/g' "$file"
    sed -i 's/\bborder-red-300\b/border-ds-error\/50/g' "$file"
    sed -i 's/\bborder-red-500\b/border-ds-error/g' "$file"

    # Semantic - Warning
    sed -i 's/\bbg-yellow-500\b/bg-ds-warning/g' "$file"
    sed -i 's/\bbg-yellow-50\b/bg-ds-warning\/10/g' "$file"
    sed -i 's/\btext-yellow-500\b/text-ds-warning/g' "$file"
    sed -i 's/\btext-yellow-600\b/text-ds-warning/g' "$file"
    sed -i 's/\btext-yellow-900\b/text-ds-warning/g' "$file"
    sed -i 's/\bborder-yellow-200\b/border-ds-warning\/30/g' "$file"
    sed -i 's/\bborder-yellow-300\b/border-ds-warning\/50/g' "$file"

    # Hover states
    sed -i 's/\bhover:bg-gray-100\b/hover:bg-ds-secondary/g' "$file"
    sed -i 's/\bhover:bg-gray-200\b/hover:bg-ds-tertiary/g' "$file"
    sed -i 's/\bhover:bg-gray-300\b/hover:bg-ds-elevated/g' "$file"
    sed -i 's/\bhover:bg-gray-800\b/hover:bg-ds-elevated/g' "$file"
    sed -i 's/\bhover:bg-gray-900\b/hover:bg-ds-elevated/g' "$file"
    sed -i 's/\bhover:bg-black\b/hover:bg-ds-elevated/g' "$file"
    sed -i 's/\bhover:text-gray-700\b/hover:text-ds-primary/g' "$file"
    sed -i 's/\bhover:text-white\b/hover:text-ds-primary/g' "$file"
    sed -i 's/\bhover:border-gray-300\b/hover:border-ds-hover/g' "$file"
    sed -i 's/\bhover:border-gray-400\b/hover:border-ds-hover/g' "$file"

    # Active states
    sed -i 's/\bactive:bg-gray-400\b/active:bg-ds-elevated/g' "$file"
    sed -i 's/\bactive:bg-gray-900\b/active:bg-ds-elevated/g' "$file"

    # Focus states
    sed -i 's/\bfocus:ring-gray-500\b/focus:ring-ds-focus/g' "$file"
    sed -i 's/\bfocus:border-gray-500\b/focus:border-ds-focus/g' "$file"
}

echo "Processing component files..."
echo ""

# Find and refactor all .ts and .html files (excluding .spec.ts and .stories.ts)
find "$COMPONENTS_DIR" -type f \( -name "*.ts" -o -name "*.html" \) ! -name "*.spec.ts" ! -name "*.stories.ts" | sort | while read file; do
    refactor_file "$file"
    echo "✓ Processed: $(basename "$file")"
done

echo ""
echo "================================================================================"
echo "  REFACTORING COMPLETE"
echo "================================================================================"
echo ""
echo "Next steps:"
echo "  1. Review the changes: git diff src/app/components"
echo "  2. Test your components: npm run test"
echo "  3. Check Storybook: npm run storybook"
echo "  4. If everything works, commit the changes"
echo ""
echo "================================================================================"
