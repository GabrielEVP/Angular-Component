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

# Install http-server globally for serving static files
RUN npm install -g http-server

# Copy source code
COPY . .

# Build Storybook for production
RUN npm run build-storybook

# Expose port 4001
EXPOSE 4001

# Serve the built Storybook using a simple HTTP server
CMD ["npx", "http-server", "storybook-static", "-p", "4001", "-a", "0.0.0.0"]