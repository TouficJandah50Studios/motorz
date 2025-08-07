import React from 'react';
import { Link } from 'react-router-dom';
import { 
  TruckIcon,
  WrenchScrewdriverIcon,
  CogIcon,
  BuildingStorefrontIcon
} from '@heroicons/react/24/outline';

interface Category {
  id: string;
  name: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  bgColor: string;
  textColor: string;
  description: string;
}

const FeaturedCategories: React.FC = () => {
  const categories: Category[] = [
    {
      id: 'cars',
      name: 'Cars',
      href: '/listings/cars',
      icon: TruckIcon,
      bgColor: 'bg-blue-600',
      textColor: 'text-white',
      description: 'Browse thousands of cars for sale'
    },
    {
      id: 'diecasts',
      name: 'Diecasts',
      href: '/listings/diecasts',
      icon: CogIcon,
      bgColor: 'bg-orange-500',
      textColor: 'text-white',
      description: 'Collectible model cars and toys'
    },
    {
      id: 'parts',
      name: 'Parts',
      href: '/listings/parts',
      icon: WrenchScrewdriverIcon,
      bgColor: 'bg-red-600',
      textColor: 'text-white',
      description: 'Auto parts and accessories'
    },
    {
      id: 'boats',
      name: 'Boats',
      href: '/listings/boats',
      icon: BuildingStorefrontIcon,
      bgColor: 'bg-blue-800',
      textColor: 'text-white',
      description: 'Boats and marine vehicles'
    },
    {
      id: 'motorcycles',
      name: 'Motorcycles',
      href: '/listings/motorcycles',
      icon: TruckIcon,
      bgColor: 'bg-green-600',
      textColor: 'text-white',
      description: 'Motorcycles and bikes'
    },
    {
      id: 'car-rental',
      name: 'Car For Rent',
      href: '/listings/cars/rent',
      icon: TruckIcon,
      bgColor: 'bg-teal-600',
      textColor: 'text-white',
      description: 'Rent cars for short or long term'
    },
    {
      id: 'services',
      name: 'Services',
      href: '/listings/services',
      icon: WrenchScrewdriverIcon,
      bgColor: 'bg-purple-600',
      textColor: 'text-white',
      description: 'Auto repair and maintenance'
    },
    {
      id: 'showrooms',
      name: 'Show Rooms',
      href: '/showrooms',
      icon: BuildingStorefrontIcon,
      bgColor: 'bg-indigo-600',
      textColor: 'text-white',
      description: 'Professional car dealerships'
    }
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Browse by Category
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Find exactly what you're looking for in our specialized categories
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {categories.map((category) => {
            const IconComponent = category.icon;
            return (
              <Link
                key={category.id}
                to={category.href}
                className="group block"
              >
                <div className={`${category.bgColor} ${category.textColor} rounded-xl p-6 h-40 flex flex-col justify-between transition-all duration-300 hover:scale-105 hover:shadow-xl`}>
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-lg font-semibold mb-2">
                        {category.name}
                      </h3>
                      <p className="text-sm opacity-90 hidden md:block">
                        {category.description}
                      </p>
                    </div>
                    <IconComponent className="h-8 w-8 opacity-80" />
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium opacity-90">
                      Browse →
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Additional Categories Row */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">Why Choose Us</h3>
            <p className="text-blue-100 mb-6">
              We Offer The Best Experience With Our Rental Deals
            </p>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <h4 className="font-semibold mb-2">Free</h4>
                <p className="text-sm text-blue-100">Our Services Are Free Of Cost</p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Easy To Use</h4>
                <p className="text-sm text-blue-100">User-Friendly Platform</p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-green-600 to-green-800 rounded-xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">Add Your Ad</h3>
            <p className="text-green-100 mb-6">
              Show Your Ad To Thousands Of Subscribers And Visitors
            </p>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <h4 className="font-semibold mb-2">Wide Range</h4>
                <p className="text-sm text-green-100">Cars, Bikes, Boats & Parts</p>
              </div>
              <div>
                <Link
                  to="/ads/create"
                  className="inline-block bg-white text-green-600 px-4 py-2 rounded-lg font-medium hover:bg-gray-100 transition-colors"
                >
                  Post Ad
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedCategories;