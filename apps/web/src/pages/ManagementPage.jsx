import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { Target, TrendingUp, Users, Lightbulb, ArrowRight, UserCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import CaseStudyCard from '@/components/CaseStudyCard';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { motion } from 'framer-motion';

export default function ManagementPage() {
  const approach = [
    {
      icon: Target,
      title: 'Strategic alignment',
      description: 'Ensure initiatives align with your long-term business objectives and market positioning'
    },
    {
      icon: TrendingUp,
      title: 'Business data analytics',
      description: 'Leverage analytics and benchmarking to inform recommendations and track progress'
    },
    {
      icon: Users,
      title: 'Change management',
      description: 'Guide organizational transformation with proven frameworks and stakeholder engagement'
    },
    {
      icon: Lightbulb,
      title: 'Other services',
      description: 'Mergers and acquisitions, Liquidation, Business registration services, Business plan, Grant proposal, Negotiations'
    },
    {
      icon: UserCheck,
      title: 'Recruitment services',
      description: 'hiring new employees or talents and training',
      link: '/recruitment'
    }
  ];

  {/* const caseStudies = [
    {
      title: 'Manufacturing efficiency transformation',
      description: 'Implemented lean manufacturing principles and process automation for a mid-sized manufacturer, resulting in significant operational improvements.',
      metrics: [
        { value: '28%', label: 'Cost reduction' },
        { value: '41%', label: 'Cycle time' },
        { value: '92%', label: 'Quality score' }
      ]
    },
    {
      title: 'Retail expansion strategy',
      description: 'Developed multi-channel growth strategy for regional retailer entering new markets, including site selection and operational playbooks.',
      metrics: [
        { value: '12', label: 'New locations' },
        { value: '$8.3M', label: 'First-year revenue' },
        { value: '17%', label: 'Market share' }
      ]
    }
  ];  */}

  return (
    <>
      <Helmet>
        <title>Management Consultancy Services - FiT Consult</title>
        <meta name="description" content="Strategic management consulting to optimize operations, drive growth, and deliver measurable business results. Change management, strategy, and operational excellence." />
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />

        <section className="relative py-20 bg-muted overflow-hidden">
          <div className="absolute inset-0 z-0 opacity-20">
            <img 
              src="https://images.unsplash.com/photo-1690192079529-9fd57e5b24d0"
              alt="Business consulting and strategy"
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
                Management Consultancy
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                Strategic consulting services designed to optimize operations, accelerate growth, and deliver measurable business outcomes. We partner with organizations to navigate complex challenges and capitalize on market opportunities.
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
                <h2 className="text-3xl font-bold mb-6">Our consulting approach</h2>
                <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                  We take a collaborative, outcomes-focused approach to management consulting. Rather than prescribing one-size-fits-all solutions, we work closely with your team to understand your unique context, challenges, and objectives.
                </p>
                <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                  Our methodology combines strategic frameworks with practical implementation support, ensuring recommendations translate into real business value. We measure success by your results, not just our deliverables.
                </p>
                <Button asChild size="lg" className="text-base">
                  <Link to="/request-form">
                    Start a conversation
                    <ArrowRight size={20} className="ml-2" />
                  </Link>
                </Button>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="space-y-6"
              >
                {approach.map((item, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <item.icon size={24} className="text-primary" />
                    </div>

                    <div>
                     <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                     <p className="text-muted-foreground">{item.description}</p>

                     {item.link && (
                      <a 
                        href={item.link}
                        className="inline-flex items-center gap-2 mt-3 text-primary font-medium hover:underline"
                      >
                        Learn More <ArrowRight size={16} />
                      </a>
                      )}
                    </div>
                  </div>
))}
              </motion.div>
            </div>
          </div>
        </section>

       {/* <section className="py-20 bg-muted">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl font-bold mb-4">Case studies</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Real results from recent consulting engagements
              </p>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {caseStudies.map((study, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <CaseStudyCard {...study} />
                </motion.div>
              ))}
            </div>
          </div>
        </section>

         <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="text-center"
              >
                <div className="text-4xl font-bold text-primary mb-2">87%</div>
                <p className="text-muted-foreground">of clients report ROI within first year</p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="text-center"
              >
                <div className="text-4xl font-bold text-primary mb-2">32%</div>
                <p className="text-muted-foreground">average improvement in key metrics</p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-center"
              >
                <div className="text-4xl font-bold text-primary mb-2">147</div>
                <p className="text-muted-foreground">successful transformation projects</p>
              </motion.div>
            </div>
          </div>
        </section> */}

        <section className="py-20 bg-primary text-primary-foreground">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl font-bold mb-6">Partner with us</h2>
              <p className="text-lg mb-8 opacity-90 leading-relaxed">
                Discover how our management consulting services can help you achieve your strategic objectives and drive sustainable growth.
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
    </>
  );
}