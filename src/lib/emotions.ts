export type Emotion =
  | "anger"
  | "disgust"
  | "fear"
  | "joy"
  | "neutral"
  | "sadness"
  | "surprise";

export type Sentiment = "positive" | "neutral" | "negative";

export const EMOTIONS: { id: Emotion; emoji: string; color: string }[] = [
  { id: "joy", emoji: "😄", color: "var(--color-joy)" },
  { id: "surprise", emoji: "😲", color: "var(--color-surprise)" },
  { id: "anger", emoji: "😠", color: "var(--color-anger)" },
  { id: "disgust", emoji: "🤢", color: "var(--color-disgust)" },
  { id: "fear", emoji: "😨", color: "var(--color-fear)" },
  { id: "sadness", emoji: "😢", color: "var(--color-sadness)" },
  { id: "neutral", emoji: "😐", color: "var(--color-neutral)" },
];

export const SENTIMENTS: { id: Sentiment; emoji: string; color: string }[] = [
  { id: "positive", emoji: "👍", color: "var(--color-positive)" },
  { id: "neutral", emoji: "😐", color: "var(--color-neutral)" },
  { id: "negative", emoji: "👎", color: "var(--color-negative)" },
];

export const emotionColor = (e: string) =>
  EMOTIONS.find((x) => x.id === e)?.color ?? "var(--color-neutral)";
export const emotionEmoji = (e: string) =>
  EMOTIONS.find((x) => x.id === e)?.emoji ?? "😐";
export const sentimentColor = (s: string) =>
  SENTIMENTS.find((x) => x.id === s)?.color ?? "var(--color-neutral)";
export const sentimentEmoji = (s: string) =>
  SENTIMENTS.find((x) => x.id === s)?.emoji ?? "😐";

export type Utterance = {
  start_time: number;
  end_time: number;
  text: string;
  emotions: { label: Emotion; confidence: number }[];
  sentiments: { label: Sentiment; confidence: number }[];
};

// Illustrative sample in the exact shape the API returns
// (top 3 emotions and top 3 sentiments per utterance).
export const SAMPLE: Utterance[] = [
  {
    start_time: 0,
    end_time: 3.4,
    text: "Okay, so I tried the new onboarding last night.",
    emotions: [
      { label: "neutral", confidence: 0.71 },
      { label: "joy", confidence: 0.18 },
      { label: "surprise", confidence: 0.06 },
    ],
    sentiments: [
      { label: "neutral", confidence: 0.64 },
      { label: "positive", confidence: 0.29 },
      { label: "negative", confidence: 0.07 },
    ],
  },
  {
    start_time: 3.4,
    end_time: 6.9,
    text: "Honestly? It was way faster than I expected.",
    emotions: [
      { label: "surprise", confidence: 0.58 },
      { label: "joy", confidence: 0.33 },
      { label: "neutral", confidence: 0.06 },
    ],
    sentiments: [
      { label: "positive", confidence: 0.81 },
      { label: "neutral", confidence: 0.15 },
      { label: "negative", confidence: 0.04 },
    ],
  },
  {
    start_time: 6.9,
    end_time: 11.2,
    text: "But then the import just… failed. Twice.",
    emotions: [
      { label: "anger", confidence: 0.47 },
      { label: "sadness", confidence: 0.29 },
      { label: "disgust", confidence: 0.12 },
    ],
    sentiments: [
      { label: "negative", confidence: 0.78 },
      { label: "neutral", confidence: 0.17 },
      { label: "positive", confidence: 0.05 },
    ],
  },
  {
    start_time: 11.2,
    end_time: 15.0,
    text: "I was worried I'd lost all my old projects.",
    emotions: [
      { label: "fear", confidence: 0.62 },
      { label: "sadness", confidence: 0.24 },
      { label: "neutral", confidence: 0.09 },
    ],
    sentiments: [
      { label: "negative", confidence: 0.69 },
      { label: "neutral", confidence: 0.24 },
      { label: "positive", confidence: 0.07 },
    ],
  },
  {
    start_time: 15.0,
    end_time: 19.6,
    text: "Support got back to me in like ten minutes, though.",
    emotions: [
      { label: "joy", confidence: 0.66 },
      { label: "surprise", confidence: 0.19 },
      { label: "neutral", confidence: 0.11 },
    ],
    sentiments: [
      { label: "positive", confidence: 0.74 },
      { label: "neutral", confidence: 0.21 },
      { label: "negative", confidence: 0.05 },
    ],
  },
  {
    start_time: 19.6,
    end_time: 24.0,
    text: "So yeah, I'd still recommend it.",
    emotions: [
      { label: "joy", confidence: 0.71 },
      { label: "neutral", confidence: 0.22 },
      { label: "surprise", confidence: 0.04 },
    ],
    sentiments: [
      { label: "positive", confidence: 0.86 },
      { label: "neutral", confidence: 0.12 },
      { label: "negative", confidence: 0.02 },
    ],
  },
];

export const SAMPLE_DURATION = SAMPLE[SAMPLE.length - 1]!.end_time;
