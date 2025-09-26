import React, { useState, useMemo } from 'react';
import { Trash2, Search, Car as CarIcon } from 'lucide-react';
import CarCard from './CarCard.jsx';
import CarFilters from './CarFilters.jsx';

const Dashboard = ({ cars, onDeleteCars, onEditCar }) => {
  const [selectedCars, setSelectedCars] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({
    maxPrice: null,
    color: '',
    minMileage: null,
    fuelType: ''
  });

  // Memoize the filtered cars array to prevent re-calculating on every render
  const filteredCars = useMemo(() => {
    return cars.filter(car => {
      // Search filter
      const matchesSearch = searchTerm === '' ||
        car.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        car.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
        car.model.toLowerCase().includes(searchTerm.toLowerCase());

      // Price filter
      const matchesPrice = !filters.maxPrice || car.price <= filters.maxPrice;

      // Color filter
      const matchesColor = !filters.color || car.color === filters.color;

      // Mileage filter
      const matchesMileage = !filters.minMileage || car.mileage >= filters.minMileage;

      // Fuel type filter
      const matchesFuelType = !filters.fuelType || car.fuelType === filters.fuelType;

      return matchesSearch && matchesPrice && matchesColor && matchesMileage && matchesFuelType;
    });
  }, [cars, searchTerm, filters]);


  const handleSelectCar = (carId) => {
    setSelectedCars(prev =>
      prev.includes(carId)
        ? prev.filter(id => id !== carId)
        : [...prev, carId]
    );
  };

  const handleSelectAll = () => {
    if (selectedCars.length === filteredCars.length) {
      setSelectedCars([]);
    } else {
      setSelectedCars(filteredCars.map(car => car.id));
    }
  };

  const handleDeleteSelected = () => {
    // FIX: Removed window.confirm() as it is not supported.
    if (selectedCars.length > 0) {
      onDeleteCars(selectedCars);
      setSelectedCars([]);
    }
  };

  const clearFilters = () => {
    setFilters({
      maxPrice: null,
      color: '',
      minMileage: null,
      fuelType: ''
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">My Car Inventory</h1>
          <p className="text-gray-600">Manage your listed vehicles</p>
        </div>
        
        {selectedCars.length > 0 && (
          <button
            onClick={handleDeleteSelected}
            className="flex items-center px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors"
          >
            <Trash2 className="h-4 w-4 mr-2" />
            Delete Selected ({selectedCars.length})
          </button>
        )}
      </div>

      {/* Search Bar */}
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Search className="h-5 w-5 text-gray-400" />
        </div>
        <input
          type="text"
          placeholder="Search cars by title, brand, or model..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>

      {/* Filters */}
      <CarFilters
        filters={filters}
        onFiltersChange={setFilters}
        onClearFilters={clearFilters}
      />

      {/* Results Summary */}
      <div className="flex items-center justify-between text-sm text-gray-600">
        <div>
          Showing {filteredCars.length} of {cars.length} cars
        </div>
        {filteredCars.length > 0 && (
          <div className="flex items-center">
            <input
              type="checkbox"
              checked={selectedCars.length === filteredCars.length && filteredCars.length > 0}
              onChange={handleSelectAll}
              className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500 mr-2"
            />
            <span>Select All</span>
          </div>
        )}
      </div>

      {/* Car Grid */}
      {filteredCars.length === 0 ? (
        <div className="text-center py-12">
          <CarIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            {cars.length === 0 ? 'No cars in inventory' : 'No cars match your filters'}
          </h3>
          <p className="text-gray-600">
            {cars.length === 0
              ? 'Add your first car to get started'
              : 'Try adjusting your search or filters'
            }
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCars.map(car => (
            <CarCard
              key={car.id}
              car={car}
              isSelected={selectedCars.includes(car.id)}
              onSelect={() => handleSelectCar(car.id)}
              onEdit={() => onEditCar(car)}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;
