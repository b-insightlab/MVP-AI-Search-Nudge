FROM node:18-alpine
WORKDIR /app

# Install production dependencies first (layer-caching)
COPY package*.json ./
RUN npm ci --omit=dev

# Copy all project files (static assets + src/)
COPY . .

ENV NODE_ENV=production
EXPOSE 8080

# GROQ_API_KEY must be set as an environment variable at runtime (Railway secret)
CMD ["node", "src/server.js"]
