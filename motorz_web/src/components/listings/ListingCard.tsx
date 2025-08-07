import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  HeartIcon,
  MapPinIcon,
  ClockIcon,
  EyeIcon,
  PhoneIcon,
  ChatBubbleLeftRightIcon
} from '@heroicons/react/24/outline';
import { HeartIcon as HeartSolidIcon } from '@heroicons/react/24/solid';

interface Listing {
  id: string;
  title: string;
  price: string;
  location: string;
  postedTime: string;
  image: string;
  category: string;
  brand: string;
  model: string;
  year: number;
  mileage: string;
  fuelType: string;
  transmission: string;
  isFeatured: boolean;
}

interface ListingCardProps {
  listing: Listing;
  viewMode: 'grid' | 'list';
}

const ListingCard: React.FC<ListingCardProps> = ({ listing, viewMode }) => {
  const [isFavorite, setIsFavorite] = useState(false);
  const [showQuickView, setShowQuickView] = useState(false);

  const toggleFavorite = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsFavorite(!isFavorite);
  };

  const handleQuickView = (e: React.MouseEvent) => {
    e.preventDefault();
    setShowQuickView(true);
  };

  const handleWhatsApp = (e: React.MouseEvent) => {
    e.preventDefault();
    const message = `Hi, I'm interested in your ${listing.title} listed for ${listing.price}`;
    const whatsappUrl = `https://wa.me/96512345678?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  if (viewMode === 'list') {
    return (
      <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300">
        <div className="flex flex-col md:flex-row">
          {/* Image */}
          <div className="relative md:w-80 h-48 md:h-auto">
            <Link to={`/listings/${listing.id}`}>
              <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-blue-600 rounded-l-lg flex items-center justify-center">
                <span className="text-white text-4xl">🚗</span>
              </div>
            </Link>
            
            {/* Featured Badge */}
            {listing.isFeatured && (
              <div className="absolute top-3 left-3">
                <span className="bg-yellow-500 text-white px-2 py-1 rounded-full text-xs font-medium">
                  Featured
                </span>
              </div>
            )}
            
            {/* Favorite Button */}
            <button
              onClick={toggleFavorite}
              className="absolute top-3 right-3 p-2 rounded-full bg-white shadow-md hover:shadow-lg transition-shadow"
            >
              {isFavorite ? (
                <HeartSolidIcon className="h-5 w-5 text-red-500" />
              ) : (
                <HeartIcon className="h-5 w-5 text-gray-400" />
              )}
            </button>
          </div>

          {/* Content */}
          <div className="flex-1 p-6">
            <div className="flex flex-col md:flex-row md:justify-between h-full">
              <div className="flex-1">
                <Link to={`/listings/${listing.id}`}>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2 hover:text-blue-600 transition-colors">
                    {listing.title}
                  </h3>
                </Link>
                
                <div className="text-2xl font-bold text-blue-600 mb-4">
                  {listing.price}
                </div>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4 text-sm text-gray-600">
                  <div>
                    <span className="font-medium">Year:</span> {listing.year}
                  </div>
                  <div>
                    <span className="font-medium">Mileage:</span> {listing.mileage}
                  </div>
                  <div>
                    <span className="font-medium">Fuel:</span> {listing.fuelType}
                  </div>
                  <div>
                    <span className="font-medium">Transmission:</span> {listing.transmission}
                  </div>
                </div>
                
                <div className="flex items-center text-gray-500 text-sm mb-2">
                  <MapPinIcon className="h-4 w-4 mr-1" />
                  <span>{listing.location}</span>
                </div>
                
                <div className="flex items-center text-gray-500 text-sm">
                  <ClockIcon className="h-4 w-4 mr-1" />
                  <span>{listing.postedTime}</span>
                </div>
              </div>
              
              {/* Action Buttons */}
              <div className="flex flex-col space-y-2 mt-4 md:mt-0 md:ml-6">
                <Link
                  to={`/listings/${listing.id}`}
                  className="bg-blue-600 text-white text-center py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors font-medium"
                >
                  View Details
                </Link>
                <button
                  onClick={handleQuickView}
                  className="bg-gray-100 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-200 transition-colors flex items-center justify-center space-x-2"
                >
                  <EyeIcon className="h-4 w-4" />
                  <span>Quick View</span>
                </button>
                <button
                  onClick={handleWhatsApp}
                  className="bg-green-500 text-white py-2 px-4 rounded-lg hover:bg-green-600 transition-colors flex items-center justify-center space-x-2"
                >
                  <ChatBubbleLeftRightIcon className="h-4 w-4" />
                  <span>WhatsApp</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Grid view
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 group">
      {/* Image */}
      <div className="relative h-48">
        <Link to={`/listings/${listing.id}`}>
          <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
            <span className="text-white text-4xl">🚗</span>
          </div>
        </Link>
        
        {/* Featured Badge */}
        {listing.isFeatured && (
          <div className="absolute top-3 left-3">
            <span className="bg-yellow-500 text-white px-2 py-1 rounded-full text-xs font-medium">
              Featured
            </span>
          </div>
        )}
        
        {/* Category Badge */}
        <div className="absolute top-3 right-12">
          <span className="bg-blue-600 text-white px-2 py-1 rounded-full text-xs font-medium">
            {listing.category}
          </span>
        </div>
        
        {/* Favorite Button */}
        <button
          onClick={toggleFavorite}
          className="absolute top-3 right-3 p-2 rounded-full bg-white shadow-md hover:shadow-lg transition-shadow"
        >
          {isFavorite ? (
            <HeartSolidIcon className="h-5 w-5 text-red-500" />
          ) : (
            <HeartIcon className="h-5 w-5 text-gray-400" />
          )}
        </button>
      </div>

      {/* Content */}
      <div className="p-4">
        <Link to={`/listings/${listing.id}`}>
          <h3 className="font-semibold text-lg text-gray-900 mb-2 line-clamp-1 hover:text-blue-600 transition-colors">
            {listing.title}
          </h3>
        </Link>
        
        <div className="text-2xl font-bold text-blue-600 mb-3">
          {listing.price}
        </div>
        
        <div className="space-y-1 mb-4 text-sm text-gray-600">
          <div className="flex justify-between">
            <span>Year:</span>
            <span className="font-medium">{listing.year}</span>
          </div>
          <div className="flex justify-between">
            <span>Mileage:</span>
            <span className="font-medium">{listing.mileage}</span>
          </div>
          <div className="flex justify-between">
            <span>Fuel:</span>
            <span className="font-medium">{listing.fuelType}</span>
          </div>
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
            className="flex-1 bg-blue-600 text-white text-center py-2 px-3 rounded-lg hover:bg-blue-700 transition-colors font-medium text-sm"
          >
            View Details
          </Link>
          <button
            onClick={handleQuickView}
            className="bg-gray-100 text-gray-700 px-3 py-2 rounded-lg hover:bg-gray-200 transition-colors"
            title="Quick View"
          >
            <EyeIcon className="h-4 w-4" />
          </button>
          <button
            onClick={handleWhatsApp}
            className="bg-green-500 text-white px-3 py-2 rounded-lg hover:bg-green-600 transition-colors"
            title="Contact via WhatsApp"
          >
            <ChatBubbleLeftRightIcon className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ListingCard;