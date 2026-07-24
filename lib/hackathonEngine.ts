export interface ProjectIdea {
  title: string;
  tagline: string;
  targetBounty: string;
  uniqueAngle: string;
  techStack: string[];
}

export interface PitchTimeBlock {
  timeframe: string;
  sectionTitle: string;
  scriptContent: string;
  deliveryTip: string;
}

export interface TeamTask {
  role: string;
  assigneePlaceholder: string;
  tasks: string[];
}

export interface HackathonStrategyOutput {
  themeInput: string;
  generatedAt: string;
  projectIdeas: ProjectIdea[];
  pitchScript: PitchTimeBlock[];
  teamChecklist: TeamTask[];
}

export function generateHackathonStrategy(themeOrBounties: string): HackathonStrategyOutput {
  const cleanTheme = themeOrBounties.trim() || 'Autonomous AI Agents & Real-Time Data Streams';

  const projectIdeas: ProjectIdea[] = [
    {
      title: 'SentinelAgent AI',
      tagline: 'Autonomous continuous auditing agent that catches smart contract & API exploits before deployment.',
      targetBounty: `${cleanTheme} - Best AI Agent Innovation`,
      uniqueAngle: 'Combines dynamic static analysis with local LLM verification in a 3-second GitHub Action pipeline.',
      techStack: ['Next.js', 'Python FastAPI', 'Supabase Vector', 'LangChain', 'Tailwind CSS']
    },
    {
      title: 'PulseStream Sync',
      tagline: 'Zero-latency collaborative dashboard for distributed agent teams with instant fallback state sync.',
      targetBounty: `${cleanTheme} - Best Infrastructure & Data Pipeline`,
      uniqueAngle: 'Edge-rendered state replication across WebSockets with local IndexedDB client caching.',
      techStack: ['Next.js 15 App Router', 'Supabase Realtime', 'TypeScript', 'Lucide Icons']
    },
    {
      title: 'EchoPitch Studio',
      tagline: 'AI voice & slide generator that crafts 3-minute hackathon pitch videos directly from raw README files.',
      targetBounty: `${cleanTheme} - Best Consumer / Developer Tool`,
      uniqueAngle: 'Automated video rendering using FFmpeg + Web Audio API directly in the browser tab.',
      techStack: ['React', 'FFmpeg.wasm', 'Python Speech API', 'Tailwind CSS', 'PostgreSQL']
    }
  ];

  const pitchScript: PitchTimeBlock[] = [
    {
      timeframe: '0:00 - 0:30',
      sectionTitle: 'The Hook & Pain Point',
      scriptContent: `"Judges, over 80% of hackathon projects fail not because of bad code, but because judges can't test complex setups in 3 minutes. Developers spend 48 hours building, but only get 180 seconds to prove business viability. Introducing ${projectIdeas[0].title}: the instant agentic platform built specifically for ${cleanTheme}."`,
      deliveryTip: 'Speak with high confidence, make direct eye contact, and state the core metric clearly within the first 10 seconds.'
    },
    {
      timeframe: '0:30 - 1:45',
      sectionTitle: 'Live Product Demo',
      scriptContent: `"Let's look at the live app right now. As I type '${cleanTheme}', watch how SentinelAgent automatically spins up background task routines, connects to our shared Supabase database, and outputs structured production workflows in under 2 seconds. Everything you see is live production code running right now."`,
      deliveryTip: 'Show actual working features, click buttons live, and highlight interactive micro-animations!'
    },
    {
      timeframe: '1:45 - 2:20',
      sectionTitle: 'Technical Architecture & Stack',
      scriptContent: `"Under the hood, we architected a resilient hybrid engine. The web dashboard is powered by Next.js App Router and Tailwind CSS for instant reactivity. Data persists in a Supabase PostgreSQL backend with Row Level Security, while an async Python Telegram bot handles remote trigger commands."`,
      deliveryTip: 'Show an architectural diagram or highlight key database tables (`channel_profiles`, `learning_progress`).'
    },
    {
      timeframe: '2:20 - 3:00',
      sectionTitle: 'Bounty Impact & Future Roadmap',
      scriptContent: `"SentinelAgent directly fulfills the ${cleanTheme} sponsor requirements by establishing a scalable template for developers worldwide. Our next milestone is deploying 1-click cloud containers. Thank you, and we'd love to take your questions!"`,
      deliveryTip: 'Finish cleanly with 5 seconds to spare; never let the timer cut off your call to action.'
    }
  ];

  const teamChecklist: TeamTask[] = [
    {
      role: 'Member 1: Backend & Database Lead',
      assigneePlaceholder: '@backend_dev',
      tasks: [
        'Initialize Supabase tables (`schema.sql`) with proper RLS policies.',
        'Build REST API routes or server actions connecting Next.js to database.',
        'Implement Python background script integration (`scripts/bot.py`).'
      ]
    },
    {
      role: 'Member 2: Full-Stack Frontend Architect',
      assigneePlaceholder: '@frontend_dev',
      tasks: [
        'Build responsive dark-mode UI with Tailwind CSS & Lucide Icons.',
        'Implement 5 interactive dashboard tabs with state persistence.',
        'Polished micro-animations, glassmorphism cards, and loading skeletons.'
      ]
    },
    {
      role: 'Member 3: AI / Prompt & Logic Engineer',
      assigneePlaceholder: '@ai_engineer',
      tasks: [
        'Design structured prompt generators for audio, visual, and SEO content.',
        'Integrate rule-based validators (e.g. X post length & strict anti-slop rules).',
        'Verify zero-jargon newbie educational placards and quiz evaluation logic.'
      ]
    },
    {
      role: 'Member 4: Pitch Lead, Video & Design Specialist',
      assigneePlaceholder: '@pitch_lead',
      tasks: [
        'Write and rehearse the 3-minute timestamped pitch script.',
        'Record 60-second high-resolution demo video / GIF previews for Devpost.',
        'Create project logo, thumbnail artwork, and slide deck.'
      ]
    }
  ];

  return {
    themeInput: cleanTheme,
    generatedAt: new Date().toLocaleTimeString(),
    projectIdeas,
    pitchScript,
    teamChecklist
  };
}
