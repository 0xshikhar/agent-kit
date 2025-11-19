# Backend Setup Guide

## Quick Start

### 1. Install Dependencies

```bash
cd alpha-hash/backend
bun install
```

### 2. Setup Environment Variables

Create `.env` file:

```env
# Database (Required)
DATABASE_URL="postgresql://user:password@host:5432/database"

# Hedera (Existing)
HEDERA_ACCOUNT_ID=0.0.xxxxx
PRIVATE_KEY=your_private_key

# OpenAI (Existing)
OPENAI_API_KEY=sk-xxxxx
OPENAI_MODEL=gpt-4o-mini

# API Server
PORT=3001
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
```

### 3. Generate Prisma Client & Run Migrations

```bash
# Generate Prisma Client
bun prisma generate

# Run migrations (creates all tables)
bun prisma migrate dev --name init

# Open Prisma Studio to view database
bunx prisma studio
```

### 4. Start API Server

```bash
# Development mode (with auto-reload)
bun dev:api

# Or run directly
bun src/api/server.ts
```

### 5. Test API

```bash
# Health check
curl http://localhost:3001/health

# Test database connection
curl http://localhost:3001/api/test-db

# Get/create user
curl http://localhost:3001/api/user/0.0.12345
```

---

## Package.json Scripts

Add these to your `package.json`:

```json
{
  "scripts": {
    "dev:api": "bun --watch src/api/server.ts",
    "dev:agent": "bun index.ts",
    "prisma:generate": "prisma generate",
    "prisma:migrate": "prisma migrate dev",
    "prisma:studio": "prisma studio",
    "prisma:reset": "prisma migrate reset",
    "build": "tsc",
    "start": "node dist/api/server.js"
  }
}
```

---

## File Structure

```
backend/
├── src/
│   ├── api/
│   │   └── server.ts          # Main API server ✅
│   └── db/
│       └── prisma.ts          # Prisma client ✅
├── prisma/
│   └── schema.prisma          # Database schema ✅
├── .env                       # Environment variables
└── package.json
```

---

## Troubleshooting

### Error: PrismaClient not found

**Solution:** Generate Prisma Client
```bash
bun prisma generate
```

### Error: Database connection failed

**Solution:** Check DATABASE_URL in .env
```bash
# Test connection
bunx prisma db pull
```

### Error: Migration failed

**Solution:** Reset database (dev only!)
```bash
bun prisma migrate reset
bun prisma migrate dev --name init
```

### Error: Port 3001 already in use

**Solution:** Kill existing process or change port
```bash
# Kill process on port 3001
lsof -ti:3001 | xargs kill -9

# Or change PORT in .env
PORT=3002
```

---

## API Endpoints Summary

### User
- `GET /api/user/:walletAddress` - Get/create user
- `PUT /api/user/:walletAddress/profile` - Update profile

### Orders
- `GET /api/orders/:walletAddress` - Get orders
- `POST /api/orders/:walletAddress` - Create order
- `PUT /api/orders/:walletAddress/:orderId` - Update order

### Copy Trading
- `GET /api/traders` - Get top traders
- `POST /api/copy/:wallet/follow/:trader` - Follow trader
- `GET /api/copy/:wallet/following` - Get following

### Strategies
- `GET /api/strategies/:walletAddress` - Get strategies
- `POST /api/strategies/:walletAddress` - Create strategy
- `PUT /api/strategies/:walletAddress/:id` - Update strategy

### Analytics
- `GET /api/insights/:walletAddress` - Get AI insights

---

## Next Steps

1. ✅ Database setup complete
2. ✅ API server running
3. ⏳ Connect frontend
4. ⏳ Test with real wallet
5. ⏳ Deploy to production

---

**Ready to go! 🚀**
