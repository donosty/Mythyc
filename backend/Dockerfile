FROM node:20 AS base
WORKDIR /app
COPY package*.json ./
RUN npm install

#DESARROLLO
FROM base AS dev 
COPY . .
EXPOSE 3000 
CMD ["npm", "run", "dev"]

#PRODUCCION
FROM node:20-alpine AS prod 
WORKDIR /app
COPY --from=base /app/node_modules ./node_modules
COPY . .    
RUN useradd -m appuser
USER appuser
CMD ["node", "src/index.js"]