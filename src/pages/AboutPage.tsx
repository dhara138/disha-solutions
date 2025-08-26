import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import Layout from "../components/Layout";

const team = [
  {
    name: 'Dr. Sarah Chen',
    role: 'Founder & CEO',
    image: 'https://randomuser.me/api/portraits/women/33.jpg',
    bio: 'Former AI Research Lead at Google with 15+ years experience in machine learning and AI strategy.'
  },
  {
    name: 'Michael Rodriguez',
    role: 'CTO',
    image: 'https://randomuser.me/api/portraits/men/54.jpg',
    bio: 'Machine learning expert with a background in developing scalable AI solutions for enterprise clients.'
  },
  {
    name: 'Jessica Wong',
    role: 'Director of Data Science',
    image: 'https://randomuser.me/api/portraits/women/55.jpg',
    bio: 'PhD in Statistical Machine Learning with expertise in NLP and computer vision applications.'
  },
  {
    name: 'David Park',
    role: 'Head of AI Solutions',
    image: 'https://randomuser.me/api/portraits/men/36.jpg',
    bio: 'Former tech lead at Microsoft specializing in AI integration and implementation strategies.'
  },
  {
    name: 'Emma Thompson',
    role: 'VP of Client Success',
    image: 'https://randomuser.me/api/portraits/women/65.jpg',
    bio: 'Focused on ensuring our AI solutions deliver measurable ROI and exceed client expectations.'
  },
  {
    name: 'Robert Chen',
    role: 'Lead AI Engineer',
    image: 'https://randomuser.me/api/portraits/men/22.jpg',
    bio: 'Deep learning specialist with expertise in building custom AI models for complex business problems.'
  }
];

export default function AboutPage() {
  const { ref: missionRef, inView: missionInView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const { ref: statsRef, inView: statsInView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const { ref: teamRef, inView: teamInView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <Layout>
      {/* Hero Section */}
      <section className="pt-20 pb-32 bg-gradient-to-r from-black via-purple-900 to-black text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              About <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-purple-600">AInnovate</span>
            </h1>
            <p className="text-xl text-gray-300 mb-8">
              We're on a mission to democratize AI and help businesses of all sizes leverage the power of artificial intelligence.
            </p>
          </div>
        </div>
      </section>
      
      {/* Mission & Vision */}
      <section ref={missionRef} className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={missionInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl font-bold mb-6">Our Mission</h2>
              <p className="text-gray-700 text-lg mb-6">
                At AInnovate, we're dedicated to making advanced AI technology accessible, practical, and impactful for businesses of all sizes. We believe that AI has the power to transform industries and drive unprecedented growth and efficiency.
              </p>
              <p className="text-gray-700 text-lg mb-6">
                Our mission is to bridge the gap between cutting-edge AI research and practical business applications, delivering solutions that create real value and competitive advantage for our clients.
              </p>
              <h2 className="text-3xl font-bold mb-6 mt-12">Our Vision</h2>
              <p className="text-gray-700 text-lg">
                We envision a future where AI is seamlessly integrated into every aspect of business operations, empowering organizations to make better decisions, serve their customers more effectively, and achieve their full potential.
              </p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={missionInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600/30 to-indigo-600/30 rounded-2xl blur-xl transform -rotate-3"></div>
              <div className="relative bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
                <div className="grid grid-cols-2 gap-6">
                  <div className="col-span-2">
                    <h3 className="text-xl font-bold mb-4">Our Values</h3>
                  </div>
                  
                  <div className="bg-gray-50 p-4 rounded-xl">
                    <h4 className="font-semibold text-blue-600 mb-2">Innovation</h4>
                    <p className="text-gray-700">Pushing the boundaries of what's possible with AI technology</p>
                  </div>
                  
                  <div className="bg-gray-50 p-4 rounded-xl">
                    <h4 className="font-semibold text-indigo-600 mb-2">Integrity</h4>
                    <p className="text-gray-700">Committed to ethical AI development and transparent client relationships</p>
                  </div>
                  
                  <div className="bg-gray-50 p-4 rounded-xl">
                    <h4 className="font-semibold text-purple-600 mb-2">Excellence</h4>
                    <p className="text-gray-700">Delivering exceptional quality in every solution we build</p>
                  </div>
                  
                  <div className="bg-gray-50 p-4 rounded-xl">
                    <h4 className="font-semibold text-pink-600 mb-2">Collaboration</h4>
                    <p className="text-gray-700">Working closely with clients to understand their unique challenges</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
      
      {/* Stats */}
      <section ref={statsRef} className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <motion.div 
              className="text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={statsInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
            >
              <div className="text-4xl md:text-5xl font-bold text-blue-600 mb-2">200+</div>
              <div className="text-gray-700">Clients Served</div>
            </motion.div>
            
            <motion.div 
              className="text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={statsInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <div className="text-4xl md:text-5xl font-bold text-indigo-600 mb-2">50+</div>
              <div className="text-gray-700">AI Experts</div>
            </motion.div>
            
            <motion.div 
              className="text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={statsInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <div className="text-4xl md:text-5xl font-bold text-purple-600 mb-2">98%</div>
              <div className="text-gray-700">Client Satisfaction</div>
            </motion.div>
            
            <motion.div 
              className="text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={statsInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <div className="text-4xl md:text-5xl font-bold text-pink-600 mb-2">12</div>
              <div className="text-gray-700">Industry Awards</div>
            </motion.div>
          </div>
        </div>
      </section>
      
      {/* Team */}
      <section ref={teamRef} className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Meet Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-purple-700">Team</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Industry experts with a passion for AI innovation
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={teamInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-gray-50 rounded-xl overflow-hidden hover:shadow-lg transition-shadow"
              >
                <div className="aspect-w-3 aspect-h-2">
                  <img 
                    src={member.image} 
                    alt={member.name}
                    className="w-full h-64 object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-1">{member.name}</h3>
                  <p className="text-blue-600 font-medium mb-4">{member.role}</p>
                  <p className="text-gray-700">{member.bio}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
