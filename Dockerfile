FROM node:22-alpine
WORKDIR /app
COPY package.json mcp-server.mjs travel-dossier.json server.json ./
ENTRYPOINT ["node", "mcp-server.mjs"]
