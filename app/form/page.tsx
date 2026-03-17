'use client';

import { FormProvider } from '@/components/FormContext';
import { useEffect, useState } from 'react';
import MultiStepForm from '@/components/MultiStepForm';

export default function FormPage() {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        minHeight: '400px',
        fontSize: '18px',
        color: '#666'
      }}>
        Loading form...
      </div>
    );
  }

  return (
    <FormProvider>
      <MultiStepForm />
    </FormProvider>
  );
}
