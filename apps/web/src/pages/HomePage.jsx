import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { Calculator, Code, Target, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import ServiceCard from '@/components/ServiceCard';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { motion } from 'framer-motion';
export default function HomePage() {
  const services = [{
    title: 'Finance & Tax Accounting',
    description: 'Expert financial advisory and tax optimization services to maximize your returns and ensure compliance.',
    icon: Calculator,
    link: '/finance',
    iconColor: 'text-blue-600'
  }, {
    title: 'Business Software & IT',
    description: 'Custom software solutions and IT infrastructure management tailored to your business needs.',
    icon: Code,
    link: '/software',
    iconColor: 'text-purple-600'
  }, {
    title: 'Management Consultancy',
    description: 'Strategic consulting to optimize operations, drive growth, and achieve measurable business results.',
    icon: Target,
    link: '/management',
    iconColor: 'text-green-600'
  }];
  return <>
      <Helmet>
        <title>FitConsult - Professional Business Consulting Services</title>
        <meta name="description" content="FitConsult provides expert consulting in Finance & Tax, Business Software & IT, and Management. Transform your business with our proven strategies." />
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />

        <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img src="https://images.unsplash.com/photo-1697638164340-6c5fc558bdf2" alt="Modern corporate office environment" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/85 to-background/60"></div>
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
            <motion.div initial={{
            opacity: 0,
            y: 20
          }} animate={{
            opacity: 1,
            y: 0
          }} transition={{
            duration: 0.6
          }} className="max-w-3xl">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight" style={{
              letterSpacing: '-0.02em'
            }}>
                Transform your business with expert consulting
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground mb-8 leading-relaxed max-w-2xl">FiT Consult delivers specialized expertise in Finance &amp; Tax, Business Software and IT Support, and Management Consultancy to help organizations achieve sustainable growth.</p>
              <div className="flex flex-wrap gap-4">
                <Button asChild size="lg" className="text-base">
                  <Link to="/request-form">
                    Contact us
                    <ArrowRight size={20} className="ml-2" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="text-base">
                  <a href="#servicesss">Explore services</a>
                </Button>
              </div>
            </motion.div>
          </div>
        </section>

        <section id="servicesss" className="py-20 bg-muted">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div initial={{
            opacity: 0,
            y: 20
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: true
          }} transition={{
            duration: 0.6
          }} className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Our expertise</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Comprehensive consulting services designed to address your most critical business challenges
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service, index) => <motion.div key={service.title} initial={{
              opacity: 0,
              y: 20
            }} whileInView={{
              opacity: 1,
              y: 0
            }} viewport={{
              once: true
            }} transition={{
              duration: 0.5,
              delay: index * 0.1
            }}>
                  <ServiceCard {...service} />
                </motion.div>)}
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <motion.div initial={{
              opacity: 0,
              x: -20
            }} whileInView={{
              opacity: 1,
              x: 0
            }} viewport={{
              once: true
            }} transition={{
              duration: 0.6
            }}>
                <h2 className="text-3xl md:text-4xl font-bold mb-6">Why choose FiT Consult?</h2>
                <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                  With almost a decade of experience serving businesses across industries, we bring proven methodologies and deep domain expertise to every engagement.
                </p>
                <div className="space-y-6">
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Industry-leading expertise</h3>
                    <p className="text-muted-foreground">Our consultants average 8+ years of specialized experience in their respective domains.</p>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Measurable results</h3>
                    <p className="text-muted-foreground">We focus on delivering quantifiable business outcomes.</p>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Tailored solutions</h3>
                    <p className="text-muted-foreground">Every engagement is customized to your unique business context and strategic objectives.</p>
                  </div>
                </div>
              </motion.div>

              <motion.div initial={{
              opacity: 0,
              x: 20
            }} whileInView={{
              opacity: 1,
              x: 0
            }} viewport={{
              once: true
            }} transition={{
              duration: 0.6
            }} className="grid grid-cols-2 gap-6">
                <div className="bg-card p-6 rounded-2xl shadow-lg border">
                  <div className="text-4xl font-bold text-primary mb-2">107+</div>
                  <div className="text-sm text-muted-foreground">Projects completed</div>
                </div>
                <div className="bg-card p-6 rounded-2xl shadow-lg border mt-8">
                  <div className="text-4xl font-bold text-primary mb-2">94%</div>
                  <div className="text-sm text-muted-foreground">Client satisfaction</div>
                </div>
                <div className="bg-card p-6 rounded-2xl shadow-lg border">
                  <div className="text-4xl font-bold text-primary mb-2">47</div>
                  <div className="text-sm text-muted-foreground">Industry experts</div>
                </div>
              {/*                <div className="bg-card p-6 rounded-2xl shadow-lg border mt-8">
                  <div className="text-4xl font-bold text-primary mb-2">3.7x</div>
                  <div className="text-sm text-muted-foreground">Average results</div>
                </div>
                <div className="bg-card p-6 rounded-2xl shadow-lg border mt-8">
                  <div className="text-4xl font-bold text-primary mb-2">3.7x</div>
                  <div className="text-sm text-muted-foreground">Average results</div>
              </div>
*/}               
              </motion.div>
            </div>
          </div>
        </section>

        <section className="py-20 bg-primary text-primary-foreground">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div initial={{
            opacity: 0,
            y: 20
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: true
          }} transition={{
            duration: 0.6
          }}>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to transform your business?</h2>
              <p className="text-lg mb-8 opacity-90 leading-relaxed">
                Connect with our consultants to discuss how we can help you achieve your strategic objectives.
              </p>
              <Button asChild size="lg" variant="secondary" className="text-base">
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
    </>;
}