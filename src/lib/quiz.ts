import { products } from '@/data/products';
import type { Product } from '@/types/product';

export interface QuizAnswers {
  useCases: string[];       // e.g. ['commuting', 'adventure']
  terrain: string[];        // e.g. ['city', 'trails']
  budgetMin: number;
  budgetMax: number;
  minRange: number;         // km
  specialNeeds: string[];   // ['folding', 'step-through', 'dual-motor', 'suspension']
}

interface ScoredProduct {
  product: Product;
  score: number;
  reasons: string[];
}

export function getRecommendations(answers: QuizAnswers): ScoredProduct[] {
  const scored: ScoredProduct[] = products.map((product) => {
    let score = 0;
    const reasons: string[] = [];

    // Budget check
    if (product.price >= answers.budgetMin && product.price <= answers.budgetMax) {
      score += 20;
      reasons.push('Fits your budget');
    } else if (product.price < answers.budgetMin) {
      score += 5;
    }

    // Range check
    if (product.rangeMaxKm >= answers.minRange) {
      score += 20;
      reasons.push(`Up to ${product.rangeMaxKm}km range`);
    } else if (product.rangeMinKm >= answers.minRange * 0.7) {
      score += 10;
    }

    // Use cases
    const useCaseMatches = answers.useCases.filter((uc) =>
      product.bestFor.some((bf) => bf.includes(uc.toLowerCase()))
    );
    if (useCaseMatches.length > 0) {
      score += useCaseMatches.length * 15;
      reasons.push(`Great for ${useCaseMatches.join(', ')}`);
    }

    // Terrain
    if (answers.terrain.includes('city') && product.category === 'city') {
      score += 15;
      reasons.push('Perfect for city streets');
    }
    if (answers.terrain.includes('trails') && (product.category === 'mountain' || product.category === 'high-performance')) {
      score += 20;
      reasons.push('Built for trails and off-road');
    }
    if (answers.terrain.includes('beach') && product.tires.includes('fat')) {
      score += 15;
      reasons.push('Fat tires handle sand and beach terrain');
    }

    // Special needs
    if (answers.specialNeeds.includes('folding') && product.category === 'folding') {
      score += 25;
      reasons.push('Foldable for easy storage and transport');
    }
    if (answers.specialNeeds.includes('step-through') && product.badges.some(b => b.toLowerCase().includes('step-through'))) {
      score += 20;
      reasons.push('Step-through frame for easy mounting');
    }
    if (answers.specialNeeds.includes('dual-motor') && product.category === 'dual-motor') {
      score += 25;
      reasons.push('Dual motor for maximum power and traction');
    }
    if (answers.specialNeeds.includes('suspension') && product.suspension && product.suspension.toLowerCase().includes('rear')) {
      score += 15;
      reasons.push('Full suspension for smooth rides');
    }

    return { product, score, reasons };
  });

  // Sort by score descending, take top 3
  return scored
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .filter((item) => item.score > 0);
}
