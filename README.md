# Command Agent - Unified Personal Assistant & Creator Studio

Command Agent is a unified personal assistant app connected to a shared Supabase PostgreSQL backend.

## Project Structure
- **/app**: Next.js (App Router) + Tailwind CSS + Lucide Icons Web Dashboard with 5 main tabs.
  - **Tab 1: YouTube Multi-Channel Studio**: Multi-channel production generator (@thealgorythm_music, @freqe_records, @fsa_music) for Suno/Udio prompts, high-CTR thumbnail guides, SEO packaging, and FFmpeg crossfade blueprints.
  - **Tab 2: Beginner Tech & Cloud Placards**: Interactive 3-card daily learning carousel (10-min visual mental model, 30-min hands-on code challenge, 20-min streak quiz).
  - **Tab 3: German B1 & B2 Daily Placard**: 5 daily B1/B2 vocab flashcards, grammar bite, and fill-in-the-blank test card.
  - **Tab 4: Hackathon Winning Engine**: 3 high-yield project ideas, timestamped 3-minute pitch script, and 4-person team task assignment.
  - **Tab 5: X Virality & Algorithm Formatter**: Formatter enforcing ~160-200 char density, 100% lowercase, single-line paragraphs, melancholic hook, natural abbreviations, reply gap, and strict anti-slop rules.
- **/lib/supabase.ts**: Supabase client configuration with offline fallback.
- **/scripts/bot.py**: Async Python Telegram bot using `python-telegram-bot` and `supabase-py`.
- **schema.sql**: Database schema initialization script for Supabase SQL editor (pre-populated with 3 default channel profiles).

---

## 🚀 Quick Start Guide

### 1. Database Setup (Supabase)
1. Copy the contents of `schema.sql`.
2. Open your Supabase Dashboard -> **SQL Editor**.
3. Paste and run the script to create tables (`channel_profiles`, `youtube_strategies`, `learning_progress`, `hackathon_pitches`, `x_posts`) and pre-populate the 3 channel profiles.

### 2. Next.js Web Dashboard
1. Copy `.env.local.example` to `.env.local`:
   ```bash
   cp .env.local.example .env.local
   ```
2. Update `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` with your Supabase project credentials.
3. Install dependencies and start local dev server:
   ```bash
   npm install
   npm run dev
   ```
4. Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Telegram Bot Script (`scripts/bot.py`)
1. Create a Python virtual environment and install dependencies:
   ```bash
   python -m venv venv
   # On Windows:
   venv\Scripts\activate
   # On Mac/Linux:
   source venv/bin/activate

   pip install -r scripts/requirements.txt
   ```
2. Set your `TELEGRAM_BOT_TOKEN` in `.env.local` or environment variables.
3. Launch the bot:
   ```bash
   python scripts/bot.py
   ```
4. Available Telegram commands:
   - `/start` or `/help` - Command overview
   - `/algorythm` - Generate strategy for @thealgorythm_music
   - `/freqe` - Generate strategy for @freqe_records
   - `/fsa` - Generate strategy for @fsa_music
   - `/today` - Daily German B1/B2 Vocab & Tech Micro-Lesson
   - `/quiz` - Take interactive quiz to update learning streak in Supabase
   - `/streak` - Check current learning streak
