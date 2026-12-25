import type { ImageSource } from 'expo-image';

import { type ClothingAttributes, parseAttributes } from './attributes';

export type InspirationImage = {
  id: string;
  name: string;
  /** Read out by screen readers. */
  description: string;
  image: ImageSource | number;
};

/**
 * Looks at a picture and lists the clothes in it. It never sees a closet and never picks matches,
 * so a real AI service can replace the mock without touching the matching.
 */
export interface InspirationAnalyzer {
  analyze(image: InspirationImage): Promise<ClothingAttributes[]>;
}

/** Runs any analyzer and validates its answer. Screens use this, never `analyze` directly. */
export async function analyzeInspiration(
  analyzer: InspirationAnalyzer,
  image: InspirationImage
): Promise<ClothingAttributes[]> {
  return parseAttributes(await analyzer.analyze(image));
}
