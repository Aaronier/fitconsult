import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { useNavigate } from 'react-router-dom';
import { Send, Upload, FileText, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import FormField from '@/components/FormField';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useRecruitmentForm } from '@/hooks/useRecruitmentForm';
import { toast } from 'sonner';
import { motion } from 'framer-motion';

export default function RecruitmentPage() {
  const navigate = useNavigate();
  const { isLoading, submitApplication, validateCvFile } = useRecruitmentForm();

  // Timestamp of when the form was rendered — used to catch bots that submit instantly
  const [formLoadTime] = useState(Date.now());

  const [formData, setFormData] = useState({
    full_name: '',
    email: '',
    phone: '',
    position: '',
    linkedin: '',
    // Honeypot field — real users never see or fill this in
    website: '',
  });

  const [cvFile, setCvFile] = useState(null);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const fileError = validateCvFile(file);
    if (fileError) {
      setErrors(prev => ({ ...prev, cv: fileError }));
      setCvFile(null);
      e.target.value = '';
      return;
    }

    setErrors(prev => ({ ...prev, cv: '' }));
    setCvFile(file);
  };

  const removeFile = () => {
    setCvFile(null);
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.full_name.trim()) {
      newErrors.full_name = 'Full name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email address is invalid';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    }

    if (!formData.position.trim()) {
      newErrors.position = 'Position applying for is required';
    }

    const cvError = validateCvFile(cvFile);
    if (cvError) {
      newErrors.cv = cvError;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Honeypot check — silently pretend success if a bot filled the hidden field
    if (formData.website) {
      resetFormState();
      toast.success('Your application has been submitted successfully');
      setTimeout(() => navigate('/'), 1500);
      return;
    }

    // Timing check — real users take at least a few seconds to fill out a form
    if (Date.now() - formLoadTime < 3000) {
      toast.error('Please take a moment to review your application before submitting');
      return;
    }

    if (!validateForm()) {
      toast.error('Please fill in all required fields correctly');
      return;
    }

    const { website, ...submissionData } = formData;
    const result = await submitApplication(submissionData, cvFile);

    if (result.success) {
      toast.success('Your application has been submitted successfully');
      resetFormState();
      setTimeout(() => navigate('/'), 1500);
    } else {
      toast.error(result.error || 'Failed to submit application. Please try again.');
    }
  };

  const resetFormState = () => {
    setFormData({
      full_name: '',
      email: '',
      phone: '',
      position: '',
      linkedin: '',
      website: '',
    });
    setCvFile(null);
  };

  return (
    <>
      <Helmet>
        <title>Apply Now - FiT Consult Recruitment</title>
        <meta name="description" content="Apply for open positions at FiT Consult. Upload your CV and take the next step in your career with us." />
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
                  Apply now
                </h1>
                <p className="text-xl text-muted-foreground">
                  Take the next step in your career. Share your details and CV, and our recruitment team will be in touch.
                </p>
              </div>

              <div className="bg-card rounded-2xl border p-8 md:p-10">
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Honeypot field */}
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
                    label="Full name"
                    name="full_name"
                    value={formData.full_name}
                    onChange={handleChange}
                    error={errors.full_name}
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
                      placeholder="you@example.com"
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
                    label="Position applying for"
                    name="position"
                    value={formData.position}
                    onChange={handleChange}
                    error={errors.position}
                    required
                    placeholder="e.g. Software Developer"
                  />

                  <FormField
                    label="LinkedIn profile"
                    name="linkedin"
                    value={formData.linkedin}
                    onChange={handleChange}
                    error={errors.linkedin}
                    placeholder="https://linkedin.com/in/yourname (optional)"
                  />

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      CV / Resume <span className="text-destructive">*</span>
                    </label>

                    {!cvFile ? (
                      <label
                        htmlFor="cv-upload"
                        className="flex flex-col items-center justify-center gap-2 border-2 border-dashed rounded-xl p-8 cursor-pointer hover:border-primary transition-colors"
                      >
                        <Upload size={24} className="text-muted-foreground" />
                        <span className="text-sm text-muted-foreground">
                          Click to upload your CV (PDF or Word, max 5MB)
                        </span>
                        <input
                          id="cv-upload"
                          type="file"
                          accept=".pdf,.doc,.docx"
                          onChange={handleFileChange}
                          className="hidden"
                        />
                      </label>
                    ) : (
                      <div className="flex items-center justify-between border rounded-xl p-4">
                        <div className="flex items-center gap-3">
                          <FileText size={20} className="text-primary" />
                          <span className="text-sm truncate max-w-xs">{cvFile.name}</span>
                          <span className="text-xs text-muted-foreground">
                            ({(cvFile.size / 1024).toFixed(0)} KB)
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={removeFile}
                          className="text-muted-foreground hover:text-destructive transition-colors"
                          aria-label="Remove file"
                        >
                          <X size={18} />
                        </button>
                      </div>
                    )}

                    {errors.cv && (
                      <p className="text-sm text-destructive mt-2">{errors.cv}</p>
                    )}
                  </div>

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
                          Submit application
                          <Send size={18} className="ml-2" />
                        </>
                      )}
                    </Button>
                  </div>
                </form>
              </div>

              <p className="text-center text-sm text-muted-foreground mt-6">
                We typically respond to applications within 2 business days
              </p>
            </motion.div>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
}
