const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

export const api = {
  // ============================================
  // USER
  // ============================================
  
  getUser: async (walletAddress: string) => {
    const res = await fetch(`${API_URL}/user/${walletAddress}`);
    return res.json();
  },
  
  updateProfile: async (walletAddress: string, data: {
    username?: string;
    bio?: string;
    avatar?: string;
    socialLinks?: any;
  }) => {
    const res = await fetch(`${API_URL}/user/${walletAddress}/profile`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return res.json();
  },
  
  // ============================================
  // ORDERS
  // ============================================
  
  getOrders: async (walletAddress: string, params?: {
    limit?: number;
    status?: string;
  }) => {
    const query = new URLSearchParams();
    if (params?.limit) query.append('limit', params.limit.toString());
    if (params?.status) query.append('status', params.status);
    
    const res = await fetch(`${API_URL}/orders/${walletAddress}?${query}`);
    return res.json();
  },
  
  createOrder: async (walletAddress: string, orderData: {
    type: string;
    tokenIn: string;
    tokenOut: string;
    amount: string;
    price?: string;
    metadata?: any;
  }) => {
    const res = await fetch(`${API_URL}/orders/${walletAddress}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(orderData),
    });
    return res.json();
  },
  
  updateOrder: async (walletAddress: string, orderId: string, data: {
    status?: string;
    txHash?: string;
    executedAt?: string;
  }) => {
    const res = await fetch(`${API_URL}/orders/${walletAddress}/${orderId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return res.json();
  },
  
  // ============================================
  // COPY TRADING
  // ============================================
  
  getTopTraders: async (params?: {
    limit?: number;
    sortBy?: 'roi' | 'winRate' | 'totalFollowers';
  }) => {
    const query = new URLSearchParams();
    if (params?.limit) query.append('limit', params.limit.toString());
    if (params?.sortBy) query.append('sortBy', params.sortBy);
    
    const res = await fetch(`${API_URL}/traders?${query}`);
    return res.json();
  },
  
  followTrader: async (walletAddress: string, traderWallet: string, config: {
    allocationAmount: number;
    copyRatio?: number;
    maxPositionSize?: number;
    stopLoss?: number;
    takeProfit?: number;
    autoCopyEnabled?: boolean;
    copyOnlyTokens?: string[];
  }) => {
    const res = await fetch(`${API_URL}/copy/${walletAddress}/follow/${traderWallet}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(config),
    });
    return res.json();
  },
  
  getFollowing: async (walletAddress: string) => {
    const res = await fetch(`${API_URL}/copy/${walletAddress}/following`);
    return res.json();
  },
  
  unfollowTrader: async (walletAddress: string, traderWallet: string) => {
    const res = await fetch(`${API_URL}/copy/${walletAddress}/follow/${traderWallet}`, {
      method: 'DELETE',
    });
    return res.json();
  },
  
  updateCopySettings: async (walletAddress: string, traderWallet: string, config: any) => {
    const res = await fetch(`${API_URL}/copy/${walletAddress}/follow/${traderWallet}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(config),
    });
    return res.json();
  },
  
  // ============================================
  // STRATEGIES
  // ============================================
  
  getStrategies: async (walletAddress: string, params?: {
    isActive?: boolean;
  }) => {
    const query = new URLSearchParams();
    if (params?.isActive !== undefined) {
      query.append('isActive', params.isActive.toString());
    }
    
    const res = await fetch(`${API_URL}/strategies/${walletAddress}?${query}`);
    return res.json();
  },
  
  createStrategy: async (walletAddress: string, strategyData: {
    name: string;
    description?: string;
    type: string;
    config: any;
    isPublic?: boolean;
    isActive?: boolean;
  }) => {
    const res = await fetch(`${API_URL}/strategies/${walletAddress}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(strategyData),
    });
    return res.json();
  },
  
  updateStrategy: async (walletAddress: string, strategyId: string, data: any) => {
    const res = await fetch(`${API_URL}/strategies/${walletAddress}/${strategyId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return res.json();
  },
  
  deleteStrategy: async (walletAddress: string, strategyId: string) => {
    const res = await fetch(`${API_URL}/strategies/${walletAddress}/${strategyId}`, {
      method: 'DELETE',
    });
    return res.json();
  },
  
  toggleStrategy: async (walletAddress: string, strategyId: string) => {
    const res = await fetch(`${API_URL}/strategies/${walletAddress}/${strategyId}/toggle`, {
      method: 'POST',
    });
    return res.json();
  },
  
  // ============================================
  // ANALYTICS & INSIGHTS
  // ============================================
  
  getInsights: async (walletAddress: string, params?: {
    type?: string;
    limit?: number;
  }) => {
    const query = new URLSearchParams();
    if (params?.type) query.append('type', params.type);
    if (params?.limit) query.append('limit', params.limit.toString());
    
    const res = await fetch(`${API_URL}/insights/${walletAddress}?${query}`);
    return res.json();
  },
  
  getPortfolioSnapshots: async (walletAddress: string, limit = 30) => {
    const res = await fetch(`${API_URL}/analytics/${walletAddress}/portfolio?limit=${limit}`);
    return res.json();
  },
  
  getTradeAnalytics: async (walletAddress: string, limit = 30) => {
    const res = await fetch(`${API_URL}/analytics/${walletAddress}/trades?limit=${limit}`);
    return res.json();
  },
};
