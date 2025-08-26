import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const testimonials = [
  {
    id: 1,
    quote: "AInnovate transformed our approach to inventory management. Their AI solution has saved us millions in carrying costs while improving product availability.",
    author: "Sarah Johnson",
    title: "Supply Chain Director",
    company: "Global Retail Inc.",
    avatar: "https://randomuser.me/api/portraits/women/45.jpg"
  },
  {
    id: 2,
    quote: "The predictive maintenance system developed by AInnovate reduced our equipment downtime by 78%. Their team's expertise in both AI and our industry was invaluable.",
    author: "Michael Chen",
    title: "CTO",
    company: "Manufacturing Excellence",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg"
  },
  {
    id: 3,
    quote: "Working with AInnovate was seamless from start to finish. They delivered a sophisticated NLP solution that revolutionized our customer service capabilities.",
    author: "Emily Rodriguez",
    title: "Customer Experience Lead",
    company: "TechServices Global",
    avatar: "https://randomuser.me/api/portraits/women/68.jpg"
  }
];

export default function Testimonials() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  return (
    <section className="py-24 bg-gradient-to-r from-black via-purple-950 to-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            className="text-3xl md:text-4xl font-bold mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            Client <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-purple-600">Testimonials</span>
          </motion.h2>
          <motion.p 
            className="text-xl text-gray-300 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Hear what our clients have to say about our AI solutions
          </motion.p>
        </div>
        
        <div ref={ref} className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div 
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="bg-gray-800 p-8 rounded-xl relative"
            >
              <div className="absolute -top-6 left-8">
                <div className="w-12 h-12 bg-gradient-to-r from-purple-800 to-purple-950 rounded-full flex items-center justify-center">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M9.18 7.18C7.93 7.68 7 8.82 7 10.26V13H10V21H3V13C3 9.44 5.19 6.47 8.4 5.18L9.18 7.18ZM20.18 7.18C18.93 7.68 18 8.82 18 10.26V13H21V21H14V13C14 9.44 16.19 6.47 19.4 5.18L20.18 7.18Z" fill="white"/>
                  </svg>
                </div>
              </div>
              <p className="text-gray-300 mb-6 mt-4">"{testimonial.quote}"</p>
              <div className="flex items-center">
                <img 
                  src={testimonial.avatar} 
                  alt={testimonial.author}
                  className="w-12 h-12 rounded-full mr-4 object-cover"
                />
                <div>
                  <h4 className="font-semibold">{testimonial.author}</h4>
                  <p className="text-sm text-gray-400">{testimonial.title}, {testimonial.company}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-16 text-center">
          <motion.div
            className="inline-flex items-center bg-gray-800 rounded-lg p-2 pr-4"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.6 }}
          >
            <div className="flex -space-x-2 mr-4">
              <img className="w-10 h-10 rounded-full border-2 border-gray-800" src="https://randomuser.me/api/portraits/men/1.jpg" alt="" />
              <img className="w-10 h-10 rounded-full border-2 border-gray-800" src="https://randomuser.me/api/portraits/women/2.jpg" alt="" />
              <img className="w-10 h-10 rounded-full border-2 border-gray-800" src="https://randomuser.me/api/portraits/men/3.jpg" alt="" />
              <img className="w-10 h-10 rounded-full border-2 border-gray-800" src="https://randomuser.me/api/portraits/women/4.jpg" alt="" />
            </div>
            <div className="text-left">
              <p className="text-sm font-medium">Join 200+ companies</p>
              <p className="text-xs text-gray-400">Transforming with our AI solutions</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
