export const WORDS = [
  "APPLE", "GRAPE", "PLANT", "BRICK", "SHEEP",
  "TRAIN", "MONEY", "HEART", "SMILE", "CLOUD"
];

export function pickSecret(): string {
  return WORDS[Math.floor(Math.random() * WORDS.length)];
}

export function isValidWord(word: string): boolean {
  return WORDS.includes(word);
}
