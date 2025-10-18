import type { Meta, StoryObj } from '@storybook/angular';
import { DropdownComponent } from './dropdown';

const meta: Meta<DropdownComponent> = {
  title: 'Cashly/Dropdown',
  component: DropdownComponent,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
# Cashly Dropdown Component

Componente de menú desplegable minimalista para mostrar opciones y acciones contextuales.

## Uso

\`\`\`html
<cashly-dropdown
  [items]="menuItems"
  triggerText="Opciones"
  position="right"
  (itemClick)="handleItemClick($event)">
</cashly-dropdown>
\`\`\`

\`\`\`typescript
menuItems = [
  { label: 'Editar', value: 'edit', icon: '✏️' },
  { label: 'Eliminar', value: 'delete', icon: '🗑️', danger: true },
  { separator: true },
  { label: 'Configuración', value: 'settings' }
];
\`\`\`

## Características

- **Posiciones**: Left, Right
- **Items**: Soporte para íconos, estados deshabilitados, separadores
- **Acciones peligrosas**: Estilo especial para acciones destructivas
- **Estados**: Normal, Disabled
- **Eventos**: Emite evento al hacer clic en un item

## Diseño

Diseño minimalista enfocado en claridad y facilidad de uso.
        `,
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    items: {
      control: { type: 'object' },
      description: 'Array de items del menú',
    },
    triggerText: {
      control: { type: 'text' },
      description: 'Texto del botón disparador',
    },
    position: {
      control: { type: 'select' },
      options: ['left', 'right'],
      description: 'Posición del menú desplegable',
    },
    disabled: {
      control: { type: 'boolean' },
      description: 'Estado deshabilitado',
    },
  },
};

export default meta;
type Story = StoryObj<DropdownComponent>;

export const Default: Story = {
  args: {
    items: [
      { label: 'Perfil', value: 'profile' },
      { label: 'Configuración', value: 'settings' },
      { label: 'Cerrar sesión', value: 'logout' },
    ],
    triggerText: 'Menú',
    position: 'right',
    disabled: false,
  },
  parameters: {
    docs: {
      description: {
        story: 'Dropdown básico con opciones simples.',
      },
    },
  },
};

export const WithIcons: Story = {
  args: {
    items: [
      { label: 'Editar', value: 'edit', icon: '✏️' },
      { label: 'Duplicar', value: 'duplicate', icon: '📋' },
      { label: 'Compartir', value: 'share', icon: '🔗' },
      { label: 'Eliminar', value: 'delete', icon: '🗑️' },
    ],
    triggerText: 'Acciones',
    position: 'right',
    disabled: false,
  },
  parameters: {
    docs: {
      description: {
        story: 'Dropdown con íconos en cada opción.',
      },
    },
  },
};

export const WithSeparators: Story = {
  args: {
    items: [
      { label: 'Nuevo archivo', value: 'new-file' },
      { label: 'Nueva carpeta', value: 'new-folder' },
      { separator: true },
      { label: 'Abrir', value: 'open' },
      { label: 'Guardar', value: 'save' },
      { separator: true },
      { label: 'Salir', value: 'exit' },
    ],
    triggerText: 'Archivo',
    position: 'right',
    disabled: false,
  },
  parameters: {
    docs: {
      description: {
        story: 'Dropdown con separadores para agrupar opciones relacionadas.',
      },
    },
  },
};

export const WithDisabledItems: Story = {
  args: {
    items: [
      { label: 'Cortar', value: 'cut', disabled: true },
      { label: 'Copiar', value: 'copy' },
      { label: 'Pegar', value: 'paste', disabled: true },
      { separator: true },
      { label: 'Seleccionar todo', value: 'select-all' },
    ],
    triggerText: 'Editar',
    position: 'right',
    disabled: false,
  },
  parameters: {
    docs: {
      description: {
        story: 'Dropdown con algunas opciones deshabilitadas.',
      },
    },
  },
};

export const WithDangerAction: Story = {
  args: {
    items: [
      { label: 'Ver detalles', value: 'view' },
      { label: 'Editar', value: 'edit' },
      { separator: true },
      { label: 'Eliminar permanentemente', value: 'delete', icon: '⚠️', danger: true },
    ],
    triggerText: 'Opciones',
    position: 'right',
    disabled: false,
  },
  parameters: {
    docs: {
      description: {
        story: 'Dropdown con acción peligrosa destacada en rojo.',
      },
    },
  },
};

export const PositionLeft: Story = {
  args: {
    items: [
      { label: 'Opción 1', value: '1' },
      { label: 'Opción 2', value: '2' },
      { label: 'Opción 3', value: '3' },
    ],
    triggerText: 'Menú',
    position: 'left',
    disabled: false,
  },
  parameters: {
    docs: {
      description: {
        story: 'Dropdown alineado a la izquierda.',
      },
    },
  },
};

export const Disabled: Story = {
  args: {
    items: [
      { label: 'Opción 1', value: '1' },
      { label: 'Opción 2', value: '2' },
    ],
    triggerText: 'Deshabilitado',
    position: 'right',
    disabled: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Dropdown en estado deshabilitado.',
      },
    },
  },
};

export const UserMenu: Story = {
  args: {
    items: [
      { label: 'Mi cuenta', value: 'account', icon: '👤' },
      { label: 'Configuración', value: 'settings', icon: '⚙️' },
      { separator: true },
      { label: 'Ayuda', value: 'help', icon: '❓' },
      { label: 'Cerrar sesión', value: 'logout', icon: '🚪' },
    ],
    triggerText: 'Usuario',
    position: 'right',
    disabled: false,
  },
  parameters: {
    docs: {
      description: {
        story: 'Ejemplo de menú de usuario completo.',
      },
    },
  },
};
