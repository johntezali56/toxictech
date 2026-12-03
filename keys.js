// ToxicTech MD v2.5 — API Keys & Model Configuration

// Core ToxicTech / External Media & Canvas APIs
export const TOXIC_API_URL = process.env.TOXIC_API_URL || 'https://davidcyriltech.my.id';
export const TOXIC_API_KEY = process.env.TOXIC_API_KEY || '';
export const TOXIC_API_FALLBACK = 'https://waifu.pics';

// GitHub Token (used by .update and repo commands)
// NOTE: Revoke and regenerate this token before pushing to a public GitHub repo!
export const GITHUB_TOKEN = process.env.GITHUB_TOKEN || '';

// Groq API Keys (supports comma-separated rotation in env or array entries)
export const GROQ_KEYS = process.env.GROQ_KEYS
    ? process.env.GROQ_KEYS.split(',').map(k => k.trim()).filter(Boolean)
    : [];

// Active Groq / Llama Models
export const GROQ_MODELS = {
    fast: 'openai/gpt-oss-20b',
    tools: 'openai/gpt-oss-120b',
    vision: 'meta-llama/llama-4-scout-17b-16e-instruct',
};

// Primary Uncensored & Fallback AI Provider Keys
export const OPENROUTER_API_KEY = process.env.OPENROUTER_API_KEY || '';
export const OPENROUTER_MODEL = process.env.OPENROUTER_MODEL || 'cognitivecomputations/dolphin-mistral-24b-venice-edition:free';
export const OPENROUTER_FALLBACK_MODELS = [
    'cognitivecomputations/dolphin-mistral-24b-venice-edition:free',
    'nousresearch/hermes-3-llama-3.1-405b:free',
    'meta-llama/llama-3.3-70b-instruct:free',
];

export const XAI_API_KEY = process.env.XAI_API_KEY || '';
export const GEMINI_API_KEY = process.env.GEMINI_API_KEY || '';
export const OPENAI_API_KEY = process.env.OPENAI_API_KEY || '';

// Live Web Search Keys
export const SERPER_API_KEY = process.env.SERPER_API_KEY || '';
export const TAVILY_API_KEY = process.env.TAVILY_API_KEY || '';

// Helper functions used by ToxicAI for automatic key rotation
let currentKeyIndex = 0;
const failedKeys = new Set();

export function getNextGroqKey() {
    const valid = GROQ_KEYS.filter(
        k => k && !k.startsWith('PASTE_') && !k.toLowerCase().startsWith('put') && !failedKeys.has(k)
    );
    if (!valid.length) return null;
    const key = valid[currentKeyIndex % valid.length];
    currentKeyIndex++;
    return key;
}

export function markKeyFailed(key) {
    if (key) failedKeys.add(key);
}

export default {
    TOXIC_API_URL,
    TOXIC_API_KEY,
    TOXIC_API_FALLBACK,
    GITHUB_TOKEN,
    GROQ_KEYS,
    GROQ_MODELS,
    OPENROUTER_API_KEY,
    OPENROUTER_MODEL,
    OPENROUTER_FALLBACK_MODELS,
    XAI_API_KEY,
    GEMINI_API_KEY,
    OPENAI_API_KEY,
    SERPER_API_KEY,
    TAVILY_API_KEY,
    getNextGroqKey,
    markKeyFailed,
};
