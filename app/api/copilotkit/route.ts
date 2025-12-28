import { NextRequest, NextResponse } from "next/server";
import {
  CopilotRuntime,
  AnthropicAdapter,
  OpenAIAdapter,
  copilotRuntimeNextJSAppRouterEndpoint,
} from "@copilotkit/runtime";
import Anthropic from "@anthropic-ai/sdk";
import OpenAI from "openai";
import { auth } from "@/auth";

// Get the LLM provider from environment variable (defaults to 'anthropic')
const llmProvider = process.env.LLM_PROVIDER || "anthropic";

// Initialize service adapter based on provider
let serviceAdapter;

if (llmProvider === "openai") {
  // Initialize OpenAI client
  const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
  });

  // Create the OpenAI adapter
  serviceAdapter = new OpenAIAdapter({
    openai: openai as any,
    model: "gpt-4o", // or "gpt-4", "gpt-3.5-turbo"
  });
} else {
  // Initialize Anthropic client (default)
  const anthropic = new Anthropic({
    apiKey: process.env.ANTHROPIC_API_KEY,
  });

  // Create the Anthropic adapter
  serviceAdapter = new AnthropicAdapter({
    anthropic: anthropic as any,
  // model: "claude-sonnet-4-5",
  model: "claude-haiku-4-5",
  // model: "claude-opus-4-1",
  });
}

// Create the runtime
const runtime = new CopilotRuntime();

// Export the POST handler for Next.js App Router with auth check
export const POST = auth(async (req) => {
  // Check if user is authenticated
  if (!req.auth) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { handleRequest } = copilotRuntimeNextJSAppRouterEndpoint({
    runtime,
    serviceAdapter,
    endpoint: "/api/copilotkit",
  });

  return handleRequest(req);
});
