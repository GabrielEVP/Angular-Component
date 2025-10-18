import type { Meta, StoryObj } from '@storybook/angular';
import { ComboboxComponent } from './combobox';

const meta: Meta<ComboboxComponent> = {
  title: 'Cashly/Combobox',
  component: ComboboxComponent,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
# Cashly Combobox Component

Componente de selección combinada (combobox) con búsqueda integrada y soporte para formularios reactivos.

## Uso

\`\`\`html
<cashly-combobox
  [options]="countries"
  placeholder="Seleccionar país..."
  [searchable]="true">
</cashly-combobox>
\`\`\`

\`\`\`typescript
countries = [
  { label: 'México', value: 'mx' },
  { label: 'España', value: 'es' },
  { label: 'Argentina', value: 'ar' }
];
\`\`\`

## Características

- **Búsqueda**: Filtrado en tiempo real de opciones
- **Forms**: Compatible con Angular Reactive Forms (ControlValueAccessor)
- **Estados**: Normal, Disabled
- **Opciones**: Soporte para opciones deshabilitadas
- **Accesibilidad**: Navegación por teclado y ARIA

## Diseño

Diseño minimalista enfocado en usabilidad y experiencia de usuario.
        `,
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    options: {
      control: { type: 'object' },
      description: 'Array de opciones del combobox',
    },
    placeholder: {
      control: { type: 'text' },
      description: 'Texto placeholder cuando no hay selección',
    },
    disabled: {
      control: { type: 'boolean' },
      description: 'Estado deshabilitado',
    },
    searchable: {
      control: { type: 'boolean' },
      description: 'Habilitar búsqueda de opciones',
    },
  },
};

export default meta;
type Story = StoryObj<ComboboxComponent>;

export const Default: Story = {
  args: {
    options: [
      { label: 'México', value: 'mx' },
      { label: 'España', value: 'es' },
      { label: 'Argentina', value: 'ar' },
      { label: 'Colombia', value: 'co' },
      { label: 'Chile', value: 'cl' },
    ],
    placeholder: 'Seleccionar país...',
    disabled: false,
    searchable: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Combobox por defecto con búsqueda habilitada.',
      },
    },
  },
};

export const WithoutSearch: Story = {
  args: {
    options: [
      { label: 'Opción 1', value: '1' },
      { label: 'Opción 2', value: '2' },
      { label: 'Opción 3', value: '3' },
    ],
    placeholder: 'Seleccionar opción...',
    disabled: false,
    searchable: false,
  },
  parameters: {
    docs: {
      description: {
        story: 'Combobox sin función de búsqueda.',
      },
    },
  },
};

export const Disabled: Story = {
  args: {
    options: [
      { label: 'Opción 1', value: '1' },
      { label: 'Opción 2', value: '2' },
    ],
    placeholder: 'Seleccionar...',
    disabled: true,
    searchable: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Combobox en estado deshabilitado.',
      },
    },
  },
};

export const WithDisabledOptions: Story = {
  args: {
    options: [
      { label: 'Disponible 1', value: '1' },
      { label: 'No disponible', value: '2', disabled: true },
      { label: 'Disponible 2', value: '3' },
      { label: 'Agotado', value: '4', disabled: true },
    ],
    placeholder: 'Seleccionar producto...',
    disabled: false,
    searchable: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Combobox con algunas opciones deshabilitadas.',
      },
    },
  },
};

export const LongList: Story = {
  args: {
    options: [
      { label: 'Afghanistan', value: 'af' },
      { label: 'Albania', value: 'al' },
      { label: 'Algeria', value: 'dz' },
      { label: 'Andorra', value: 'ad' },
      { label: 'Angola', value: 'ao' },
      { label: 'Argentina', value: 'ar' },
      { label: 'Armenia', value: 'am' },
      { label: 'Australia', value: 'au' },
      { label: 'Austria', value: 'at' },
      { label: 'Azerbaijan', value: 'az' },
      { label: 'Bahamas', value: 'bs' },
      { label: 'Bahrain', value: 'bh' },
      { label: 'Bangladesh', value: 'bd' },
      { label: 'Barbados', value: 'bb' },
      { label: 'Belarus', value: 'by' },
      { label: 'Belgium', value: 'be' },
    ],
    placeholder: 'Buscar país...',
    disabled: false,
    searchable: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Combobox con lista larga de opciones, útil para demostrar la búsqueda.',
      },
    },
  },
};

export const Categories: Story = {
  args: {
    options: [
      { label: 'Electrónica', value: 'electronics' },
      { label: 'Ropa', value: 'clothing' },
      { label: 'Hogar y Jardín', value: 'home' },
      { label: 'Deportes', value: 'sports' },
      { label: 'Juguetes', value: 'toys' },
      { label: 'Libros', value: 'books' },
      { label: 'Alimentos', value: 'food' },
    ],
    placeholder: 'Seleccionar categoría...',
    disabled: false,
    searchable: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Combobox para selección de categorías.',
      },
    },
  },
};
