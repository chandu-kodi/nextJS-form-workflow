'use client';

import React from 'react';
import {
  Box,
  Typography,
  Paper,
  FormControlLabel,
  Checkbox,
  Divider,
  Alert,
} from '@mui/material';
import { useFormContext } from './FormContext';

export default function Step4Agreement() {
  const { formData, errors, updateFormData } = useFormContext();

  const handleTermsChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    updateFormData({ termsAccepted: event.target.checked });
  };

  return (
    <Paper elevation={3} sx={{ p: 4, maxWidth: 600, mx: 'auto' }}>
      <Typography variant="h4" gutterBottom>
        Terms and Conditions
      </Typography>
      <Typography variant="body1" color="text.secondary" paragraph>
        Please review and accept the terms below
      </Typography>

      <Box sx={{ maxHeight: 300, overflowY: 'auto', mb: 3, p: 2, bgcolor: 'grey.50', borderRadius: 1 }}>
        <Typography variant="body2" component="div">
          <Typography variant="subtitle2" gutterBottom>
            1. Information Accuracy
          </Typography>
          <Typography variant="body2" paragraph>
            I certify that all information provided in this form is true, accurate, and complete to the best of my knowledge.
          </Typography>

          <Typography variant="subtitle2" gutterBottom>
            2. Purpose of Submission
          </Typography>
          <Typography variant="body2" paragraph>
            I understand that this submission is for the purpose of addressing my request/grievance and will be handled according to established procedures.
          </Typography>

          <Typography variant="subtitle2" gutterBottom>
            3. Privacy and Data Protection
          </Typography>
          <Typography variant="body2" paragraph>
            I acknowledge that my personal information will be processed in accordance with applicable privacy laws and organizational policies.
          </Typography>

          <Typography variant="subtitle2" gutterBottom>
            4. Response Timeline
          </Typography>
          <Typography variant="body2" paragraph>
            I understand that response times may vary based on the nature and complexity of my request, and I will be notified of expected timelines.
          </Typography>

          <Typography variant="subtitle2" gutterBottom>
            5. Communication
          </Typography>
          <Typography variant="body2" paragraph>
            I agree to be contacted using my preferred method for follow-up questions or updates regarding my submission.
          </Typography>
        </Typography>
      </Box>

      <Divider sx={{ my: 3 }} />

      <Alert severity="info" sx={{ mb: 3 }}>
        <Typography variant="body2">
          Please read the terms and conditions carefully before proceeding. Your submission cannot be processed without your acceptance.
        </Typography>
      </Alert>

      <FormControlLabel
        control={
          <Checkbox
            checked={formData.termsAccepted}
            onChange={handleTermsChange}
            color="primary"
          />
        }
        label={
          <Typography variant="body1">
            I have read and agree to the terms and conditions outlined above
          </Typography>
        }
      />

      {errors.termsAccepted && (
        <Typography variant="body2" color="error" sx={{ mt: 1 }}>
          {errors.termsAccepted}
        </Typography>
      )}
    </Paper>
  );
}
