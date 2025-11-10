# Use Node.js image
FROM node:18-alpine

# Set working directory
WORKDIR /app

# Copy frontend package files
COPY frontend/package*.json ./

# Install dependencies
RUN npm install

# Copy frontend files
COPY frontend/ ./

# Install web dependencies
RUN npx expo install react-dom react-native-web

# Export web build
RUN npx expo export --platform web

# Install serve to run the web build
RUN npm install -g serve

# Expose port
EXPOSE 3000

# Serve the web build
CMD ["serve", "dist", "-p", "3000"]
