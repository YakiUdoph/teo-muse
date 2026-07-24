-- ===================================================
-- COMMAND AGENT - SUPABASE DATABASE INITIALIZATION SCRIPT
-- ===================================================

-- 1. CHANNEL PROFILES
CREATE TABLE IF NOT EXISTS public.channel_profiles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    handle TEXT UNIQUE NOT NULL,
    name TEXT NOT NULL,
    niche TEXT NOT NULL,
    genre_tags TEXT[] NOT NULL,
    suno_style_tags TEXT NOT NULL,
    visual_style TEXT NOT NULL,
    bpm INTEGER NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. YOUTUBE STRATEGIES
CREATE TABLE IF NOT EXISTS public.youtube_strategies (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    channel_id UUID REFERENCES public.channel_profiles(id) ON DELETE CASCADE,
    concept TEXT NOT NULL,
    target_duration TEXT NOT NULL,
    audio_prompt TEXT NOT NULL,
    visual_prompt TEXT NOT NULL,
    thumbnail_guide TEXT NOT NULL,
    title_options JSONB NOT NULL,
    description TEXT NOT NULL,
    tags TEXT[] NOT NULL,
    crossfade_guide TEXT NOT NULL,
    ffmpeg_command TEXT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. LEARNING PROGRESS
CREATE TABLE IF NOT EXISTS public.learning_progress (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id TEXT DEFAULT 'default_user',
    streak_count INTEGER DEFAULT 1,
    mental_model_completed BOOLEAN DEFAULT false,
    challenge_completed BOOLEAN DEFAULT false,
    quiz_score INTEGER DEFAULT 0,
    german_words_reviewed INTEGER DEFAULT 0,
    last_completed_date DATE DEFAULT CURRENT_DATE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. HACKATHON PITCHES
CREATE TABLE IF NOT EXISTS public.hackathon_pitches (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    theme_bounty TEXT NOT NULL,
    project_ideas JSONB NOT NULL,
    pitch_script JSONB NOT NULL,
    team_tasks JSONB NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. X POSTS
CREATE TABLE IF NOT EXISTS public.x_posts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    original_topic TEXT NOT NULL,
    formatted_post TEXT NOT NULL,
    char_count INTEGER NOT NULL,
    is_algorithm_compliant BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- RLS & PUBLIC ACCESS POLICIES FOR DEMO SIMPLICITY
ALTER TABLE public.channel_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.youtube_strategies ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.learning_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.hackathon_pitches ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.x_posts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public select on channel_profiles" ON public.channel_profiles FOR SELECT USING (true);
CREATE POLICY "Allow public insert on channel_profiles" ON public.channel_profiles FOR INSERT WITH CHECK (true);

CREATE POLICY "Allow public select on youtube_strategies" ON public.youtube_strategies FOR SELECT USING (true);
CREATE POLICY "Allow public insert on youtube_strategies" ON public.youtube_strategies FOR INSERT WITH CHECK (true);

CREATE POLICY "Allow public select on learning_progress" ON public.learning_progress FOR SELECT USING (true);
CREATE POLICY "Allow public insert on learning_progress" ON public.learning_progress FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public update on learning_progress" ON public.learning_progress FOR UPDATE USING (true);

CREATE POLICY "Allow public select on hackathon_pitches" ON public.hackathon_pitches FOR SELECT USING (true);
CREATE POLICY "Allow public insert on hackathon_pitches" ON public.hackathon_pitches FOR INSERT WITH CHECK (true);

CREATE POLICY "Allow public select on x_posts" ON public.x_posts FOR SELECT USING (true);
CREATE POLICY "Allow public insert on x_posts" ON public.x_posts FOR INSERT WITH CHECK (true);

-- PRE-POPULATE 3 DEFAULT CHANNEL PROFILES
INSERT INTO public.channel_profiles (handle, name, niche, genre_tags, suno_style_tags, visual_style, bpm)
VALUES 
(
    '@thealgorythm_music',
    'The Algorythm Music',
    'Gentle Healing & Nostalgic Memory Love (Cinematic Lo-Fi / Chill, felt piano, vinyl crackle, 70 BPM)',
    ARRAY['Lo-Fi', 'Cinematic Chill', 'Felt Piano', 'Nostalgic', 'Vinyl Crackle'],
    'cinematic lofi, felt piano solo, tape hiss, vinyl crackle, warm ambient pads, gentle nostalgia, 70 bpm, intimate melancholic melody',
    'cinematic retro anime aesthetic, warm golden hour lighting, rainy window, cozy bedroom studio, nostalgic aesthetic, soft bokeh',
    70
),
(
    '@freqe_records',
    'FREQE Records',
    'Passionate & Modern Love (Emotional Ballads & Dedications, R&B Pop, acoustic guitar, string orchestra, 75 BPM)',
    ARRAY['R&B Pop', 'Emotional Ballad', 'Acoustic Guitar', 'String Orchestra', 'Modern Love'],
    'emotional r&b pop ballad, acoustic guitar arpeggio, lush string orchestra, passionate vocal chops, 75 bpm, modern polished production',
    'ultra modern minimal studio portrait, moody neon purple and magenta ambient glow, glass reflections, luxury high fashion aesthetic',
    75
),
(
    '@fsa_music',
    'FSA Music',
    'Reggae-Jazz Fusion, Music for Smokers, Smooth Chill Grooves (Tenor sax, offbeat skank, deep walking bass, 82 BPM)',
    ARRAY['Reggae-Jazz', 'Dub Chill', 'Tenor Sax', 'Walking Bass', 'Smoke Session'],
    'reggae jazz fusion, smooth tenor saxophone solo, offbeat guitar skank, deep warm walking bassline, subtle dub delay, 82 bpm, chill room vibration',
    'smoky jazz club interior, neon emerald green & amber rim light, vintage sax on velvet couch, analog film grain, 70s lounge aesthetic',
    82
)
ON CONFLICT (handle) DO UPDATE SET 
    name = EXCLUDED.name,
    niche = EXCLUDED.niche,
    genre_tags = EXCLUDED.genre_tags,
    suno_style_tags = EXCLUDED.suno_style_tags,
    visual_style = EXCLUDED.visual_style,
    bpm = EXCLUDED.bpm;

-- PRE-POPULATE INITIAL LEARNING PROGRESS RECORD
INSERT INTO public.learning_progress (user_id, streak_count, mental_model_completed, challenge_completed, quiz_score, german_words_reviewed)
VALUES ('default_user', 3, true, true, 3, 15)
ON CONFLICT DO NOTHING;
