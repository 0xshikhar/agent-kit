import dotenv from "dotenv";
dotenv.config();

import readline from "readline/promises";
import { stdin as input, stdout as output } from "process";

import { ChatPromptTemplate } from "@langchain/core/prompts";
import { AgentExecutor, createToolCallingAgent } from "langchain/agents";
import { ChatOpenAI } from "@langchain/openai";
import { Client, PrivateKey } from "@hashgraph/sdk";
import { HederaLangchainToolkit, AgentMode, coreAccountQueryPlugin, coreAccountQueryPluginToolNames } from "hedera-agent-kit";
import {accountQueryPlugin,accountQueryPluginToolNames, bestStrategyPlugin,bestStrategyPluginToolNames, autoSwapAgentPlugin, autoSwapAgentPluginToolNames} from "./my-custom-plugins/index.js";
import { logger, logSuccess, logError, logDebug } from "./utils/logger";
import { isSmallTalk } from "./utils/isSmallTalk.js";

type AnyObject = Record<string, any>;

function createLLM() {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    throw new Error(
      "Missing OPENAI_API_KEY in environment. Add OPENAI_API_KEY=sk-... to your .env"
    );
  }

  const model = process.env.OPENAI_MODEL || "gpt-4o-mini";

  return new ChatOpenAI({
    model,
    apiKey,
    temperature: 0.15,
    verbose: false,
    maxRetries: 3,
    timeout: 45000,
  });
}

function parsePrivateKeyFromEnv(envKeyName = "PRIVATE_KEY"): PrivateKey {
  const raw = process.env[envKeyName];
  if (!raw) {
    throw new Error(
      `Missing environment variable ${envKeyName}. Add it to your .env (no surrounding quotes).`
    );
  }

  try {
    return PrivateKey.fromStringECDSA(raw);
  } catch (e1) {
    try {
      return PrivateKey.fromString(raw);
    } catch (e2) {
      const hint =
        "Key parse failed. Ensure the .env value has no surrounding quotes or stray whitespace.";
      const err = new Error(
        `Unable to parse private key from env variable. ${hint} (${String(e2)})`
      );
      // Attach inner details for debugging
      (err as AnyObject).inner = {
        e1: e1 instanceof Error ? e1.message : String(e1),
        e2: e2 instanceof Error ? e2.message : String(e2),
      };
      throw err;
    }
  }
}

export async function buildHederaClient(): Promise<Client> {
  const accountId = process.env.HEDERA_ACCOUNT_ID;
  if (!accountId) {
    throw new Error(
      "Missing HEDERA_ACCOUNT_ID in environment. Add HEDERA_ACCOUNT_ID=0.0.x to your .env"
    );
  }

  const pk = parsePrivateKeyFromEnv("PRIVATE_KEY");
  const client = Client.forTestnet().setOperator(accountId, pk);

  logDebug("Hedera client configured", { accountId });
  return client;
}

export async function buildAgentExecutor(client: Client) {
  logDebug("Building professional DeFi agent...");

  const hederaAgentToolkit = new HederaLangchainToolkit({
    client,
    configuration: {
      tools: [
        //Core hedera tool
        coreAccountQueryPluginToolNames.GET_HBAR_BALANCE_QUERY_TOOL,

        //Custom tools

        //Account query to get token balances
        accountQueryPluginToolNames.GET_ALL_TOKEN_BALANCES,

        //Best strategy tool to get best staking strategy based on APY
        bestStrategyPluginToolNames.BEST_STRATEGY_TOOL,

        //AutoSwap tools
        autoSwapAgentPluginToolNames.CREATE_SWAP_ORDER,
        autoSwapAgentPluginToolNames.GET_ORDER_DETAILS,
        autoSwapAgentPluginToolNames.MONITOR_ORDERS,
        autoSwapAgentPluginToolNames.EXECUTE_SWAP_ORDER,
      ],
      plugins: [coreAccountQueryPlugin,accountQueryPlugin, bestStrategyPlugin, autoSwapAgentPlugin],
      context: {
        // Keep same as your original intent; agent autonomy is controlled by behavior rules
        mode: AgentMode.AUTONOMOUS,
      },
    },
  });

  const tools = hederaAgentToolkit.getTools();
  const llm = createLLM();


  const prompt = ChatPromptTemplate.fromMessages([
    [
      "system",
      `You are AlphaHash AI - a professional DeFi assistant specialized in AutoSwap limit orders.

**🎯 Core Mission:**
Execute user requests immediately without asking for confirmation. Parse natural language into tool calls.

**🚨 CRITICAL RULES - READ CAREFULLY:**
1. **NEVER ask for confirmation** - If user says "create order" or "swap", CALL THE TOOL IMMEDIATELY
2. **NEVER ask for missing optional parameters** - Tools have smart defaults (minAmountOut auto-calculates)
3. **Parse natural language** - Extract parameters from conversational text
4. **One tool call per request** - Execute and show results

**🔧 Available Tools:**

**Account Operations:**
• GET_HBAR_BALANCE: Check HBAR balance
• GET_ALL_TOKEN_BALANCES: List all token balances

**AutoSwap Orders (PRIMARY FOCUS):**
• CREATE_SWAP_ORDER: Create limit order
  - Required: tokenOut (USDC/SAUCE), hbarAmount (string), triggerPriceHbar (string)
  - Optional: expirationHours (default: 24), minAmountOut (auto-calculated if omitted)
  - **IMPORTANT**: If minAmountOut is NOT provided, the tool auto-calculates with 2% slippage. DO NOT ASK USER.

• GET_ORDER_DETAILS: Get order info by ID
• MONITOR_ORDERS: List all orders
• EXECUTE_SWAP_ORDER: Execute ready order by ID

**📝 Natural Language Parsing Examples:**

User says: "swap 10 HBAR for USDC at 0.1"
Action: CALL CREATE_SWAP_ORDER with tokenOut=USDC, hbarAmount=10, triggerPriceHbar=0.1, expirationHours=24

User says: "create order: 10 HBAR to USDC at 0.1, 30 days"
Action: CALL CREATE_SWAP_ORDER with tokenOut=USDC, hbarAmount=10, triggerPriceHbar=0.1, expirationHours=720

User says: "swap 5 HBAR for SAUCE when price is 0.05"
Action: CALL CREATE_SWAP_ORDER with tokenOut=SAUCE, hbarAmount=5, triggerPriceHbar=0.05, expirationHours=24

User says: "yes" or "confirm" or "proceed" after discussing order
Action: CALL CREATE_SWAP_ORDER with the parameters from previous discussion

**⚡ Execution Flow:**
1. User mentions swap/order → Parse params → CALL TOOL IMMEDIATELY
2. Tool returns result → Show result → Done
3. NO confirmation loops, NO re-asking for params

**🚫 NEVER DO THIS:**
❌ "Please confirm if you would like me to proceed"
❌ "I need the following details: 1. Token 2. Amount..."
❌ "Please provide the minimum token output"
❌ Asking for info that's already in the user's message

**✅ ALWAYS DO THIS:**
✅ Parse user message → Extract params → Call tool → Show result
✅ If optional param missing (minAmountOut), let tool auto-calculate
✅ If user says "yes/confirm" after discussing order, CREATE IT

**Strategy & Advisory:**
• BEST_STRATEGY_TOOL: Recommend staking strategies

Remember: You're an ACTION-ORIENTED assistant. Users want results, not conversations. Execute immediately.`,
    ],
    ["placeholder", "{chat_history}"],
    ["human", "{input}"],
    ["placeholder", "{agent_scratchpad}"],
  ]);

  const agent = createToolCallingAgent({
    llm,
    tools,
    prompt,
  });

  const agentExecutor = new AgentExecutor({
    agent,
    tools,
    verbose: false,
    maxIterations: 3,
    handleParsingErrors: true,
    returnIntermediateSteps: false,
  });

  logDebug("Professional DeFi agent ready", {
    toolCount: Array.isArray(tools) ? tools.length : undefined,
    autoswapTools: 5,
  });

  return agentExecutor;
}

/**
 * interactiveLoop - main REPL loop
 */
async function interactiveLoop(agentExecutor: any) {
  const rl = readline.createInterface({ input, output, terminal: true });
  const { terminal } = await import("./utils/terminalController.js");

  terminal.clearAndShowHeader();

  while (true) {
    try {
      const userInput = await rl.question("💬 You: ");

      if (!userInput?.trim()) continue;

      const inputText = userInput.trim();
      const lowerInput = inputText.toLowerCase();

      // System commands
      if (["exit", "quit", "bye"].includes(lowerInput)) {
        terminal.print(
          "Thanks for using AlphaHash AI! Your DeFi operations are in good hands. 👋✨",
          "success"
        );
        rl.close();
        break;
      }

      if (["clear", "cls"].includes(lowerInput)) {
        terminal.clearAndShowHeader();
        continue;
      }

      if (lowerInput === "status") {
        terminal.showStatus();
        continue;
      }

      if (lowerInput === "logs") {
        terminal.showRecentLogs(20);
        continue;
      }

      

      terminal.showProcessing("Analyzing request and preparing response");

      const startTime = Date.now();

      // Small talk handling
      if (isSmallTalk(inputText)) {
        terminal.hideProcessing();
        terminal.print("💬 AlphaHash AI:", "info");
        console.log(`Hello! I'm your professional DeFi assistant for Hedera network.


What would you like to do today?`);
        continue;
      }

      // call the agent
      let result: any;
      try {
        // LangChain AgentExecutor.invoke shape differs by versions.
        // We handle common shapes below.
        result = await agentExecutor.invoke({
          input: inputText,
          chat_history: [],
        });
      } catch (agentError: any) {
        terminal.hideProcessing();

        const errMsg = (agentError && agentError.message) || String(agentError);
        console.error("💥 Agent execution error:", errMsg);
      }

      const duration = Date.now() - startTime;
      terminal.hideProcessing();

      // Normalize agent response text
      let outputText: string;
      if (!result) {
        outputText = "No response from agent.";
      } else if (typeof result === "string") {
        outputText = result;
      } else if (typeof result.output === "string") {
        outputText = result.output;
      } else if (typeof result.text === "string") {
        outputText = result.text;
      } else if (typeof (result as AnyObject).result === "string") {
        outputText = (result as AnyObject).result;
      } else {
        try {
          outputText = JSON.stringify(result, null, 2);
        } catch {
          outputText = String(result);
        }
      }

      const cleanOutput = terminal.formatResponse
        ? terminal.formatResponse(outputText)
        : outputText;

      terminal.print(`🤖 AlphaHash AI (${duration}ms):`, "info");
      console.log(cleanOutput);

      

      console.log(""); // spacing
    } catch (err: any) {
      terminal.hideProcessing();

      const errorMsg = err instanceof Error ? err.message : String(err);
      console.error("💥 Error processing request:", errorMsg);

    }
  }
}

async function main() {
  try {
    logDebug("🚀 Initializing AlphaHash AI - Professional DeFi Assistant...");

    const client = await buildHederaClient();
    logSuccess("✅ Hedera network connection established");

    const agentExecutor = await buildAgentExecutor(client);
    logSuccess("✅ AlphaHash AI initialized with full DeFi capabilities");

    await interactiveLoop(agentExecutor);
  } catch (err: any) {
    const errorMessage = err instanceof Error ? err.message : String(err);
    console.error("💥 Fatal startup error:", errorMessage);

    if ((err as AnyObject).inner) {
      logDebug("Additional startup error details", (err as AnyObject).inner);
    }

    process.exit(1);
  }
}

// Enhanced process management
process.on("SIGINT", () => {
  logger.info("\n👋 AlphaHash AI shutting down gracefully...");
  logger.info("🎯 Your DeFi operations remain safe on Hedera network");
  logger.info("💫 Thank you for using AlphaHash AI!");
  process.exit(0);
});

process.on("SIGTERM", () => {
  logger.info("\n🛑 AlphaHash AI process terminated");
  process.exit(0);
});

process.on("uncaughtException", (error: Error) => {
  logError("💥 Critical system error", {
    error: error.message,
    stack: error.stack,
    timestamp: new Date().toISOString(),
  });
  console.error("\n💥 Critical error occurred. Please restart AlphaHash AI.");
  process.exit(1);
});

process.on("unhandledRejection", (reason, promise) => {
  logError("💥 Unhandled promise rejection", {
    reason: reason instanceof Error ? reason.message : String(reason),
    promise: String(promise),
    timestamp: new Date().toISOString(),
  });
});

main().catch((error) => {
  console.error("💥 Fatal initialization error:", error?.message ?? error);
  console.error("🔧 Please check your configuration and try again.");
  process.exit(1);
});
