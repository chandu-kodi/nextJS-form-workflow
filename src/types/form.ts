export interface FormData {
  // Personal Information
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  
  // Request Details
  requestType: string;
  subject: string;
  description: string;
  priority: 'low' | 'medium' | 'high';
  
  // Additional Information
  department: string;
  attachments: string[];
  preferredContact: 'email' | 'phone' | 'both';
  
  // Agreement
  termsAccepted: boolean;
}

export interface FormStep {
  id: number;
  title: string;
  description: string;
  fields: string[];
}

export interface FormErrors {
  [key: string]: string | undefined;
}

export type FormStepNumber = 1 | 2 | 3 | 4 | 5;
