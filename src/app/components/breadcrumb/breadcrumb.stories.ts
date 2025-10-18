import type { Meta, StoryObj } from '@storybook/angular';
import { BreadcrumbComponent } from './breadcrumb';

const meta: Meta<BreadcrumbComponent> = {
  title: 'Cashly/Breadcrumb',
  component: BreadcrumbComponent,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
# Cashly Breadcrumb Component

Componente de navegación de migas de pan (breadcrumb) minimalista para mostrar la jerarquía de ubicación actual.

## Uso

\`\`\`html
<cashly-breadcrumb
  [items]="breadcrumbItems"
  separator="chevron">
</cashly-breadcrumb>
\`\`\`

\`\`\`typescript
breadcrumbItems = [
  { label: 'Inicio', href: '/' },
  { label: 'Productos', href: '/productos' },
  { label: 'Detalles', active: true }
];
\`\`\`

## Características

- **Separadores**: Chevron (›), Slash (/), Dot (•)
- **Items**: Soporte para enlaces y elemento activo
- **Navegación**: Fácil navegación por la jerarquía del sitio
- **Accesibilidad**: Estructura semántica para lectores de pantalla

## Diseño

Diseño minimalista enfocado en claridad y facilidad de navegación.
        `,
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    items: {
      control: { type: 'object' },
      description: 'Array de items del breadcrumb',
    },
    separator: {
      control: { type: 'select' },
      options: ['slash', 'chevron', 'dot'],
      description: 'Tipo de separador entre items',
    },
  },
};

export default meta;
type Story = StoryObj<BreadcrumbComponent>;

export const Default: Story = {
  args: {
    items: [
      { label: 'Inicio', href: '/' },
      { label: 'Productos', href: '/productos' },
      { label: 'Detalles', active: true },
    ],
    separator: 'chevron',
  },
  parameters: {
    docs: {
      description: {
        story: 'Breadcrumb por defecto con separador chevron.',
      },
    },
  },
};

export const WithSlashSeparator: Story = {
  args: {
    items: [
      { label: 'Inicio', href: '/' },
      { label: 'Categorías', href: '/categorias' },
      { label: 'Electrónica', href: '/categorias/electronica' },
      { label: 'Computadoras', active: true },
    ],
    separator: 'slash',
  },
  parameters: {
    docs: {
      description: {
        story: 'Breadcrumb con separador de barra diagonal (/).',
      },
    },
  },
};

export const WithDotSeparator: Story = {
  args: {
    items: [
      { label: 'Panel', href: '/panel' },
      { label: 'Configuración', href: '/panel/configuracion' },
      { label: 'Perfil', active: true },
    ],
    separator: 'dot',
  },
  parameters: {
    docs: {
      description: {
        story: 'Breadcrumb con separador de punto (•).',
      },
    },
  },
};

export const TwoLevels: Story = {
  args: {
    items: [
      { label: 'Inicio', href: '/' },
      { label: 'Acerca de', active: true },
    ],
    separator: 'chevron',
  },
  parameters: {
    docs: {
      description: {
        story: 'Breadcrumb simple con dos niveles.',
      },
    },
  },
};

export const DeepNavigation: Story = {
  args: {
    items: [
      { label: 'Inicio', href: '/' },
      { label: 'Tienda', href: '/tienda' },
      { label: 'Categorías', href: '/tienda/categorias' },
      { label: 'Ropa', href: '/tienda/categorias/ropa' },
      { label: 'Hombre', href: '/tienda/categorias/ropa/hombre' },
      { label: 'Camisetas', active: true },
    ],
    separator: 'chevron',
  },
  parameters: {
    docs: {
      description: {
        story: 'Breadcrumb con navegación profunda de múltiples niveles.',
      },
    },
  },
};

export const WithoutLinks: Story = {
  args: {
    items: [
      { label: 'Paso 1' },
      { label: 'Paso 2' },
      { label: 'Paso 3', active: true },
    ],
    separator: 'chevron',
  },
  parameters: {
    docs: {
      description: {
        story: 'Breadcrumb sin enlaces, útil para indicadores de proceso.',
      },
    },
  },
};
