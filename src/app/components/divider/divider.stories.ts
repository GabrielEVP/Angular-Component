import type { Meta, StoryObj } from '@storybook/angular';
import { DividerComponent } from './divider';

const meta: Meta<DividerComponent> = {
  title: 'Cashly/Divider',
  component: DividerComponent,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: `
# Cashly Divider Component

Componente de divisor minimalista para separar secciones de contenido visual o semánticamente.

## Uso

\`\`\`html
<cashly-divider
  orientation="horizontal"
  label="O"
  labelPosition="center"
  thickness="thin">
</cashly-divider>
\`\`\`

## Características

- **Orientaciones**: Horizontal, Vertical
- **Grosores**: Thin (delgado), Medium (medio), Thick (grueso)
- **Etiquetas**: Soporte para texto opcional
- **Posiciones de etiqueta**: Left, Center, Right
- **Versátil**: Útil para separar contenido y secciones

## Diseño

Diseño minimalista con líneas sutiles en gris para separación visual elegante.
        `,
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    orientation: {
      control: { type: 'select' },
      options: ['horizontal', 'vertical'],
      description: 'Orientación del divisor',
    },
    label: {
      control: { type: 'text' },
      description: 'Texto opcional para el divisor',
    },
    labelPosition: {
      control: { type: 'select' },
      options: ['left', 'center', 'right'],
      description: 'Posición de la etiqueta',
    },
    thickness: {
      control: { type: 'select' },
      options: ['thin', 'medium', 'thick'],
      description: 'Grosor del divisor',
    },
  },
};

export default meta;
type Story = StoryObj<DividerComponent>;

export const Horizontal: Story = {
  args: {
    orientation: 'horizontal',
    label: '',
    labelPosition: 'center',
    thickness: 'thin',
  },
  parameters: {
    docs: {
      description: {
        story: 'Divisor horizontal básico sin etiqueta.',
      },
    },
  },
};

export const WithCenteredLabel: Story = {
  args: {
    orientation: 'horizontal',
    label: 'O',
    labelPosition: 'center',
    thickness: 'thin',
  },
  parameters: {
    docs: {
      description: {
        story: 'Divisor horizontal con etiqueta centrada.',
      },
    },
  },
};

export const WithLeftLabel: Story = {
  args: {
    orientation: 'horizontal',
    label: 'Sección',
    labelPosition: 'left',
    thickness: 'thin',
  },
  parameters: {
    docs: {
      description: {
        story: 'Divisor horizontal con etiqueta alineada a la izquierda.',
      },
    },
  },
};

export const WithRightLabel: Story = {
  args: {
    orientation: 'horizontal',
    label: 'Fin',
    labelPosition: 'right',
    thickness: 'thin',
  },
  parameters: {
    docs: {
      description: {
        story: 'Divisor horizontal con etiqueta alineada a la derecha.',
      },
    },
  },
};

export const Thin: Story = {
  args: {
    orientation: 'horizontal',
    label: '',
    labelPosition: 'center',
    thickness: 'thin',
  },
  parameters: {
    docs: {
      description: {
        story: 'Divisor delgado (1px).',
      },
    },
  },
};

export const Medium: Story = {
  args: {
    orientation: 'horizontal',
    label: '',
    labelPosition: 'center',
    thickness: 'medium',
  },
  parameters: {
    docs: {
      description: {
        story: 'Divisor de grosor medio.',
      },
    },
  },
};

export const Thick: Story = {
  args: {
    orientation: 'horizontal',
    label: '',
    labelPosition: 'center',
    thickness: 'thick',
  },
  parameters: {
    docs: {
      description: {
        story: 'Divisor grueso.',
      },
    },
  },
};

export const Vertical: Story = {
  args: {
    orientation: 'vertical',
    label: '',
    labelPosition: 'center',
    thickness: 'thin',
  },
  parameters: {
    docs: {
      description: {
        story: 'Divisor vertical básico. Útil para separar elementos en layouts horizontales.',
      },
    },
  },
};

export const VerticalMedium: Story = {
  args: {
    orientation: 'vertical',
    label: '',
    labelPosition: 'center',
    thickness: 'medium',
  },
  parameters: {
    docs: {
      description: {
        story: 'Divisor vertical con grosor medio.',
      },
    },
  },
};

export const SectionSeparator: Story = {
  args: {
    orientation: 'horizontal',
    label: 'Continuar con',
    labelPosition: 'center',
    thickness: 'thin',
  },
  parameters: {
    docs: {
      description: {
        story: 'Divisor usado para separar secciones con texto descriptivo.',
      },
    },
  },
};
