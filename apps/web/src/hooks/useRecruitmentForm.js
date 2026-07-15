import { useState } from 'react';
import emailjs from '@emailjs/browser';

const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const COMPANY_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_COMPANY_TEMPLATE_ID; // shared with request form's internal notification
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

// URL to your PHP endpoint on Hostinger, e.g. https://yourdomain.com/submit.php
const SUBMIT_ENDPOINT = import.meta.env.VITE_SUBMIT_ENDPOINT;

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 2MB
const ALLOWED_TYPES = [
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
];

export function useRecruitmentForm() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const validateCvFile = (file) => {
    if (!file) {
      return 'Please upload your CV';
    }
    if (!ALLOWED_TYPES.includes(file.type)) {
      return 'CV must be a PDF or Word document (.pdf, .doc, .docx)';
    }
    if (file.size > MAX_FILE_SIZE) {
      return 'CV file must be under 5MB';
    }
    return null;
  };

  const submitApplication = async (formData, cvFile) => {
    setIsLoading(true);
    setError(null);
    setSuccess(false);

    try {
      // Upload file + form data together to Hostinger in one request
      const body = new FormData();
      body.append('full_name', formData.full_name);
      body.append('email', formData.email);
      body.append('phone', formData.phone);
      body.append('position', formData.position);
      body.append('linkedin', formData.linkedin || '');
      body.append('cv', cvFile);

      const response = await fetch(SUBMIT_ENDPOINT, {
        method: 'POST',
        body,
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.error || 'Failed to submit application. Please try again.');
      }

      // Notify by email, now that we have the CV's public URL
      const message = `
Name: ${formData.full_name}
Email: ${formData.email}
Phone: ${formData.phone}
Position: ${formData.position}
LinkedIn: ${formData.linkedin || 'Not provided'}
CV: ${data.cv_url}
      `.trim();

      await emailjs.send(
        SERVICE_ID,
        COMPANY_TEMPLATE_ID,
        {
          subject: 'New job application',
          message,
        },
        { publicKey: PUBLIC_KEY }
      );

      setSuccess(true);
      return { success: true };
    } catch (err) {
      const errorMessage = err?.text || err?.message || 'Failed to submit application. Please try again.';
      setError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setIsLoading(false);
    }
  };

  const resetForm = () => {
    setError(null);
    setSuccess(false);
  };

  return {
    isLoading,
    error,
    success,
    submitApplication,
    validateCvFile,
    resetForm,
  };
}
