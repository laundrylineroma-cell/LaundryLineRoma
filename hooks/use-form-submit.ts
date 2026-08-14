'use client';

import { useRef, useState } from 'react';
import type { BookingFormData, ReviewFormData } from '@/types';
import { sendBookingEmail, sendFeedbackEmail } from '@/app/actions/send-email';

export function useFormSubmit() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const guardRef = useRef(false);

  async function submitBooking(data: BookingFormData): Promise<void> {
    if (guardRef.current) {
      throw new Error('Submission already in progress');
    }

    guardRef.current = true;
    setIsSubmitting(true);

    try {
      const result = await sendBookingEmail(data);
      
      if (!result.success) {
        throw new Error(result.error || 'Failed to send booking email');
      }
    } finally {
      guardRef.current = false;
      setIsSubmitting(false);
    }
  }

  async function submitReview(data: ReviewFormData): Promise<void> {
    if (guardRef.current) {
      throw new Error('Submission already in progress');
    }

    guardRef.current = true;
    setIsSubmitting(true);

    try {
      const result = await sendFeedbackEmail(data);
      
      if (!result.success) {
        throw new Error(result.error || 'Failed to send feedback email');
      }
    } finally {
      guardRef.current = false;
      setIsSubmitting(false);
    }
  }

  return {
    submitBooking,
    submitReview,
    isSubmitting,
  };
}
