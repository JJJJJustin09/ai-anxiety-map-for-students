export type AnxietyType =
  | "update"
  | "job"
  | "skill"
  | "dependency"
  | "future";

export type ResultType = AnxietyType | "balanced";

export interface QuizQuestion {
  id: string;
  type: AnxietyType;
  prompt: string;
}

export interface CuratedResource {
  label: string;
  url: string;
  note: string;
}

export interface AnxietyProfile {
  title: string;
  oneLineSummary: string;
  emotionalValidation: string;
  coreThought: string;
  mainMessage: string;
  signs: string[];
  whyThisHappens: string;
  stopDoing: string[];
  startDoing: string[];
  immediateActions: string[];
  resources: CuratedResource[];
  sevenDayPlan: string[];
  cardAction: string;
}

export interface ResourceGroup {
  title: string;
  description: string;
  resources: CuratedResource[];
}

export const SITE_NAME = "AI Anxiety Map for Students";

export const DISCLAIMER_TEXT =
  "This is not a medical diagnosis. It is a self-reflection tool designed to help students better understand their AI-related concerns.";

export const SCALE_OPTIONS = [
  { value: 1, label: "Strongly disagree" },
  { value: 2, label: "Disagree" },
  { value: 3, label: "Neutral" },
  { value: 4, label: "Agree" },
  { value: 5, label: "Strongly agree" },
] as const;

export const TYPE_ORDER: AnxietyType[] = [
  "update",
  "job",
  "skill",
  "dependency",
  "future",
];

export const TYPE_LABELS: Record<AnxietyType, string> = {
  update: "AI Update Anxiety",
  job: "AI Job Replacement Anxiety",
  skill: "Skill Devaluation Anxiety",
  dependency: "AI Dependency Anxiety",
  future: "Future Direction Anxiety",
};

export const QUESTIONS: QuizQuestion[] = [
  {
    id: "update-1",
    type: "update",
    prompt: "I often feel that AI is developing too fast for me to keep up.",
  },
  {
    id: "update-2",
    type: "update",
    prompt:
      "When I learn one AI tool, I quickly see another one that seems more important.",
  },
  {
    id: "update-3",
    type: "update",
    prompt: "I do not know which AI skill is actually worth learning first.",
  },
  {
    id: "update-4",
    type: "update",
    prompt: "I often save AI tools or tutorials but rarely use them deeply.",
  },
  {
    id: "update-5",
    type: "update",
    prompt: "New AI model or agent releases make me feel behind.",
  },
  {
    id: "job-1",
    type: "job",
    prompt:
      "I worry that AI will make it harder for me to find a job in the future.",
  },
  {
    id: "job-2",
    type: "job",
    prompt: "I am afraid that the career I want may be replaced by AI.",
  },
  {
    id: "job-3",
    type: "job",
    prompt: "News about AI replacing workers makes me feel nervous.",
  },
  {
    id: "job-4",
    type: "job",
    prompt:
      "I am unsure whether what I am learning now will help me in the future job market.",
  },
  {
    id: "job-5",
    type: "job",
    prompt: "I worry that entry-level jobs may decrease because of AI.",
  },
  {
    id: "skill-1",
    type: "skill",
    prompt:
      "I worry that the skills I am learning may become less valuable because of AI.",
  },
  {
    id: "skill-2",
    type: "skill",
    prompt:
      "When AI can write or create something quickly, I question the value of learning it myself.",
  },
  {
    id: "skill-3",
    type: "skill",
    prompt:
      "I sometimes feel that my effort is less meaningful because AI can produce similar results.",
  },
  {
    id: "skill-4",
    type: "skill",
    prompt:
      "I worry that human creativity may become less special because of AI.",
  },
  {
    id: "skill-5",
    type: "skill",
    prompt: "I feel uncertain about which human skills will still matter in the future.",
  },
  {
    id: "dependency-1",
    type: "dependency",
    prompt: "I worry that I rely on AI too much when studying.",
  },
  {
    id: "dependency-2",
    type: "dependency",
    prompt:
      "I sometimes ask AI for help before trying to think through the problem myself.",
  },
  {
    id: "dependency-3",
    type: "dependency",
    prompt: "I feel less confident doing schoolwork without AI.",
  },
  {
    id: "dependency-4",
    type: "dependency",
    prompt: "I worry that AI may weaken my independent thinking.",
  },
  {
    id: "dependency-5",
    type: "dependency",
    prompt:
      "After using AI, I sometimes feel guilty or unsure whether I actually learned something.",
  },
  {
    id: "future-1",
    type: "future",
    prompt:
      "AI makes me feel more uncertain about what major or career path to choose.",
  },
  {
    id: "future-2",
    type: "future",
    prompt: "I worry that I may choose a field that becomes less useful in the future.",
  },
  {
    id: "future-3",
    type: "future",
    prompt:
      "I find it difficult to decide what skills to focus on because AI is changing many industries.",
  },
  {
    id: "future-4",
    type: "future",
    prompt: "I feel pressure to choose a future-proof path.",
  },
  {
    id: "future-5",
    type: "future",
    prompt:
      "I wish I had a clearer map of how different fields may change because of AI.",
  },
];

export const PROFILES: Record<ResultType, AnxietyProfile> = {
  update: {
    title: "AI Update Anxiety",
    oneLineSummary:
      "You are not afraid of AI itself. You are overwhelmed by the speed of change.",
    emotionalValidation:
      "This does not mean you are lazy or behind. It means you are receiving more AI information than your brain can organize.",
    coreThought:
      "AI is developing too fast. I just learned one tool, and now something new appears.",
    mainMessage:
      "You do not need to follow every AI update. You need a stable learning framework.",
    signs: [
      "You feel behind when new models, agents, or tools are released.",
      "You collect AI tools and tutorials but rarely master one workflow.",
      "You are unsure whether to focus on writing, coding, automation, or something else first.",
      "AI news and social feeds leave you mentally overloaded.",
      "You feel constant pressure to catch up.",
    ],
    whyThisHappens:
      "Your brain is trying to make decisions in a high-noise environment. Without a filter, every update feels urgent even when most updates are not relevant to your goals.",
    stopDoing: [
      "Stop collecting endless AI tools without a use case.",
      "Stop trying every new trend immediately.",
      "Stop comparing your progress to online creators who post constant updates.",
    ],
    startDoing: [
      "Focus on workflows, not tool names.",
      "Choose 2-3 core tools and use them repeatedly.",
      "Allow only one new tool experiment per week.",
    ],
    immediateActions: [
      "Pick one learning goal this week: research, writing, revision, presentation, or coding.",
      "Choose one tool that supports that goal.",
      "Use it to complete one real assignment before learning a new tool.",
    ],
    resources: [
      {
        label: "Futurepedia",
        url: "https://www.futurepedia.io",
        note: "Browse only after defining a specific problem to solve.",
      },
      {
        label: "FutureTools",
        url: "https://www.futuretools.io",
        note: "Use as a focused lookup, not an endless feed.",
      },
      {
        label: "Product Hunt AI",
        url: "https://www.producthunt.com/topics/artificial-intelligence",
        note: "Check trends occasionally, then return to your own workflow.",
      },
    ],
    sevenDayPlan: [
      "Day 1: Write down your top 3 real AI needs.",
      "Day 2: Choose only 2 core AI tools.",
      "Day 3: Stop saving new tools for 24 hours.",
      "Day 4: Learn one AI workflow, not one random tool.",
      "Day 5: Use AI to complete one real school task.",
      "Day 6: Write what helped and what did not.",
      "Day 7: Create your personal AI learning rule.",
    ],
    cardAction: "Choose 2 core tools and apply one real workflow this week.",
  },
  job: {
    title: "AI Job Replacement Anxiety",
    oneLineSummary:
      "You are anxious about whether future work opportunities will still be there when you graduate.",
    emotionalValidation:
      "Your concern is understandable. You are trying to plan your future while the job market is changing quickly.",
    coreThought:
      "Will AI take away my future job before I even enter the workforce?",
    mainMessage:
      "AI usually changes tasks before it replaces entire careers.",
    signs: [
      "Headlines about AI replacing workers create strong stress.",
      "You worry entry-level roles will shrink.",
      "You question whether your current degree path is still valuable.",
      "You feel uncertain about which skills still matter.",
      "You think in all-or-nothing terms: safe job vs unsafe job.",
    ],
    whyThisHappens:
      "Uncertainty feels personal when your future identity and income are involved. Big media stories simplify complex labor changes, which can increase fear and reduce clarity.",
    stopDoing: [
      "Stop judging a full career by one scary headline.",
      "Stop using only automation-risk percentages.",
      "Stop framing your future as either fully safe or fully doomed.",
    ],
    startDoing: [
      "Break careers into actual daily tasks.",
      "Separate tasks AI can automate from tasks needing human judgment.",
      "Build human strengths: communication, decision-making, ethics, creativity.",
    ],
    immediateActions: [
      "Pick one career you are interested in.",
      "List 8-10 tasks in that career and rate AI exposure: high, medium, low.",
      "Choose one human skill to strengthen this month.",
    ],
    resources: [
      {
        label: "Will Robots Take My Job?",
        url: "https://willrobotstakemyjob.com",
        note: "Use as one data point, not a final decision-maker.",
      },
      {
        label: "How Replaceable Am I?",
        url: "https://howreplaceable.amihotornot.com",
        note: "Start a conversation, then examine task-level realities.",
      },
      {
        label: "OECD AI Policy Observatory",
        url: "https://oecd.ai",
        note: "Read broader labor trend analysis across regions.",
      },
    ],
    sevenDayPlan: [
      "Day 1: Pick one career you are curious about.",
      "Day 2: Break it into 10 tasks.",
      "Day 3: Mark which tasks AI may automate.",
      "Day 4: Mark which tasks need human judgment.",
      "Day 5: Choose one human skill to build.",
      "Day 6: Find one real role model in that field.",
      "Day 7: Create one career-readiness action for next week.",
    ],
    cardAction:
      "Map one target career by tasks, then build one high-value human skill.",
  },
  skill: {
    title: "Skill Devaluation Anxiety",
    oneLineSummary:
      "You are worried that the effort you put into learning may lose value because AI can generate outputs quickly.",
    emotionalValidation:
      "This is not a motivation problem. It is a meaning problem: you care deeply about whether your effort still matters.",
    coreThought:
      "If AI can write, design, code, translate, and analyze, are my skills still valuable?",
    mainMessage:
      "AI can generate outputs, but humans still define quality, context, judgment, and purpose.",
    signs: [
      "You question whether writing practice still matters.",
      "You wonder if coding or design skills are becoming obsolete.",
      "You compare your effort to AI output speed.",
      "You feel your hard work is being devalued.",
      "You are unsure which human abilities remain essential.",
    ],
    whyThisHappens:
      "When output becomes cheap and fast, it is easy to assume learning is pointless. But most real-world value comes from judgment, constraints, taste, and accountability, not raw output speed.",
    stopDoing: [
      "Stop comparing yourself to AI only on speed.",
      "Stop assuming that if AI can do part of a task, humans should stop learning it.",
      "Stop treating AI output as proof your effort is worthless.",
    ],
    startDoing: [
      "Use your knowledge to evaluate and improve AI outputs.",
      "Focus on higher-order skills: framing, critique, and decision quality.",
      "Learn to communicate what your human judgment adds.",
    ],
    immediateActions: [
      "Take one AI-generated answer in a subject you study.",
      "Find one weakness, error, or missing perspective.",
      "Rewrite it and note what your human judgment improved.",
    ],
    resources: [
      {
        label: "The OECD AI and Education Hub",
        url: "https://oecd.ai/en/education",
        note: "Explore how skills evolve rather than disappear.",
      },
      {
        label: "MIT Open Learning",
        url: "https://openlearning.mit.edu",
        note: "Strengthen deeper conceptual understanding.",
      },
      {
        label: "Learning How to Learn",
        url: "https://www.coursera.org/learn/learning-how-to-learn",
        note: "Build resilient learning habits beyond tool cycles.",
      },
    ],
    sevenDayPlan: [
      "Day 1: Choose one skill you fear may lose value.",
      "Day 2: Define what AI can do in that skill.",
      "Day 3: Define what AI cannot judge well.",
      "Day 4: Improve one AI output manually.",
      "Day 5: Write what your human judgment added.",
      "Day 6: Identify one higher-level version of that skill.",
      "Day 7: Set a learning goal based on judgment, not speed.",
    ],
    cardAction: "Improve one AI output and name the human judgment you added.",
  },
  dependency: {
    title: "AI Dependency Anxiety",
    oneLineSummary:
      "You are concerned that AI convenience may weaken your independent thinking over time.",
    emotionalValidation:
      "This concern is healthy. It means you still care about learning, not just finishing tasks quickly.",
    coreThought:
      "If I keep using AI, will I lose my ability to think independently?",
    mainMessage:
      "Healthy AI use means: think first, use AI second, judge for yourself last.",
    signs: [
      "You ask AI before making your own first attempt.",
      "You feel less confident doing assignments without AI.",
      "You ask for full answers rather than hints.",
      "You feel guilty after using AI tools.",
      "You worry your own thinking stamina is shrinking.",
    ],
    whyThisHappens:
      "Fast help reduces short-term friction, but it can also bypass productive struggle. Without that struggle, confidence and skill-building may feel weaker, even if tasks are completed.",
    stopDoing: [
      "Stop using AI as the first step for every task.",
      "Stop requesting complete answers immediately.",
      "Stop replacing your first draft with generated text.",
    ],
    startDoing: [
      "Use a 3-minute think-first rule before opening AI.",
      "Ask AI for hints, structure, or feedback before answers.",
      "Rewrite outputs in your own words and reasoning.",
    ],
    immediateActions: [
      "Before AI, write your own first attempt for one task today.",
      "Ask AI for feedback, not replacement.",
      "End with: 'What I learned myself was...'.",
    ],
    resources: [
      {
        label: "Learning Scientists - Metacognition",
        url: "https://www.learningscientists.org",
        note: "Build evidence-based independent learning habits.",
      },
      {
        label: "Pomofocus",
        url: "https://pomofocus.io",
        note: "Run short no-AI focus blocks to rebuild thinking stamina.",
      },
      {
        label: "Notion AI Use Policy Templates",
        url: "https://www.notion.so/templates",
        note: "Create a personal boundary checklist for AI use.",
      },
    ],
    sevenDayPlan: [
      "Day 1: Use the 3-minute rule once.",
      "Day 2: Ask AI for hints only.",
      "Day 3: Write your own draft before using AI.",
      "Day 4: Use AI only for feedback.",
      "Day 5: Complete one small no-AI task.",
      "Day 6: Reflect on when AI helped vs replaced thinking.",
      "Day 7: Write your personal AI boundary rules.",
    ],
    cardAction: "Think for 3 minutes before AI and ask for hints, not answers.",
  },
  future: {
    title: "Future Direction Anxiety",
    oneLineSummary:
      "You feel pressure to choose the right major or career path in a world that keeps shifting.",
    emotionalValidation:
      "This pressure is real. You are making long-term decisions in a high-uncertainty environment.",
    coreThought:
      "What should I study or become in a world where AI keeps changing everything?",
    mainMessage:
      "There is no completely AI-proof major, but there are AI-resilient ways to build your path.",
    signs: [
      "You feel unsure which major is still safe.",
      "You worry about making a wrong long-term choice.",
      "You feel pressure to future-proof every decision.",
      "You feel uncertain about which skills deserve focus.",
      "You find career planning harder because every field seems affected.",
    ],
    whyThisHappens:
      "When uncertainty is high, your brain seeks perfect certainty. But career decisions work better as iterative experiments, not one-time irreversible bets.",
    stopDoing: [
      "Stop searching for a perfectly safe major.",
      "Stop dismissing entire fields because AI affects part of them.",
      "Stop choosing only from fear.",
    ],
    startDoing: [
      "Choose paths based on interest, strengths, and long-term curiosity.",
      "Add AI literacy to any major instead of replacing your identity.",
      "Test paths through small projects and reflections.",
    ],
    immediateActions: [
      "Choose 2 possible future paths to compare.",
      "For each path, list what AI may automate and what needs human judgment.",
      "Design one mini-project to test interest this month.",
    ],
    resources: [
      {
        label: "O*NET Online",
        url: "https://www.onetonline.org",
        note: "Explore roles by tasks and required skills.",
      },
      {
        label: "LinkedIn Career Explorer",
        url: "https://linkedin.github.io/career-explorer",
        note: "See skill adjacency and transition options.",
      },
      {
        label: "Coursera Career Academy",
        url: "https://www.coursera.org/career-academy",
        note: "Test interdisciplinary pathways with short projects.",
      },
    ],
    sevenDayPlan: [
      "Day 1: List 3 possible future paths.",
      "Day 2: Choose 2 paths to compare.",
      "Day 3: Research how AI affects each path.",
      "Day 4: List human skills each path still needs.",
      "Day 5: Design one small project to test one path.",
      "Day 6: Reflect on your interest and strengths.",
      "Day 7: Choose one skill to explore next month.",
    ],
    cardAction: "Compare two paths and run one small test project this week.",
  },
  balanced: {
    title: "Low AI Anxiety / Balanced AI Awareness",
    oneLineSummary:
      "You seem aware of AI change, but it is not currently creating strong anxiety.",
    emotionalValidation:
      "This is a healthy baseline. You can still use this map to stay intentional as AI evolves.",
    coreThought:
      "I notice AI change, but I do not feel strongly overwhelmed by it right now.",
    mainMessage:
      "Maintain your balance with clear habits, not constant urgency.",
    signs: [
      "You stay curious without panicking.",
      "You can use AI tools without feeling constant pressure.",
      "You are not heavily stuck in one anxiety pattern.",
      "You still care about long-term skills and judgment.",
    ],
    whyThisHappens:
      "You may already have flexible expectations and practical boundaries. Balanced awareness often comes from focusing on real tasks instead of constant trend-chasing.",
    stopDoing: [
      "Stop over-consuming AI news that adds noise.",
      "Stop changing tools too often without purpose.",
      "Stop assuming balance will maintain itself without habits.",
    ],
    startDoing: [
      "Keep a stable workflow with periodic review.",
      "Continue practicing independent thinking before AI help.",
      "Track one monthly skill goal that remains useful across tools.",
    ],
    immediateActions: [
      "Write your personal AI use principles in 3 lines.",
      "Define one monthly skill goal that includes human judgment.",
      "Schedule one weekly no-news focus block for deep work.",
    ],
    resources: [
      {
        label: "Digital Minimalism Summary",
        url: "https://www.calnewport.com/books/digital-minimalism/",
        note: "Keep technology use intentional and calm.",
      },
      {
        label: "Google AI Essentials",
        url: "https://grow.google/ai-essentials/",
        note: "Maintain practical AI literacy at a sustainable pace.",
      },
    ],
    sevenDayPlan: [
      "Day 1: Write your top 3 AI habits that currently work for you.",
      "Day 2: Define one boundary for AI overuse.",
      "Day 3: Choose one no-AI deep focus task.",
      "Day 4: Practice think-first before using AI.",
      "Day 5: Review one AI output critically.",
      "Day 6: Note one human skill you want to strengthen.",
      "Day 7: Set a calm AI routine for next week.",
    ],
    cardAction: "Keep one calm weekly routine: think first, then use AI intentionally.",
  },
};

export const RESOURCE_GROUPS: ResourceGroup[] = [
  {
    title: "Finding AI tools",
    description: "Use directories only when you already know your task.",
    resources: [
      {
        label: "Futurepedia",
        url: "https://www.futurepedia.io",
        note: "Search with a specific workflow in mind.",
      },
      {
        label: "Toolify",
        url: "https://www.toolify.ai",
        note: "Compare options quickly, then pick one.",
      },
      {
        label: "FutureTools",
        url: "https://www.futuretools.io",
        note: "Avoid endless browsing loops.",
      },
    ],
  },
  {
    title: "Learning AI basics",
    description: "Build practical understanding without overload.",
    resources: [
      {
        label: "Elements of AI",
        url: "https://www.elementsofai.com",
        note: "Beginner-friendly and globally accessible.",
      },
      {
        label: "Google AI Essentials",
        url: "https://grow.google/ai-essentials/",
        note: "Task-oriented AI literacy training.",
      },
      {
        label: "Microsoft AI Skills Initiative",
        url: "https://www.microsoft.com/en-us/ai/ai-skills",
        note: "Short learning pathways for students.",
      },
    ],
  },
  {
    title: "Understanding job risk",
    description: "Use risk tools as signals, not final judgments.",
    resources: [
      {
        label: "Will Robots Take My Job?",
        url: "https://willrobotstakemyjob.com",
        note: "Start with tasks, not fear.",
      },
      {
        label: "How Replaceable Am I?",
        url: "https://howreplaceable.amihotornot.com",
        note: "Pair with real labor market context.",
      },
      {
        label: "OECD AI Observatory",
        url: "https://oecd.ai",
        note: "Global policy and labor insights.",
      },
    ],
  },
  {
    title: "Building healthy AI habits",
    description: "Stay productive without losing independent thinking.",
    resources: [
      {
        label: "Learning Scientists",
        url: "https://www.learningscientists.org",
        note: "Evidence-based study strategies.",
      },
      {
        label: "Pomofocus",
        url: "https://pomofocus.io",
        note: "Time-box deep work and reduce reactive use.",
      },
      {
        label: "Cal Newport Blog",
        url: "https://calnewport.com/blog/",
        note: "Digital focus and attention management.",
      },
    ],
  },
  {
    title: "Exploring future careers",
    description: "Explore paths through skills and task combinations.",
    resources: [
      {
        label: "O*NET Online",
        url: "https://www.onetonline.org",
        note: "Detailed role task breakdown.",
      },
      {
        label: "LinkedIn Career Explorer",
        url: "https://linkedin.github.io/career-explorer",
        note: "Map adjacent skills and transitions.",
      },
      {
        label: "Coursera Career Academy",
        url: "https://www.coursera.org/career-academy",
        note: "Short project pathways for exploration.",
      },
    ],
  },
];
