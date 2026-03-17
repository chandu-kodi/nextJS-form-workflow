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
  RadioGroup,
  FormControlLabel,
  Radio,
} from '@mui/material';
import { useFormContext } from './FormContext';

export default function Step3AdditionalInfo() {
  const { formData, errors, updateFormData } = useFormContext();

  const handleChange = (field: string) => (event: any) => {
    updateFormData({ [field]: event.target.value });
  };

  return (
    <Paper elevation={3} sx={{ p: 4, maxWidth: 600, mx: 'auto' }}>
      <Typography variant="h4" gutterBottom>
        Additional Information
      </Typography>
      <Typography variant="body1" color="text.secondary" paragraph>
        Provide additional details to help us process your request
      </Typography>

      <Box display="flex" flexDirection="column" gap={3}>
        <FormControl fullWidth error={!!errors.department}>
          <InputLabel>Department *</InputLabel>
          <Select
            value={formData.department}
            onChange={handleChange('department')}
            label="Department *"
          >
            <MenuItem value="">Select a department</MenuItem>
            <MenuItem value="hr">Human Resources</MenuItem>
            <MenuItem value="it">Information Technology</MenuItem>
            <MenuItem value="finance">Finance</MenuItem>
            <MenuItem value="operations">Operations</MenuItem>
            <MenuItem value="customer_service">Customer Service</MenuItem>
            <MenuItem value="legal">Legal</MenuItem>
            <MenuItem value="marketing">Marketing</MenuItem>
          </Select>
          {errors.department && (
            <FormHelperText>{errors.department}</FormHelperText>
          )}
        </FormControl>

        <TextField
          fullWidth
          label="Attachments (Optional)"
          placeholder="Enter file names or URLs"
          helperText="You can list multiple attachments separated by commas"
          value={formData.attachments.join(', ')}
          onChange={(e) => {
            const attachments = e.target.value
              .split(',')
              .map(item => item.trim())
              .filter(item => item.length > 0);
            updateFormData({ attachments });
          }}
        />

        <FormControl component="fieldset" error={!!errors.preferredContact}>
          <Typography component="legend" gutterBottom>
            Preferred Contact Method *
          </Typography>
          <RadioGroup
            row
            value={formData.preferredContact}
            onChange={handleChange('preferredContact')}
          >
            <FormControlLabel value="email" control={<Radio />} label="Email" />
            <FormControlLabel value="phone" control={<Radio />} label="Phone" />
            <FormControlLabel value="both" control={<Radio />} label="Both" />
          </RadioGroup>
          {errors.preferredContact && (
            <FormHelperText>{errors.preferredContact}</FormHelperText>
          )}
        </FormControl>
      </Box>
    </Paper>
  );
}
