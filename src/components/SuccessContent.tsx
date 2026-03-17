'use client';

import React from 'react';
import {
  Box,
  Container,
  Typography,
  Paper,
  Button,
  Chip,
  Alert,
} from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

interface SuccessContentProps {
  referenceNumber: string;
  onNewSubmission: () => void;
  onGoHome: () => void;
}

export default function SuccessContent({
  referenceNumber,
  onNewSubmission,
  onGoHome,
}: SuccessContentProps) {
  return (
    <Container maxWidth="sm" sx={{ py: 8 }}>
      <Paper elevation={3} sx={{ p: 6, textAlign: 'center' }}>
        <CheckCircleIcon
          sx={{
            fontSize: 80,
            color: 'success.main',
            mb: 3,
          }}
        />

        <Typography variant="h4" gutterBottom>
          Submission Successful!
        </Typography>

        <Typography variant="body1" color="text.secondary" paragraph>
          Thank you for submitting your request. We have received your submission and will process it according to our standard procedures.
        </Typography>

        {referenceNumber && (
          <Alert severity="success" sx={{ mb: 3 }}>
            <Typography variant="body2">
              <strong>Reference Number:</strong>{' '}
              <Chip
                label={referenceNumber}
                color="primary"
                sx={{ ml: 1, fontWeight: 'bold' }}
              />
            </Typography>
            <Typography variant="caption" display="block" sx={{ mt: 1 }}>
              Please save this reference number for your records
            </Typography>
          </Alert>
        )}

        <Box sx={{ bgcolor: 'grey.50', p: 3, borderRadius: 2, mb: 4, textAlign: 'left' }}>
          <Typography variant="h6" gutterBottom>
            What happens next?
          </Typography>
          <Typography variant="body2" component="div">
            <ul style={{ margin: 0, paddingLeft: '1.5em' }}>
              <li>You will receive a confirmation email shortly</li>
              <li>Your request will be reviewed by the appropriate department</li>
              <li>We will contact you using your preferred method within 2-3 business days</li>
              <li>You can check the status of your request using your reference number</li>
            </ul>
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Button
            variant="contained"
            onClick={onNewSubmission}
            size="large"
          >
            Submit Another Request
          </Button>
          <Button
            variant="outlined"
            onClick={onGoHome}
            size="large"
          >
            Go to Homepage
          </Button>
        </Box>

        <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 3 }}>
          If you have any questions, please contact our support team with your reference number.
        </Typography>
      </Paper>
    </Container>
  );
}
