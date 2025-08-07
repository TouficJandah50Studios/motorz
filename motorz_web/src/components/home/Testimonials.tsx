import React, { useState, useEffect } from 'react';
import { StarIcon } from '@heroicons/react/24/solid';
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/outline';

interface Testimonial {
  id: string;
  name: string;
  location: string;
  rating: number;
  comment: string;
  avatar: string;
  vehicleType: string;
}

const Testimonials: React.FC = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const testimonials: Testimonial[] = [
    {
      id: '1',
      name: 'Ahmed Al-Rashid',
      location: 'Kuwait City',
      rating: 5,
      comment: 'Excellent platform! I sold my BMW within 3 days. The process was smooth and the buyers were genuine. Highly recommended for anyone looking to sell their car quickly.',
      avatar: '👨🏻‍💼',
      vehicleType: 'BMW X5'
    },
    {
      id: '2',
      name: 'Fatima Al-Zahra',
      location: 'Salmiya',
      rating: 5,
      comment: 'Found my dream car on Motorz! The search filters made it easy to find exactly what I wanted. The seller was honest and the transaction was secure.',
      avatar: '👩🏻‍💼',
      vehicleType: 'Mercedes C-Class'
    },
    {
      id: '3',
      name: 'Mohammad Hassan',
      location: 'Hawalli',
      rating: 4,
      comment: 'Great experience renting a car for my vacation. The rental process was straightforward and the car was in excellent condition. Will definitely use again.',
      avatar: '👨🏻',
      vehicleType: 'Toyota Camry Rental'
    },
    {
      id: '4',
      name: 'Sarah Al-Mutairi',
      location: 'Jabriya',
      rating: 5,
      comment: 'As a car dealer, Motorz has been invaluable for my business. The platform brings quality leads and the admin panel is user-friendly.',
      avatar: '👩🏻',
      vehicleType: 'Multiple Vehicles'
    },
    {
      id: '5',
      name: 'Omar Al-Sabah',
      location: 'Fintas',
      rating: 5,
      comment: 'Bought spare parts for my motorcycle easily. Great variety and competitive prices. The WhatsApp integration made communication with sellers very convenient.',
      avatar: '👨🏻‍🔧',
      vehicleType: 'Motorcycle Parts'
    }
  ];

  // Auto-scroll testimonials
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 6000);

    return () => clearInterval(interval);
  }, [testimonials.length]);

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }).map((_, index) => (
      <StarIcon
        key={index}
        className={`h-5 w-5 ${
          index < rating ? 'text-yellow-400' : 'text-gray-300'
        }`}
      />
    ));
  };

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            What Our Customers Say
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Don't just take our word for it. Here's what real customers have to say about their Motorz experience.
          </p>
        </div>

        {/* Main Testimonial Display */}
        <div className="relative max-w-4xl mx-auto">
          <div className="bg-gray-50 rounded-2xl p-8 md:p-12">
            <div className="text-center">
              {/* Quote Icon */}
              <div className="text-6xl text-blue-200 mb-6">"</div>
              
              {/* Rating */}
              <div className="flex justify-center mb-6">
                {renderStars(testimonials[currentTestimonial].rating)}
              </div>
              
              {/* Comment */}
              <blockquote className="text-lg md:text-xl text-gray-700 mb-8 leading-relaxed">
                {testimonials[currentTestimonial].comment}
              </blockquote>
              
              {/* Customer Info */}
              <div className="flex items-center justify-center space-x-4">
                <div className="text-4xl">
                  {testimonials[currentTestimonial].avatar}
                </div>
                <div className="text-left">
                  <div className="font-semibold text-gray-900">
                    {testimonials[currentTestimonial].name}
                  </div>
                  <div className="text-gray-600">
                    {testimonials[currentTestimonial].location}
                  </div>
                  <div className="text-sm text-blue-600">
                    {testimonials[currentTestimonial].vehicleType}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Buttons */}
          <button
            onClick={prevTestimonial}
            className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-4 bg-white rounded-full p-3 shadow-lg hover:shadow-xl transition-shadow"
            aria-label="Previous testimonial"
          >
            <ChevronLeftIcon className="h-6 w-6 text-gray-600" />
          </button>
          
          <button
            onClick={nextTestimonial}
            className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-4 bg-white rounded-full p-3 shadow-lg hover:shadow-xl transition-shadow"
            aria-label="Next testimonial"
          >
            <ChevronRightIcon className="h-6 w-6 text-gray-600" />
          </button>
        </div>

        {/* Testimonial Indicators */}
        <div className="flex justify-center mt-8 space-x-2">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentTestimonial(index)}
              className={`w-3 h-3 rounded-full transition-colors ${
                index === currentTestimonial ? 'bg-blue-600' : 'bg-gray-300'
              }`}
              aria-label={`Go to testimonial ${index + 1}`}
            />
          ))}
        </div>

        {/* Stats Section */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-blue-600 mb-2">
              10,000+
            </div>
            <div className="text-gray-600">Happy Customers</div>
          </div>
          
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-blue-600 mb-2">
              25,000+
            </div>
            <div className="text-gray-600">Vehicles Sold</div>
          </div>
          
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-blue-600 mb-2">
              4.8/5
            </div>
            <div className="text-gray-600">Average Rating</div>
          </div>
          
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-blue-600 mb-2">
              24/7
            </div>
            <div className="text-gray-600">Customer Support</div>
          </div>
        </div>

        {/* Trust Badges */}
        <div className="mt-12 flex flex-wrap justify-center items-center space-x-8 opacity-60">
          <div className="text-gray-500 font-semibold">Trusted by</div>
          <div className="bg-gray-200 px-4 py-2 rounded">Kuwait Motors</div>
          <div className="bg-gray-200 px-4 py-2 rounded">Al-Sayer Group</div>
          <div className="bg-gray-200 px-4 py-2 rounded">Behbehani Motors</div>
          <div className="bg-gray-200 px-4 py-2 rounded">Zayani Motors</div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;