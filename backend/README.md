# AlphaHash V2 Backend

Complete wallet-first API server with Prisma + PostgreSQL.

## 🚀 Quick Start

```bash
# 1. Install dependencies
bun install

# 2. Setup environment
cp .env.example .env
# Edit .env with your DATABASE_URL

# 3. Generate Prisma Client & Migrate
bun prisma generate
bun prisma migrate dev --name init

# 4. Start API server
bun --watch src/api/server.ts
```

**API available at:** http://localhost:3001

## 📁 Structure

```
backend/
├── src/
│   ├── api/
│   │   └── server.ts      # Main API server (17 endpoints)
│   └── db/
│       └── prisma.ts      # Prisma client
├── prisma/
│   └── schema.prisma      # Database schema (20+ tables)
├── SETUP.md               # Detailed setup guide
└── .env                   # Environment variables
```

## 🔧 API Endpoints

### User (2)
- `GET /api/user/:wallet` - Get/create user
- `PUT /api/user/:wallet/profile` - Update profile

### Orders (3)
- `GET /api/orders/:wallet` - List orders
- `POST /api/orders/:wallet` - Create order
- `PUT /api/orders/:wallet/:id` - Update order

### Copy Trading (5)
- `GET /api/traders` - Top traders
- `POST /api/copy/:wallet/follow/:trader` - Follow
- `GET /api/copy/:wallet/following` - Following list
- `DELETE /api/copy/:wallet/follow/:trader` - Unfollow
- `PUT /api/copy/:wallet/follow/:trader` - Update settings

### Strategies (5)
- `GET /api/strategies/:wallet` - List
- `POST /api/strategies/:wallet` - Create
- `PUT /api/strategies/:wallet/:id` - Update
- `DELETE /api/strategies/:wallet/:id` - Delete
- `POST /api/strategies/:wallet/:id/toggle` - Toggle

### Analytics (1)
- `GET /api/insights/:wallet` - AI insights

### Health (1)
- `GET /health` - Server status

## 🧪 Testing

```bash
# Health check
curl http://localhost:3001/health

# Get user (auto-creates)
curl http://localhost:3001/api/user/0.0.12345

# Create order
curl -X POST http://localhost:3001/api/orders/0.0.12345 \
  -H "Content-Type: application/json" \
  -d '{"type":"swap","tokenIn":"HBAR","tokenOut":"USDC","amount":"10"}'
```

## 📚 Documentation

- `SETUP.md` - Complete setup guide
- `../documents/API_QUICK_REFERENCE.md` - API reference
- `../documents/SIMPLIFIED_ARCHITECTURE.md` - Architecture
- `../documents/DEPLOYMENT_CHECKLIST.md` - Deployment guide

## 🔑 Environment Variables

```env
DATABASE_URL="postgresql://user:password@host:5432/database"
HEDERA_ACCOUNT_ID=0.0.xxxxx
PRIVATE_KEY=your_private_key
OPENAI_API_KEY=sk-xxxxx
OPENAI_MODEL=gpt-4o-mini
PORT=3001
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
```

## 🛠️ Scripts

```bash
# Development
bun --watch src/api/server.ts    # Start API with auto-reload
bun index.ts                     # Start AI agent (legacy)

# Prisma
bun prisma generate              # Generate Prisma Client
bun prisma migrate dev           # Run migrations
bun prisma studio                # Open Prisma Studio
bun prisma migrate reset         # Reset database (dev only)

# Production
bun build                        # Build TypeScript
bun start                        # Start production server
```

## 🎯 Key Features

- ✅ Wallet-first authentication (no JWT)
- ✅ Complete user data in single API call
- ✅ Type-safe with Prisma
- ✅ Auto SQL injection protection
- ✅ CORS configured
- ✅ Request logging
- ✅ Error handling
- ✅ Graceful shutdown

## 📊 Database

20+ tables including:
- User management
- Trading orders
- Copy trading
- Strategies
- Analytics
- Market data

View in Prisma Studio: `bunx prisma studio`

## 🚀 Deployment

See `../documents/DEPLOYMENT_CHECKLIST.md` for complete deployment guide.

**Quick deploy:**
1. Push to GitHub
2. Deploy to Railway/Render
3. Add environment variables
4. Run `bun prisma migrate deploy`
5. Done!

---

**Ready to go! 🎉**