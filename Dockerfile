# Dockerfile for Production Build with Node.js
FROM node:20-alpine

# Set working directory
WORKDIR /app

# Install necessary system dependencies
RUN apk add --no-cache git

# Copy package files
COPY package.json ./

# Install dependencies with npm
RUN npm install

# Copy source code
COPY . .

# Build the Angular application for production
RUN npm run build

# Expose port 4200
EXPOSE 4200

# Serve the built application using Angular's built-in server
CMD ["npx", "serve", "-s", "dist/cashly-components/browser", "-l", "4200"]