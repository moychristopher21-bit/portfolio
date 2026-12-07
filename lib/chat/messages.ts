// Shared between the chat widget and the /api/chat route. Text matches
// content/ask-chris-system-prompt.md and content/master-prompt.md.

export const GREETING =
  "Welcome to the crease! I'm Ask Chris, an AI sidekick trained on Chris's actual experience. Shoot your best question.";
export const UNKNOWN_REPLY =
  "That shot got past me. It's not in what I've been given, so I won't guess. Chris would be glad to answer at moychristopher21@gmail.com.";
export const OFF_TOPIC_REPLY =
  "That one's out of my zone. I stick to defending Chris's resume. Try asking about his projects!";
export const BUDGET_REPLY = "Chris's AI is taking a water break. Email him instead!";
export const RATE_LIMIT_REPLY =
  "Whoa, that's a lot of shots in a row! Give it a minute, or email Chris at moychristopher21@gmail.com.";
export const ERROR_REPLY =
  "Something went wrong on my end. Please try again, or email Chris at moychristopher21@gmail.com.";

export const STARTERS = [
  "What did Chris do at EY?",
  "Tell me about the Partner Health Console",
  "How does Chris handle pressure?",
];

export const DISCLAIMER = "AI-generated from Chris's CV and case studies. Verify details with Chris.";

export const MAX_USER_CHARS = 500;
export const MAX_HISTORY = 10; // messages sent to the model, newest last

export type ChatMessage = { role: "user" | "assistant"; content: string };
