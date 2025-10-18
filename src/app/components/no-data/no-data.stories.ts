import type { Meta, StoryObj } from '@storybook/angular';
import { NoDataComponent } from './no-data';

const meta: Meta<NoDataComponent> = {
  title: 'Cashly/NoData',
  component: NoDataComponent,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: `
# Cashly No Data Component

Componente de estado vacío minimalista para mostrar cuando no hay datos o resultados disponibles.

## Uso

\`\`\`html
<cashly-no-data
  title="No hay resultados"
  description="No se encontraron elementos que coincidan con tu búsqueda"
  icon="search"
  actionText="Limpiar filtros"
  size="md"
  (actionClick)="handleAction()">
</cashly-no-data>
\`\`\`

## Características

- **Tamaños**: Small (sm), Medium (md), Large (lg)
- **Íconos**: Default, Search, Folder, File
- **Acción opcional**: Botón de acción personalizable
- **Títulos y descripciones**: Texto completamente personalizable
- **Eventos**: Emite evento al hacer clic en el botón de acción

## Diseño

Diseño minimalista centrado y elegante para estados vacíos.
        `,
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    title: {
      control: { type: 'text' },
      description: 'Título del estado vacío',
    },
    description: {
      control: { type: 'text' },
      description: 'Descripción del estado vacío',
    },
    icon: {
      control: { type: 'select' },
      options: ['default', 'search', 'folder', 'file'],
      description: 'Ícono a mostrar',
    },
    actionText: {
      control: { type: 'text' },
      description: 'Texto del botón de acción (opcional)',
    },
    size: {
      control: { type: 'select' },
      options: ['sm', 'md', 'lg'],
      description: 'Tamaño del componente',
    },
  },
};

export default meta;
type Story = StoryObj<NoDataComponent>;

export const Default: Story = {
  args: {
    title: 'No hay datos',
    description: 'No se encontraron resultados para mostrar',
    icon: 'default',
    actionText: '',
    size: 'md',
  },
  parameters: {
    docs: {
      description: {
        story: 'Estado vacío por defecto sin acción.',
      },
    },
  },
};

export const WithAction: Story = {
  args: {
    title: 'No hay datos',
    description: 'No se encontraron resultados para mostrar',
    icon: 'default',
    actionText: 'Agregar nuevo',
    size: 'md',
  },
  parameters: {
    docs: {
      description: {
        story: 'Estado vacío con botón de acción.',
      },
    },
  },
};

export const SearchEmpty: Story = {
  args: {
    title: 'No se encontraron resultados',
    description: 'Intenta con otros términos de búsqueda',
    icon: 'search',
    actionText: 'Limpiar búsqueda',
    size: 'md',
  },
  parameters: {
    docs: {
      description: {
        story: 'Estado vacío para búsqueda sin resultados.',
      },
    },
  },
};

export const FolderEmpty: Story = {
  args: {
    title: 'Carpeta vacía',
    description: 'Esta carpeta no contiene ningún archivo',
    icon: 'folder',
    actionText: 'Subir archivo',
    size: 'md',
  },
  parameters: {
    docs: {
      description: {
        story: 'Estado vacío para carpeta sin archivos.',
      },
    },
  },
};

export const FileEmpty: Story = {
  args: {
    title: 'No hay archivos',
    description: 'Aún no has agregado ningún documento',
    icon: 'file',
    actionText: 'Crear documento',
    size: 'md',
  },
  parameters: {
    docs: {
      description: {
        story: 'Estado vacío para lista de archivos.',
      },
    },
  },
};

export const Small: Story = {
  args: {
    title: 'Sin notificaciones',
    description: 'No tienes notificaciones nuevas',
    icon: 'default',
    actionText: '',
    size: 'sm',
  },
  parameters: {
    docs: {
      description: {
        story: 'Estado vacío en tamaño pequeño.',
      },
    },
  },
};

export const Large: Story = {
  args: {
    title: 'Bienvenido',
    description: 'Comienza agregando tu primer proyecto',
    icon: 'default',
    actionText: 'Crear proyecto',
    size: 'lg',
  },
  parameters: {
    docs: {
      description: {
        story: 'Estado vacío en tamaño grande.',
      },
    },
  },
};

export const NoResults: Story = {
  args: {
    title: 'Sin resultados',
    description: 'No hay elementos que coincidan con los filtros aplicados',
    icon: 'search',
    actionText: 'Limpiar filtros',
    size: 'md',
  },
  parameters: {
    docs: {
      description: {
        story: 'Estado vacío para filtros sin resultados.',
      },
    },
  },
};

export const EmptyList: Story = {
  args: {
    title: 'Lista vacía',
    description: 'Agrega elementos para comenzar',
    icon: 'default',
    actionText: 'Agregar elemento',
    size: 'md',
  },
  parameters: {
    docs: {
      description: {
        story: 'Estado vacío para listas sin elementos.',
      },
    },
  },
};

export const ErrorState: Story = {
  args: {
    title: 'Error al cargar',
    description: 'No se pudieron cargar los datos. Por favor intenta nuevamente',
    icon: 'default',
    actionText: 'Reintentar',
    size: 'md',
  },
  parameters: {
    docs: {
      description: {
        story: 'Estado vacío usado como estado de error.',
      },
    },
  },
};
