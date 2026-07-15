import { useState } from 'react';
import emailjs from '@emailjs/browser';

const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID; // customer auto-reply
const COMPANY_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_COMPANY_TEMPLATE_ID; // internal notification, generic subject/message
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

export function useRequestForm() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const submitRequest = async (formData) => {
    setIsLoading(true);
    setError(null);
    setSuccess(false);

    const customerParams = {
      company_name: formData.company_name,
      contact_person_name: formData.contact_person_name,
      email: formData.email,
      phone: formData.phone,
      service_type: formData.service_type,
      project_description: formData.project_description,
    };

    const message = `
Company: ${formData.company_name}
Contact: ${formData.contact_person_name}
Email: ${formData.email}
Phone: ${formData.phone}
Service type: ${formData.service_type}
Description: ${formData.project_description}
    `.trim();

    try {
      await Promise.all([
        // Customer-facing auto-reply, keeps its own template/content
        emailjs.send(SERVICE_ID, TEMPLATE_ID, customerParams, { publicKey: PUBLIC_KEY }),
        // Internal notification, uses the shared generic subject/message template
        emailjs.send(
          SERVICE_ID,
          COMPANY_TEMPLATE_ID,
          { subject: 'New consultation request', message },
          { publicKey: PUBLIC_KEY }
        ),
      ]);

      setSuccess(true);
      return { success: true };
    } catch (err) {
      const errorMessage = err?.text || err?.message || 'Failed to submit request. Please try again.';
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
    submitRequest,
    resetForm
  };
}
