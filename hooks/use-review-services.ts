import type { ReviewService } from '@/types';

export function useReviewServices(): ReviewService[] {
  const { reviewServices } = require('@/data/review-services');
  return reviewServices;
}
