import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const blogPosts = [
  {
    id: 1,
    title: 'The Future of AI in Business: 2025 Trends',
    excerpt: 'Explore the emerging AI trends that will shape business operations and strategy in the coming year.',
    date: 'July 18, 2025',
    author: 'Dr. Alex Chen',
    authorRole: 'Chief AI Strategist',
    authorAvatar: 'https://randomuser.me/api/portraits/men/42.jpg',
    image: 'https://images.unsplash.com/photo-1639322537228-f710d846310a?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    category: 'AI Trends'
  },
  {
    id: 2,
    title: 'Implementing Ethical AI: A Framework for Businesses',
    excerpt: 'Learn how to develop and implement ethical AI systems that align with your organization\'s values and social responsibility.',
    date: 'July 10, 2025',
    author: 'Sophia Williams',
    authorRole: 'Ethics & Compliance Lead',
    authorAvatar: 'https://randomuser.me/api/portraits/women/23.jpg',
    image: 'https://images.unsplash.com/photo-1562788869-98dc8c33c29d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    category: 'Ethics'
  },
  {
    id: 3,
    title: 'Machine Learning for Small Business: A Practical Guide',
    excerpt: 'Discover how small and medium-sized businesses can leverage machine learning without enterprise-level resources.',
    date: 'July 5, 2025',
    author: 'Marcus Johnson',
    authorRole: 'SMB Solutions Architect',
    authorAvatar: 'https://randomuser.me/api/portraits/men/67.jpg',
    image: 'https://images.unsplash.com/photo-1621075160523-b936ad96132a?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    category: 'Machine Learning'
  }
];

export default function BlogPreview() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            className="text-3xl md:text-4xl font-bold mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            Latest <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-purple-700">Insights</span>
          </motion.h2>
          <motion.p 
            className="text-xl text-gray-600 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Stay updated with our thought leadership and AI industry knowledge
          </motion.p>
        </div>
        
        <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post, index) => (
            <motion.article 
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-shadow"
            >
              <div className="h-48 overflow-hidden">
                <img 
                  src={post.image} 
                  alt={post.title}
                  className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center mb-4">
                  <span className="text-xs font-semibold bg-blue-100 text-blue-800 px-2 py-1 rounded-full">
                    {post.category}
                  </span>
                  <span className="text-xs text-gray-500 ml-2">{post.date}</span>
                </div>
                <h3 className="text-xl font-bold mb-3 hover:text-blue-600 transition-colors">
                  <a href={`/blog/${post.id}`}>{post.title}</a>
                </h3>
                <p className="text-gray-600 mb-4 line-clamp-3">{post.excerpt}</p>
                <div className="flex items-center">
                  <img 
                    src={post.authorAvatar} 
                    alt={post.author} 
                    className="w-10 h-10 rounded-full object-cover mr-3"
                  />
                  <div>
                    <p className="text-sm font-medium">{post.author}</p>
                    <p className="text-xs text-gray-500">{post.authorRole}</p>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <motion.a
            href="/blog"
            className="inline-flex items-center justify-center px-6 py-3 border border-gray-300 shadow-sm text-base font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 transition-colors"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.8 }}
          >
            View All Articles
            <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
            </svg>
          </motion.a>
        </div>
      </div>
    </section>
  );
}
