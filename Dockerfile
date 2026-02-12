
# Stage 1: Builder
FROM node:22-alpine AS builder

# Set working directory
WORKDIR /app

# Install pnpm
RUN npm install -g pnpm && pnpm config set node-linker hoisted

# Copy package.json and pnpm-lock.yaml
COPY package.json pnpm-lock.yaml ./

# Install dependencies including devDependencies (needed for build)
RUN pnpm install --frozen-lockfile

# Copy prisma schema
COPY prisma ./prisma/

# Generate Prisma Client
RUN pnpm prisma generate

# Copy source code
COPY . .

# Build the application
RUN pnpm run build

# Stage 2: Runner
FROM node:22-alpine AS runner

# Install OpenSSL
RUN apk add --no-cache openssl

# Set working directory
WORKDIR /app

# Install pnpm
RUN npm install -g pnpm && pnpm config set node-linker hoisted

# Copy package.json and pnpm-lock.yaml
COPY package.json pnpm-lock.yaml ./

# Install only production dependencies
RUN pnpm install --frozen-lockfile --prod

# Copy built assets from builder stage
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/node_modules/.prisma ./node_modules/.prisma
COPY --from=builder /app/node_modules/@prisma ./node_modules/@prisma
COPY --from=builder /app/prisma ./prisma

# Load environment variables
ENV NODE_ENV=production

# Expose the application port (will be overridden by docker-compose)
EXPOSE 3000

# Start the application
CMD ["node", "dist/main"]
