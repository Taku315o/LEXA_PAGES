import { escapeHtml } from "./html.ts";

// Literal phrases, longest first when matching overlapping forms.
const terms: Record<string, string[]> = {
  "side-quest": ["side quest", "main quest", "final boss", "speedrun", "life skill unlocked", "fast travel"],
  "aura-points": ["aura", "aura points", "infinite aura", "aura debt", "negative aura", "unmatched aura", "kills the aura"],
  "what-do-you-do": ["what do you do", "I mostly turn", "which really means", "my morning job is", "for a living", "in between jobs", "I help brands", "I spend my days", "I'm freelance", "I'm studying", "taking a little breather"],
  sorena: ["I know, right", "that's what I've been saying", "tell me about it", "I feel that", "story of my life", "you're not wrong", "spot on", "for real", "the exact same thing", "way too relatable"],
  "reply-to-invitations": ["count me in", "put me down as a maybe", "sit this one out", "take a rain check", "what about Sunday", "don't have to ask me twice", "get back to you", "swing by", "pass this time", "how's your schedule looking"],
  "whatever-tone": ["whatever", "I don't mind either way"],
  "you-do-you": ["you do you", "do what feels right for you", "go for it", "to each their own", "suit yourself", "it's your call", "couldn't be me"],
  "split-the-bill": ["split the bill", "split it down the middle", "split the food evenly", "cover our own drinks", "pay for what we each ordered", "put it on my card", "send me your share", "how much do I owe you", "go halfsies", "separate checks", "divide the total evenly", "we're all even", "call it even"],
  "fell-asleep": ["fall asleep", "fell asleep", "pass out", "passed out", "knock out", "drift off", "drifted off", "doze off", "dozed off", "sleep got the best of me", "fading fast", "zonked out"],
  "just-because": ["just because", "no real reason", "felt like it", "in the mood for", "have a feeling", "nothing specific", "caught my eye", "call it a hunch", "feels a little off", "can't quite put my finger on", "just wanted to check in"],
};

const patterns = new Map(Object.entries(terms).map(([slug, phrases]) => {
  const alternatives = phrases.sort((a,b) => b.length - a.length)
    .map(term => term.replace(/[^a-zA-Z0-9 ']/g, "\\$&").replaceAll("'", "['’]"));
  return [slug, new RegExp("\\b(" + alternatives.join("|") + ")\\b", "i")];
}));

export function studyText(text: string, slug?: string): string {
  const pattern = slug && patterns.get(slug);
  if (!pattern) return escapeHtml(text);
  return text.split(pattern).map((part, index) => index % 2
    ? `<mark class="study-term">${escapeHtml(part)}</mark>`
    : escapeHtml(part)).join("");
}
