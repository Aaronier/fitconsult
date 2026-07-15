import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { useNavigate } from 'react-router-dom';
import { Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import FormField from '@/components/FormField';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useRequestForm } from '@/hooks/useRequestForm';
import { toast } from 'sonner';
import { motion } from 'framer-motion';

export default function RequestFormPage() {
  const navigate = useNavigate();
  const { isLoading, submitRequest } = useRequestForm();

  // Timestamp of when the form was rendered — used to catch bots that submit instantly
  const [formLoadTime] = useState(Date.now());

  const [formData, setFormData] = useState({
    company_name: '',
    contact_person_name: '',
    email: '',
    phone: '',
    service_type: '',
    project_description: '',
    // Honeypot field — real users never see or fill this in.
    // Bots that auto-fill every input on the page will fill it, exposing themselves.
    website: '',
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.company_name.trim()) {
      newErrors.company_name = 'Company name is required';
    }
    
    if (!formData.contact_person_name.trim()) {
      newErrors.contact_person_name = 'Contact person name is required';
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email address is invalid';
    }
    
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    }
    
    if (!formData.service_type) {
      newErrors.service_type = 'Please select a service type';
    }
    
    if (!formData.project_description.trim()) {
      newErrors.project_description = 'Project description is required';
    }
    
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Honeypot check — if this hidden field has any value, it was filled by a bot.
    // Silently pretend success so the bot doesn't learn to avoid the field.
    if (formData.website) {
      setFormData({
        company_name: '',
        contact_person_name: '',
        email: '',
        phone: '',
        service_type: '',
        project_description: '',
        website: '',
      });
      toast.success('Your request has been submitted successfully');
      setTimeout(() => {
        navigate('/');
      }, 1500);
      return;
    }

    // Timing check — real users take at least a few seconds to fill out a form.
    // Instant submissions are almost always automated.
    if (Date.now() - formLoadTime < 3000) {
      toast.error('Please take a moment to review your request before submitting');
      return;
    }
    
    if (!validateForm()) {
      toast.error('Please fill in all required fields correctly');
      return;
    }

    // Strip the honeypot field before sending — it's not real form data
    const { website, ...submissionData } = formData;
    const result = await submitRequest(submissionData);
    
    if (result.success) {
      toast.success('Your request has been submitted successfully');
      setFormData({
        company_name: '',
        contact_person_name: '',
        email: '',
        phone: '',
        service_type: '',
        project_description: '',
        website: '',
      });
      setTimeout(() => {
        navigate('/');
      }, 1500);
    } else {
      toast.error(result.error || 'Failed to submit request. Please try again.');
    }
  };

  return (
    <>
      <Helmet>
        <title>Request Consultation - FiTConsult</title>
        <meta name="description" content="Request a consultation with FitConsult. Get in touch with our experts in Finance, Software, or Management consulting." />
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />

        <section className="py-20 flex-grow">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="text-center mb-12">
                <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight" style={{ letterSpacing: '-0.02em' }}>
                  Request a consultation
                </h1>
                <p className="text-xl text-muted-foreground">
                  Share your requirements and our team will connect with you to discuss how we can help
                </p>
              </div>

              <div className="bg-card rounded-2xl border p-8 md:p-10">
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Honeypot field — hidden from real users via CSS, visible to bots that parse the DOM */}
                  <div
                    style={{ position: 'absolute', left: '-9999px', top: '-9999px' }}
                    aria-hidden="true"
                  >
                    <label htmlFor="website">Website</label>
                    <input
                      type="text"
                      id="website"
                      name="website"
                      value={formData.website}
                      onChange={handleChange}
                      tabIndex={-1}
                      autoComplete="off"
                    />
                  </div>

                  <FormField
                    label="Company name"
                    name="company_name"
                    value={formData.company_name}
                    onChange={handleChange}
                    error={errors.company_name}
                    required
                    placeholder="Your company name"
                  />

                  <FormField
                    label="Contact person name"
                    name="contact_person_name"
                    value={formData.contact_person_name}
                    onChange={handleChange}
                    error={errors.contact_person_name}
                    required
                    placeholder="Your full name"
                  />

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      label="Email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      error={errors.email}
                      required
                      placeholder="you@company.com"
                    />

                    <FormField
                      label="Phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      error={errors.phone}
                      required
                      placeholder="+233 123-4567"
                    />
                  </div>

                  <FormField
                    label="Service type"
                    name="service_type"
                    type="select"
                    value={formData.service_type}
                    onChange={handleChange}
                    error={errors.service_type}
                    required
                    placeholder="Select a service"
                    options={['Finance & Tax', 'Software & IT', 'Management Consultancy', 'Recruitment Service']}
                  />

                  <FormField
                    label="Project description"
                    name="project_description"
                    type="textarea"
                    value={formData.project_description}
                    onChange={handleChange}
                    error={errors.project_description}
                    required
                    placeholder="Tell us about your project and what you're looking to achieve"
                    rows={6}
                  />

                  <div className="pt-4">
                    <Button 
                      type="submit" 
                      size="lg" 
                      className="w-full text-base"
                      disabled={isLoading}
                    >
                      {isLoading ? (
                        'Submitting...'
                      ) : (
                        <>
                          Submit request
                          <Send size={18} className="ml-2" />
                        </>
                      )}
                    </Button>
                  </div>
                </form>
              </div>

              <p className="text-center text-sm text-muted-foreground mt-6">
                We typically respond to requests within 24 business hours
              </p>
            </motion.div>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
}
