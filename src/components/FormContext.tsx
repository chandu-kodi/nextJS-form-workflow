'use client';

import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { FormData, FormErrors } from '@/types/form';
import { completeFormSchema } from '@/lib/validation';

interface FormContextType {
  formData: FormData;
  errors: FormErrors;
  currentStep: number;
  isSubmitting: boolean;
  updateFormData: (data: Partial<FormData>) => void;
  updateErrors: (errors: FormErrors) => void;
  setCurrentStep: (step: number) => void;
  setIsSubmitting: (submitting: boolean) => void;
  saveDraft: () => void;
  loadDraft: () => void;
  clearDraft: () => void;
  validateStep: (step: number) => boolean;
}

const initialFormData: FormData = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  requestType: '',
  subject: '',
  description: '',
  priority: 'medium',
  department: '',
  attachments: [],
  preferredContact: 'email',
  termsAccepted: false,
};

const FormContext = createContext<FormContextType | undefined>(undefined);

type FormAction =
  | { type: 'UPDATE_FORM_DATA'; payload: Partial<FormData> }
  | { type: 'UPDATE_ERRORS'; payload: FormErrors }
  | { type: 'SET_CURRENT_STEP'; payload: number }
  | { type: 'SET_SUBMITTING'; payload: boolean }
  | { type: 'LOAD_DRAFT'; payload: FormData };

function formReducer(state: FormData, action: FormAction): FormData {
  switch (action.type) {
    case 'UPDATE_FORM_DATA':
      return { ...state, ...action.payload };
    case 'LOAD_DRAFT':
      return action.payload;
    default:
      return state;
  }
}

export function FormProvider({ children }: { children: React.ReactNode }) {
  const [formData, dispatch] = useReducer(formReducer, initialFormData);
  const [errors, setErrors] = React.useState<FormErrors>({});
  const [currentStep, setCurrentStep] = React.useState(1);
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  const updateFormData = (data: Partial<FormData>) => {
    dispatch({ type: 'UPDATE_FORM_DATA', payload: data });
  };

  const updateErrors = (newErrors: FormErrors) => {
    setErrors(newErrors);
  };

  const saveDraft = () => {
    localStorage.setItem('formDraft', JSON.stringify(formData));
  };

  const loadDraft = () => {
    const draft = localStorage.getItem('formDraft');
    if (draft) {
      try {
        const parsedDraft = JSON.parse(draft);
        dispatch({ type: 'LOAD_DRAFT', payload: parsedDraft });
      } catch (error) {
        console.error('Failed to load draft:', error);
      }
    }
  };

  const clearDraft = () => {
    localStorage.removeItem('formDraft');
  };

  const validateStep = (step: number): boolean => {
    try {
      let stepData: any = {};
      
      switch (step) {
        case 1:
          stepData = {
            firstName: formData.firstName,
            lastName: formData.lastName,
            email: formData.email,
            phone: formData.phone,
          };
          const personalSchema = completeFormSchema.pick({
            firstName: true,
            lastName: true,
            email: true,
            phone: true,
          });
          personalSchema.parse(stepData);
          break;
        case 2:
          stepData = {
            requestType: formData.requestType,
            subject: formData.subject,
            description: formData.description,
            priority: formData.priority,
          };
          const requestSchema = completeFormSchema.pick({
            requestType: true,
            subject: true,
            description: true,
            priority: true,
          });
          requestSchema.parse(stepData);
          break;
        case 3:
          stepData = {
            department: formData.department,
            preferredContact: formData.preferredContact,
          };
          const additionalSchema = completeFormSchema.pick({
            department: true,
            preferredContact: true,
          });
          additionalSchema.parse(stepData);
          break;
        case 4:
          stepData = {
            termsAccepted: formData.termsAccepted,
          };
          const agreementSchema = completeFormSchema.pick({
            termsAccepted: true,
          });
          agreementSchema.parse(stepData);
          break;
        case 5:
          // Step 5 is review - no validation needed, just check if all data is present
          return !!(formData.firstName && formData.lastName && formData.email && 
                  formData.phone && formData.requestType && formData.subject && 
                  formData.description && formData.priority && formData.department && 
                  formData.preferredContact && formData.termsAccepted);
        default:
          return false;
      }
      
      updateErrors({});
      return true;
    } catch (error) {
      if (error instanceof Error && 'errors' in error) {
        const zodError = error as any;
        const newErrors: FormErrors = {};
        zodError.errors?.forEach((err: any) => {
          newErrors[err.path[0]] = err.message;
        });
        updateErrors(newErrors);
      }
      return false;
    }
  };

  useEffect(() => {
    loadDraft();
  }, []);

  const value: FormContextType = {
    formData,
    errors,
    currentStep,
    isSubmitting,
    updateFormData,
    updateErrors,
    setCurrentStep,
    setIsSubmitting,
    saveDraft,
    loadDraft,
    clearDraft,
    validateStep,
  };

  return <FormContext.Provider value={value}>{children}</FormContext.Provider>;
}

export function useFormContext() {
  const context = useContext(FormContext);
  if (context === undefined) {
    throw new Error('useFormContext must be used within a FormProvider');
  }
  return context;
}
