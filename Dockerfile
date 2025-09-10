# Node 20 LTS
FROM node:20-alpine

# Create app dir
WORKDIR /app

# Install dependencies
COPY package*.json ./
RUN npm ci --omit=dev

# Copy app
COPY . .

# Expose port
EXPOSE 3000

# Run
CMD ["npm", "start"]
