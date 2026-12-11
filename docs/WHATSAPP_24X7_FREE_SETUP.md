# Autonomous 24/7 WhatsApp & Website AI Concierge (Free / Open-Source Setup)

Your MANA Tours & Travels autonomous chat system uses a single **Website Knowledge Base** (`lib/websiteKnowledgeBase.js`) + **2-Layer Payment Non-Disclosure Guardrail** (`lib/whatsappAiAgent.js`) across **three channels**:

1. **On-Site AI Concierge (`24/7 AI Helpdesk` floating chat on `www.manatoursandtravels.com`)**
   - Runs natively 24/7 on Vercel (`/api/chat`) even when your PC/phone is off.
   - Captures phone numbers shared in chat directly to `/api/lead` + your Gmail alert.

2. **Open-Source Baileys WhatsApp Gateway (`npm run wa:gateway`)**
   - Uses `@whiskeysockets/baileys` on your existing `+91 99083 00718` number.
   - To run 24/7 while driving/sleeping without leaving your laptop on, deploy `scripts/whatsapp-gateway/gateway.mjs` onto an always-on Node host (or run on an always-on spare computer/VPS with PM2).

3. **Official Meta WhatsApp Cloud API Webhook (`/api/whatsapp/webhook`)**
   - **Recommended for 100% free, zero-maintenance 24/7 uptime on Vercel:** Customer-initiated service conversations (user messages you -> you reply within 24h) are free on Meta WhatsApp Cloud API.
   - Set Callback URL to `https://www.manatoursandtravels.com/api/whatsapp/webhook` and configure `WHATSAPP_CLOUD_TOKEN`, `WHATSAPP_PHONE_NUMBER_ID`, and `WHATSAPP_VERIFY_TOKEN` in Vercel Environment Variables.

---

## Payment Non-Disclosure Rule (Active by Default)

Whenever a customer asks about **UPI ID, GPay, PhonePe, Paytm, QR code, bank account, advance payment, or how/where to pay**, the agent blocks payment disclosure at **both** layers:
- Pre-check intercepts payment keywords before any LLM runs.
- Post-generation sanitizer strips any accidental UPI handles, `upi://` links, or bank/IFSC details.
- Customer is instructed to call **Pavan (`+91 99083 00718`)** or **Helpdesk (`+91 99083 20718`)** directly.

---

## Adding Free AI Intelligence (Optional — Already Works Without Keys!)

Without any API key, the engine answers accurately from your live Website Knowledge Base in English & Telugu. To enable full natural multi-turn LLM conversation for **free**, add **any one** of these to `.env.local` and Vercel Environment Variables:

- **Google Gemini (Free Tier — Best Telugu + English):** Get a key from Google AI Studio and set `GEMINI_API_KEY=...`
- **Groq (Free Tier — Open-Source Llama 3.3 70B):** Get a key from Groq Console and set `GROQ_API_KEY=...`
- **Ollama (100% Local / Self-Hosted Open-Source):** Run `ollama serve` and set `OLLAMA_BASE_URL=http://localhost:11434`
