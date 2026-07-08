import type { StoryContext } from '@storybook/web-components';

/** Supported Storybook documentation locales. */
export type Locale = 'en' | 'zh';

/** Bilingual text keyed by locale — resolved at render time from toolbar globals. */
export type I18nText = Record<Locale, string>;

/** Create bilingual copy for story docs, descriptions, and argTypes. */
export function i18n(text: I18nText): I18nText {
  return text;
}

export function getLocale(context: Pick<StoryContext, 'globals'>): Locale {
  return context.globals?.locale === 'zh' ? 'zh' : 'en';
}

export function isI18nText(value: unknown): value is I18nText {
  if (typeof value !== 'object' || value === null) return false;
  const record = value as Record<string, unknown>;
  return typeof record.en === 'string' && typeof record.zh === 'string';
}

/** Resolve `{ en, zh }` objects to the active locale string; recurse into nested objects. */
export function resolveI18n<T>(value: T, locale: Locale): T {
  if (isI18nText(value)) {
    return (value[locale] ?? value.en) as T;
  }

  if (Array.isArray(value)) {
    return value.map((item) => resolveI18n(item, locale)) as T;
  }

  if (value !== null && typeof value === 'object') {
    const resolved: Record<string, unknown> = {};
    for (const [key, nested] of Object.entries(value)) {
      resolved[key] = resolveI18n(nested, locale);
    }
    return resolved as T;
  }

  return value;
}

const originalParameters = new Map<string, Record<string, unknown>>();
const originalArgTypes = new Map<string, Record<string, unknown>>();

function cacheOriginal<T extends Record<string, unknown>>(
  cache: Map<string, T>,
  storyId: string,
  value: T,
): T {
  if (!cache.has(storyId)) {
    cache.set(storyId, structuredClone(value));
  }
  return cache.get(storyId)!;
}

/** Apply locale-resolved parameters and argTypes for the active story render. */
export function applyLocaleToContext(context: StoryContext): void {
  const locale = getLocale(context);
  const storyId = context.id;

  const sourceParameters = cacheOriginal(
    originalParameters,
    storyId,
    context.parameters as Record<string, unknown>,
  );
  Object.assign(context.parameters, resolveI18n(sourceParameters, locale));

  if (context.argTypes) {
    const sourceArgTypes = cacheOriginal(
      originalArgTypes,
      storyId,
      context.argTypes as Record<string, unknown>,
    );
    Object.assign(context.argTypes, resolveI18n(sourceArgTypes, locale));
  }
}
