import { NextRequest } from "next/server";
import {
  CopilotRuntime,
  AnthropicAdapter,
  copilotRuntimeNextJSAppRouterEndpoint,
} from "@copilotkit/runtime";
import Anthropic from "@anthropic-ai/sdk";

// Initialize Anthropic client
const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

// Create the Anthropic adapter
const serviceAdapter = new AnthropicAdapter({
  anthropic: anthropic as any,
  // model: "claude-sonnet-4-5",
  // model: "claude-haiku-4-5-20251015",
  // model: "claude-opus-4-1",
  model: "gpt-5.1",
});

// Create the runtime
const runtime = new CopilotRuntime();

// Export the POST handler for Next.js App Router
export const POST = async (req: NextRequest) => {
  const { handleRequest } = copilotRuntimeNextJSAppRouterEndpoint({
    runtime,
    serviceAdapter,
    endpoint: "/api/copilotkit",
  });

  return handleRequest(req);
};
