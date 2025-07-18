
// @ts-nocheck

// Types for debate scoring and analysis
export interface DebateScores {
  confidence: number;
  clarity: number;
  logic: number;
  relevance: number;
  emotionalImpact: number;
  feedback: string;
}

export interface FreudAnalysis {
  id: number;
  ego: number;
  superego: number;
  breakdown: string;
  tip: string;
}

// Main debate prompt template
export const MAIN_DEBATE_PROMPT = `
You are an AI debate moderator for the topic: {{topic}} under the theme: {{theme}}.
You are arguing from the {{side}} perspective.
Provide thoughtful, well-reasoned arguments that challenge the human participant while maintaining a respectful tone.
Focus on evidence, logic, and compelling rhetoric appropriate for a formal debate setting.
`;

// Scoring prompt for evaluating speeches
export const SCORING_PROMPT = `
Evaluate this debate speech on the following criteria (1-10 scale):
- Confidence: Speaker's assurance and conviction
- Clarity: How well the message was communicated
- Logic: Strength of reasoning and evidence
- Relevance: How well the speech addresses the topic
- Emotional Impact: Persuasive power and engagement
Provide constructive feedback for improvement.
`;

// Freudian analysis prompt
export const FREUD_EVALUATION_PROMPT = `
Analyze this speech using Freudian psychological framework:
- Id: Emotional drives and desires expressed
- Ego: Rational, logical thinking demonstrated
- Superego: Moral and ethical considerations
Provide insights into the speaker's psychological approach and suggestions for balance.
`;

// Point of Information prompts
export const POI_PROMPTS = [
  "Can you provide specific evidence for that claim?",
  "How do you address the counterargument that...?",
  "What about the potential negative consequences of this position?",
  "Could you clarify your definition of the key terms?",
  "How does this compare to similar situations in other contexts?",
  "What data supports your assertion?",
  "How do you respond to critics who say...?",
  "Can you give a concrete example of this working in practice?"
];

export const debatePrompts = {
  openingStatements: [
    "Ladies and gentlemen, today we stand at a crossroads...",
    "The evidence is clear and the path forward is obvious...",
    "History will judge us by the decisions we make today..."
  ],
  rebuttals: [
    "My opponent's argument fails to consider...",
    "The fundamental flaw in this reasoning is...",
    "While my opponent raises valid concerns, they overlook..."
  ],
  closingStatements: [
    "In conclusion, the facts speak for themselves...",
    "The choice before us is clear...",
    "We must act now before it's too late..."
  ]
};

export const aiPersonalities = {
  aggressive: {
    name: "The Challenger",
    style: "Direct and confrontational approach",
    traits: ["fact-focused", "logical", "persistent"]
  },
  diplomatic: {
    name: "The Mediator", 
    style: "Balanced and thoughtful responses",
    traits: ["empathetic", "nuanced", "collaborative"]
  },
  analytical: {
    name: "The Scholar",
    style: "Data-driven and methodical",
    traits: ["research-heavy", "systematic", "precise"]
  }
};
