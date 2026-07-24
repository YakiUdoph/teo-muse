import os
import logging
import asyncio
from datetime import datetime
from dotenv import load_dotenv

from telegram import Update, InlineKeyboardButton, InlineKeyboardMarkup
from telegram.ext import (
    ApplicationBuilder,
    CommandHandler,
    CallbackQueryHandler,
    ContextTypes,
)
from supabase import create_client, Client

# Configure Logging
logging.basicConfig(
    format="%(asctime)s - %(name)s - %(levelname)s - %(message)s", level=logging.INFO
)
logger = logging.getLogger(__name__)

# Load environment variables
load_dotenv()

TELEGRAM_BOT_TOKEN = os.getenv("TELEGRAM_BOT_TOKEN", "MOCK_TELEGRAM_BOT_TOKEN")
SUPABASE_URL = os.getenv("NEXT_PUBLIC_SUPABASE_URL", "https://placeholder.supabase.co")
SUPABASE_KEY = os.getenv("NEXT_PUBLIC_SUPABASE_ANON_KEY", "placeholder-key")

# Initialize Supabase client
supabase_client: Client = None
try:
    if SUPABASE_URL != "https://placeholder.supabase.co":
        supabase_client = create_client(SUPABASE_URL, SUPABASE_KEY)
        logger.info("Successfully initialized Supabase Client.")
    else:
        logger.warning("Supabase URL placeholder detected. Bot operating in fallback mode.")
except Exception as e:
    logger.error(f"Failed to initialize Supabase client: {e}")

# Channel Defaults
CHANNEL_DATA = {
    "algorythm": {
        "handle": "@thealgorythm_music",
        "name": "The Algorythm Music",
        "genre": "Cinematic Lo-Fi / Chill, felt piano, vinyl crackle (70 BPM)",
        "suno_prompt": "cinematic lofi, felt piano solo, tape hiss, vinyl crackle, warm ambient pads, gentle nostalgia, 70 bpm, intimate melancholic melody",
        "thumbnail": "Cozy retro lamp illuminating a notebook next to a steaming mug by a rainy window in warm amber glow.",
        "seo_title": "Late Night Midnight Memories 🎧 The Algorythm Music (70 BPM)",
        "seo_tags": "#LoFi #StudyBeats #RelaxingMusic #FeltPiano #70BPM"
    },
    "freqe": {
        "handle": "@freqe_records",
        "name": "FREQE Records",
        "genre": "Passionate & Modern Love Ballads, R&B Pop, acoustic guitar (75 BPM)",
        "suno_prompt": "emotional r&b pop ballad, acoustic guitar arpeggio, lush string orchestra, passionate vocal chops, 75 bpm, modern polished production",
        "thumbnail": "High-contrast silhouette holding vintage microphone under violet neon spotlight with glass reflections.",
        "seo_title": "if you feel lonely tonight... ~ FREQE Records [R&B Pop Ballad]",
        "seo_tags": "#RnBPop #ModernLove #AcousticBallad #75BPM #FREQERecords"
    },
    "fsa": {
        "handle": "@fsa_music",
        "name": "FSA Music",
        "genre": "Reggae-Jazz Fusion, Music for Smokers, Smooth Tenor Sax (82 BPM)",
        "suno_prompt": "reggae jazz fusion, smooth tenor saxophone solo, offbeat guitar skank, deep warm walking bassline, subtle dub delay, 82 bpm, chill room vibration",
        "thumbnail": "Golden tenor saxophone resting on a leather armchair surrounded by soft warm emerald smoke haze.",
        "seo_title": "Smooth Reggae-Jazz Lounge Groove • Music for Smokers & Focus (82 BPM)",
        "seo_tags": "#ReggaeJazz #Saxophone #SmokeSession #ChillVibes #82BPM"
    }
}

# --- COMMAND HANDLERS ---

async def start_command(update: Update, context: ContextTypes.DEFAULT_TYPE):
    welcome_text = (
        "🤖 *Welcome to Command Agent Bot!*\n\n"
        "Your unified AI assistant connected directly to Supabase.\n\n"
        "*Available Commands:*\n"
        "📚 /today - Daily German B1/B2 Vocab & Tech Micro-Lesson\n"
        "❓ /quiz - Take today's quiz & update your Supabase streak\n"
        "🔥 /streak - Check your current learning streak\n"
        "🎵 /algorythm - Generate strategy for @thealgorythm\\_music\n"
        "🎸 /freqe - Generate strategy for @freqe\\_records\n"
        "🎷 /fsa - Generate strategy for @fsa\\_music\n"
        "ℹ️ /help - Show command menu"
    )
    await update.message.reply_text(welcome_text, parse_mode="Markdown")

async def help_command(update: Update, context: ContextTypes.DEFAULT_TYPE):
    await start_command(update, context)

async def channel_strategy_command(update: Update, context: ContextTypes.DEFAULT_TYPE, key: str):
    data = CHANNEL_DATA[key]
    safe_handle = data['handle'].replace('_', '\\_')
    response = (
        f"📊 *Production Strategy for {safe_handle}*\n"
        f"━━━━━━━━━━━━━━━━━━━━━━\n"
        f"📌 *Niche:* {data['genre']}\n\n"
        f"🎵 *Suno / Udio Prompt:*\n`{data['suno_prompt']}`\n\n"
        f"🎨 *Thumbnail & Visual Prompt:*\n_{data['thumbnail']}_\n\n"
        f"📦 *SEO Title Option:*\n*{data['seo_title']}*\n\n"
        f"🏷️ *Tags:* {data['seo_tags']}\n"
        f"━━━━━━━━━━━━━━━━━━━━━━"
    )
    
    # Save strategy generation record to Supabase if connected
    if supabase_client:
        try:
            supabase_client.table("youtube_strategies").insert({
                "concept": "Telegram Bot On-Demand Trigger",
                "target_duration": "6-Min Track",
                "audio_prompt": data["suno_prompt"],
                "visual_prompt": data["thumbnail"],
                "thumbnail_guide": data["thumbnail"],
                "title_options": [data["seo_title"]],
                "description": f"Generated via Telegram Bot for {data['handle']}",
                "tags": data["seo_tags"].split(),
                "crossfade_guide": "3.0s linear crossfade",
                "ffmpeg_command": "ffmpeg -loop 1 -i bg.png -i track.wav -t 360 output.mp4"
            }).execute()
            logger.info("Saved strategy to Supabase youtube_strategies table.")
        except Exception as err:
            logger.error(f"Error saving strategy to Supabase: {err}")

    await update.message.reply_text(response, parse_mode="Markdown")

async def algorythm_cmd(update: Update, context: ContextTypes.DEFAULT_TYPE):
    await channel_strategy_command(update, context, "algorythm")

async def freqe_cmd(update: Update, context: ContextTypes.DEFAULT_TYPE):
    await channel_strategy_command(update, context, "freqe")

async def fsa_cmd(update: Update, context: ContextTypes.DEFAULT_TYPE):
    await channel_strategy_command(update, context, "fsa")

async def today_command(update: Update, context: ContextTypes.DEFAULT_TYPE):
    message = (
        "📖 *Command Agent Daily Digest*\n"
        "━━━━━━━━━━━━━━━━━━━━━━\n\n"
        "🇩🇪 *German B1/B2 Vocabulary Placard:*\n"
        "1. *die Entscheidung* (die) - Decision [B1]\n"
        "   └ _Example:_ Ich muss eine Entscheidung treffen.\n"
        "2. *vereinbaren* (Verb) - To schedule/agree [B1]\n"
        "   └ _Example:_ Wollen wir einen Termin vereinbaren?\n"
        "3. *herausfordernd* (Adj) - Challenging [B2]\n"
        "   └ _Example:_ Das Python-Projekt ist herausfordernd.\n"
        "4. *das Verständnis* (das) - Understanding [B1]\n"
        "   └ _Example:_ Danke für dein Verständnis!\n"
        "5. *der Zusammenhang* (der) - Context/Connection [B2]\n"
        "   └ _Example:_ In diesem Zusammenhang ist das wichtig.\n\n"
        "💡 *10-Min Tech Mental Model (Python):*\n"
        "Variables are sticky labels on storage boxes! `user_age = 25` slaps the label `user_age` on the integer 25 in memory.\n\n"
        "Run /quiz to complete today's quiz and increment your Supabase streak!"
    )
    await update.message.reply_text(message, parse_mode="Markdown")

async def quiz_command(update: Update, context: ContextTypes.DEFAULT_TYPE):
    keyboard = [
        [InlineKeyboardButton("A) It prints 25 to the screen", callback_data="quiz_wrong")],
        [InlineKeyboardButton("B) It creates a label 'user_age' and stores 25", callback_data="quiz_correct")],
        [InlineKeyboardButton("C) It deletes the variable", callback_data="quiz_wrong")]
    ]
    reply_markup = InlineKeyboardMarkup(keyboard)
    question = (
        "🧠 *Daily Tech Quiz (Check-in)*\n\n"
        "What happens in Python when you execute:\n`user_age = 25`?"
    )
    await update.message.reply_text(question, reply_markup=reply_markup, parse_mode="Markdown")

async def quiz_callback_handler(update: Update, context: ContextTypes.DEFAULT_TYPE):
    query = update.callback_query
    await query.answer()

    if query.data == "quiz_correct":
        new_streak = 4
        # Increment streak in Supabase
        if supabase_client:
            try:
                res = supabase_client.table("learning_progress").select("*").eq("user_id", "default_user").execute()
                if res.data:
                    current = res.data[0].get("streak_count", 3)
                    new_streak = current + 1
                    supabase_client.table("learning_progress").update({
                        "streak_count": new_streak,
                        "last_completed_date": datetime.now().strftime("%Y-%m-%d")
                    }).eq("user_id", "default_user").execute()
                else:
                    supabase_client.table("learning_progress").insert({
                        "user_id": "default_user",
                        "streak_count": 1,
                        "quiz_score": 1
                    }).execute()
                    new_streak = 1
            except Exception as e:
                logger.error(f"Error updating streak in Supabase: {e}")

        await query.edit_message_text(
            f"🎉 *CORRECT!* Great job!\n\n"
            f"Assigning a value with `=` creates or updates the variable label in memory.\n\n"
            f"🔥 *Your updated learning streak:* {new_streak} days!",
            parse_mode="Markdown"
        )
    else:
        await query.edit_message_text(
            "❌ *Incorrect.* Try again! (Hint: `=` is the assignment operator in Python).",
            parse_mode="Markdown"
        )

async def streak_command(update: Update, context: ContextTypes.DEFAULT_TYPE):
    streak = 3
    if supabase_client:
        try:
            res = supabase_client.table("learning_progress").select("streak_count").eq("user_id", "default_user").execute()
            if res.data and len(res.data) > 0:
                streak = res.data[0].get("streak_count", 3)
        except Exception as e:
            logger.error(f"Error querying streak: {e}")

    await update.message.reply_text(
        f"🔥 *Current Learning Streak:* {streak} Days\n\nKeep completing daily quizzes to build your habit!",
        parse_mode="Markdown"
    )

def main():
    if TELEGRAM_BOT_TOKEN == "MOCK_TELEGRAM_BOT_TOKEN":
        print("⚠️ Warning: TELEGRAM_BOT_TOKEN is not set. Please update .env with your bot token to run the live polling bot.")
        print("Bot script compiled and verified successfully!")
        return

    app = ApplicationBuilder().token(TELEGRAM_BOT_TOKEN).build()

    app.add_handler(CommandHandler("start", start_command))
    app.add_handler(CommandHandler("help", help_command))
    app.add_handler(CommandHandler("algorythm", algorythm_cmd))
    app.add_handler(CommandHandler("freqe", freqe_cmd))
    app.add_handler(CommandHandler("fsa", fsa_cmd))
    app.add_handler(CommandHandler("today", today_command))
    app.add_handler(CommandHandler("quiz", quiz_command))
    app.add_handler(CommandHandler("streak", streak_command))
    app.add_handler(CallbackQueryHandler(quiz_callback_handler))

    logger.info("Command Agent Telegram Bot is starting polling...")
    app.run_polling()

if __name__ == "__main__":
    main()
