'use server';

export async function submitForm(formData: any) {
  try {
    console.log('Server action: submitForm called with:', formData);
    
    // Simulate processing time
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // Generate a reference number
    const referenceNumber = `REQ-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
    
    console.log('Generated reference number:', referenceNumber);
    
    // Return success instead of redirecting for now
    return {
      success: true,
      referenceNumber,
      message: 'Form submitted successfully'
    };
    
  } catch (error) {
    console.error('Server action error:', error);
    return {
      success: false,
      error: 'Failed to submit form. Please try again.'
    };
  }
}

export async function saveDraftToServer(formData: any) {
  try {
    // In a real application, you would save this to a database
    // associated with the user's session or account
    
    console.log('Draft saved to server:', formData);
    
    return { success: true, message: 'Draft saved successfully' };
  } catch (error) {
    console.error('Draft save error:', error);
    return { success: false, message: 'Failed to save draft' };
  }
}
