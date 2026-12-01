/**
 * A day is filled from recipes already cooked.
 * A prompt keeps the cooked titles whose tags overlap the prompt.
 */

export type Cooked = {
  title: string;
  tags: string[];
};

const SKIP = new Set(['a', 'an', 'the', 'to', 'for', 'and', 'something']);

export function tokens(text: string): string[] {
  return [
    ...new Set(
      text
        .toLowerCase()
        .split(/[^a-z0-9]+/)
        .filter((word) => word.length > 2 && !SKIP.has(word))
    ),
  ];
}

export function matchCooked(cooked: Cooked[], prompt: string): string[] {
  const want = tokens(prompt);
  return cooked
    .filter((recipe) => want.some((word) => recipe.tags.includes(word)))
    .map((recipe) => recipe.title);
}
