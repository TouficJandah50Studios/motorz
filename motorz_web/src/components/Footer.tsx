import React from 'react';
import { Link } from 'react-router-dom';
import { 
  PhoneIcon, 
  EnvelopeIcon, 
  MapPinIcon 
} from '@heroicons/react/24/outline';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    cars: [
      { name: 'Cars for Sale', href: '/listings/cars' },
      { name: 'Car for Rent', href: '/listings/cars/rent' },
      { name: 'Boats', href: '/listings/boats' },
      { name: 'Motorcycles', href: '/listings/motorcycles' },
    ],
    other: [
      { name: 'Parts', href: '/listings/parts' },
      { name: 'Show Rooms', href: '/showrooms' },
      { name: 'Services', href: '/listings/services' },
      { name: 'Diecasts', href: '/listings/diecasts' },
    ],
    social: [
      { name: 'Instagram', href: '#' },
      { name: 'Facebook', href: '#' },
      { name: 'Twitter', href: '#' },
      { name: 'YouTube', href: '#' },
    ]
  };

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="col-span-1 lg:col-span-1">
            <div className="bg-blue-600 text-white px-3 py-2 rounded-lg font-bold text-xl inline-block mb-4">
              MOTORZ
            </div>
            <p className="text-gray-300 mb-4">
              Motorz Website And App Are The Largest Online Marketplaces For Cars, Boats, And Motorcycles. Buy And Sell Your Car, Boat, Motorcycles, Also Their Parts And The Services For Them.
            </p>
            <div className="space-y-2">
              <div className="flex items-center text-gray-300">
                <PhoneIcon className="h-5 w-5 mr-2" />
                <span>+965 1234 5678</span>
              </div>
              <div className="flex items-center text-gray-300">
                <EnvelopeIcon className="h-5 w-5 mr-2" />
                <span>info@motorzkw.com</span>
              </div>
              <div className="flex items-center text-gray-300">
                <MapPinIcon className="h-5 w-5 mr-2" />
                <span>Kuwait City, Kuwait</span>
              </div>
            </div>
          </div>

          {/* Cars Section */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Cars</h3>
            <ul className="space-y-2">
              {footerLinks.cars.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-gray-300 hover:text-white transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Other Section */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Other</h3>
            <ul className="space-y-2">
              {footerLinks.other.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-300 hover:text-white transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Section */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Social</h3>
            <ul className="space-y-2">
              {footerLinks.social.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-300 hover:text-white transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
            
            {/* App Download Buttons */}
            <div className="mt-6 space-y-2">
              <h4 className="text-sm font-medium mb-2">Download Our App</h4>
              <div className="flex flex-col space-y-2">
                <Link to="#" className="inline-block">
                  <div className="bg-black rounded-lg px-3 py-2 flex items-center space-x-2 hover:bg-gray-800 transition-colors">
                    <div className="text-white">
                      <div className="text-xs">Download on the</div>
                      <div className="text-sm font-semibold">App Store</div>
                    </div>
                  </div>
                </Link>
                <Link to="#" className="inline-block">
                  <div className="bg-black rounded-lg px-3 py-2 flex items-center space-x-2 hover:bg-gray-800 transition-colors">
                    <div className="text-white">
                      <div className="text-xs">Get it on</div>
                      <div className="text-sm font-semibold">Google Play</div>
                    </div>
                  </div>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © {currentYear} Motorz with ❤️ By{' '}
              <Link to="#" className="text-blue-400 hover:text-blue-300">
                PixelDev
              </Link>
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <Link to="/privacy" className="text-gray-400 hover:text-white text-sm transition-colors">
                Privacy Policy
              </Link>
              <Link to="/terms" className="text-gray-400 hover:text-white text-sm transition-colors">
                Terms of Service
              </Link>
              <Link to="/contact" className="text-gray-400 hover:text-white text-sm transition-colors">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;