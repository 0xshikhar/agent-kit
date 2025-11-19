import express from 'express';
import cors from 'cors';
import prisma from '../db/prisma';

const app = express();

// Middleware
app.use(cors({ 
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true 
}));
app.use(express.json());

// Request logging
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date() });
});

app.get('/api/test-db', async (req, res) => {
  try {
    const userCount = await prisma.user.count();
    res.json({ success: true, userCount });
  } catch (error) {
    res.status(500).json({ error: 'Database connection failed' });
  }
});

// USER ENDPOINTS
app.get('/api/user/:walletAddress', async (req, res) => {
  try {
    const { walletAddress } = req.params;
    
    let user = await prisma.user.findUnique({
      where: { walletAddress },
      include: {
        profile: true,
        stats: true,
        orders: { take: 10, orderBy: { createdAt: 'desc' } },
        strategies: { orderBy: { createdAt: 'desc' } },
        following: {
          include: {
            trader: {
              include: {
                user: { select: { username: true, walletAddress: true } },
              },
            },
          },
        },
        traderProfile: true,
        copiedTrades: { take: 10, orderBy: { createdAt: 'desc' } },
        portfolioSnapshots: { take: 30, orderBy: { timestamp: 'desc' } },
        tradeAnalytics: { take: 30, orderBy: { date: 'desc' } },
        aiInsights: {
          where: {
            OR: [{ expiresAt: null }, { expiresAt: { gt: new Date() } }],
          },
          orderBy: { createdAt: 'desc' },
          take: 10,
        },
        marketAlerts: { where: { isActive: true } },
      },
    });
    
    if (!user) {
      user = await prisma.user.create({
        data: {
          walletAddress,
          profile: { create: {} },
          stats: { create: {} },
        },
        include: {
          profile: true,
          stats: true,
          orders: true,
          strategies: true,
          following: true,
          traderProfile: true,
          copiedTrades: true,
          portfolioSnapshots: true,
          tradeAnalytics: true,
          aiInsights: true,
          marketAlerts: true,
        },
      });
    }
    
    res.json(user);
  } catch (error) {
    console.error('Get user error:', error);
    res.status(500).json({ error: 'Failed to get user' });
  }
});

app.put('/api/user/:walletAddress/profile', async (req, res) => {
  try {
    const { walletAddress } = req.params;
    const { username, bio, avatar, socialLinks } = req.body;
    
    const user = await prisma.user.update({
      where: { walletAddress },
      data: {
        username,
        profile: { update: { bio, avatar, socialLinks } },
      },
      include: { profile: true, stats: true },
    });
    
    res.json(user);
  } catch (error) {
    console.error('Update profile error:', error);
    res.status(500).json({ error: 'Failed to update profile' });
  }
});

// ORDERS ENDPOINTS
app.get('/api/orders/:walletAddress', async (req, res) => {
  try {
    const { walletAddress } = req.params;
    const { limit = '50', status } = req.query;
    
    const user = await prisma.user.findUnique({ where: { walletAddress } });
    if (!user) return res.json([]);
    
    const where: any = { userId: user.id };
    if (status) where.status = status;
    
    const orders = await prisma.order.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      take: parseInt(limit as string),
      include: { history: { orderBy: { timestamp: 'desc' } } },
    });
    
    res.json(orders);
  } catch (error) {
    console.error('Get orders error:', error);
    res.status(500).json({ error: 'Failed to get orders' });
  }
});

app.post('/api/orders/:walletAddress', async (req, res) => {
  try {
    const { walletAddress } = req.params;
    const { type, tokenIn, tokenOut, amount, price, metadata } = req.body;
    
    const user = await prisma.user.findUnique({ where: { walletAddress } });
    if (!user) return res.status(404).json({ error: 'User not found' });
    
    const order = await prisma.order.create({
      data: {
        userId: user.id,
        type,
        tokenIn,
        tokenOut,
        amount,
        price,
        status: 'pending',
        metadata,
        history: {
          create: {
            status: 'pending',
            details: { message: 'Order created' },
          },
        },
      },
      include: { history: true },
    });
    
    await prisma.userStats.update({
      where: { userId: user.id },
      data: { totalTrades: { increment: 1 } },
    });
    
    res.json(order);
  } catch (error) {
    console.error('Create order error:', error);
    res.status(500).json({ error: 'Failed to create order' });
  }
});

app.put('/api/orders/:walletAddress/:orderId', async (req, res) => {
  try {
    const { orderId } = req.params;
    const { status, txHash, executedAt } = req.body;
    
    const order = await prisma.order.update({
      where: { id: orderId },
      data: {
        status,
        txHash,
        executedAt: executedAt ? new Date(executedAt) : undefined,
        history: {
          create: {
            status,
            txHash,
            details: { message: `Order ${status}` },
          },
        },
      },
      include: { history: { orderBy: { timestamp: 'desc' } } },
    });
    
    res.json(order);
  } catch (error) {
    console.error('Update order error:', error);
    res.status(500).json({ error: 'Failed to update order' });
  }
});

// COPY TRADING ENDPOINTS
app.get('/api/traders', async (req, res) => {
  try {
    const { limit = '10', sortBy = 'roi' } = req.query;
    
    const traders = await prisma.traderProfile.findMany({
      take: parseInt(limit as string),
      orderBy: { [sortBy as string]: 'desc' },
      include: {
        user: {
          select: { username: true, walletAddress: true, profile: true },
        },
      },
    });
    
    res.json(traders);
  } catch (error) {
    console.error('Get traders error:', error);
    res.status(500).json({ error: 'Failed to get traders' });
  }
});

app.post('/api/copy/:walletAddress/follow/:traderWallet', async (req, res) => {
  try {
    const { walletAddress, traderWallet } = req.params;
    const config = req.body;
    
    const follower = await prisma.user.findUnique({ where: { walletAddress } });
    const trader = await prisma.user.findUnique({
      where: { walletAddress: traderWallet },
      include: { traderProfile: true },
    });
    
    if (!follower || !trader?.traderProfile) {
      return res.status(404).json({ error: 'User or trader not found' });
    }
    
    const relationship = await prisma.copyRelationship.create({
      data: {
        followerId: follower.id,
        traderId: trader.id,
        ...config,
      },
    });
    
    await prisma.traderProfile.update({
      where: { userId: trader.id },
      data: { totalFollowers: { increment: 1 } },
    });
    
    await prisma.userStats.update({
      where: { userId: follower.id },
      data: { followingCount: { increment: 1 } },
    });
    
    res.json(relationship);
  } catch (error) {
    console.error('Follow trader error:', error);
    res.status(500).json({ error: 'Failed to follow trader' });
  }
});

app.get('/api/copy/:walletAddress/following', async (req, res) => {
  try {
    const { walletAddress } = req.params;
    const user = await prisma.user.findUnique({ where: { walletAddress } });
    if (!user) return res.json([]);
    
    const following = await prisma.copyRelationship.findMany({
      where: { followerId: user.id },
      include: {
        trader: {
          include: {
            user: { select: { username: true, walletAddress: true, profile: true } },
          },
        },
      },
    });
    
    res.json(following);
  } catch (error) {
    console.error('Get following error:', error);
    res.status(500).json({ error: 'Failed to get following' });
  }
});

// STRATEGIES ENDPOINTS
app.get('/api/strategies/:walletAddress', async (req, res) => {
  try {
    const { walletAddress } = req.params;
    const user = await prisma.user.findUnique({ where: { walletAddress } });
    if (!user) return res.json([]);
    
    const strategies = await prisma.strategy.findMany({
      where: { userId: user.id },
      orderBy: { createdAt: 'desc' },
      include: {
        executions: { take: 10, orderBy: { timestamp: 'desc' } },
      },
    });
    
    res.json(strategies);
  } catch (error) {
    console.error('Get strategies error:', error);
    res.status(500).json({ error: 'Failed to get strategies' });
  }
});

app.post('/api/strategies/:walletAddress', async (req, res) => {
  try {
    const { walletAddress } = req.params;
    const { name, description, type, config, isPublic, isActive } = req.body;
    
    const user = await prisma.user.findUnique({ where: { walletAddress } });
    if (!user) return res.status(404).json({ error: 'User not found' });
    
    const strategy = await prisma.strategy.create({
      data: {
        userId: user.id,
        name,
        description,
        type,
        config,
        isPublic: isPublic || false,
        isActive: isActive || false,
      },
    });
    
    res.json(strategy);
  } catch (error) {
    console.error('Create strategy error:', error);
    res.status(500).json({ error: 'Failed to create strategy' });
  }
});

app.put('/api/strategies/:walletAddress/:strategyId', async (req, res) => {
  try {
    const { strategyId } = req.params;
    const strategy = await prisma.strategy.update({
      where: { id: strategyId },
      data: req.body,
    });
    res.json(strategy);
  } catch (error) {
    console.error('Update strategy error:', error);
    res.status(500).json({ error: 'Failed to update strategy' });
  }
});

// ANALYTICS ENDPOINTS
app.get('/api/insights/:walletAddress', async (req, res) => {
  try {
    const { walletAddress } = req.params;
    const user = await prisma.user.findUnique({ where: { walletAddress } });
    if (!user) return res.json([]);
    
    const insights = await prisma.aIInsight.findMany({
      where: {
        userId: user.id,
        OR: [{ expiresAt: null }, { expiresAt: { gt: new Date() } }],
      },
      orderBy: { createdAt: 'desc' },
      take: 20,
    });
    
    res.json(insights);
  } catch (error) {
    console.error('Get insights error:', error);
    res.status(500).json({ error: 'Failed to get insights' });
  }
});

// Start server
const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`🚀 API Server: http://localhost:${PORT}`);
});

process.on('SIGINT', async () => {
  await prisma.$disconnect();
  process.exit(0);
});

export default app;
