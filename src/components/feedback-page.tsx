'use client';

import { useState } from 'react';
import FeedbackForm from '@/components/feedback-form';
import ThankYou from '@/components/thank-you';

export default function FeedbackPage() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSuccess = () => {
    setIsSubmitted(true);
  };

  return isSubmitted ? <ThankYou /> : <FeedbackForm onSubmitSuccess={handleSuccess} />;
}
