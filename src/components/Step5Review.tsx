'use client';

import React from 'react';
import {
  Box,
  Typography,
  Paper,
  Grid,
  Chip,
  Divider,
  Alert,
  Button,
} from '@mui/material';
import { useFormContext } from './FormContext';

export default function Step5Review() {
  const { formData } = useFormContext();

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'error';
      case 'medium':
        return 'warning';
      case 'low':
        return 'success';
      default:
        return 'default';
    }
  };

  const getRequestTypeLabel = (type: string) => {
    const labels: { [key: string]: string } = {
      complaint: 'Complaint',
      suggestion: 'Suggestion',
      inquiry: 'Inquiry',
      technical_issue: 'Technical Issue',
      billing: 'Billing Issue',
      other: 'Other',
    };
    return labels[type] || type;
  };

  const getDepartmentLabel = (dept: string) => {
    const labels: { [key: string]: string } = {
      hr: 'Human Resources',
      it: 'Information Technology',
      finance: 'Finance',
      operations: 'Operations',
      customer_service: 'Customer Service',
      legal: 'Legal',
      marketing: 'Marketing',
    };
    return labels[dept] || dept;
  };

  const getContactMethodLabel = (method: string) => {
    const labels: { [key: string]: string } = {
      email: 'Email',
      phone: 'Phone',
      both: 'Both Email and Phone',
    };
    return labels[method] || method;
  };

  return (
    <Paper elevation={3} sx={{ p: 4, maxWidth: 800, mx: 'auto' }}>
      <Typography variant="h4" gutterBottom>
        Review Your Submission
      </Typography>
      <Typography variant="body1" color="text.secondary" paragraph>
        Please review all information before submitting. You can go back to make changes if needed.
      </Typography>

      <Alert severity="success" sx={{ mb: 3 }}>
        <Typography variant="body2">
          All required fields have been completed. Your form is ready for submission.
        </Typography>
      </Alert>

      <Grid container spacing={3}>
        {/* Personal Information */}
        <Grid item xs={12} md={6}>
          <Typography variant="h6" gutterBottom>
            Personal Information
          </Typography>
          <Box sx={{ bgcolor: 'grey.50', p: 2, borderRadius: 1 }}>
            <Typography variant="body2">
              <strong>Name:</strong> {formData.firstName} {formData.lastName}
            </Typography>
            <Typography variant="body2">
              <strong>Email:</strong> {formData.email}
            </Typography>
            <Typography variant="body2">
              <strong>Phone:</strong> {formData.phone}
            </Typography>
          </Box>
        </Grid>

        {/* Request Details */}
        <Grid item xs={12} md={6}>
          <Typography variant="h6" gutterBottom>
            Request Details
          </Typography>
          <Box sx={{ bgcolor: 'grey.50', p: 2, borderRadius: 1 }}>
            <Typography variant="body2" gutterBottom>
              <strong>Type:</strong> {getRequestTypeLabel(formData.requestType)}
            </Typography>
            <Typography variant="body2" gutterBottom component="div">
              <strong>Priority:</strong>{' '}
              <Chip
                label={formData.priority.charAt(0).toUpperCase() + formData.priority.slice(1)}
                color={getPriorityColor(formData.priority) as any}
                size="small"
              />
            </Typography>
            <Typography variant="body2">
              <strong>Subject:</strong> {formData.subject}
            </Typography>
          </Box>
        </Grid>

        {/* Description */}
        <Grid item xs={12}>
          <Typography variant="h6" gutterBottom>
            Description
          </Typography>
          <Box sx={{ bgcolor: 'grey.50', p: 2, borderRadius: 1 }}>
            <Typography variant="body2" sx={{ whiteSpace: 'pre-wrap' }}>
              {formData.description}
            </Typography>
          </Box>
        </Grid>

        {/* Additional Information */}
        <Grid item xs={12} md={6}>
          <Typography variant="h6" gutterBottom>
            Additional Information
          </Typography>
          <Box sx={{ bgcolor: 'grey.50', p: 2, borderRadius: 1 }}>
            <Typography variant="body2" gutterBottom>
              <strong>Department:</strong> {getDepartmentLabel(formData.department)}
            </Typography>
            <Typography variant="body2">
              <strong>Preferred Contact:</strong> {getContactMethodLabel(formData.preferredContact)}
            </Typography>
          </Box>
        </Grid>

        {/* Attachments */}
        <Grid item xs={12} md={6}>
          <Typography variant="h6" gutterBottom>
            Attachments
          </Typography>
          <Box sx={{ bgcolor: 'grey.50', p: 2, borderRadius: 1 }}>
            {formData.attachments.length > 0 ? (
              formData.attachments.map((attachment, index) => (
                <Typography key={index} variant="body2">
                  • {attachment}
                </Typography>
              ))
            ) : (
              <Typography variant="body2" color="text.secondary">
                No attachments provided
              </Typography>
            )}
          </Box>
        </Grid>

        {/* Terms Accepted */}
        <Grid item xs={12}>
          <Divider sx={{ my: 2 }} />
          <Typography variant="body2" color="text.secondary" component="div">
            <strong>Terms & Conditions:</strong>{' '}
            {formData.termsAccepted ? (
              <Chip label="Accepted" color="success" size="small" />
            ) : (
              <Chip label="Not Accepted" color="error" size="small" />
            )}
          </Typography>
        </Grid>
      </Grid>
    </Paper>
  );
}
