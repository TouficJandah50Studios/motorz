import React from 'react';
import { 
  MagnifyingGlassIcon,
  ChatBubbleLeftRightIcon,
  ShoppingCartIcon,
  Cog6ToothIcon
} from '@heroicons/react/24/outline';

interface Step {
  id: number;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
}

const HowItWorks: React.FC = () => {
  const steps: Step[] = [
    {
      id: 1,
      title: 'Search',
      description: 'Browse through thousands of listings or use our advanced search filters to find exactly what you need.',
      icon: MagnifyingGlassIcon,
      color: 'bg-blue-500'
    },
    {
      id: 2,
      title: 'Contact',
      description: 'Get in touch with sellers directly through WhatsApp, phone calls, or our messaging system.',
      icon: ChatBubbleLeftRightIcon,
      color: 'bg-green-500'
    },
    {
      id: 3,
      title: 'Buy/Rent',
      description: 'Complete your purchase or rental agreement safely with our trusted verification system.',
      icon: ShoppingCartIcon,
      color: 'bg-purple-500'
    },
    {
      id: 4,
      title: 'Manage',
      description: 'Track your purchases, manage your listings, and build your reputation on our platform.',
      icon: Cog6ToothIcon,
      color: 'bg-orange-500'
    }
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            How It Works
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Getting started with Motorz is simple. Follow these easy steps to buy, sell, or rent vehicles.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => {
            const IconComponent = step.icon;
            return (
              <div key={step.id} className="relative">
                {/* Connection Line */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-16 left-full w-full h-0.5 bg-gray-300 transform translate-x-4 z-0">
                    <div className="absolute right-0 top-1/2 transform translate-y-1/2 w-2 h-2 bg-gray-300 rounded-full"></div>
                  </div>
                )}
                
                <div className="relative z-10 text-center">
                  {/* Icon Circle */}
                  <div className={`${step.color} w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg`}>
                    <IconComponent className="h-8 w-8 text-white" />
                  </div>
                  
                  {/* Step Number */}
                  <div className="absolute -top-2 -right-2 bg-white border-2 border-gray-200 rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold text-gray-700">
                    {step.id}
                  </div>
                  
                  {/* Content */}
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Additional Info Cards */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white rounded-xl p-6 shadow-lg text-center">
            <div className="text-3xl mb-4">🔒</div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Secure Transactions</h3>
            <p className="text-gray-600">All transactions are protected with our advanced security measures and verification system.</p>
          </div>
          
          <div className="bg-white rounded-xl p-6 shadow-lg text-center">
            <div className="text-3xl mb-4">⚡</div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Fast & Easy</h3>
            <p className="text-gray-600">List your vehicle in minutes or find your dream car with our intuitive search system.</p>
          </div>
          
          <div className="bg-white rounded-xl p-6 shadow-lg text-center">
            <div className="text-3xl mb-4">🏆</div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Trusted Platform</h3>
            <p className="text-gray-600">Join thousands of satisfied customers who trust Motorz for their automotive needs.</p>
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-16 bg-gradient-to-r from-blue-600 to-blue-800 rounded-2xl p-8 text-center text-white">
          <h3 className="text-2xl md:text-3xl font-bold mb-4">
            Ready to Get Started?
          </h3>
          <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
            Join thousands of users who are already buying and selling on Kuwait's largest automotive marketplace.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Browse Listings
            </button>
            <button className="bg-blue-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-400 transition-colors border-2 border-blue-400">
              Post Your Ad
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;