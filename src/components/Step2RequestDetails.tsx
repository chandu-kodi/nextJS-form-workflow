'use client';

import React from 'react';
import {
  Box,
  TextField,
  Typography,
  Paper,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  FormHelperText,
} from '@mui/material';
import { useFormContext } from './FormContext';

export default function Step2RequestDetails() {
  const { formData, errors, updateFormData } = useFormContext();

  const handleChange = (field: string) => (event: any) => {
    updateFormData({ [field]: event.target.value });
  };

  return (
    <Paper elevation={3} sx={{ p: 4, maxWidth: 600, mx: 'auto' }}>
      <Typography variant="h4" gutterBottom>
        Request Details
      </Typography>
      <Typography variant="body1" color="text.secondary" paragraph>
        Tell us about your request or grievance
      </Typography>

      <Box display="flex" flexDirection="column" gap={3}>
        <FormControl fullWidth error={!!errors.requestType}>
          <InputLabel>Request Type *</InputLabel>
          <Select
            value={formData.requestType}
            onChange={handleChange('requestType')}
            label="Request Type *"
          >
            <MenuItem value="">Select a type</MenuItem>
            <MenuItem value="complaint">Complaint</MenuItem>
            <MenuItem value="suggestion">Suggestion</MenuItem>
            <MenuItem value="inquiry">Inquiry</MenuItem>
            <MenuItem value="technical_issue">Technical Issue</MenuItem>
            <MenuItem value="billing">Billing Issue</MenuItem>
            <MenuItem value="other">Other</MenuItem>
          </Select>
          {errors.requestType && (
            <FormHelperText>{errors.requestType}</FormHelperText>
          )}
        </FormControl>

        <TextField
          fullWidth
          label="Subject"
          value={formData.subject}
          onChange={handleChange('subject')}
          error={!!errors.subject}
          helperText={errors.subject}
          required
        />

        <TextField
          fullWidth
          label="Description"
          multiline
          rows={6}
          value={formData.description}
          onChange={handleChange('description')}
          error={!!errors.description}
          helperText={errors.description || 'Please provide detailed information about your request'}
          required
        />

        <FormControl fullWidth error={!!errors.priority}>
          <InputLabel>Priority Level *</InputLabel>
          <Select
            value={formData.priority}
            onChange={handleChange('priority')}
            label="Priority Level *"
          >
            <MenuItem value="low">Low - Not urgent</MenuItem>
            <MenuItem value="medium">Medium - Standard priority</MenuItem>
            <MenuItem value="high">High - Urgent attention needed</MenuItem>
          </Select>
          {errors.priority && (
            <FormHelperText>{errors.priority}</FormHelperText>
          )}
        </FormControl>
      </Box>
    </Paper>
  );
}
