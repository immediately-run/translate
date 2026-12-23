import { DETECT_LANGUAGE_CODE, languageOptions } from '../data/languages';
import type { LanguageOption } from '../data/languages';

const labelsByCode = new Map<string, string>(
  languageOptions.map((option: LanguageOption) => [option.code, option.label] as const),
);

export function getLanguageLabel(code: string): string {
  return labelsByCode.get(code) ?? code;
}

export function buildTranslationPrompt(input: string, from: string, to: string): string {
  const sourceLabel =
    from === DETECT_LANGUAGE_CODE ? 'the detected source language' : getLanguageLabel(from);
  const targetLabel = getLanguageLabel(to);

  return [
    'Translate the user text faithfully and naturally.',
    `Translate from ${sourceLabel} into ${targetLabel}.`,
    'Return only the translation text.',
    'Preserve line breaks, list structure, and paragraph spacing where possible.',
    'Do not add quotation marks, notes, explanations, or language labels.',
    '',
    'User text:',
    input,
  ].join('\n');
}

export function getFriendlyChatError(error: unknown): string {
  if (!error || typeof error !== 'object' || !('code' in error)) {
    return 'Something went wrong while translating. Please try again.';
  }

  const code = String(error.code);

  switch (code) {
    case 'auth-required':
      return 'Please sign in to use translation.';
    case 'cancelled':
      return 'Translation stopped before it finished.';
    case 'forbidden':
      return 'This app is not allowed to use translation right now.';
    case 'provider-not-configured':
      return 'No language model provider is configured yet. Set one up in the host and try again.';
    default:
      return 'Something went wrong while translating. Please try again.';
  }
}
