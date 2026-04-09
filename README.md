# Milbert Dacudao — AI-Powered Interactive Portfolio

A conversational portfolio website where visitors chat with an AI avatar to discover projects, skills, and experience. Inspired by [toukoum.fr](https://www.toukoum.fr/).

## Tech Stack

- **Next.js 15** (App Router, Server Components)
- **Vercel AI SDK** with Groq (Llama 3.1 70B) or OpenAI (GPT-4o-mini)
- **Framer Motion** for avatar animations and UI transitions
- **Tailwind CSS** for styling
- **Geist** font family

## Setup

```bash
# 1. Install dependencies
npm install

# 2. Create your .env file
cp .env.example .env

# 3. Add your API key to .env
#    Option A (recommended — fast & free tier):
#    Get a key at https://console.groq.com
#    GROQ_API_KEY=gsk_...
#
#    Option B:
#    OPENAI_API_KEY=sk-...

# 4. Run the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Deploy to Vercel

1. Push this repo to GitHub
2. Import at [vercel.com/new](https://vercel.com/new)
3. Add `GROQ_API_KEY` (or `OPENAI_API_KEY`) as an environment variable
4. Deploy

## Deploy to Render

1. Push this repo to GitHub
2. Create a new **Web Service** on [render.com](https://render.com)
3. Set:
   - **Build Command:** `npm install && npm run build`
   - **Start Command:** `npm start`
4. Add `GROQ_API_KEY` (or `OPENAI_API_KEY`) in Environment settings
5. Deploy

## Project Structure

```
app/
  layout.tsx          Root layout with Geist fonts
  page.tsx            Entry point
  globals.css         Dark theme, scrollbar, grain overlay
  api/chat/route.ts   Streaming chat endpoint
components/
  Avatar.tsx          Animated SVG character (blinks, breathes, talks)
  ChatInterface.tsx   Main chat orchestrator (landing -> chat transition)
  ChatMessage.tsx     Message bubble with markdown rendering
  SuggestionChips.tsx Floating starter prompts
lib/
  prompt.ts           System prompt with full resume knowledge base
```

## License

Private project. All rights reserved.
