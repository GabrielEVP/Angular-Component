import type { Meta, StoryObj } from '@storybook/angular';
import { CheckboxComponent } from './checkbox';

const meta: Meta<CheckboxComponent> = {
  title: 'Cashly/Checkbox',
  component: CheckboxComponent,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
# Cashly Checkbox Component

Componente de casilla de verificación (checkbox) minimalista con soporte para estados indeterminado y deshabilitado.

## Uso

\`\`\`html
<cashly-checkbox
  label="Acepto los términos y condiciones"
  [checked]="true"
  size="md">
</cashly-checkbox>
\`\`\`

## Características

- **Tamaños**: Small (sm), Medium (md), Large (lg)
- **Estados**: Normal, Checked, Indeterminate, Disabled
- **Forms**: Compatible con Angular Reactive Forms (ControlValueAccessor)
- **Etiquetas**: Soporte para texto de etiqueta
- **Accesibilidad**: Focus rings y estados de teclado

## Diseño

Diseño minimalista con fondo negro cuando está marcado, enfocado en claridad y usabilidad.
        `,
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    label: {
      control: { type: 'text' },
      description: 'Texto de la etiqueta',
    },
    checked: {
      control: { type: 'boolean' },
      description: 'Estado marcado',
    },
    indeterminate: {
      control: { type: 'boolean' },
      description: 'Estado indeterminado',
    },
    disabled: {
      control: { type: 'boolean' },
      description: 'Estado deshabilitado',
    },
    size: {
      control: { type: 'select' },
      options: ['sm', 'md', 'lg'],
      description: 'Tamaño del checkbox',
    },
  },
};

export default meta;
type Story = StoryObj<CheckboxComponent>;

export const Default: Story = {
  args: {
    label: 'Checkbox por defecto',
    checked: false,
    indeterminate: false,
    disabled: false,
    size: 'md',
  },
  parameters: {
    docs: {
      description: {
        story: 'Checkbox por defecto sin marcar.',
      },
    },
  },
};

export const Checked: Story = {
  args: {
    label: 'Checkbox marcado',
    checked: true,
    indeterminate: false,
    disabled: false,
    size: 'md',
  },
  parameters: {
    docs: {
      description: {
        story: 'Checkbox en estado marcado.',
      },
    },
  },
};

export const Indeterminate: Story = {
  args: {
    label: 'Checkbox indeterminado',
    checked: false,
    indeterminate: true,
    disabled: false,
    size: 'md',
  },
  parameters: {
    docs: {
      description: {
        story: 'Checkbox en estado indeterminado, útil para selección parcial.',
      },
    },
  },
};

export const Disabled: Story = {
  args: {
    label: 'Checkbox deshabilitado',
    checked: false,
    indeterminate: false,
    disabled: true,
    size: 'md',
  },
  parameters: {
    docs: {
      description: {
        story: 'Checkbox en estado deshabilitado.',
      },
    },
  },
};

export const DisabledChecked: Story = {
  args: {
    label: 'Checkbox deshabilitado marcado',
    checked: true,
    indeterminate: false,
    disabled: true,
    size: 'md',
  },
  parameters: {
    docs: {
      description: {
        story: 'Checkbox marcado en estado deshabilitado.',
      },
    },
  },
};

export const Small: Story = {
  args: {
    label: 'Checkbox pequeño',
    checked: false,
    indeterminate: false,
    disabled: false,
    size: 'sm',
  },
  parameters: {
    docs: {
      description: {
        story: 'Checkbox en tamaño pequeño.',
      },
    },
  },
};

export const Large: Story = {
  args: {
    label: 'Checkbox grande',
    checked: false,
    indeterminate: false,
    disabled: false,
    size: 'lg',
  },
  parameters: {
    docs: {
      description: {
        story: 'Checkbox en tamaño grande.',
      },
    },
  },
};

export const WithoutLabel: Story = {
  args: {
    label: '',
    checked: false,
    indeterminate: false,
    disabled: false,
    size: 'md',
  },
  parameters: {
    docs: {
      description: {
        story: 'Checkbox sin etiqueta de texto.',
      },
    },
  },
};

export const LongLabel: Story = {
  args: {
    label: 'He leído y acepto los términos y condiciones, la política de privacidad y el tratamiento de mis datos personales',
    checked: false,
    indeterminate: false,
    disabled: false,
    size: 'md',
  },
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'Checkbox con etiqueta larga que se ajusta al ancho disponible.',
      },
    },
  },
};
