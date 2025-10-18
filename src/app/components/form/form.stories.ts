import type { Meta, StoryObj } from '@storybook/angular';
import { FormFieldComponent } from './form';

const meta: Meta<FormFieldComponent> = {
  title: 'Cashly/FormField',
  component: FormFieldComponent,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: `
# Cashly Form Field Component

Componente contenedor de campo de formulario minimalista con soporte para etiquetas, errores y ayuda contextual.

## Uso

\`\`\`html
<cashly-form-field
  label="Correo electrónico"
  error="El correo es requerido"
  hint="Ingresa tu correo electrónico"
  [required]="true"
  labelPosition="top">
  <input type="email" class="form-control" />
</cashly-form-field>
\`\`\`

## Características

- **Etiquetas**: Soporte para labels con indicador de campo requerido
- **Posiciones**: Top (arriba), Left (izquierda)
- **Errores**: Mensajes de validación en rojo
- **Ayuda**: Texto de ayuda contextual
- **Flexible**: Acepta cualquier control de formulario como contenido

## Diseño

Diseño minimalista enfocado en claridad y usabilidad de formularios.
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
    error: {
      control: { type: 'text' },
      description: 'Mensaje de error de validación',
    },
    hint: {
      control: { type: 'text' },
      description: 'Texto de ayuda contextual',
    },
    required: {
      control: { type: 'boolean' },
      description: 'Indica si el campo es requerido',
    },
    labelPosition: {
      control: { type: 'select' },
      options: ['top', 'left'],
      description: 'Posición de la etiqueta',
    },
  },
};

export default meta;
type Story = StoryObj<FormFieldComponent>;

export const Default: Story = {
  args: {
    label: 'Nombre',
    error: '',
    hint: '',
    required: false,
    labelPosition: 'top',
  },
  parameters: {
    docs: {
      description: {
        story: 'Campo de formulario básico con etiqueta superior.',
      },
    },
  },
};

export const Required: Story = {
  args: {
    label: 'Correo electrónico',
    error: '',
    hint: '',
    required: true,
    labelPosition: 'top',
  },
  parameters: {
    docs: {
      description: {
        story: 'Campo de formulario marcado como requerido con asterisco.',
      },
    },
  },
};

export const WithHint: Story = {
  args: {
    label: 'Contraseña',
    error: '',
    hint: 'Debe tener al menos 8 caracteres',
    required: true,
    labelPosition: 'top',
  },
  parameters: {
    docs: {
      description: {
        story: 'Campo de formulario con texto de ayuda contextual.',
      },
    },
  },
};

export const WithError: Story = {
  args: {
    label: 'Correo electrónico',
    error: 'El correo electrónico es requerido',
    hint: '',
    required: true,
    labelPosition: 'top',
  },
  parameters: {
    docs: {
      description: {
        story: 'Campo de formulario mostrando mensaje de error de validación.',
      },
    },
  },
};

export const WithErrorAndHint: Story = {
  args: {
    label: 'Nombre de usuario',
    error: 'El nombre de usuario ya está en uso',
    hint: 'Solo letras, números y guiones bajos',
    required: true,
    labelPosition: 'top',
  },
  parameters: {
    docs: {
      description: {
        story: 'Campo de formulario con error y texto de ayuda.',
      },
    },
  },
};

export const LabelLeft: Story = {
  args: {
    label: 'Nombre completo',
    error: '',
    hint: '',
    required: false,
    labelPosition: 'left',
  },
  parameters: {
    docs: {
      description: {
        story: 'Campo de formulario con etiqueta a la izquierda.',
      },
    },
  },
};

export const LabelLeftWithError: Story = {
  args: {
    label: 'Teléfono',
    error: 'Formato de teléfono inválido',
    hint: 'Formato: +52 123 456 7890',
    required: true,
    labelPosition: 'left',
  },
  parameters: {
    docs: {
      description: {
        story: 'Campo con etiqueta izquierda, error y ayuda.',
      },
    },
  },
};

export const LongLabel: Story = {
  args: {
    label: '¿Deseas recibir notificaciones por correo electrónico?',
    error: '',
    hint: 'Puedes cambiar esta preferencia en cualquier momento',
    required: false,
    labelPosition: 'top',
  },
  parameters: {
    docs: {
      description: {
        story: 'Campo de formulario con etiqueta larga.',
      },
    },
  },
};

export const MultipleErrors: Story = {
  args: {
    label: 'Contraseña',
    error: 'La contraseña debe tener al menos 8 caracteres, incluir una mayúscula y un número',
    hint: 'Crea una contraseña segura',
    required: true,
    labelPosition: 'top',
  },
  parameters: {
    docs: {
      description: {
        story: 'Campo mostrando mensaje de error con múltiples validaciones.',
      },
    },
  },
};
