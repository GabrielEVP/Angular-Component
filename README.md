# 🧩 Cashly Components

> A modern Angular component library built with Tailwind CSS, Storybook, and best practices

## � Installation

Install the library via npm:

```bash
npm install cashly-components
```

### 🎨 Import Styles

Don't forget to import the component styles in your `src/styles.css`:

```css
/* Import Cashly Components styles */
@import 'cashly-components/styles.css';

/* Your Tailwind CSS imports */
@tailwind base;
@tailwind components;
@tailwind utilities;
```

## �🚀 Quick Start

### Using the components in your Angular project

1. **Import the components in your module or standalone component:**

   ```typescript
   import { ButtonComponent, CardComponent } from 'cashly-components';

   @Component({
     selector: 'app-example',
     standalone: true,
     imports: [ButtonComponent, CardComponent],
     template: `
       <cashly-button variant="primary" size="md"> Click me! </cashly-button>

       <cashly-card>
         <h3>Card Title</h3>
         <p>Card content goes here</p>
       </cashly-card>
     `,
   })
   export class ExampleComponent {}
   ```

### Development Setup

### Prerequisites

- Node.js 18+
- npm or yarn
- Docker & Docker Compose (optional)

### Get Started in 30 seconds

1. **Clone and install:**

   ```bash
   git clone https://github.com/GabrielEVP/cashly-components.git
   cd cashly-components
   npm install
   ```

2. **Start development server:**

   ```bash
   npm start
   # Open http://localhost:4200
   ```

3. **Launch Storybook:**
   ```bash
   npm run storybook
   # Open http://localhost:6006
   ```

## 📚 Documentation

- **[⚙️ Setup & Configuration](docs/SETUP.md)** - Installation, Docker environments, IDE setup
- **[🎨 Component Development](docs/COMPONENTS.md)** - Creating components, patterns, best practices
- **[🧪 Testing Guide](docs/TESTING.md)** - Testing strategy, Jest, test patterns
- **[📖 Storybook Guide](docs/STORYBOOK.md)** - Component documentation, stories, deployment
- **[🎨 Design System](docs/DESIGN.md)** - Color palette, design tokens, styling guidelines

## 🛠️ Technology Stack

### Core

- **Angular 20.3** - Modern web framework
- **TypeScript 5.9** - Type-safe development
- **Tailwind CSS 4.1** - Utility-first styling
- **RxJS 7.8** - Reactive programming

### Development & Testing

- **Jest 29** - Unit testing framework
- **Jest Preset Angular** - Angular-specific Jest configuration
- **Storybook 9** - Component development environment
- **ESLint** - Code quality
- **Prettier** - Code formatting

## 🏃‍♂️ Development Environments

| Environment            | Command                     | Use Case                                             |
| ---------------------- | --------------------------- | ---------------------------------------------------- |
| **🚀 Production**      | `docker compose up --build` | Build production + Storybook                         |
| **🔧 Development**     | `docker compose up --build` | Dev server + Storybook (set `PROFILE=dev` in `.env`) |
| **🧪 Testing**         | `docker compose up --build` | Run tests (set `PROFILE=test` in `.env`)             |
| **💻 Local Dev**       | `npm start`                 | Local coding, live reload                            |
| **📖 Local Storybook** | `npm run storybook`         | Component showcase locally                           |

> 💡 **Tip**: Configure `.env` file with `PROFILE=dev` or `PROFILE=test` to run different Docker environments. Production runs by default.

## 🌟 Key Features

- **🎨 Tailwind CSS 4** - Modern utility-first styling
- **📖 Storybook Integration** - Interactive component documentation
- **🧪 Jest Testing** - Comprehensive test coverage
- **🔍 TypeScript Strict Mode** - Type safety
- **📦 Component-based Architecture** - Reusable UI components
- **🎯 ESLint + Prettier** - Consistent code style
- **🔄 Hot Module Replacement** - Fast development workflow

## 📁 Project Structure

```
src/
├── app/
│   ├── components/      # Reusable UI components
│   │   ├── button/     # Button component
│   │   └── card/       # Card component
│   ├── app.ts          # Root component
│   └── app.config.ts   # App configuration
├── stories/            # Storybook stories
└── styles.css          # Global styles
```

## 📦 Available Scripts

| Script                    | Description                    |
| ------------------------- | ------------------------------ |
| `npm start`               | Start development server       |
| `npm run build`           | Build for production           |
| `npm test`                | Run Jest tests                 |
| `npm run test:watch`      | Run tests in watch mode        |
| `npm run test:coverage`   | Generate coverage report       |
| `npm run lint`            | Lint and fix TypeScript files  |
| `npm run format`          | Format code with Prettier      |
| `npm run storybook`       | Start Storybook server         |
| `npm run build-storybook` | Build Storybook for deployment |

## 🧪 Testing

```bash
# Run all tests
npm test

# Watch mode
npm run test:watch

# Coverage report
npm run test:coverage

# Docker test environment
npm run test:docker
```

## 🎨 Development

### Code Quality

```bash
# Lint check
npm run lint:check

# Auto-fix linting issues
npm run lint

# Format check
npm run format:check

# Auto-format code
npm run format
```

### Build

```bash
# Development build
npm run build

# Watch mode
npm run watch

# Storybook build
npm run build-storybook
```

## 🐳 Docker Support

Docker environments are controlled via `.env` file:

### Production (default)

```bash
# No .env needed or PROFILE=prod
docker compose up --build
# Builds: Production app + Storybook build
```

### Development

```bash
# .env file: PROFILE=dev
docker compose up --build
# Runs: Dev server + Storybook dev server
```

### Testing

```bash
# .env file: PROFILE=test
docker compose up --build
# Runs: Test suite
```

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-component`)
3. Write tests for your component
4. Ensure tests pass (`npm test`)
5. Lint and format (`npm run lint && npm run format`)
6. Commit your changes (`git commit -m 'Add amazing component'`)
7. Push to the branch (`git push origin feature/amazing-component`)
8. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

**Built with ❤️ using Angular 20, Tailwind CSS 4, and modern web technologies.**

For detailed documentation, visit our [docs folder](docs/) or check individual guides above.
