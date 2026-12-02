'use client';

import { useEffect } from 'react';
import { useLocale } from '@/lib/locale-context';

export function HtmlLang() {
  const { isEnglish } = useLocale();
  useEffect(() => {
    document.documentElement.lang = isEnglish ? 'en' : 'ko';
  }, [isEnglish]);
  return null;
}
