'use client';

import React from 'react';
import {
  Box,
  Button,
  Stepper,
  Step,
  StepLabel,
  Paper,
  Typography,
} from '@mui/material';
import { useFormContext } from './FormContext';

const steps = [
  'Personal Info',
  'Request Details',
  'Additional Info',
  'Agreement',
  'Review',
];

export default function FormNavigation() {
  const { currentStep, setCurrentStep, validateStep, saveDraft, formData } = useFormContext();

  const handleNext = () => {
    if (validateStep(currentStep)) {
      saveDraft();
      if (currentStep < steps.length) {
        setCurrentStep(currentStep + 1);
      }
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleStepClick = (step: number) => {
    // Only allow navigation to previous steps or the next step if current is valid
    if (step < currentStep || (step === currentStep + 1 && validateStep(currentStep))) {
      setCurrentStep(step + 1);
    }
  };

  const isLastStep = currentStep === steps.length;
  const isFirstStep = currentStep === 1;

  return (
    <>
      {/* Stepper */}
      <Paper elevation={2} sx={{ p: 3, mb: 3, maxWidth: 800, mx: 'auto' }}>
        <Stepper activeStep={currentStep - 1} alternativeLabel>
          {steps.map((label, index) => (
            <Step key={label}>
              <StepLabel
                onClick={() => handleStepClick(index)}
                sx={{ 
                  cursor: index < currentStep ? 'pointer' : 'default',
                  '&:hover': {
                    '& .MuiStepLabel-text': {
                      color: index < currentStep ? 'primary.main' : 'inherit',
                    }
                  }
                }}
              >
                {label}
              </StepLabel>
            </Step>
          ))}
        </Stepper>
      </Paper>

      {/* Navigation Buttons */}
      {currentStep < steps.length && (
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 3, mb: 2, maxWidth: 800, mx: 'auto' }}>
          <Button
            variant="outlined"
            onClick={handleBack}
            disabled={isFirstStep}
            sx={{ minWidth: 120 }}
          >
            Back
          </Button>

          <Box sx={{ display: 'flex', gap: 2 }}>
            <Button
              variant="text"
              onClick={saveDraft}
              sx={{ minWidth: 120 }}
            >
              Save Draft
            </Button>
            
            <Button
              variant="contained"
              onClick={handleNext}
              sx={{ minWidth: 120 }}
            >
              Next
            </Button>
          </Box>
        </Box>
      )}

      {/* Draft Status */}
      {Object.values(formData).some(value => value !== '' && value !== false && (!Array.isArray(value) || value.length > 0)) && (
        <Box sx={{ textAlign: 'center', mt: 2, maxWidth: 800, mx: 'auto' }}>
          <Typography variant="caption" color="text.secondary">
            Draft saved locally. Your data will be preserved if you close this page.
          </Typography>
        </Box>
      )}
    </>
  );
}
