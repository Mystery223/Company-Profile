# AG Project Hub - Docker Setup Guide

This guide explains how to containerize and deploy AG Project Hub using Docker.

## Prerequisites

- Docker 20.10+
- Docker Compose 2.0+

## Quick Start with Docker Compose

### 1. Create `docker-compose.yml`

```yaml
version: '3.8'

services:
  postgres:
    image: postgres:15-alpine
    container_name: ag-project-db
    environment:
      POSTGRES_USER: ${DB_USER:-ag_user}
      POSTGRES_PASSWORD: ${DB_PASSWORD:-rahasia123}
      POSTGRES_DB: ${DB_NAME:-ag_project}
    ports:
      - "5432:5432"
    volumes:
      - postgres_data:/var/lib/postgresql/data
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U ag_user"]
      interval: 10s
      timeout: 5s
      retries: 5

  nextjs:
    build: .
    container_name: ag-project-nextjs
    environment:
      DATABASE_URL: postgresql://${DB_USER:-ag_user}:${DB_PASSWORD:-rahasia123}@postgres:5432/${DB_NAME:-ag_project}
      NEXTAUTH_URL: ${NEXTAUTH_URL:-http://localhost:3000}
      NEXTAUTH_SECRET: ${NEXTAUTH_SECRET}
      MIDTRANS_SERVER_KEY: ${MIDTRANS_SERVER_KEY}
      NEXT_PUBLIC_MIDTRANS_CLIENT_KEY: ${NEXT_PUBLIC_MIDTRANS_CLIENT_KEY}
      RESEND_API_KEY: ${RESEND_API_KEY}
    ports:
      - "3000:3000"
    depends_on:
      postgres:
        condition: service_healthy
    volumes:
      - ./:/app
      - /app/node_modules
      - /app/.next
    command: npm run dev

volumes:
  postgres_data:
```

### 2. Create `.dockerignore`

```
node_modules
npm-debug.log
.next
.git
.gitignore
.env
.env.local
.env.*.local
README.md
TESTING_GUIDE.md
SETUP_AND_DEPLOYMENT.md
.DS_Store
*.pem
```

### 3. Start Services

```bash
# Create .env file with required variables
cp .env.example .env

# Start all services
docker-compose up -d

# View logs
docker-compose logs -f nextjs

# Stop services
docker-compose down

# Rebuild after dependency changes
docker-compose up -d --build
```

## Dockerfile for Production

### Production Dockerfile

Create `Dockerfile.prod`:

```dockerfile
# Build stage
FROM node:18-alpine AS builder

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci

# Copy source code
COPY . .

# Build application
RUN npm run build

# Runtime stage
FROM node:18-alpine

WORKDIR /app

# Install dumb-init
RUN apk add --no-cache dumb-init

# Create non-root user
RUN addgroup -g 1001 -S nodejs
RUN adduser -S nextjs -u 1001

# Copy from builder
COPY --from=builder --chown=nextjs:nodejs /app/.next ./.next
COPY --from=builder --chown=nextjs:nodejs /app/node_modules ./node_modules
COPY --from=builder --chown=nextjs:nodejs /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/package*.json ./
COPY --from=builder --chown=nextjs:nodejs /app/prisma ./prisma

USER nextjs

EXPOSE 3000

# Use dumb-init to handle signals properly
ENTRYPOINT ["dumb-init", "--"]

CMD ["npm", "start"]
```

### Build and Run Production Image

```bash
# Build image
docker build -f Dockerfile.prod -t ag-project-hub:latest .

# Run container
docker run -d \
  --name ag-project \
  -p 3000:3000 \
  -e DATABASE_URL="postgresql://user:pass@db:5432/ag_project" \
  -e NEXTAUTH_SECRET="your-secret" \
  ag-project-hub:latest

# View logs
docker logs -f ag-project

# Stop container
docker stop ag-project

# Remove container
docker rm ag-project
```

## Docker Deployment Scenarios

### Development Environment

```bash
docker-compose -f docker-compose.yml up -d
```

### Staging Environment

```bash
docker-compose -f docker-compose.staging.yml up -d
```

### Production on Bare Metal

```bash
# Pull image from registry
docker pull your-registry/ag-project-hub:latest

# Run with production settings
docker run -d \
  --name ag-project-prod \
  --restart always \
  -p 80:3000 \
  -e NODE_ENV=production \
  -e DATABASE_URL="postgresql://..." \
  -e NEXTAUTH_SECRET="..." \
  --health-cmd="curl -f http://localhost:3000 || exit 1" \
  --health-interval=30s \
  --health-timeout=10s \
  --health-retries=3 \
  your-registry/ag-project-hub:latest
```

### Production with Docker Swarm

```bash
# Initialize swarm (if not already done)
docker swarm init

# Create network
docker network create --driver overlay ag-network

# Create database service
docker service create \
  --name ag-db \
  --network ag-network \
  -e POSTGRES_PASSWORD=password \
  -e POSTGRES_DB=ag_project \
  --mount type=volume,source=db_data,target=/var/lib/postgresql/data \
  postgres:15-alpine

# Create application service
docker service create \
  --name ag-app \
  --network ag-network \
  -p 3000:3000 \
  -e DATABASE_URL="postgresql://postgres:password@ag-db:5432/ag_project" \
  -e NEXTAUTH_SECRET="your-secret" \
  --replicas 3 \
  your-registry/ag-project-hub:latest
```

### Production with Kubernetes

Create `k8s-deployment.yaml`:

```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: ag-project-app
spec:
  replicas: 3
  selector:
    matchLabels:
      app: ag-project-app
  template:
    metadata:
      labels:
        app: ag-project-app
    spec:
      containers:
      - name: nextjs
        image: your-registry/ag-project-hub:latest
        ports:
        - containerPort: 3000
        env:
        - name: DATABASE_URL
          valueFrom:
            secretKeyRef:
              name: ag-secrets
              key: database-url
        - name: NEXTAUTH_SECRET
          valueFrom:
            secretKeyRef:
              name: ag-secrets
              key: nextauth-secret
        livenessProbe:
          httpGet:
            path: /
            port: 3000
          initialDelaySeconds: 30
          periodSeconds: 10
        readinessProbe:
          httpGet:
            path: /
            port: 3000
          initialDelaySeconds: 5
          periodSeconds: 5

---
apiVersion: v1
kind: Service
metadata:
  name: ag-project-service
spec:
  selector:
    app: ag-project-app
  ports:
  - protocol: TCP
    port: 80
    targetPort: 3000
  type: LoadBalancer
```

Deploy to Kubernetes:

```bash
# Create secrets
kubectl create secret generic ag-secrets \
  --from-literal=database-url="postgresql://..." \
  --from-literal=nextauth-secret="your-secret"

# Deploy
kubectl apply -f k8s-deployment.yaml

# Monitor
kubectl get pods
kubectl logs deployment/ag-project-app
```

## Multi-Container Local Development

### `docker-compose.override.yml` (for development)

```yaml
version: '3.8'

services:
  nextjs:
    build:
      context: .
      dockerfile: Dockerfile
    environment:
      NODE_ENV: development
      DEBUG: "next-auth:*,prisma:client:*"
    volumes:
      - ./app:/app/app
      - ./lib:/app/lib
      - ./components:/app/components
    command: npm run dev

  postgres:
    ports:
      - "5432:5432"

  pgadmin:
    image: dpage/pgadmin4:latest
    container_name: pgadmin
    environment:
      PGADMIN_DEFAULT_EMAIL: admin@example.com
      PGADMIN_DEFAULT_PASSWORD: admin
    ports:
      - "5050:80"
    depends_on:
      - postgres
```

## Troubleshooting

### Container Won't Start

```bash
# Check logs
docker logs container-name

# Inspect container
docker inspect container-name

# Execute bash in running container
docker exec -it container-name /bin/sh
```

### Database Connection Issues

```bash
# Check if PostgreSQL is running
docker ps | grep postgres

# Access database directly
docker exec -it ag-project-db psql -U ag_user -d ag_project

# Check network connectivity
docker network inspect ag-project_default
```

### Rebuild After Code Changes

```bash
# Rebuild without cache
docker-compose build --no-cache

# Force recreate containers
docker-compose up -d --force-recreate

# Run migrations
docker-compose exec nextjs npx prisma migrate deploy
```

## Health Checks

### Add Health Check to Next.js Container

Create `app/api/health.ts`:

```typescript
import { NextRequest, NextResponse } from 'next/server';

export async function GET(_request: NextRequest) {
  try {
    // Check database connection
    const db = require('@/lib/prisma').default;
    await db.$queryRaw`SELECT 1`;
    
    return NextResponse.json({
      status: 'ok',
      timestamp: new Date(),
    });
  } catch (error) {
    return NextResponse.json({
      status: 'error',
      error: String(error),
    }, { status: 503 });
  }
}
```

Update docker-compose with health check:

```yaml
services:
  nextjs:
    healthcheck:
      test: ["CMD", "curl", "-f", "http://localhost:3000/api/health"]
      interval: 30s
      timeout: 10s
      retries: 3
      start_period: 40s
```

## Performance Optimization

### Multi-stage Build Optimization

```dockerfile
FROM node:18-alpine AS dependencies
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production

FROM node:18-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:18-alpine AS runtime
WORKDIR /app
COPY --from=dependencies /app/node_modules ./node_modules
COPY --from=build /app/.next ./.next
COPY --from=build /app/public ./public
COPY package*.json ./
CMD ["npm", "start"]
```

## Monitoring & Logging

### With Docker Compose

```bash
# View logs from all services
docker-compose logs

# Follow logs for specific service
docker-compose logs -f nextjs

# Tail last 100 lines
docker-compose logs --tail=100 nextjs

# Filter logs by pattern
docker-compose logs nextjs | grep ERROR
```

## Security Best Practices

1. **Run as non-root user** ✅ (configured in Dockerfile)
2. **Use read-only root filesystem**
   ```yaml
   security_opt:
     - no-new-privileges:true
   read_only: true
   tmpfs:
     - /tmp
   ```

3. **Scan for vulnerabilities**
   ```bash
   docker scan ag-project-hub:latest
   ```

4. **Use secrets management**
   ```bash
   docker secret create nextauth_secret -
   docker secret create db_password -
   ```

## CI/CD Integration

### GitHub Actions Example

```yaml
name: Build and Push Docker Image

on:
  push:
    branches: [main]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Set up Docker Buildx
        uses: docker/setup-buildx-action@v2
      
      - name: Login to Registry
        uses: docker/login-action@v2
        with:
          username: ${{ secrets.DOCKER_USERNAME }}
          password: ${{ secrets.DOCKER_PASSWORD }}
      
      - name: Build and push
        uses: docker/build-push-action@v4
        with:
          context: .
          push: true
          tags: your-registry/ag-project-hub:latest
```

---

For more information, see the main [SETUP_AND_DEPLOYMENT.md](SETUP_AND_DEPLOYMENT.md).
