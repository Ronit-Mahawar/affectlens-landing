// Central place for links. Set NEXT_PUBLIC_APP_URL to wherever the
// sentiment-video-saas app is deployed (it serves /signup, /login and the API).
export const APP_URL = (
  process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000"
).replace(/\/$/, "");

export const site = {
  name: "AffectLens",
  // The SageMaker GPU endpoint is switched off to save cost. While paused,
  // "Log in" / "Get API key" buttons open a notice instead of the app.
  // Set NEXT_PUBLIC_MODEL_PAUSED=false when the endpoint is running again.
  modelPaused: process.env.NEXT_PUBLIC_MODEL_PAUSED !== "false",
  // Only offer "continue anyway" when a real app URL has been configured.
  appConfigured: Boolean(process.env.NEXT_PUBLIC_APP_URL),
  signupUrl: `${APP_URL}/signup`,
  loginUrl: `${APP_URL}/login`,
  apiBase: APP_URL,
  saasRepo: "https://github.com/Ronit-Mahawar/sentiment-video-saas",
  modelRepo: "https://github.com/Andreaswt/ai-video-sentiment-model",
  githubProfile: "https://github.com/Ronit-Mahawar",
  meldUrl: "https://affective-meld.github.io",
};
