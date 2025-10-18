import type { Meta, StoryObj } from '@storybook/angular';
import { AlertDialogComponent } from './alert-dialog';

const meta: Meta<AlertDialogComponent> = {
  title: 'Cashly/AlertDialog',
  component: AlertDialogComponent,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
# Cashly Alert Dialog Component

Un componente de diálogo modal para confirmaciones y alertas importantes.

## Usage

\`\`\`html
<cashly-alert-dialog
  [(isOpen)]="isOpen"
  title="Confirmar acción"
  description="¿Estás seguro de continuar?"
  (onConfirm)="handleConfirm()"
  (onCancel)="handleCancel()">
</cashly-alert-dialog>
\`\`\`

## Features

- **Variants**: Default, Destructive
- **Customizable**: Títulos, descripciones y textos de botones personalizables
- **Events**: Callbacks para confirmar y cancelar
- **Backdrop**: Click fuera del diálogo para cerrar

## Design

Diseño modal limpio con backdrop y animaciones suaves.
        `,
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    isOpen: {
      control: { type: 'boolean' },
      description: 'Dialog open state',
    },
    title: {
      control: { type: 'text' },
      description: 'Dialog title',
    },
    description: {
      control: { type: 'text' },
      description: 'Dialog description',
    },
    variant: {
      control: { type: 'select' },
      options: ['default', 'destructive'],
      description: 'Dialog variant',
    },
    cancelText: {
      control: { type: 'text' },
      description: 'Cancel button text',
    },
    confirmText: {
      control: { type: 'text' },
      description: 'Confirm button text',
    },
  },
};

export default meta;
type Story = StoryObj<AlertDialogComponent>;

export const Default: Story = {
  args: {
    isOpen: true,
    title: 'Confirmar acción',
    description: '¿Estás seguro que deseas continuar con esta acción?',
    variant: 'default',
    cancelText: 'Cancelar',
    confirmText: 'Confirmar',
  },
  parameters: {
    docs: {
      description: {
        story: 'Diálogo de confirmación estándar.',
      },
    },
  },
};

export const Destructive: Story = {
  args: {
    isOpen: true,
    title: 'Eliminar elemento',
    description: 'Esta acción no se puede deshacer. ¿Estás seguro de eliminar este elemento?',
    variant: 'destructive',
    cancelText: 'Cancelar',
    confirmText: 'Eliminar',
  },
  parameters: {
    docs: {
      description: {
        story: 'Diálogo para acciones destructivas con botón rojo.',
      },
    },
  },
};

export const WithoutDescription: Story = {
  args: {
    isOpen: true,
    title: '¿Continuar?',
    description: '',
    variant: 'default',
    cancelText: 'No',
    confirmText: 'Sí',
  },
  parameters: {
    docs: {
      description: {
        story: 'Diálogo con solo título, sin descripción.',
      },
    },
  },
};

export const CustomButtons: Story = {
  args: {
    isOpen: true,
    title: 'Guardar cambios',
    description: '¿Deseas guardar los cambios antes de salir?',
    variant: 'default',
    cancelText: 'No guardar',
    confirmText: 'Guardar',
  },
  parameters: {
    docs: {
      description: {
        story: 'Diálogo con textos de botones personalizados.',
      },
    },
  },
};
