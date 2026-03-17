import { z } from 'zod';

// Step 1: Personal Information
export const personalInfoSchema = z.object({
  firstName: z.string().min(2, 'First name must be at least 2 characters'),
  lastName: z.string().min(2, 'Last name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().regex(/^\+?[\d\s-()]+$/, 'Please enter a valid phone number'),
});

// Step 2: Request Details
export const requestDetailsSchema = z.object({
  requestType: z.string().min(1, 'Please select a request type'),
  subject: z.string().min(5, 'Subject must be at least 5 characters'),
  description: z.string().min(20, 'Description must be at least 20 characters'),
  priority: z.enum(['low', 'medium', 'high'], {
    required_error: 'Please select a priority level',
  }),
});

// Step 3: Additional Information
export const additionalInfoSchema = z.object({
  department: z.string().min(1, 'Please select a department'),
  attachments: z.array(z.string()).optional(),
  preferredContact: z.enum(['email', 'phone', 'both'], {
    required_error: 'Please select a preferred contact method',
  }),
});

// Step 4: Agreement
export const agreementSchema = z.object({
  termsAccepted: z.boolean().refine((val) => val === true, {
    message: 'You must accept the terms and conditions',
  }),
});

// Complete form schema
export const completeFormSchema = z.object({
  ...personalInfoSchema.shape,
  ...requestDetailsSchema.shape,
  ...additionalInfoSchema.shape,
  ...agreementSchema.shape,
});

export type PersonalInfoFormData = z.infer<typeof personalInfoSchema>;
export type RequestDetailsFormData = z.infer<typeof requestDetailsSchema>;
export type AdditionalInfoFormData = z.infer<typeof additionalInfoSchema>;
export type AgreementFormData = z.infer<typeof agreementSchema>;
export type CompleteFormData = z.infer<typeof completeFormSchema>;
