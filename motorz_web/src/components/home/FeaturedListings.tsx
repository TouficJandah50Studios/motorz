import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  ChevronLeftIcon, 
  ChevronRightIcon,
  HeartIcon,
  MapPinIcon,
  ClockIcon
} from '@heroicons/react/24/outline';
import { HeartIcon as HeartSolidIcon } from '@heroicons/react/24/solid';

interface Listing {
  id: string;
  title: string;
  price: string;
  location: string;
  postedTime: string;
  image: string;
  isFavorite: boolean;
  category: string;
}

const FeaturedListings: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [favorites, setFavorites] = useState<Set<string>>(new Set());

  // Mock data - replace with actual API data
  const listings: Listing[] = [
    {
      id: '1',
      title: 'Mercedes-Benz EQC 400',
      price: '25,000 KWD',
      location: 'Kuwait City',
      postedTime: '2 hours ago',
      image: '/api/placeholder/300/200',
      isFavorite: false,
      category: 'Cars'
    },
    {
      id: '2',
      title: 'BMW X5 2023',
      price: '18,500 KWD',
      location: 'Hawalli',
      postedTime: '5 hours ago',
      image: '/api/placeholder/300/200',
      isFavorite: true,
      category: 'Cars'
    },
    {
      id: '3',
      title: 'Toyota Camry 2022',
      price: '12,000 KWD',
      location: 'Salmiya',
      postedTime: '1 day ago',
      image: '/api/placeholder/300/200',
      isFavorite: false,
      category: 'Cars'
    },
    {
      id: '4',
      title: 'Audi A8 2023',
      price: '22,000 KWD',
      location: 'Jabriya',
      postedTime: '3 hours ago',
      image: '/api/placeholder/300/200',
      isFavorite: false,
      category: 'Cars'
    },
    {
      id: '5',
      title: 'Range Rover Sport',
      price: '28,000 KWD',
      location: 'Fintas',
      postedTime: '6 hours ago',
      image: '/api/placeholder/300/200',
      isFavorite: false,
      category: 'Cars'
    }
  ];

  const itemsPerSlide = 4;
  const totalSlides = Math.ceil(listings.length / itemsPerSlide);

  // Auto-scroll functionality
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % totalSlides);
    }, 5000);

    return () => clearInterval(interval);
  }, [totalSlides]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const toggleFavorite = (listingId: string) => {
    setFavorites(prev => {
      const newFavorites = new Set(prev);
      if (newFavorites.has(listingId)) {
        newFavorites.delete(listingId);
      } else {
        newFavorites.add(listingId);
      }
      return newFavorites;
    });
  };

  const getCurrentSlideListings = () => {
    const startIndex = currentSlide * itemsPerSlide;
    return listings.slice(startIndex, startIndex + itemsPerSlide);
  };

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Car For Sale
            </h2>
            <p className="text-xl text-gray-600">
              Featured vehicles from trusted sellers
            </p>
          </div>
          
          <div className="flex space-x-2">
            <button
              onClick={prevSlide}
              className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
              aria-label="Previous slide"
            >
              <ChevronLeftIcon className="h-6 w-6 text-gray-600" />
            </button>
            <button
              onClick={nextSlide}
              className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
              aria-label="Next slide"
            >
              <ChevronRightIcon className="h-6 w-6 text-gray-600" />
            </button>
          </div>
        </div>

        {/* Listings Carousel */}
        <div className="relative overflow-hidden">
          <div 
            className="flex transition-transform duration-500 ease-in-out"
            style={{ transform: `translateX(-${currentSlide * 100}%)` }}
          >
            {Array.from({ length: totalSlides }).map((_, slideIndex) => (
              <div key={slideIndex} className="w-full flex-shrink-0">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {listings
                    .slice(slideIndex * itemsPerSlide, (slideIndex + 1) * itemsPerSlide)
                    .map((listing) => (
                      <div key={listing.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                        {/* Image */}
                        <div className="relative h-48 bg-gray-200">
                          <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center">
                            <span className="text-white text-4xl">🚗</span>
                          </div>
                          
                          {/* Favorite Button */}
                          <button
                            onClick={() => toggleFavorite(listing.id)}
                            className="absolute top-3 right-3 p-2 rounded-full bg-white shadow-md hover:shadow-lg transition-shadow"
                          >
                            {favorites.has(listing.id) ? (
                              <HeartSolidIcon className="h-5 w-5 text-red-500" />
                            ) : (
                              <HeartIcon className="h-5 w-5 text-gray-400" />
                            )}
                          </button>
                          
                          {/* Category Badge */}
                          <div className="absolute top-3 left-3">
                            <span className="bg-blue-600 text-white px-2 py-1 rounded-full text-xs font-medium">
                              {listing.category}
                            </span>
                          </div>
                        </div>

                        {/* Content */}
                        <div className="p-4">
                          <h3 className="font-semibold text-lg text-gray-900 mb-2 line-clamp-1">
                            {listing.title}
                          </h3>
                          
                          <div className="text-2xl font-bold text-blue-600 mb-3">
                            {listing.price}
                          </div>
                          
                          <div className="flex items-center text-gray-500 text-sm mb-2">
                            <MapPinIcon className="h-4 w-4 mr-1" />
                            <span>{listing.location}</span>
                          </div>
                          
                          <div className="flex items-center text-gray-500 text-sm mb-4">
                            <ClockIcon className="h-4 w-4 mr-1" />
                            <span>{listing.postedTime}</span>
                          </div>
                          
                          <div className="flex space-x-2">
                            <Link
                              to={`/listings/${listing.id}`}
                              className="flex-1 bg-blue-600 text-white text-center py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors font-medium"
                            >
                              View Details
                            </Link>
                            <button className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 transition-colors">
                              Quick View
                            </button>
                          </div>
                        </div>
                      </div>
                    ))
                  }
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Slide Indicators */}
        <div className="flex justify-center mt-8 space-x-2">
          {Array.from({ length: totalSlides }).map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-colors ${
                index === currentSlide ? 'bg-blue-600' : 'bg-gray-300'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-8">
          <Link
            to="/listings"
            className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium"
          >
            View All Listings →
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedListings;