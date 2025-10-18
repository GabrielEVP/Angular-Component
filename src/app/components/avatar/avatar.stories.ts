import type { Meta, StoryObj } from '@storybook/angular';
import { AvatarComponent } from './avatar';

const meta: Meta<AvatarComponent> = {
  title: 'Cashly/Avatar',
  component: AvatarComponent,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
# Cashly Avatar Component

Componente de avatar minimalista y elegante con soporte para imágenes, iniciales y estados de presencia.

## Uso

\`\`\`html
<cashly-avatar
  src="https://example.com/image.jpg"
  alt="Usuario"
  size="md"
  shape="circle"
  status="online">
</cashly-avatar>
\`\`\`

## Características

- **Tamaños**: Small (sm), Medium (md), Large (lg), Extra Large (xl)
- **Formas**: Circle, Square
- **Estados**: Online, Offline, Away, None
- **Fallback**: Muestra iniciales cuando no hay imagen
- **Accesibilidad**: Atributos alt para lectores de pantalla

## Diseño

Diseño minimalista enfocado en elegancia y funcionalidad, usando una paleta de colores en escala de grises.
        `,
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    src: {
      control: { type: 'text' },
      description: 'URL de la imagen del avatar',
    },
    alt: {
      control: { type: 'text' },
      description: 'Texto alternativo para la imagen',
    },
    fallback: {
      control: { type: 'text' },
      description: 'Texto para generar iniciales cuando falla la imagen',
    },
    size: {
      control: { type: 'select' },
      options: ['sm', 'md', 'lg', 'xl'],
      description: 'Tamaño del avatar',
    },
    shape: {
      control: { type: 'select' },
      options: ['circle', 'square'],
      description: 'Forma del avatar',
    },
    status: {
      control: { type: 'select' },
      options: ['online', 'offline', 'away', 'none'],
      description: 'Estado de presencia del usuario',
    },
  },
};

export default meta;
type Story = StoryObj<AvatarComponent>;

export const Default: Story = {
  args: {
    src: 'https://i.pravatar.cc/150?img=1',
    alt: 'Usuario',
    fallback: '',
    size: 'md',
    shape: 'circle',
    status: 'none',
  },
  parameters: {
    docs: {
      description: {
        story: 'Avatar por defecto con imagen circular.',
      },
    },
  },
};

export const WithInitials: Story = {
  args: {
    src: '',
    alt: 'Juan Pérez',
    fallback: 'Juan Pérez',
    size: 'md',
    shape: 'circle',
    status: 'none',
  },
  parameters: {
    docs: {
      description: {
        story: 'Avatar mostrando iniciales cuando no hay imagen disponible.',
      },
    },
  },
};

export const Online: Story = {
  args: {
    src: 'https://i.pravatar.cc/150?img=2',
    alt: 'Usuario en línea',
    fallback: '',
    size: 'md',
    shape: 'circle',
    status: 'online',
  },
  parameters: {
    docs: {
      description: {
        story: 'Avatar con indicador de estado en línea (verde).',
      },
    },
  },
};

export const Offline: Story = {
  args: {
    src: 'https://i.pravatar.cc/150?img=3',
    alt: 'Usuario desconectado',
    fallback: '',
    size: 'md',
    shape: 'circle',
    status: 'offline',
  },
  parameters: {
    docs: {
      description: {
        story: 'Avatar con indicador de estado desconectado (gris).',
      },
    },
  },
};

export const Away: Story = {
  args: {
    src: 'https://i.pravatar.cc/150?img=4',
    alt: 'Usuario ausente',
    fallback: '',
    size: 'md',
    shape: 'circle',
    status: 'away',
  },
  parameters: {
    docs: {
      description: {
        story: 'Avatar con indicador de estado ausente (amarillo).',
      },
    },
  },
};

export const Small: Story = {
  args: {
    src: 'https://i.pravatar.cc/150?img=5',
    alt: 'Avatar pequeño',
    fallback: '',
    size: 'sm',
    shape: 'circle',
    status: 'none',
  },
  parameters: {
    docs: {
      description: {
        story: 'Avatar en tamaño pequeño.',
      },
    },
  },
};

export const Large: Story = {
  args: {
    src: 'https://i.pravatar.cc/150?img=6',
    alt: 'Avatar grande',
    fallback: '',
    size: 'lg',
    shape: 'circle',
    status: 'none',
  },
  parameters: {
    docs: {
      description: {
        story: 'Avatar en tamaño grande.',
      },
    },
  },
};

export const ExtraLarge: Story = {
  args: {
    src: 'https://i.pravatar.cc/150?img=7',
    alt: 'Avatar extra grande',
    fallback: '',
    size: 'xl',
    shape: 'circle',
    status: 'online',
  },
  parameters: {
    docs: {
      description: {
        story: 'Avatar en tamaño extra grande con estado en línea.',
      },
    },
  },
};

export const Square: Story = {
  args: {
    src: 'https://i.pravatar.cc/150?img=8',
    alt: 'Avatar cuadrado',
    fallback: '',
    size: 'md',
    shape: 'square',
    status: 'none',
  },
  parameters: {
    docs: {
      description: {
        story: 'Avatar con forma cuadrada.',
      },
    },
  },
};

export const SquareWithStatus: Story = {
  args: {
    src: 'https://i.pravatar.cc/150?img=9',
    alt: 'Avatar cuadrado con estado',
    fallback: '',
    size: 'lg',
    shape: 'square',
    status: 'online',
  },
  parameters: {
    docs: {
      description: {
        story: 'Avatar cuadrado grande con indicador de estado en línea.',
      },
    },
  },
};
