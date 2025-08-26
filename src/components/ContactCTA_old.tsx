import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useRef } from 'react';
import emailjs from 'emailjs-com';
//import emailjs from 'emailjs/browser';

export default function ContactCTA() {

  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1
  });
  ////////// old code using emailjs 
  const form = useRef<HTMLFormElement>(null);
   
  const sendEmail = (e: React.FormEvent) => {
    e.preventDefault();

     if (!form.current) return;
   emailjs.sendForm(
       'service_8j7fpp8',
       'template_9p751vp',
       form.current,
       'rg5oxtLC4pFwjbDyy'
     )

     .then((result) => {
      console.log('Email sent:', result.text);
      alert("Message sent successfully!");
      form.current?.reset(); // optional: clear form
    })
    .catch((error) => {
      console.error('Email error:', error.text);
      alert("Failed to send message.");
    });
  };
  //////////
  return (
    
    <section ref={ref} className="py-20 bg-gradient-to-r from-black via-purple-800 to-black relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-white/10 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-white/10 rounded-full blur-3xl transform -translate-x-1/2 translate-y-1/2"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="lg:flex lg:items-center lg:justify-between">
          <motion.div 
            className="lg:w-1/2 mb-10 lg:mb-0"
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Ready to transform your business with AI?
            </h2>
            <p className="text-blue-100 text-lg mb-8 max-w-lg">
              Schedule a consultation with our experts to discuss how our AI solutions can address your specific business challenges.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="/contact" className="bg-white text-purple-900 font-bold py-3 px-8 rounded-md hover:bg-gray-100 transition-all shadow-lg hover:shadow-xl">
                Request a Consultation
              </a>
              <a href="/services" className="bg-transparent border-2 border-white text-white font-bold py-3 px-8 rounded-md hover:bg-white/10 transition-all">
                Explore Services
              </a>
            </div>
          </motion.div>
          
          <motion.div 
            className="lg:w-2/5"
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="bg-white/10 backdrop-blur-md p-8 rounded-xl border border-white/20">
              <form ref={form} onSubmit={sendEmail}>  
                 {/*   */}
                <div className="mb-4">
                  <label htmlFor="name" className="block text-blue-100 text-sm font-medium mb-2">Full Name</label>
                  <input 
                    type="text" 
                    id="name" name="name"
                    className="w-full px-4 py-3 bg-white/20 border border-blue-300/30 rounded-md text-white placeholder-blue-200 focus:outline-none focus:ring-2 focus:ring-white"
                    placeholder="John Smith"
                  />
                </div>
                <div className="mb-4">
                  <label htmlFor="email" className="block text-blue-100 text-sm font-medium mb-2">Email Address</label>
                  <input 
                    type="email" 
                    id="email" name="email"
                    className="w-full px-4 py-3 bg-white/20 border border-blue-300/30 rounded-md text-white placeholder-blue-200 focus:outline-none focus:ring-2 focus:ring-white"
                    placeholder="john@company.com"
                  />
                </div>
                <div className="mb-4">
                  <label htmlFor="company" className="block text-blue-100 text-sm font-medium mb-2">Company</label>
                  <input 
                    type="text" 
                    id="company" name="company"
                    className="w-full px-4 py-3 bg-white/20 border border-blue-300/30 rounded-md text-white placeholder-blue-200 focus:outline-none focus:ring-2 focus:ring-white"
                    placeholder="Your Company"
                  />
                </div>
                <div className="mb-6">
                  <label htmlFor="message" className="block text-blue-100 text-sm font-medium mb-2">How can we help?</label>
                  <textarea 
                    id="message" name="message"
                    rows={3}
                    className="w-full px-4 py-3 bg-white/20 border border-blue-300/30 rounded-md text-white placeholder-blue-200 focus:outline-none focus:ring-2 focus:ring-white"
                    placeholder="Tell us about your project..."
                  ></textarea>
                </div>
                <button 
                  type="submit"
                  className="w-full bg-white text-purple-900 font-bold py-3 px-6 rounded-md hover:bg-gray-100 transition-colors shadow-lg"
                  >
                  Submit Request
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
    
  );
}
