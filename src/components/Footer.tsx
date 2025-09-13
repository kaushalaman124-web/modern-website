import { Phone, Mail, MapPin, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

const Footer = () => {
  const socialLinks = [
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Instagram, href: "https://www.instagram.com/kaushal_electronic/", label: "Instagram" },
  { icon: Linkedin, href: "#", label: "LinkedIn" }];


  const quickLinks = [
  { name: "Home", href: "#home" },
  { name: "Products", href: "#products" },
  { name: "Services", href: "#services" },
  { name: "About", href: "#about" },
  { name: "Contact", href: "#contact" }];


  const products = [
  "Inverter Batteries",
  "Solar Panels",
  "Solar Plants",
  "Battery Backup Systems",
  "Grid-Tie Inverters"];


  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center">
              <div className="ml-3 text-xl font-bold">
                <span className="text-white font-bold text-xl">KE</span>
              </div>
              <span className="ml-3 text-xl font-bold">Kaushal Electronics</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Your trusted partner for premium solar energy solutions. 
              Bringing sustainable power to homes and businesses.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social) =>
              <a
                key={social.label}
                href={social.href}
                className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-green-600 transition-colors"
                aria-label={social.label}>

                  <social.icon className="w-5 h-5" />
                </a>
              )}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) =>
              <li key={link.name}>
                  <a
                  href={link.href}
                  className="text-gray-400 hover:text-green-400 transition-colors text-sm">

                    {link.name}
                  </a>
                </li>
              )}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Products</h3>
            <ul className="space-y-2">
              {products.map((product) =>
              <li key={product}>
                  <a
                  href="#products"
                  className="text-gray-400 hover:text-green-400 transition-colors text-sm">

                    {product}
                  </a>
                </li>
              )}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Info</h3>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <Phone className="w-5 h-5 text-green-400 mt-0.5 flex-shrink-0" />
                <div className="text-sm text-gray-400">
                  <div>+919415056568</div>
                  <div>+919682745075</div>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Mail className="w-5 h-5 text-green-400 mt-0.5 flex-shrink-0" />
                <div className="text-sm text-gray-400">
                  <div>info@kaushalelectronics.com</div>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-green-400 mt-0.5 flex-shrink-0" />
                <div className="text-sm text-gray-400">
                  <div>236, Dariyapur Road, Sultanpur</div>
                  <div>NAka Bypass, Durgapuri Colony, Ayodhya</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-sm text-gray-400 mb-4 md:mb-0">
              © 2024 Kausahl Electronics. All rights reserved.
            </div>
            <div className="flex space-x-6 text-sm">
              <a href="#" className="text-gray-400 hover:text-green-400 transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-400 hover:text-green-400 transition-colors">
                Terms of Service
              </a>
              <a href="#" className="text-gray-400 hover:text-green-400 transition-colors">
                Warranty
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>);

};

export default Footer;