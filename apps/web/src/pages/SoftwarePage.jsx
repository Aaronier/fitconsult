import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { Code, Monitor, Server, Shield, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { motion } from 'framer-motion';

export default function SoftwarePage() {
  const products = [
    {
      title: 'Outputbooks',
      description: 'Cloud-based accounting software with invoicing, expense tracking, and financial reporting.',
      image: 'https://horizons-cdn.hostinger.com/2a44bf5a-ca4d-4b4a-a8a7-8a3255381a1f/4c916c72b97fd86e90ccd0aa5020d6eb.webp'
    },
    {
      title: 'Tally',
      description: 'Comprehensive accounting solution with team collaboration and multi-user support.',
      image: 'https://horizons-cdn.hostinger.com/2a44bf5a-ca4d-4b4a-a8a7-8a3255381a1f/f2f76f347eba840c39547071303043de.jpg'
    },
    {
      title: 'QuickBooks',
      description: 'Enterprise-grade accounting software with advanced reporting and financial analytics.',
      image: "https://horizons-cdn.hostinger.com/2a44bf5a-ca4d-4b4a-a8a7-8a3255381a1f/42b59c4cdca9802aa6bf3148302d59af.png"
    },
    {
      title: 'Manager',
      description: 'Multi-platform accounting solution accessible on desktop, tablet, and mobile devices.',
      image: 'https://horizons-cdn.hostinger.com/2a44bf5a-ca4d-4b4a-a8a7-8a3255381a1f/7025ea10f8468cfc0da7525a31065e41.jpg'
    },
    {
      title: 'Manager',
      description: 'Multi-platform accounting solution accessible on desktop, tablet, and mobile devices.',
      image: 'https://horizons-cdn.hostinger.com/2a44bf5a-ca4d-4b4a-a8a7-8a3255381a1f/7025ea10f8468cfc0da7525a31065e41.jpg'
    }
  ];

  const technicalHighlights = [
    'Full-stack development with modern frameworks (React, Node.js, Python)',
    'Microservices architecture and containerization (Docker, Kubernetes)',
    'DevOps automation and CI/CD pipeline implementation',
    'Cloud-native application development and migration strategies',
    'Database design and optimization (SQL, NoSQL, distributed systems)',
    'Performance monitoring and system reliability engineering'
  ];

  const posFeatures = [
    'High-performance processing unit for seamless transactions',
    'High-resolution touchscreen monitor for intuitive operation',
    'Durable mechanical keyboard and precision mouse',
    'Secure, heavy-duty cash drawer with automated integration',
    'Plug-and-play compatibility with major accounting software'
  ];

  return (
    <>
      <Helmet>
        <title>Business Software & IT Solutions - FitConsult</title>
        <meta name="description" content="Custom software development, accounting products, and complete POS hardware setups. Technology solutions that drive operational efficiency." />
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />

        <section className="relative py-20 bg-muted overflow-hidden">
          <div className="absolute inset-0 z-0 opacity-20">
            <img 
              src="https://images.unsplash.com/photo-1634836023845-eddbfe9937da"
              alt="Software development and technology"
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
                Business Software & IT
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                Industry-leading accounting software and complete hardware solutions tailored to your business requirements. We deliver technology that drives operational efficiency and competitive advantage.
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
                <h2 className="text-3xl font-bold mb-6">Our capabilities</h2>
                <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                  We bring deep technical expertise across the full software development lifecycle, from requirements analysis and architecture design through implementation, testing, and ongoing support.
                </p>
                <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                  Our team specializes in deploying scalable, secure, and maintainable systems that integrate seamlessly with your existing technology stack while positioning you for future growth.
                </p>
                <Button asChild size="lg" className="text-base">
                  <Link to="/request-form">
                    Discuss your project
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
                <h2 className="text-3xl font-bold mb-6">Technical expertise</h2>
                <div className="space-y-3">
                  {technicalHighlights.map((highlight, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Code size={14} className="text-primary" />
                      </div>
                      <p className="text-muted-foreground">{highlight}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Software Products Grid */}
        <section className="py-24 bg-muted">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mb-16"
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Featured Accounting Solutions</h2>
              <p className="text-lg text-muted-foreground max-w-2xl">
                Powerful, scalable software products designed to streamline your financial operations and provide real-time business insights.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {products.map((product, index) => (
                <motion.div
                  key={product.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card className="overflow-hidden group border-0 shadow-md hover:shadow-xl transition-all duration-300 h-full flex flex-col bg-card">
                    <div className="aspect-[16/10] overflow-hidden bg-secondary relative">
                      <img 
                        src={product.image} 
                        alt={product.title} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                      />
                      <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors duration-300" />
                    </div>
                    <CardContent className="p-8 flex-grow flex flex-col">
                      <h3 className="text-2xl font-bold mb-3">{product.title}</h3>
                      <p className="text-muted-foreground leading-relaxed flex-grow">
                        {product.description}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* POS Setup Section */}
        <section className="py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="order-2 lg:order-1"
              >
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
                  <Monitor size={16} />
                  Hardware Solutions
                </div>
                <h2 className="text-3xl md:text-4xl font-bold mb-6">Complete POS System Setup</h2>
                <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                  Equip your storefront with our enterprise-grade Point of Sale hardware bundle. Designed for reliability and speed, this complete setup includes everything you need to process transactions efficiently and manage your retail operations.
                </p>
                
                <div className="space-y-4 mb-10">
                  {posFeatures.map((feature, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center mt-0.5">
                        <CheckCircle2 size={16} className="text-primary" />
                      </div>
                      <p className="text-foreground font-medium">{feature}</p>
                    </div>
                  ))}
                </div>

                <Button asChild size="lg" className="text-base">
                  <Link to="/request-form">
                    Request a quote
                    <ArrowRight size={20} className="ml-2" />
                  </Link>
                </Button>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="order-1 lg:order-2 relative"
              >
                <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent rounded-3xl transform translate-x-4 translate-y-4 -z-10"></div>
                <div className="bg-card rounded-3xl border shadow-xl overflow-hidden p-8">
                  <img 
                    src="https://horizons-cdn.hostinger.com/2a44bf5a-ca4d-4b4a-a8a7-8a3255381a1f/1a62196e2d6e4335c32211bbfdcc22a3.jpg" 
                    alt="Professional retail POS setup showing tablet with POS interface, receipt printer, barcode scanner, and keyboard in a modern retail environment" 
                    className="w-full h-auto object-contain drop-shadow-sm hover:scale-[1.02] transition-transform duration-500"
                  />
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        <section className="py-20 bg-primary text-primary-foreground">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl font-bold mb-6">Ready to upgrade your systems?</h2>
              <p className="text-lg mb-8 opacity-90 leading-relaxed">
                Let's discuss your technical requirements and explore how we can deliver the software and infrastructure your business needs.
              </p>
              <Button asChild size="lg" variant="secondary" className="text-base">
                <Link to="/request-form">
                  Start your project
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