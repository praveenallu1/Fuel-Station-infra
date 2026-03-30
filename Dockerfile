FROM node:18-alpine

WORKDIR /app

# Copy package files
COPY package*.json ./
COPY client/package*.json ./client/

# Install dependencies
RUN npm install
RUN cd client && npm install

# Build client
RUN cd client && npm run build

# Copy server code
COPY server ./server

# Expose port
EXPOSE 5000

# Start server
CMD ["npm", "run", "server:start"]
