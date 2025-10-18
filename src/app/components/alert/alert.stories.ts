import type { Meta, StoryObj } from '@storybook/angular';
import { AlertComponent } from './alert';

const meta: Meta<AlertComponent> = {
  title: 'Cashly/Alert',
  component: AlertComponent,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: `
# Cashly Alert Component

A versatile alert component for displaying important messages with different variants and styles.

## Usage

\`\`\`html
<cashly-alert
  title="Título del Alert"
  message="Mensaje del alert"
  variant="default"
  [dismissible]="true">
</cashly-alert>
\`\`\`

## Features

- **Variants**: Default, Error, Warning, Success
- **Dismissible**: Optional close button
- **Icons**: Contextual icons for each variant
- **Flexible**: Support for custom content via ng-content

## Design

Clean and minimalist design with contextual colors for different message types.
        `,
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    title: {
      control: { type: 'text' },
      description: 'Alert title',
    },
    message: {
      control: { type: 'text' },
      description: 'Alert message',
    },
    variant: {
      control: { type: 'select' },
      options: ['default', 'error', 'warning', 'success'],
      description: 'Alert variant',
    },
    dismissible: {
      control: { type: 'boolean' },
      description: 'Show dismiss button',
    },
    icon: {
      control: { type: 'boolean' },
      description: 'Show icon',
    },
  },
};

export default meta;
type Story = StoryObj<AlertComponent>;

export const Default: Story = {
  args: {
    title: 'Información',
    message: 'Este es un mensaje informativo general.',
    variant: 'default',
    dismissible: false,
    icon: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Alert con estilo por defecto para mensajes informativos.',
      },
    },
  },
};

export const Error: Story = {
  args: {
    title: 'Error',
    message: 'Ha ocurrido un error. Por favor, intenta nuevamente.',
    variant: 'error',
    dismissible: false,
    icon: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Alert de error para mostrar mensajes de error.',
      },
    },
  },
};

export const Warning: Story = {
  args: {
    title: 'Advertencia',
    message: 'Esta acción puede tener consecuencias. Procede con cuidado.',
    variant: 'warning',
    dismissible: false,
    icon: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Alert de advertencia para mensajes de precaución.',
      },
    },
  },
};

export const Success: Story = {
  args: {
    title: 'Éxito',
    message: 'La operación se completó exitosamente.',
    variant: 'success',
    dismissible: false,
    icon: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Alert de éxito para confirmar operaciones exitosas.',
      },
    },
  },
};

export const Dismissible: Story = {
  args: {
    title: 'Mensaje Dismissible',
    message: 'Este alert puede ser cerrado por el usuario.',
    variant: 'default',
    dismissible: true,
    icon: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Alert con botón de cierre.',
      },
    },
  },
};

export const WithoutIcon: Story = {
  args: {
    title: 'Sin Icono',
    message: 'Este alert no muestra un icono.',
    variant: 'default',
    dismissible: false,
    icon: false,
  },
  parameters: {
    docs: {
      description: {
        story: 'Alert sin icono.',
      },
    },
  },
};

export const TitleOnly: Story = {
  args: {
    title: 'Solo Título',
    message: '',
    variant: 'default',
    dismissible: false,
    icon: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Alert con solo título, sin mensaje.',
      },
    },
  },
};

export const MessageOnly: Story = {
  args: {
    title: '',
    message: 'Solo un mensaje sin título.',
    variant: 'default',
    dismissible: false,
    icon: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Alert con solo mensaje, sin título.',
      },
    },
  },
};
