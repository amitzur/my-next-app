# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
pnpm dev          # Start development server on localhost:3000
pnpm build        # Build for production
pnpm start        # Start production server
pnpm lint         # Run ESLint (uses eslint-config-next)
```

## Architecture

This is a Next.js 16 app (App Router) with CopilotKit integration for AI-powered chat functionality.

### Key Integration Points

**CopilotKit Setup:**
- `app/components/copilot-provider.tsx` - Client component wrapping the app with CopilotKit context and a popup chat UI
- `app/api/copilotkit/route.ts` - API route handling CopilotKit runtime requests

**LLM Provider Configuration:**
- Set `LLM_PROVIDER` env var to `openai` or `anthropic` (default: anthropic)
- Requires `ANTHROPIC_API_KEY` or `OPENAI_API_KEY` in `.env.local`

**Vercel Sandbox:**
- `next-dev.ts` - Script for running the app in a Vercel Sandbox (for remote development)

### Project Structure

```
app/
├── api/copilotkit/route.ts  # CopilotKit API endpoint
├── components/              # React components
├── layout.tsx               # Root layout with CopilotProvider
├── page.tsx                 # Home page
└── globals.css              # Global styles (Tailwind)
```

## Tech Stack

- Next.js 16 with App Router
- React 19
- TypeScript (strict mode)
- Tailwind CSS 4
- CopilotKit (react-core, react-ui, runtime)
- Anthropic SDK / OpenAI SDK
