'use client';

import React from 'react';
import { Box, Container, Typography, Button, CircularProgress } from '@mui/material';
import { useFormContext } from './FormContext';
import Step1PersonalInfo from './Step1PersonalInfo';
import Step2RequestDetails from './Step2RequestDetails';
import Step3AdditionalInfo from './Step3AdditionalInfo';
import Step4Agreement from './Step4Agreement';
import Step5Review from './Step5Review';
import FormNavigation from './FormNavigation';

export default function MultiStepForm() {
  const { currentStep, validateStep, setIsSubmitting, clearDraft, formData, isSubmitting } = useFormContext();

  const handleSubmit = async () => {
    console.log('Submit button clicked, current step:', currentStep);
    
    if (!validateStep(currentStep)) {
      console.log('Validation failed for step:', currentStep);
      alert('Please fill in all required fields correctly.');
      return;
    }

    console.log('Validation passed, starting submission...');
    setIsSubmitting(true);
    
    try {
      // Import the server action
      const { submitForm } = await import('@/lib/actions');
      
      console.log('Server action imported, submitting form data:', formData);
      
      // Submit the form
      const result = await submitForm(formData as any);
      
      console.log('Form submission result:', result);
      
      if (result.success) {
        console.log('Form submitted successfully');
        // Clear draft after successful submission
        clearDraft();
        // Redirect manually (replace history to prevent back button)
        window.location.replace(`/form/success?ref=${result.referenceNumber}`);
      } else {
        throw new Error(result.error || 'Submission failed');
      }
      
    } catch (error) {
      console.error('Submission error:', error);
      setIsSubmitting(false);
      alert('Submission failed: ' + (error instanceof Error ? error.message : 'Unknown error'));
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return <Step1PersonalInfo />;
      case 2:
        return <Step2RequestDetails />;
      case 3:
        return <Step3AdditionalInfo />;
      case 4:
        return <Step4Agreement />;
      case 5:
        return <Step5Review />;
      default:
        return <Step1PersonalInfo />;
    }
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box sx={{ mb: 4, textAlign: 'center' }}>
        <Typography variant="h3" component="h1" gutterBottom>
          Request & Grievance Form
        </Typography>
        <Typography variant="h6" color="text.secondary">
          Please complete all required fields to submit your request
        </Typography>
      </Box>

      <FormNavigation />
      
      <Box sx={{ mb: 3 }}>
        {renderStep()}
      </Box>

      {currentStep === 5 && (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
          <Button
            variant="contained"
            size="large"
            onClick={handleSubmit}
            disabled={isSubmitting}
            sx={{ minWidth: 200, py: 1.5 }}
          >
            {isSubmitting ? (
              <>
                <CircularProgress size={20} sx={{ mr: 1 }} />
                Submitting...
              </>
            ) : (
              'Submit Form'
            )}
          </Button>
        </Box>
      )}
    </Container>
  );
}
