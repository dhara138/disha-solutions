import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { BarChart3, Brain, Code, Database, Layers, Server } from 'lucide-react';

const services = [
  {
    id: 'strategy',
    icon: Brain,
    title: 'AI Strategy & Consulting',
    description: 'Develop a comprehensive AI roadmap aligned with your business goals. Our consultants analyze your needs, identify opportunities, and create a strategic plan for AI adoption.',
    color: 'blue'
  },
  {
    id: 'ml',
    icon: Code,
    title: 'Machine Learning Development',
    description: 'Custom ML solutions including NLP, computer vision, and predictive analytics. We build models that solve your specific business challenges and drive results.',
    color: 'indigo'
  },
  {
    id: 'analytics',
    icon: BarChart3,
    title: 'Data Analytics & BI',
    description: 'Transform raw data into actionable insights. Our data scientists help you understand patterns, trends, and correlations to make informed business decisions.',
    color: 'purple'
  },
  {
    id: 'integration',
    icon: Layers,
    title: 'AI Integration & Implementation',
    description: 'Seamlessly integrate AI solutions into your existing systems. We ensure smooth deployment, staff training, and minimal disruption to your operations.',
    color: 'pink'
  },
  {
    id: 'custom',
    icon: Database,
    title: 'Custom AI Solutions',
    description: 'Tailor-made AI applications for your unique business challenges. We design and develop solutions that address specific needs and deliver measurable ROI.',
    color: 'cyan'
  },
  {
    id: 'infrastructure',
    icon: Server,
    title: 'AI Infrastructure & MLOps',
    description: 'Build robust infrastructure for AI systems. We help set up scalable, reliable environments for developing, deploying, and monitoring ML models.',
    color: 'emerald'
  }
];

export default function Services() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  return (
    <section id="services" className="py-24 bg-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            className="text-3xl md:text-4xl font-bold mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-purple-700">Services</span>
          </motion.h2>
          <motion.p 
            className="text-xl text-gray-600 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Comprehensive AI solutions tailored to your business needs
          </motion.p>
        </div>
        
        <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 * index }}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
            >
              <div className="p-8">
                <div className={`w-14 h-14 rounded-lg bg-${service.color}-100 flex items-center justify-center mb-6`}>
                  <service.icon className={`text-${service.color}-600`} size={28} />
                </div>
                <h3 className="text-xl font-bold mb-4">{service.title}</h3>
                <p className="text-gray-600">{service.description}</p>
              </div>
              <div className={`bg-gradient-to-r from-${service.color}-600 to-${service.color}-700 py-4 px-8`}>
                <a href={`/services#${service.id}`} className="text-white font-medium flex items-center justify-between">
                  Learn more
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M4.16699 10H15.8337" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M10 4.16675L15.8333 10.0001L10 15.8334" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
