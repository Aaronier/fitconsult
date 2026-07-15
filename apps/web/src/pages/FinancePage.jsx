import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { Calculator, TrendingUp, Shield, FileText, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import BenefitsList from '@/components/BenefitsList';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { motion } from 'framer-motion';

export default function FinancePage() {
  const benefits = [
    {
      title: 'Tax optimization strategies',
      description: 'Minimize tax liabilities through strategic planning and utilization of available deductions and credits.'
    },
    {
      title: 'Financial compliance',
      description: 'Ensure adherence to regulatory requirements and avoid costly penalties with our compliance expertise.'
    },
    {
      title: 'Strategic financial planning',
      description: 'Develop long-term financial strategies aligned with your business goals and market conditions.'
    },
    {
      title: 'Cash flow management',
      description: 'Optimize working capital and improve liquidity through sophisticated cash flow analysis and forecasting.'
    }
  ];

  const expertiseAreas = [
    { icon: Calculator, title: 'Corporate taxation', description: 'Tax planning for corporations and SMEs' },
    { icon: TrendingUp, title: 'Financial modeling', description: 'Build robust financial models for strategic decision-making' },
    { icon: Shield, title: 'Risk management', description: 'Identify and mitigate financial risks across operations' },
    { icon: FileText, title: 'Systems Audit', description: 'Provision of comprehensive audit fo systems and business processes' }
  ];

  return (
    <>
      <Helmet>
        <title>Finance & Tax Accounting Services - FitConsult</title>
        <meta name="description" content="Expert finance and tax consulting services. Tax optimization, financial planning, compliance, and strategic advisory for businesses of all sizes." />
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />

        <section className="relative py-20 bg-muted overflow-hidden">
          <div className="absolute inset-0 z-0 opacity-20">
            <img 
              src="https://images.unsplash.com/photo-1626054165894-be2779f52260"
              alt="Financial analysis and accounting"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-3xl"
            >
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight" style={{ letterSpacing: '-0.02em' }}>
                Finance & Tax Accounting
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                Comprehensive financial advisory and tax optimization services designed to maximize returns, ensure compliance, and support your strategic growth objectives.
              </p>
            </motion.div>
          </div>
        </section>

        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <h2 className="text-3xl font-bold mb-6">Our approach</h2>
                <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                  We combine technical accounting expertise with strategic business insight to deliver financial solutions that drive measurable value. Our team stays current with evolving tax codes and regulations to ensure your business remains compliant while optimizing financial performance.
                </p>
                <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                  Whether you need assistance with tax planning, financial reporting, or strategic advisory, we provide tailored solutions that align with your business objectives and industry context.
                </p>
                <Button asChild size="lg" className="text-base">
                  <Link to="/request-form">
                    Request a consultation
                    <ArrowRight size={20} className="ml-2" />
                  </Link>
                </Button>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <h2 className="text-3xl font-bold mb-6">Key benefits</h2>
                <BenefitsList benefits={benefits} />
              </motion.div>
            </div>
          </div>
        </section>

        <section className="py-20 bg-muted">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl font-bold mb-4">Areas of expertise</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Specialized capabilities across the full spectrum of financial and tax advisory services
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {expertiseAreas.map((area, index) => (
                <motion.div
                  key={area.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-card p-6 rounded-2xl border"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <area.icon size={24} className="text-primary" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold mb-2">{area.title}</h3>
                      <p className="text-muted-foreground">{area.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl font-bold mb-6">Get started today</h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Connect with our finance and tax specialists to discuss your needs and explore how we can support your business.
              </p>
              <Button asChild size="lg" className="text-base">
                <Link to="/request-form">
                  Schedule a consultation
                  <ArrowRight size={20} className="ml-2" />
                </Link>
              </Button>
            </motion.div>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
}