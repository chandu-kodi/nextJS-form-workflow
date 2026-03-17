'use client';

import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';

export default function SuccessPage() {
  const searchParams = useSearchParams();
  const [referenceNumber, setReferenceNumber] = useState<string>('');
  const [isLoading, setIsLoading] = useState(true);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    const ref = searchParams.get('ref');
    if (ref) {
      setReferenceNumber(ref);
    }
    setIsLoading(false);
  }, [searchParams]);

  const handleNewSubmission = () => {
    window.location.replace('/form');
  };

  const handleGoHome = () => {
    window.location.replace('/');
  };

  if (!isMounted || isLoading) {
    return (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        minHeight: '100vh',
        fontSize: '18px',
        color: '#666',
        fontFamily: 'system-ui, -apple-system, sans-serif'
      }}>
        Loading...
      </div>
    );
  }

  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: '#f5f5f5',
      fontFamily: 'system-ui, -apple-system, sans-serif',
      padding: '2rem'
    }}>
      <div style={{
        maxWidth: '600px',
        margin: '0 auto',
        backgroundColor: 'white',
        padding: '2rem',
        borderRadius: '12px',
        boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
        textAlign: 'center'
      }}>
        {/* Success Icon */}
        <div style={{
          width: '80px',
          height: '80px',
          backgroundColor: '#4caf50',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '0 auto 1.5rem'
        }}>
          <svg width="40" height="40" viewBox="0 0 24 24" fill="white">
            <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z"/>
          </svg>
        </div>

        {/* Success Message */}
        <h1 style={{
          fontSize: '2rem',
          color: '#333',
          marginBottom: '1rem',
          fontWeight: '600'
        }}>
          Submission Successful!
        </h1>

        <p style={{
          fontSize: '1.1rem',
          color: '#666',
          marginBottom: '2rem',
          lineHeight: '1.5'
        }}>
          Thank you for submitting your request. We have received your submission and will process it according to our standard procedures.
        </p>

        {/* Reference Number */}
        {referenceNumber && (
          <div style={{
            backgroundColor: '#e8f5e8',
            border: '1px solid #4caf50',
            borderRadius: '8px',
            padding: '1rem',
            marginBottom: '2rem'
          }}>
            <p style={{
              margin: '0',
              fontSize: '1rem',
              color: '#333'
            }}>
              <strong>Reference Number:</strong>{' '}
              <span style={{
                backgroundColor: '#4caf50',
                color: 'white',
                padding: '0.25rem 0.75rem',
                borderRadius: '16px',
                fontSize: '0.9rem',
                fontWeight: 'bold',
                marginLeft: '0.5rem'
              }}>
                {referenceNumber}
              </span>
            </p>
            <p style={{
              margin: '0.5rem 0 0',
              fontSize: '0.85rem',
              color: '#666'
            }}>
              Please save this reference number for your records
            </p>
          </div>
        )}

        {/* Next Steps */}
        <div style={{
          backgroundColor: '#f8f9fa',
          borderRadius: '8px',
          padding: '1.5rem',
          marginBottom: '2rem',
          textAlign: 'left'
        }}>
          <h3 style={{
            margin: '0 0 1rem',
            fontSize: '1.2rem',
            color: '#333'
          }}>
            What happens next?
          </h3>
          <ul style={{
            margin: '0',
            paddingLeft: '1.5rem',
            color: '#666',
            lineHeight: '1.6'
          }}>
            <li>You will receive a confirmation email shortly</li>
            <li>Your request will be reviewed by the appropriate department</li>
            <li>We will contact you using your preferred method within 2-3 business days</li>
            <li>You can check the status of your request using your reference number</li>
          </ul>
        </div>

        {/* Action Buttons */}
        <div style={{
          display: 'flex',
          gap: '1rem',
          justifyContent: 'center',
          flexWrap: 'wrap'
        }}>
          <button
            onClick={handleNewSubmission}
            style={{
              backgroundColor: '#1976d2',
              color: 'white',
              border: 'none',
              padding: '0.75rem 2rem',
              fontSize: '1rem',
              borderRadius: '8px',
              cursor: 'pointer',
              fontWeight: '500'
            }}
          >
            Submit Another Request
          </button>
          <button
            onClick={handleGoHome}
            style={{
              backgroundColor: 'white',
              color: '#1976d2',
              border: '1px solid #1976d2',
              padding: '0.75rem 2rem',
              fontSize: '1rem',
              borderRadius: '8px',
              cursor: 'pointer',
              fontWeight: '500'
            }}
          >
            Go to Homepage
          </button>
        </div>

        {/* Footer Note */}
        <p style={{
          margin: '2rem 0 0',
          fontSize: '0.85rem',
          color: '#999'
        }}>
          If you have any questions, please contact our support team with your reference number.
        </p>
      </div>
    </div>
  );
}
