# ⚙️ Setup & Configuration

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** 18+ ([Download](https://nodejs.org/))
- **npm** 9+ (comes with Node.js)
- **Git** ([Download](https://git-scm.com/))
- **Docker & Docker Compose** (optional, for containerized development)

## Installation

### 1. Clone the Repository

```bash
git clone https://github.com/GabrielEVP/cashly-components.git
cd cashly-components
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Environment Configuration

Create a `.env` file in the root directory to control Docker environments:

```bash
cp .env.example .env
```

Available profiles:

```bash
# Production (default) - builds production app + Storybook
PROFILE=prod

# Development - runs dev server + Storybook dev
PROFILE=dev

# Testing - runs test suite
PROFILE=test
```

## Development Environments

### Local Development (Without Docker)

Start the Angular development server with hot reload:

```bash
npm start
```

The application will be available at `http://localhost:4200/`

### Storybook Development (Without Docker)

Launch Storybook for component development and documentation:

```bash
npm run storybook
```

Storybook will be available at `http://localhost:6006/`

### Docker Development

Docker environments are controlled via the `PROFILE` variable in `.env`. Simply run:

```bash
docker compose up --build
```

#### Production (Default)

No `.env` needed or set `PROFILE=prod`:

**Runs:**

- Production build of Angular app (port 80)
- Production build of Storybook (port 8080)

#### Development

Set `PROFILE=dev` in `.env`:

**Runs:**

- Development server with hot reload (port 4200)
- Storybook development server (port 6006)

#### Testing

Set `PROFILE=test` in `.env`:

**Runs:**

- Complete test suite with Jest
- Generates coverage reports

## Configuration Files

### Angular Configuration

**`angular.json`**

- Build configurations
- Development server settings
- Testing configurations

### TypeScript Configuration

**`tsconfig.json`** - Base TypeScript configuration

```json
{
  "compilerOptions": {
    "strict": true,
    "target": "ES2022",
    "module": "ES2022"
  }
}
```

**`tsconfig.app.json`** - Application-specific settings
**`tsconfig.spec.json`** - Test-specific settings

### Testing Configuration

**`jest.config.json`**

```json
{
  "preset": "jest-preset-angular",
  "setupFilesAfterEnv": ["<rootDir>/src/setup-jest.ts"],
  "testMatch": ["**/*.spec.ts"],
  "collectCoverageFrom": ["src/app/**/*.ts", "!src/app/**/*.stories.ts"]
}
```

### Linting & Formatting

**`eslint.config.mjs`** - ESLint configuration with TypeScript support

**`.prettierrc`**

```json
{
  "semi": true,
  "singleQuote": true,
  "trailingComma": "es5",
  "tabWidth": 2,
  "printWidth": 100
}
```

### Styling Configuration

**`postcss.config.json`** - PostCSS with Tailwind CSS 4

**`styles.css`** - Global styles with Tailwind imports

```css
@import 'tailwindcss';
```

## Docker Configuration

### Dockerfile (Production)

```dockerfile
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=builder /app/dist/cashly-components/browser /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

### Dockerfile.dev (Development)

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 4200
CMD ["npm", "start", "--", "--host", "0.0.0.0"]
```

### Dockerfile.test (Testing)

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
CMD ["npm", "run", "test:docker"]
```

### docker-compose.yml

```yaml
services:
  cashly-components:
    build:
      context: .
      dockerfile: ${DOCKERFILE:-Dockerfile}
    ports:
      - '4200:4200'
    volumes:
      - .:/app
      - /app/node_modules
    environment:
      - NODE_ENV=development

  test:
    build:
      context: .
      dockerfile: Dockerfile.test
    profiles:
      - test
    volumes:
      - .:/app
      - /app/node_modules
```

## Troubleshooting

### Common Issues

**Node modules issues**

```bash
rm -rf node_modules package-lock.json
npm install
```

**Port already in use**

```bash
# Change port in angular.json or use
ng serve --port 4300
```

**Docker build fails**

```bash
docker compose down
docker system prune -a
docker compose up --build
```

**Jest tests fail**

```bash
npm run test -- --clearCache
npm test
```

## IDE Configuration

### VS Code

Recommended extensions (`.vscode/extensions.json`):

```json
{
  "recommendations": [
    "angular.ng-template",
    "esbenp.prettier-vscode",
    "dbaeumer.vscode-eslint",
    "bradlc.vscode-tailwindcss"
  ]
}
```

Settings (`.vscode/settings.json`):

```json
{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": true
  }
}
```

## Next Steps

- Read [Component Development Guide](COMPONENTS.md)
- Explore [Testing Guide](TESTING.md)
- Check [Storybook Guide](STORYBOOK.md)
- Review [Deployment Guide](DEPLOYMENT.md)
