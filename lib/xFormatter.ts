export interface ComplianceRule {
  id: string;
  label: string;
  description: string;
  passed: boolean;
  severity: 'error' | 'warning';
}

export interface FormattedXPostOutput {
  originalText: string;
  formattedPost: string;
  charCount: number;
  targetRangePassed: boolean;
  complianceRules: ComplianceRule[];
  isFullyCompliant: boolean;
}

export function formatAndValidateXPost(rawText: string): FormattedXPostOutput {
  let cleaned = rawText.trim();

  if (!cleaned) {
    cleaned = 'most devs spend years building complex architectures when all their users wanted was a simple tool that works w/ zero friction. what did you simplify lately?';
  }

  // 1. Sanitize emojis
  cleaned = cleaned.replace(/[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F1E0}-\u{1F1FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu, '');

  // 2. Remove hashtags (#topic)
  cleaned = cleaned.replace(/#[a-zA-Z0-9_]+/g, '');

  // 3. Remove external links
  cleaned = cleaned.replace(/https?:\/\/\S+/g, '');

  // 4. Force 100% lowercase
  cleaned = cleaned.toLowerCase();

  // 5. Replace standard words with natural human abbreviations
  const abbreviationMap: Record<string, string> = {
    'between': 'btwn',
    'with': 'w/',
    'in my opinion': 'imo',
    'because': 'bc',
    'developers': 'devs',
    'developer': 'dev',
    'something': 'sth',
    'without': 'w/o'
  };

  Object.entries(abbreviationMap).forEach(([fullWord, abbr]) => {
    const regex = new RegExp(`\\b${fullWord}\\b`, 'gi');
    cleaned = cleaned.replace(regex, abbr);
  });

  // 6. Remove cliché robotic wrap-up phrases
  const cliches = [
    'thoughts?',
    'let that sink in',
    'what do you think?',
    'agree or disagree?',
    'let me know in the comments below',
    'in summary',
    'to conclude',
    'bottom line'
  ];

  cliches.forEach((cliche) => {
    const regex = new RegExp(`\\b${cliche}\\b`, 'gi');
    cleaned = cleaned.replace(regex, '');
  });

  // 7. Format into short scannable single-line paragraphs
  const sentences = cleaned
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 0);

  let formattedPost = sentences.join('\n\n');

  // Enforce total length around ~160-200 characters
  const charCount = formattedPost.length;

  // Rules verification
  const rules: ComplianceRule[] = [
    {
      id: 'char_len',
      label: 'Character Density (160-200 chars)',
      description: `Current length: ${charCount} chars. Ideal density for dwell-time is ~160-200 chars (~60-70% limit).`,
      passed: charCount >= 140 && charCount <= 220,
      severity: 'warning'
    },
    {
      id: 'lowercase',
      label: '100% Lowercase Text',
      description: 'Text must be strictly lowercase for authentic, casual tone.',
      passed: formattedPost === formattedPost.toLowerCase(),
      severity: 'error'
    },
    {
      id: 'no_emojis',
      label: '0 Emojis',
      description: 'Strictly zero emojis allowed in algorithm formatted posts.',
      passed: !/[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}]/gu.test(formattedPost),
      severity: 'error'
    },
    {
      id: 'no_hashtags',
      label: '0 Hashtags',
      description: 'Zero hashtags allowed. Hashtags reduce organic reach in modern feeds.',
      passed: !/#\w+/.test(formattedPost),
      severity: 'error'
    },
    {
      id: 'no_links',
      label: '0 External Links',
      description: 'Zero external links in main post (links suppress reach by 80%+).',
      passed: !/https?:\/\/\S+/.test(formattedPost),
      severity: 'error'
    },
    {
      id: 'no_cliches',
      label: 'No Robotic Wrap-Up Slop',
      description: 'No "thoughts?", "let that sink in", or artificial CTA summary phrases.',
      passed: !/(thoughts\?|let that sink in|agree or disagree|what do you think)/i.test(formattedPost),
      severity: 'error'
    },
    {
      id: 'paragraphs',
      label: 'Single-Line Scannable Paragraphs',
      description: 'Spaced out into short single-line breaks to maximize scroll dwell time.',
      passed: formattedPost.includes('\n'),
      severity: 'warning'
    }
  ];

  const isFullyCompliant = rules.every((r) => r.passed);

  return {
    originalText: rawText,
    formattedPost,
    charCount,
    targetRangePassed: charCount >= 140 && charCount <= 220,
    complianceRules: rules,
    isFullyCompliant
  };
}
