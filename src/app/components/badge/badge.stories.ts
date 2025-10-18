import type { Meta, StoryObj } from '@storybook/angular';
import { BadgeComponent } from './badge';

const meta: Meta<BadgeComponent> = {
  title: 'Cashly/Badge',
  component: BadgeComponent,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
# Cashly Badge Component

Componente de insignia (badge) minimalista y elegante para mostrar etiquetas, contadores y estados.

## Uso

\`\`\`html
<cashly-badge
  text="Nuevo"
  variant="default"
  size="md"
  [rounded]="true">
</cashly-badge>
\`\`\`

## Características

- **Variantes**: Default (negro), Secondary (gris), Outline, Destructive (rojo), Success (verde)
- **Tamaños**: Small (sm), Medium (md), Large (lg)
- **Formas**: Rectangular con bordes redondeados o completamente redondo
- **Punto decorativo**: Opción de agregar un punto de color
- **Transiciones**: Animaciones suaves de color

## Diseño

Diseño minimalista enfocado en claridad visual y versatilidad.
        `,
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    text: {
      control: { type: 'text' },
      description: 'Texto del badge',
    },
    variant: {
      control: { type: 'select' },
      options: ['default', 'secondary', 'outline', 'destructive', 'success'],
      description: 'Variante visual del badge',
    },
    size: {
      control: { type: 'select' },
      options: ['sm', 'md', 'lg'],
      description: 'Tamaño del badge',
    },
    rounded: {
      control: { type: 'boolean' },
      description: 'Badge completamente redondeado',
    },
    dot: {
      control: { type: 'boolean' },
      description: 'Mostrar punto decorativo',
    },
  },
};

export default meta;
type Story = StoryObj<BadgeComponent>;

export const Default: Story = {
  args: {
    text: 'Badge',
    variant: 'default',
    size: 'md',
    rounded: false,
    dot: false,
  },
  parameters: {
    docs: {
      description: {
        story: 'Badge por defecto con fondo negro.',
      },
    },
  },
};

export const Secondary: Story = {
  args: {
    text: 'Secundario',
    variant: 'secondary',
    size: 'md',
    rounded: false,
    dot: false,
  },
  parameters: {
    docs: {
      description: {
        story: 'Badge secundario con fondo gris.',
      },
    },
  },
};

export const Outline: Story = {
  args: {
    text: 'Outline',
    variant: 'outline',
    size: 'md',
    rounded: false,
    dot: false,
  },
  parameters: {
    docs: {
      description: {
        story: 'Badge con borde negro y fondo transparente.',
      },
    },
  },
};

export const Destructive: Story = {
  args: {
    text: 'Error',
    variant: 'destructive',
    size: 'md',
    rounded: false,
    dot: false,
  },
  parameters: {
    docs: {
      description: {
        story: 'Badge destructivo con fondo rojo para errores o acciones peligrosas.',
      },
    },
  },
};

export const Success: Story = {
  args: {
    text: 'Éxito',
    variant: 'success',
    size: 'md',
    rounded: false,
    dot: false,
  },
  parameters: {
    docs: {
      description: {
        story: 'Badge de éxito con fondo verde.',
      },
    },
  },
};

export const Small: Story = {
  args: {
    text: 'Pequeño',
    variant: 'default',
    size: 'sm',
    rounded: false,
    dot: false,
  },
  parameters: {
    docs: {
      description: {
        story: 'Badge en tamaño pequeño.',
      },
    },
  },
};

export const Large: Story = {
  args: {
    text: 'Grande',
    variant: 'default',
    size: 'lg',
    rounded: false,
    dot: false,
  },
  parameters: {
    docs: {
      description: {
        story: 'Badge en tamaño grande.',
      },
    },
  },
};

export const Rounded: Story = {
  args: {
    text: 'Redondeado',
    variant: 'default',
    size: 'md',
    rounded: true,
    dot: false,
  },
  parameters: {
    docs: {
      description: {
        story: 'Badge completamente redondeado (pill-shaped).',
      },
    },
  },
};

export const WithDot: Story = {
  args: {
    text: 'Con punto',
    variant: 'default',
    size: 'md',
    rounded: false,
    dot: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Badge con punto decorativo.',
      },
    },
  },
};

export const Counter: Story = {
  args: {
    text: '99+',
    variant: 'destructive',
    size: 'sm',
    rounded: true,
    dot: false,
  },
  parameters: {
    docs: {
      description: {
        story: 'Badge usado como contador de notificaciones.',
      },
    },
  },
};

export const Status: Story = {
  args: {
    text: 'Activo',
    variant: 'success',
    size: 'sm',
    rounded: true,
    dot: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Badge de estado con punto indicador.',
      },
    },
  },
};
