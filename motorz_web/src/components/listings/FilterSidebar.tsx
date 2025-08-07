import React, { useState } from 'react';
import {
  XMarkIcon,
  ChevronDownIcon,
  ChevronUpIcon,
  FunnelIcon
} from '@heroicons/react/24/outline';

interface FilterSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  filters: {
    category: string;
    brand: string;
    model: string;
    priceRange: [number, number];
    yearRange: [number, number];
    location: string;
    fuelType: string;
    transmission: string;
    mileageRange: [number, number];
  };
  onFiltersChange: (filters: any) => void;
}

const FilterSidebar: React.FC<FilterSidebarProps> = ({
  isOpen,
  onClose,
  filters,
  onFiltersChange
}) => {
  const [expandedSections, setExpandedSections] = useState({
    category: true,
    price: true,
    year: true,
    location: true,
    specifications: true
  });

  const toggleSection = (section: string) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section as keyof typeof prev]
    }));
  };

  const categories = [
    'All Categories',
    'Cars for Sale',
    'Cars for Rent',
    'Motorcycles',
    'Boats',
    'Spare Parts',
    'Services',
    'Diecasts'
  ];

  const brands = [
    'All Brands',
    'Toyota',
    'BMW',
    'Mercedes-Benz',
    'Audi',
    'Honda',
    'Nissan',
    'Hyundai',
    'Kia',
    'Ford',
    'Chevrolet'
  ];

  const locations = [
    'All Locations',
    'Kuwait City',
    'Hawalli',
    'Farwaniya',
    'Ahmadi',
    'Jahra',
    'Mubarak Al-Kabeer'
  ];

  const fuelTypes = [
    'All Fuel Types',
    'Gasoline',
    'Diesel',
    'Hybrid',
    'Electric'
  ];

  const transmissionTypes = [
    'All Transmissions',
    'Automatic',
    'Manual',
    'CVT'
  ];

  const handleFilterChange = (key: string, value: any) => {
    onFiltersChange({
      ...filters,
      [key]: value
    });
  };

  const clearAllFilters = () => {
    onFiltersChange({
      category: '',
      brand: '',
      model: '',
      priceRange: [0, 100000],
      yearRange: [2000, 2024],
      location: '',
      fuelType: '',
      transmission: '',
      mileageRange: [0, 300000]
    });
  };

  const FilterSection = ({ title, isExpanded, onToggle, children }: any) => (
    <div className="border-b border-gray-200 pb-4 mb-4">
      <button
        onClick={onToggle}
        className="flex items-center justify-between w-full text-left font-medium text-gray-900 mb-3"
      >
        <span>{title}</span>
        {isExpanded ? (
          <ChevronUpIcon className="h-5 w-5" />
        ) : (
          <ChevronDownIcon className="h-5 w-5" />
        )}
      </button>
      {isExpanded && children}
    </div>
  );

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <div
        className={`
          fixed lg:static inset-y-0 left-0 z-50 w-80 bg-white shadow-xl lg:shadow-none
          transform transition-transform duration-300 ease-in-out lg:transform-none
          ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
          overflow-y-auto
        `}
      >
        <div className="p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-2">
              <FunnelIcon className="h-5 w-5 text-gray-600" />
              <h2 className="text-lg font-semibold text-gray-900">Filters</h2>
            </div>
            <div className="flex items-center space-x-2">
              <button
                onClick={clearAllFilters}
                className="text-sm text-blue-600 hover:text-blue-700 font-medium"
              >
                Clear All
              </button>
              <button
                onClick={onClose}
                className="lg:hidden p-1 rounded-md hover:bg-gray-100"
              >
                <XMarkIcon className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Category Filter */}
          <FilterSection
            title="Category"
            isExpanded={expandedSections.category}
            onToggle={() => toggleSection('category')}
          >
            <div className="space-y-2">
              {categories.map((category) => (
                <label key={category} className="flex items-center">
                  <input
                    type="radio"
                    name="category"
                    value={category}
                    checked={filters.category === category || (category === 'All Categories' && !filters.category)}
                    onChange={(e) => handleFilterChange('category', e.target.value === 'All Categories' ? '' : e.target.value)}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300"
                  />
                  <span className="ml-2 text-sm text-gray-700">{category}</span>
                </label>
              ))}
            </div>
          </FilterSection>

          {/* Price Range Filter */}
          <FilterSection
            title="Price Range"
            isExpanded={expandedSections.price}
            onToggle={() => toggleSection('price')}
          >
            <div className="space-y-4">
              <div className="flex space-x-2">
                <div className="flex-1">
                  <label className="block text-xs text-gray-500 mb-1">Min Price</label>
                  <input
                    type="number"
                    value={filters.priceRange[0]}
                    onChange={(e) => handleFilterChange('priceRange', [parseInt(e.target.value) || 0, filters.priceRange[1]])}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-blue-500 focus:border-blue-500"
                    placeholder="0"
                  />
                </div>
                <div className="flex-1">
                  <label className="block text-xs text-gray-500 mb-1">Max Price</label>
                  <input
                    type="number"
                    value={filters.priceRange[1]}
                    onChange={(e) => handleFilterChange('priceRange', [filters.priceRange[0], parseInt(e.target.value) || 100000])}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-blue-500 focus:border-blue-500"
                    placeholder="100000"
                  />
                </div>
              </div>
              <div className="text-xs text-gray-500">
                Range: KD {filters.priceRange[0].toLocaleString()} - KD {filters.priceRange[1].toLocaleString()}
              </div>
            </div>
          </FilterSection>

          {/* Brand Filter */}
          <FilterSection
            title="Brand"
            isExpanded={expandedSections.category}
            onToggle={() => toggleSection('category')}
          >
            <select
              value={filters.brand}
              onChange={(e) => handleFilterChange('brand', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-blue-500 focus:border-blue-500"
            >
              {brands.map((brand) => (
                <option key={brand} value={brand === 'All Brands' ? '' : brand}>
                  {brand}
                </option>
              ))}
            </select>
          </FilterSection>

          {/* Year Range Filter */}
          <FilterSection
            title="Year Range"
            isExpanded={expandedSections.year}
            onToggle={() => toggleSection('year')}
          >
            <div className="space-y-4">
              <div className="flex space-x-2">
                <div className="flex-1">
                  <label className="block text-xs text-gray-500 mb-1">From Year</label>
                  <input
                    type="number"
                    value={filters.yearRange[0]}
                    onChange={(e) => handleFilterChange('yearRange', [parseInt(e.target.value) || 2000, filters.yearRange[1]])}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-blue-500 focus:border-blue-500"
                    min="1990"
                    max="2024"
                  />
                </div>
                <div className="flex-1">
                  <label className="block text-xs text-gray-500 mb-1">To Year</label>
                  <input
                    type="number"
                    value={filters.yearRange[1]}
                    onChange={(e) => handleFilterChange('yearRange', [filters.yearRange[0], parseInt(e.target.value) || 2024])}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-blue-500 focus:border-blue-500"
                    min="1990"
                    max="2024"
                  />
                </div>
              </div>
            </div>
          </FilterSection>

          {/* Location Filter */}
          <FilterSection
            title="Location"
            isExpanded={expandedSections.location}
            onToggle={() => toggleSection('location')}
          >
            <select
              value={filters.location}
              onChange={(e) => handleFilterChange('location', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-blue-500 focus:border-blue-500"
            >
              {locations.map((location) => (
                <option key={location} value={location === 'All Locations' ? '' : location}>
                  {location}
                </option>
              ))}
            </select>
          </FilterSection>

          {/* Specifications Filter */}
          <FilterSection
            title="Specifications"
            isExpanded={expandedSections.specifications}
            onToggle={() => toggleSection('specifications')}
          >
            <div className="space-y-4">
              {/* Fuel Type */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Fuel Type</label>
                <select
                  value={filters.fuelType}
                  onChange={(e) => handleFilterChange('fuelType', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-blue-500 focus:border-blue-500"
                >
                  {fuelTypes.map((fuel) => (
                    <option key={fuel} value={fuel === 'All Fuel Types' ? '' : fuel}>
                      {fuel}
                    </option>
                  ))}
                </select>
              </div>

              {/* Transmission */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Transmission</label>
                <select
                  value={filters.transmission}
                  onChange={(e) => handleFilterChange('transmission', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-blue-500 focus:border-blue-500"
                >
                  {transmissionTypes.map((transmission) => (
                    <option key={transmission} value={transmission === 'All Transmissions' ? '' : transmission}>
                      {transmission}
                    </option>
                  ))}
                </select>
              </div>

              {/* Mileage Range */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Mileage Range (km)</label>
                <div className="flex space-x-2">
                  <input
                    type="number"
                    value={filters.mileageRange[0]}
                    onChange={(e) => handleFilterChange('mileageRange', [parseInt(e.target.value) || 0, filters.mileageRange[1]])}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Min"
                  />
                  <input
                    type="number"
                    value={filters.mileageRange[1]}
                    onChange={(e) => handleFilterChange('mileageRange', [filters.mileageRange[0], parseInt(e.target.value) || 300000])}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Max"
                  />
                </div>
              </div>
            </div>
          </FilterSection>
        </div>
      </div>
    </>
  );
};

export default FilterSidebar;