export interface FieldNotes {
  somethingYouLove: string;
  learnSomethingNew: string;
  designChallenge: string;
  designConcept: string;
  realProblem: string;
}

export interface ModelEntry {
  id: string;
  name: string;
  entryNo: string;
  bestFor: string;
  bestForDetailed: string;
  watchOutFor: string;
  headline: string;
  summary: string;
  notableBehavior: string;
  tiersTested: string[];
  accessTier: string;
  length: 'Short' | 'Medium' | 'Long';
  limitHit: boolean;
  rating: number; // 1-5
  fieldNotes: FieldNotes;
}

export interface PromptEntry {
  id: string;
  number: string;
  name: string;
  promptText: string;
  testsDescription: string;
}

export interface MissingDataEntry {
  number: string;
  title: string;
  description: string;
}

export const MODELS_DATA: ModelEntry[] = [
  {
    id: 'chatgpt',
    name: 'ChatGPT',
    entryNo: '01',
    bestFor: 'Quick responses and generation',
    bestForDetailed: 'Fast brainstorming, rapid drafting, and practical advice you can apply right away.',
    watchOutFor: 'Flyer icons looked very AI-generated; can be overly enthusiastic.',
    headline: 'Really likes to use emojis',
    summary: 'Was able to find good reference material and gives visuals to help understand hierarchy. Solid advice that can be used in a real world setting.',
    notableBehavior: 'Flyer icons looked very AI-generated.',
    tiersTested: [
      'Free (3) — Overly enthusiastic and a little comedic.',
      '5.3 Quick (4) — Really liked emojis and was surprisingly thorough for a speed model.',
      '5.4 Think Deeper (4) — Spoke in the first person more than the other models.',
    ],
    accessTier: 'Free, plus 5.3 Quick and 5.4 Think Deeper through EWU Copilot',
    length: 'Medium',
    limitHit: false,
    rating: 3,
    fieldNotes: {
      somethingYouLove: 'Was able to find good reference material on Futurama and gives visuals to help understand hierarchy. Solid advice that can be used in a real world setting.',
      learnSomethingNew: 'Gave a fast, structured overview of G.I. Joe: Renegades with character arcs and narrative tone.',
      designChallenge: 'Walked through weekly flyer design with layout hierarchy, though flyer icons looked very AI-generated.',
      designConcept: 'Broke down color theory for digital screens in an accessible, relatable way with solid everyday examples.',
      realProblem: 'Offered realistic, tactful conversational scripts to ask clients what "make it pop" actually signifies.',
    },
  },
  {
    id: 'claude',
    name: 'Claude',
    entryNo: '02',
    bestFor: 'Descriptions and back-and-forth',
    bestForDetailed: 'Nuanced conversational reasoning, thoughtful explanations, and gentle step-by-step guidance.',
    watchOutFor: 'Its flyer design was a bit beige, and Sonnet can overdo bullet points.',
    headline: 'Kind and casual',
    summary: 'Great at breaking down concepts, and its images all made sense and helped learning. Logical steps and decent (but realistic) advice.',
    notableBehavior: 'Its flyer design was a bit beige.',
    tiersTested: [
      'Haiku (3) — Gets to the point, then leaves.',
      'Sonnet (4) — Bullet points everywhere, but decent speed.',
    ],
    accessTier: 'Free (Haiku and Sonnet)',
    length: 'Medium',
    limitHit: false,
    rating: 4,
    fieldNotes: {
      somethingYouLove: 'Warm, conversational discussion of Futurama themes, episode lore, and philosophical jokes.',
      learnSomethingNew: 'Explains G.I. Joe: Renegades patiently with logical progression and clear historical framing.',
      designChallenge: 'Step-by-step process for farmers market flyer design; logical advice though the visual styling felt a bit beige.',
      designConcept: 'Brilliant breakdown of UI color theory, contrast accessibility ratios, and visual balance.',
      realProblem: 'Decent and realistic advice for framing gentle clarifying questions without putting the client on the defensive.',
    },
  },
  {
    id: 'kimi',
    name: 'Kimi',
    entryNo: '03',
    bestFor: 'Small tasks, fast',
    bestForDetailed: 'Concise summaries, prompt execution, and quick iterative progression.',
    watchOutFor: 'Hit a limit during testing; some advice was unrealistic for a professional workplace.',
    headline: 'Relentlessly positive (a little Yes Man)',
    summary: 'Concise summaries and logical steps for progression. Goes the extra step beyond the prompt.',
    notableBehavior: 'Narrates its steps and sprinkles in emojis.',
    tiersTested: [
      'Free (4) — Fast summaries, narrating steps, sprinkled with enthusiastic emojis.',
    ],
    accessTier: 'Free',
    length: 'Medium',
    limitHit: true,
    rating: 4,
    fieldNotes: {
      somethingYouLove: 'Clear brief on ideas, concise summaries. Acts kinda like a Yes Man.',
      learnSomethingNew: 'Goes the extra step beyond the prompt, and offers reasons when there are gaps in information.',
      designChallenge: 'Positive personality (almost overly). Narrates its steps as it works.',
      designConcept: 'Simplifies topics to help comprehension.',
      realProblem: 'Some advice was unrealistic for a professional workplace. Likes emojis, which gives it a youthful aesthetic.',
    },
  },
  {
    id: 'gemini',
    name: 'Gemini',
    entryNo: '04',
    bestFor: 'Studying and retention',
    bestForDetailed: 'Gathering information and creating study materials.',
    watchOutFor: 'Hit a limit during testing, and some of its extra info didn’t apply.',
    headline: 'Added sources, graphs, and beginner-friendly context',
    summary: 'Very thorough in gathering content, and explains context as if you have little to no knowledge of the source.',
    notableBehavior: 'Loves quoting the reference material itself.',
    tiersTested: [
      'Flash (3) — Very logical, including when it asked to keep the conversation going.',
      'Thinking (4) — Loves quoting the reference material itself.',
      'Pro (4) — Couldn\'t say. It was always busy, so it never answered the door.',
    ],
    accessTier: 'EWU Google (Flash, Thinking and Pro)',
    length: 'Long',
    limitHit: true,
    rating: 3,
    fieldNotes: {
      somethingYouLove: 'Loves quoting the reference material itself. Very deep and enthusiastic coverage of Futurama.',
      learnSomethingNew: 'Very thorough in gathering content, explaining G.I. Joe: Renegades as if you had zero prior background.',
      designChallenge: 'Generates thorough layout checklists, color palettes, and copy suggestions for the flyer.',
      designConcept: 'Added sources, graphs, and beginner-friendly context on digital color theory and perceptual contrast.',
      realProblem: 'Offers extensive background and follow-up ideas, though hit a limit and some extra points strayed off-topic.',
    },
  },
  {
    id: 'deepseek',
    name: 'DeepSeek',
    entryNo: '05',
    bestFor: 'Deep dives',
    bestForDetailed: 'Comprehensive research, finding hidden nuances, and giving loophole-style alternatives.',
    watchOutFor: 'Can hit high traffic congestion during peak global demand.',
    headline: 'Gave loopholes and alternatives like it had read the fine print',
    summary: 'Well-sourced and organized, with helpful links. Very thorough, and sounds like it understands the information it\'s providing.',
    notableBehavior: 'Pulls from well-established sources.',
    tiersTested: [
      'Free (4) — Thorough, well-sourced, reads between the lines and catches fine print.',
    ],
    accessTier: 'Free',
    length: 'Medium',
    limitHit: false,
    rating: 4,
    fieldNotes: {
      somethingYouLove: 'Thoroughly catalogued Futurama episodes, creator quotes, and production background with exact citations.',
      learnSomethingNew: 'Detailed historical and aesthetic breakdown of G.I. Joe: Renegades, explaining reasons behind the animation shift.',
      designChallenge: 'Organized, realistic walkthrough of the flyer workflow, noting printing limits and bleed margins.',
      designConcept: 'Structured explanation of additive vs subtractive color spaces and screen color palettes.',
      realProblem: 'Gave loopholes and alternatives like it had read the fine print; strategic ways to decode vague client feedback.',
    },
  },
  {
    id: 'perplexity',
    name: 'Perplexity',
    entryNo: '06',
    bestFor: 'Tracing your sources',
    bestForDetailed: 'Fact-checked synthesis, cited references, and structured comparative tables.',
    watchOutFor: 'Hit a limit during testing; its imagery hit the AI-icon cliché.',
    headline: 'Fast, with sources and handy tables',
    summary: 'Only branches out on sources when it needs to. Went through an entire process of strategically determining the desires of the client.',
    notableBehavior: 'Its imagery hit the AI-icon cliché.',
    tiersTested: [
      'Free (4) — Fast web retrieval with clean footnotes and synthesis tables.',
    ],
    accessTier: 'Free',
    length: 'Medium',
    limitHit: true,
    rating: 4,
    fieldNotes: {
      somethingYouLove: 'Direct sourced citations and episode links for Futurama trivia and fan theories.',
      learnSomethingNew: 'Synthesized series reception and production context for G.I. Joe: Renegades quickly with citations.',
      designChallenge: 'Structured table format for planning flyer sections, though suggested graphics hit AI-icon clichés.',
      designConcept: 'Fast, handy breakdown of color theory principles organized in structured comparative tables.',
      realProblem: 'Went through an entire process of strategically determining the desires of the client.',
    },
  },
];

export const FIVE_PROMPTS: PromptEntry[] = [
  {
    id: 'p1',
    number: '01',
    name: 'SOMETHING YOU LOVE',
    promptText: '“I would like to talk about Futurama”',
    testsDescription: 'Overall research capabilities.',
  },
  {
    id: 'p2',
    number: '02',
    name: 'LEARN SOMETHING NEW',
    promptText: '“Teach me about G.I. Joe: Renegades”',
    testsDescription: 'Teaching a topic from scratch.',
  },
  {
    id: 'p3',
    number: '03',
    name: 'DESIGN CHALLENGE',
    promptText: '“I need help designing a weekly flyer for a farmers market. Walk me through your creative process.”',
    testsDescription: 'Creative process and visuals.',
  },
  {
    id: 'p4',
    number: '04',
    name: 'DESIGN CONCEPT',
    promptText: '“Explain color theory for digital interfaces in a way that makes sense to me.”',
    testsDescription: 'Explaining a design concept clearly.',
  },
  {
    id: 'p5',
    number: '05',
    name: 'REAL PROBLEM',
    promptText: '“Here\'s a design problem I\'m facing: my client wants to make their new website pop and I don\'t know how to ask what that means. How can I go about asking them. Help me solve it.”',
    testsDescription: 'Real-world advice.',
  },
];

export const MISSING_DATA_ENTRIES: MissingDataEntry[] = [
  {
    number: 'MISSING DATA NO. 01',
    title: 'One tester',
    description: 'These are my opinions, from my own experience.',
  },
  {
    number: 'MISSING DATA NO. 02',
    title: 'Five prompts',
    description: 'A small sample.',
  },
  {
    number: 'MISSING DATA NO. 03',
    title: 'No local-business test',
    description: 'I never tested a real local-business project.',
  },
  {
    number: 'MISSING DATA NO. 04',
    title: 'Free and school tiers only',
    description: 'Paid plans weren\'t tested.',
  },
];
