export interface ServerCapabilities {
  aiConfigured: boolean;
  geminiConfigured: boolean;
  openaiConfigured: boolean;
  stripeConfigured: boolean;
  githubConfigured: boolean;
  emailConfigured: boolean;
  activeModel: string;
  models?: {
    gemini: string;
    openai: string;
  };
  configuredGithubRepo?: string | null;
  pingResult?: {
    ok: boolean;
    model: string;
    latencyMs?: number;
    error?: string;
  } | null;
}

export async function authFetch(input: RequestInfo | URL, init: RequestInit = {}): Promise<Response> {
  return fetch(input, {
    ...init,
    credentials: 'include',
  });
}
