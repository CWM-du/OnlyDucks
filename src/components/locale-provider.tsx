'use client';

import { cloneElement, isValidElement, type ReactNode } from 'react';
import { createContext, useContext, useEffect, useMemo, useState } from 'react';

import es from '../locales/es.json';
import en from '../locales/en.json';
import fr from '../locales/fr.json';
import it from '../locales/it.json';
import de from '../locales/de.json';

export type Locale = 'es' | 'en' | 'fr' | 'it' | 'de';

const catalogs = { es, en, fr, it, de } as const;
type MessageKey = keyof typeof es.messages;

function isLocale(value: string | null): value is Locale {
  return value !== null && Object.prototype.hasOwnProperty.call(catalogs, value);
}

const LocaleContext = createContext<{
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: MessageKey) => string;
} | null>(null);

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>('es');

  useEffect(() => {
    const saved = window.localStorage.getItem('onlyducks-locale');
    if (isLocale(saved)) setLocaleState(saved);
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const setLocale = (next: Locale) => {
    window.localStorage.setItem('onlyducks-locale', next);
    document.documentElement.lang = next;
    setLocaleState(next);
  };

  const value = useMemo(
    () => ({
      locale,
      setLocale,
      t: (key: MessageKey) => catalogs[locale].messages[key],
    }),
    [locale],
  );

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  const value = useContext(LocaleContext);
  if (!value) throw new Error('useLocale must be used within LocaleProvider');
  return value;
}

/**
 * Translates only authored interface strings explicitly present in the selected
 * locale catalog. User-generated text, article titles and external source copy
 * remain unchanged.
 */
function translateInterfaceString(value: string, locale: Locale): string {
  const trimmed = value.trim();
  const translated = catalogs[locale].interface[trimmed as keyof typeof es.interface];
  return translated ? value.replace(trimmed, translated) : value;
}

function translateTree(node: ReactNode, locale: Locale): ReactNode {
  if (typeof node === 'string') return translateInterfaceString(node, locale);
  if (Array.isArray(node)) return node.map((child) => translateTree(child, locale));
  if (!isValidElement<Record<string, unknown>>(node)) return node;

  const props: Record<string, unknown> = { ...node.props };
  for (const key of [
    'aria-label',
    'aria-description',
    'aria-valuetext',
    'alt',
    'placeholder',
    'title',
  ]) {
    const propValue = props[key];
    if (typeof propValue === 'string') props[key] = translateInterfaceString(propValue, locale);
  }
  if (props.children !== undefined)
    props.children = translateTree(props.children as ReactNode, locale);
  return cloneElement(node, props);
}

export function LocalizedContent({ children }: { children: ReactNode }) {
  const { locale } = useLocale();
  return <>{translateTree(children, locale)}</>;
}
