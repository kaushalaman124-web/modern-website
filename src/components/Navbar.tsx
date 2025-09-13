import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Menu, X, Phone, Mail } from 'lucide-react';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'Products', href: '#products' },
  { name: 'Services', href: '#services' },
  { name: 'About', href: '#about' },
  { name: 'Contact', href: '#contact' }];


  return (
    <nav className="bg-white shadow-lg fixed w-full top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0 flex items-center">
              <img
                src="https://newoaks.s3.us-west-1.amazonaws.com/NewOaks/5500/5989e4ad-ca8d-4afc-bf82-8ad617770630.jpeg"
                alt="Kaushal Electronics Logo"
                className="w-10 h-10 rounded-lg object-contain bg-white" />


              <span className="ml-3 text-xl font-bold text-gray-800">Kaushal Electronics</span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) =>
            <a
              key={link.name}
              href={link.href}
              className="text-gray-700 hover:text-green-600 px-3 py-2 text-sm font-medium transition-colors">

                {link.name}
              </a>
            )}
            <div className="flex items-center space-x-4 text-sm">
              <div className="flex items-center text-gray-600">
                <Phone className="w-4 h-4 mr-1" />
                <span>+91 9682745075</span>
              </div>
              <Button size="sm" className="bg-green-600 hover:bg-green-700">
                Get Quote
              </Button>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 hover:text-gray-900 focus:outline-none">

              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen &&
        <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t">
              {navLinks.map((link) =>
            <a
              key={link.name}
              href={link.href}
              className="text-gray-700 hover:text-green-600 block px-3 py-2 text-base font-medium"
              onClick={() => setIsMenuOpen(false)}>

                  {link.name}
                </a>
            )}
              <div className="pt-4 pb-2 border-t border-gray-200">
                <div className="flex items-center px-3 py-2 text-sm text-gray-600">
                  <Phone className="w-4 h-4 mr-2" />
                  <span>+1-234-567-8900</span>
                </div>
                <div className="px-3 py-2">
                  <Button size="sm" className="w-full bg-green-600 hover:bg-green-700">
                    Get Quote
                  </Button>
                </div>
              </div>
            </div>
          </div>
        }
      </div>
    </nav>);

};

export default Navbar;