import React from 'react';
import { CreditCard as Edit, Fuel, Gauge, Calendar, MapPin } from 'lucide-react';

const CarCard = ({ car, isSelected, onSelect, onEdit }) => {
  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(price);
  };

  const formatKms = (kms) => {
    if (kms >= 100000) {
      return `${(kms / 100000).toFixed(1)}L km`;
    } else if (kms >= 1000) {
      return `${(kms / 1000).toFixed(0)}k km`;
    } else {
      return `${kms} km`;
    }
  };

  return (
    <div className={`bg-white rounded-lg shadow-md hover:shadow-lg transition-all duration-200 overflow-hidden border-2 ${
      isSelected ? 'border-blue-500' : 'border-transparent'
    }`}>
      {/* Selection Checkbox */}
      <div className="absolute top-3 left-3 z-10">
        <input
          type="checkbox"
          checked={isSelected}
          onChange={onSelect}
          className="w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
        />
      </div>

      {/* Edit Button */}
      <div className="absolute top-3 right-3 z-10">
        <button
          onClick={onEdit}
          className="p-2 bg-white/90 hover:bg-white rounded-full shadow-md transition-all duration-200 hover:scale-105"
        >
          <Edit className="h-4 w-4 text-gray-600" />
        </button>
      </div>

      {/* Car Image */}
      <div className="relative h-48 bg-gray-200">
        {car.image ? (
          <img
            src={car.image}
            alt={car.title}
            className="w-full h-full object-cover"
            onError={(e) => {
              e.target.src = 'https://images.pexels.com/photos/3874269/pexels-photo-3874269.jpeg?auto=compress&cs=tinysrgb&w=800';
            }}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-400">
            <Fuel className="h-12 w-12" />
          </div>
        )}
      </div>

      {/* Car Details */}
      <div className="p-5">
        {/* Title and Price */}
        <div className="mb-3">
          <h3 className="text-lg font-semibold text-gray-900 mb-1 line-clamp-2">
            {car.title}
          </h3>
          <p className="text-2xl font-bold text-blue-600">
            {formatPrice(car.price)}
          </p>
        </div>

        {/* Key Specs */}
        <div className="grid grid-cols-2 gap-3 mb-4 text-sm">
          <div className="flex items-center text-gray-600">
            <Calendar className="h-4 w-4 mr-1.5" />
            <span>{car.year}</span>
          </div>
          <div className="flex items-center text-gray-600">
            <Fuel className="h-4 w-4 mr-1.5" />
            <span>{car.fuelType}</span>
          </div>
          <div className="flex items-center text-gray-600">
            <Gauge className="h-4 w-4 mr-1.5" />
            <span>{formatKms(car.kmsDriven)}</span>
          </div>
          <div className="flex items-center text-gray-600">
            <MapPin className="h-4 w-4 mr-1.5" />
            <span>{car.registrationPlace}</span>
          </div>
        </div>

        {/* Description Points */}
        <div className="space-y-1 mb-4">
          {car.description.slice(0, 3).map((point, index) => (
            <div key={index} className="flex items-start text-sm text-gray-700">
              <span className="text-green-600 mr-2 mt-0.5">•</span>
              <span className="line-clamp-1">{point}</span>
            </div>
          ))}
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
            {car.color}
          </span>
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
            {car.transmission}
          </span>
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
            {car.mileage} km/l
          </span>
        </div>
      </div>
    </div>
  );
};

export default CarCard;