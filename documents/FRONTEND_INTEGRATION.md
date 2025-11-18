# Frontend Integration Guide

## Backend API Ready ✅

The backend now has working AutoSwap tools that can:
- ✅ Create limit orders (fixed CONTRACT_REVERT issue)
- ✅ Get order details
- ✅ Monitor all orders
- ✅ Execute ready orders

## How to Integrate with Frontend

### Option 1: Direct Backend API (Recommended for MVP)

Create a simple REST API wrapper around the agent:

#### 1. Add Express to Backend
```bash
cd backend
npm install express cors
```

#### 2. Create API Endpoints (`backend/api/server.ts`)
```typescript
import express from 'express';
import cors from 'cors';
import { buildHederaClient, buildAgentExecutor } from '../index';

const app = express();
app.use(cors());
app.use(express.json());

let agentExecutor: any;
let client: any;

// Initialize on startup
async function init() {
  client = await buildHederaClient();
  agentExecutor = await buildAgentExecutor(client);
  console.log('✅ API server ready');
}

// Chat endpoint - send natural language, get response
app.post('/api/chat', async (req, res) => {
  try {
    const { message } = req.body;
    
    const result = await agentExecutor.invoke({
      input: message,
      chat_history: [],
    });
    
    res.json({
      success: true,
      response: result.output || result.text || String(result),
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

// Direct order creation endpoint
app.post('/api/orders/create', async (req, res) => {
  try {
    const { tokenOut, hbarAmount, triggerPriceHbar, expirationHours } = req.body;
    
    const message = `Create order: tokenOut=${tokenOut}, hbarAmount=${hbarAmount}, triggerPriceHbar=${triggerPriceHbar}, expirationHours=${expirationHours || 24}`;
    
    const result = await agentExecutor.invoke({
      input: message,
      chat_history: [],
    });
    
    res.json({
      success: true,
      response: result.output || result.text || String(result),
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

// Get order details
app.get('/api/orders/:orderId', async (req, res) => {
  try {
    const { orderId } = req.params;
    
    const result = await agentExecutor.invoke({
      input: `get order details for order ${orderId}`,
      chat_history: [],
    });
    
    res.json({
      success: true,
      response: result.output || result.text || String(result),
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

// Monitor all orders
app.get('/api/orders', async (req, res) => {
  try {
    const result = await agentExecutor.invoke({
      input: 'monitor my orders',
      chat_history: [],
    });
    
    res.json({
      success: true,
      response: result.output || result.text || String(result),
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

const PORT = process.env.API_PORT || 3001;

init().then(() => {
  app.listen(PORT, () => {
    console.log(`🚀 AlphaHash API running on http://localhost:${PORT}`);
  });
});
```

#### 3. Add Script to `backend/package.json`
```json
{
  "scripts": {
    "dev:api": "tsx watch api/server.ts"
  }
}
```

#### 4. Frontend API Client (`frontend/src/lib/api.ts`)
```typescript
const API_BASE = 'http://localhost:3001/api';

export async function createOrder(params: {
  tokenOut: 'USDC' | 'SAUCE';
  hbarAmount: string;
  triggerPriceHbar: string;
  expirationHours?: number;
}) {
  const response = await fetch(`${API_BASE}/orders/create`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(params),
  });
  
  return response.json();
}

export async function getOrderDetails(orderId: string) {
  const response = await fetch(`${API_BASE}/orders/${orderId}`);
  return response.json();
}

export async function monitorOrders() {
  const response = await fetch(`${API_BASE}/orders`);
  return response.json();
}

export async function chatWithAgent(message: string) {
  const response = await fetch(`${API_BASE}/chat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ message }),
  });
  
  return response.json();
}
```

#### 5. Frontend Component Example
```tsx
// frontend/src/components/CreateOrderForm.tsx
import { useState } from 'react';
import { createOrder } from '@/lib/api';

export function CreateOrderForm() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState('');
  
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    
    const formData = new FormData(e.currentTarget);
    
    try {
      const response = await createOrder({
        tokenOut: formData.get('tokenOut') as 'USDC' | 'SAUCE',
        hbarAmount: formData.get('hbarAmount') as string,
        triggerPriceHbar: formData.get('triggerPrice') as string,
        expirationHours: parseInt(formData.get('expirationHours') as string) || 24,
      });
      
      setResult(response.response);
    } catch (error) {
      setResult(`Error: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };
  
  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label>Token</label>
        <select name="tokenOut" required>
          <option value="USDC">USDC</option>
          <option value="SAUCE">SAUCE</option>
        </select>
      </div>
      
      <div>
        <label>HBAR Amount</label>
        <input name="hbarAmount" type="number" step="0.01" required />
      </div>
      
      <div>
        <label>Trigger Price (HBAR per token)</label>
        <input name="triggerPrice" type="number" step="0.001" required />
      </div>
      
      <div>
        <label>Expiration (hours)</label>
        <input name="expirationHours" type="number" defaultValue={24} />
      </div>
      
      <button type="submit" disabled={loading}>
        {loading ? 'Creating...' : 'Create Order'}
      </button>
      
      {result && (
        <div className="mt-4 p-4 bg-gray-100 rounded">
          <pre className="whitespace-pre-wrap">{result}</pre>
        </div>
      )}
    </form>
  );
}
```

### Option 2: WebSocket for Real-time Chat

For a chat-like interface similar to the terminal:

```typescript
// backend/api/websocket.ts
import { WebSocketServer } from 'ws';

export function setupWebSocket(server: any, agentExecutor: any) {
  const wss = new WebSocketServer({ server });
  
  wss.on('connection', (ws) => {
    console.log('Client connected');
    
    ws.on('message', async (data) => {
      try {
        const { message } = JSON.parse(data.toString());
        
        const result = await agentExecutor.invoke({
          input: message,
          chat_history: [],
        });
        
        ws.send(JSON.stringify({
          type: 'response',
          data: result.output || result.text || String(result),
        }));
      } catch (error: any) {
        ws.send(JSON.stringify({
          type: 'error',
          data: error.message,
        }));
      }
    });
  });
}
```

## Testing the Integration

### 1. Start Backend API
```bash
cd backend
npm run dev:api
```

### 2. Test with curl
```bash
# Create order
curl -X POST http://localhost:3001/api/orders/create \
  -H "Content-Type: application/json" \
  -d '{
    "tokenOut": "USDC",
    "hbarAmount": "10",
    "triggerPriceHbar": "0.1",
    "expirationHours": 720
  }'

# Monitor orders
curl http://localhost:3001/api/orders

# Get order details
curl http://localhost:3001/api/orders/1
```

### 3. Frontend Development
```bash
cd frontend
npm run dev
```

## Environment Variables

### Backend `.env`
```bash
# Hedera
HEDERA_NETWORK=testnet
HEDERA_ACCOUNT_ID=0.0.xxxxx
PRIVATE_KEY=your_private_key

# OpenAI
OPENAI_API_KEY=sk-...
OPENAI_MODEL=gpt-4o-mini

# API (optional)
API_PORT=3001
```

### Frontend `.env.local`
```bash
NEXT_PUBLIC_API_URL=http://localhost:3001/api
```

## Deployment Considerations

### Backend
- Deploy to a server with persistent connection to Hedera
- Use PM2 or similar for process management
- Set up HTTPS with nginx/caddy
- Rate limit API endpoints

### Frontend
- Deploy to Vercel/Netlify
- Update API_URL to production backend
- Add proper error handling and loading states
- Implement authentication if needed

## Current Status

✅ **Backend Tools Working**
- Contract calls succeed (no more CONTRACT_REVERT)
- Agent parses natural language correctly
- Auto-calculates minAmountOut with 2% slippage
- Shows real contract address in terminal

✅ **Ready for Frontend Integration**
- Add Express API wrapper (10 minutes)
- Create frontend API client (5 minutes)
- Build UI components (30 minutes)
- Test end-to-end (15 minutes)

**Total integration time: ~1 hour for basic MVP**

## Next Steps

1. **Create API server** (`backend/api/server.ts`)
2. **Test API endpoints** with curl/Postman
3. **Build frontend components** using the API client
4. **Deploy** backend and frontend separately
5. **Monitor** and iterate based on user feedback
