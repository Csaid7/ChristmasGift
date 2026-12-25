import { useEffect, useState } from 'react';

import { analyzeInspiration, type InspirationAnalyzer, type InspirationImage } from './analyzer';
import type { ClothingAttributes } from './attributes';

type Analysis =
  | { status: 'loading' }
  | { status: 'failed' }
  | { status: 'ready'; pieces: ClothingAttributes[] };

/** Analyzes a picture. An answer that arrives after the screen has moved on is ignored. */
export function useAnalysis(analyzer: InspirationAnalyzer, image: InspirationImage) {
  const [analysis, setAnalysis] = useState<Analysis>({ status: 'loading' });
  const [attempt, setAttempt] = useState(1);

  useEffect(() => {
    let current = true;
    analyzeInspiration(analyzer, image).then(
      (pieces) => current && setAnalysis({ status: 'ready', pieces }),
      () => current && setAnalysis({ status: 'failed' })
    );
    return () => {
      current = false;
    };
  }, [analyzer, image, attempt]);

  const retry = () => {
    setAnalysis({ status: 'loading' });
    setAttempt(attempt + 1);
  };

  return { analysis, retry };
}
