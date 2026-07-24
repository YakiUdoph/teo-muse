export interface ChannelProfile {
  id: string;
  handle: string;
  name: string;
  niche: string;
  genreTags: string[];
  sunoStyleTags: string;
  visualStyle: string;
  bpm: number;
}

export const DEFAULT_CHANNELS: ChannelProfile[] = [
  {
    id: 'algorythm',
    handle: '@thealgorythm_music',
    name: 'The Algorythm Music',
    niche: 'Gentle Healing & Nostalgic Memory Love (Cinematic Lo-Fi / Chill, felt piano, vinyl crackle, 70 BPM)',
    genreTags: ['Lo-Fi', 'Cinematic Chill', 'Felt Piano', 'Nostalgic', 'Vinyl Crackle'],
    sunoStyleTags: 'cinematic lofi, felt piano solo, tape hiss, vinyl crackle, warm ambient pads, gentle nostalgia, 70 bpm, intimate melancholic melody',
    visualStyle: 'cinematic retro anime aesthetic, warm golden hour lighting, rainy window, cozy bedroom studio, nostalgic aesthetic, soft bokeh',
    bpm: 70
  },
  {
    id: 'freqe',
    handle: '@freqe_records',
    name: 'FREQE Records',
    niche: 'Passionate & Modern Love (Emotional Ballads & Dedications, R&B Pop, acoustic guitar, string orchestra, 75 BPM)',
    genreTags: ['R&B Pop', 'Emotional Ballad', 'Acoustic Guitar', 'String Orchestra', 'Modern Love'],
    sunoStyleTags: 'emotional r&b pop ballad, acoustic guitar arpeggio, lush string orchestra, passionate vocal chops, 75 bpm, modern polished production',
    visualStyle: 'ultra modern minimal studio portrait, moody neon purple and magenta ambient glow, glass reflections, luxury high fashion aesthetic',
    bpm: 75
  },
  {
    id: 'fsa',
    handle: '@fsa_music',
    name: 'FSA Music',
    niche: 'Reggae-Jazz Fusion, Music for Smokers, Smooth Chill Grooves (Tenor sax, offbeat skank, deep walking bass, 82 BPM)',
    genreTags: ['Reggae-Jazz', 'Dub Chill', 'Tenor Sax', 'Walking Bass', 'Smoke Session'],
    sunoStyleTags: 'reggae jazz fusion, smooth tenor saxophone solo, offbeat guitar skank, deep warm walking bassline, subtle dub delay, 82 bpm, chill room vibration',
    visualStyle: 'smoky jazz club interior, neon emerald green & amber rim light, vintage sax on velvet couch, analog film grain, 70s lounge aesthetic',
    bpm: 82
  }
];

export type DurationType = '30s Short' | '6-Min Track' | '30-Min Mix' | '1-Hour Stream';

export interface YoutubeStrategyOutput {
  channel: ChannelProfile;
  concept: string;
  targetDuration: DurationType;
  audioPrompt: {
    sunoUdioPrompt: string;
    bpm: number;
    genreTags: string;
    instrumentRules: string;
    structure: string;
    audioParameters: string;
  };
  visualEngine: {
    midjourneyPrompt: string;
    focalPoint: string;
    lightingStyle: string;
    textOverlayHook: string;
    thumbnailGuide: string;
  };
  seoSuite: {
    titleOptions: string[];
    description: string;
    tags: string[];
  };
  productionBlueprint: {
    sequenceTiming: string;
    crossfadePlacement: string;
    visualLoopPrompt: string;
    ffmpegCommand: string;
  };
}

export function generateYoutubeStrategy(
  handle: string,
  concept: string,
  targetDuration: DurationType
): YoutubeStrategyOutput {
  const channel = DEFAULT_CHANNELS.find((c) => c.handle === handle) || DEFAULT_CHANNELS[0];
  const cleanConcept = concept.trim() || 'Late Night Midnight Memories';

  // 1. Audio Prompt
  const sunoUdioPrompt = `[Style: ${channel.sunoStyleTags}] [Mood: ${cleanConcept}] [Tempo: ${channel.bpm} BPM] [Key: Minor]`;
  const instrumentRules =
    channel.handle === '@thealgorythm_music'
      ? 'Felt upright piano keybed noise, subtle analog warmth, muted kick drum, vintage vinyl crackle at -18dB.'
      : channel.handle === '@freqe_records'
      ? 'Clean acoustic guitar arpeggios, wide stereo string section, modern punchy sub-bass, sidechained vocal textures.'
      : 'Tenor saxophone lead with tape delay, rhythmic reggae offbeat guitar skank, round subby walking bassline.';

  const structure =
    targetDuration === '30s Short'
      ? '[0:00-0:05 Hook intro] -> [0:05-0:22 Main Motif Chorus] -> [0:22-0:30 Smooth Outro Tail]'
      : targetDuration === '6-Min Track'
      ? '[Intro 0:00-0:30] -> [A Theme 0:30-2:00] -> [B Section 2:00-3:30] -> [Solo/Climax 3:30-4:45] -> [Outro Fade 4:45-6:00]'
      : targetDuration === '30-Min Mix'
      ? 'Seamless 5-track loop cycle with 3-second crossfades at 06:00, 12:00, 18:00, 24:00 mark.'
      : 'Continuous 10-track continuous loop stream with subtle atmospheric variation transitions every 6 minutes.';

  const audioParameters = `Samplerate: 48kHz | Bitrate: 320kbps | Target LUFS: -14.0 LUFS | Dynamic Range: High | Master Limiter Ceiling: -0.3dB`;

  // 2. Visual & Thumbnail Engine
  const midjourneyPrompt = `/imagine prompt: ${channel.visualStyle}, thematic concept: ${cleanConcept}, 8k resolution, photorealistic cinematic lighting, raytracing, --ar ${
    targetDuration === '30s Short' ? '9:16' : '16:9'
  } --v 6.0 --style raw`;

  const focalPoint =
    channel.handle === '@thealgorythm_music'
      ? 'Cozy retro lamp illuminating a notebook next to a steaming mug by a rainy window'
      : channel.handle === '@freqe_records'
      ? 'High-contrast silhouette holding vintage microphone under violet neon spotlight'
      : 'Golden tenor saxophone resting on a leather armchair surrounded by soft warm smoke haze';

  const lightingStyle =
    channel.handle === '@thealgorythm_music'
      ? 'Warm amber table glow mixed with cool rainy window reflections'
      : channel.handle === '@freqe_records'
      ? 'Neon magenta and violet dual-tone side lighting with specular glass reflections'
      : 'Atmospheric emerald green backlight with golden rim lighting and dust particles';

  const textOverlayHook =
    targetDuration === '30s Short'
      ? 'PLAY THIS WHEN YOU MISS THEM...'
      : 'FOR WHEN YOU CAN\'T SLEEP 🌙';

  const thumbnailGuide = `Focal Point: ${focalPoint}\nLighting: ${lightingStyle}\nColor Palette: High-Contrast Complementary Tones\nText Overlay: "${textOverlayHook}" in bold sans-serif with 35% drop shadow.`;

  // 3. Packaging & SEO Suite
  const titleOptions = [
    `${cleanConcept} 🎧 ${channel.name} (${targetDuration})`,
    `if you feel lonely tonight... ~ ${cleanConcept} [${channel.genreTags[0]}]`,
    `${cleanConcept} • Music to Relax, Heals & Dream (${channel.bpm} BPM)`
  ];

  const timestampPlaceholder =
    targetDuration === '30s Short'
      ? '0:00 - Hook\n0:15 - Main Vibe'
      : '00:00 Track 1 - Gentle Dawn\n06:00 Track 2 - Soft Reflections\n12:00 Track 3 - Midnight Haze\n18:00 Track 4 - Warm Embrace\n24:00 Track 5 - Silent Stars';

  const description = `✨ Welcome to ${channel.name}.
Immersion in "${cleanConcept}" designed for maximum relaxation, deep focus, and healing.

🎵 Track Info & Mood Keywords:
- Niche: ${channel.niche}
- BPM: ${channel.bpm}
- Key Moods: Nostalgic, Melancholic, Deep Focus, Heartfelt

🕒 Timestamps:
${timestampPlaceholder}

🔔 Subscribe to ${channel.handle} for daily high-quality releases.
#${channel.genreTags[0].replace(/[^a-zA-Z0-9]/g, '')} #${channel.genreTags[1].replace(/[^a-zA-Z0-9]/g, '')} #MusicToStudy #ChillVibes`;

  const tags = [
    channel.handle,
    channel.name,
    cleanConcept,
    channel.genreTags[0],
    channel.genreTags[1],
    'lofi chill',
    'relaxing music',
    'study music',
    'sleep music',
    'chill background music',
    'instrumental',
    'focus beats',
    `${channel.bpm} bpm`,
    'ambient vibe',
    'healing soundscape'
  ];

  // 4. Production & Crossfade Blueprint
  const durationSec =
    targetDuration === '30s Short' ? 30 : targetDuration === '6-Min Track' ? 360 : targetDuration === '30-Min Mix' ? 1800 : 3600;

  const sequenceTiming = `Target Total Length: ${targetDuration} (${durationSec} seconds). Audio loop length: ${channel.bpm} BPM synchronized audio loop.`;

  const crossfadePlacement = `Apply 3.0 second linear equal-power crossfade (afade=t=out:st=${durationSec - 3}:d=3 + afade=t=in:st=0:d=3) for seamless endless loop playback.`;

  const visualLoopPrompt = `Cinematic seamless 4k video loop: ${channel.visualStyle}, subtle atmospheric movement (soft falling rain, ambient smoke drift, flickering lamp flame).`;

  const ffmpegCommand =
    targetDuration === '30s Short'
      ? `ffmpeg -loop 1 -i background.png -i track.wav -c:v libx264 -tune stillimage -c:a aac -b:a 320k -pix_fmt yuv420p -vf "scale=1080:1920" -t 30 output_short.mp4`
      : `ffmpeg -loop 1 -i background.png -i track.wav -filter_complex "[1:a]afade=t=in:st=0:d=3,afade=t=out:st=${
          durationSec - 3
        }:d=3[a]" -map 0:v -map "[a]" -c:v libx264 -preset slow -crf 18 -c:a aac -b:a 320k -t ${durationSec} output_master.mp4`;

  return {
    channel,
    concept: cleanConcept,
    targetDuration,
    audioPrompt: {
      sunoUdioPrompt,
      bpm: channel.bpm,
      genreTags: channel.genreTags.join(', '),
      instrumentRules,
      structure,
      audioParameters
    },
    visualEngine: {
      midjourneyPrompt,
      focalPoint,
      lightingStyle,
      textOverlayHook,
      thumbnailGuide
    },
    seoSuite: {
      titleOptions,
      description,
      tags
    },
    productionBlueprint: {
      sequenceTiming,
      crossfadePlacement,
      visualLoopPrompt,
      ffmpegCommand
    }
  };
}
