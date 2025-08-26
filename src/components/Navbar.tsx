import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md fixed w-full z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex items-center">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-purple-700 font-bold text-2xl">
                AInnovate
              </span>
            </Link>
          </div>
          
          {/* Desktop menu */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-gray-700 hover:text-blue-600 transition-colors px-3 py-2 text-sm font-medium">Home</Link>
            <Link to="/about" className="text-gray-700 hover:text-blue-600 transition-colors px-3 py-2 text-sm font-medium">About Us</Link>
            <Link to="/services" className="text-gray-700 hover:text-blue-600 transition-colors px-3 py-2 text-sm font-medium">Services</Link>
            <Link to="/case-studies" className="text-gray-700 hover:text-blue-600 transition-colors px-3 py-2 text-sm font-medium">Case Studies</Link>
            <Link to="/blog" className="text-gray-700 hover:text-blue-600 transition-colors px-3 py-2 text-sm font-medium">Blog</Link>
            <Link to="/careers" className="text-gray-700 hover:text-blue-600 transition-colors px-3 py-2 text-sm font-medium">Careers</Link>
            <Link to="/contact" className="bg-gradient-to-r from-purple-700 to-black text-white px-4 py-2 rounded-md text-sm font-medium hover:from-purple-500 hover:to-purple-900 transition-colors">
              Contact Us
            </Link>
          </div>
          
          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-blue-600 focus:outline-none"
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>
      
      {/* Mobile menu */}
      <div className={`md:hidden ${isOpen ? 'block' : 'hidden'}`}>
        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white">
          <Link to="/" className="block px-3 py-2 text-gray-700 hover:text-blue-600 font-medium" onClick={() => setIsOpen(false)}>Home</Link>
          <Link to="/about" className="block px-3 py-2 text-gray-700 hover:text-blue-600 font-medium" onClick={() => setIsOpen(false)}>About Us</Link>
          <Link to="/services" className="block px-3 py-2 text-gray-700 hover:text-blue-600 font-medium" onClick={() => setIsOpen(false)}>Services</Link>
          <Link to="/case-studies" className="block px-3 py-2 text-gray-700 hover:text-blue-600 font-medium" onClick={() => setIsOpen(false)}>Case Studies</Link>
          <Link to="/blog" className="block px-3 py-2 text-gray-700 hover:text-blue-600 font-medium" onClick={() => setIsOpen(false)}>Blog</Link>
          <Link to="/careers" className="block px-3 py-2 text-gray-700 hover:text-blue-600 font-medium" onClick={() => setIsOpen(false)}>Careers</Link>
          <Link to="/contact" className="block px-3 py-2 bg-gradient-to-r from-purple-700 to-black text-white rounded-md font-medium" onClick={() => setIsOpen(false)}>Contact Us</Link>
        </div>
      </div>
    </nav>
  );
}
