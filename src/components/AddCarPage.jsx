import React, { useState } from 'react';
import { ArrowLeft, Upload, Search } from 'lucide-react';
import { CAR_BRANDS, CAR_COLORS, FUEL_TYPES, TRANSMISSION_TYPES } from '../types/Car.js';
import { sampleOEMSpecs } from '../data/sampleData.js';

const AddCarPage = ({ onAddCar, onCancel }) => {
  const [formData, setFormData] = useState({
    title: '',
    brand: '',
    model: '',
    year: new Date().getFullYear(),
    price: '',
    color: '',
    mileage: '',
    kmsDriven: '',
    fuelType: 'Petrol',
    transmission: 'Manual',
    image: '',
    description: ['', '', '', '', ''],
    majorScratches: 'None',
    originalPaint: 'Yes',
    accidents: 0,
    previousOwners: 1,
    registrationPlace: ''
  });

  const [errors, setErrors] = useState({});
  const [showOEMSearch, setShowOEMSearch] = useState(false);
  const [oemSearchTerm, setOEMSearchTerm] = useState('');

  const handleInputChange = (e) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'number' ? (value ? parseInt(value) : '') : value
    }));

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleDescriptionChange = (index, value) => {
    const newDescription = [...formData.description];
    newDescription[index] = value;
    setFormData(prev => ({
      ...prev,
      description: newDescription
    }));
  };

  const searchOEMSpecs = () => {
    const searchTermLower = oemSearchTerm.toLowerCase();
    return sampleOEMSpecs.filter(spec => 
      spec.brand.toLowerCase().includes(searchTermLower) ||
      spec.model.toLowerCase().includes(searchTermLower) ||
      `${spec.brand} ${spec.model}`.toLowerCase().includes(searchTermLower)
    );
  };

  const useOEMSpec = (spec) => {
    setFormData(prev => ({
      ...prev,
      brand: spec.brand,
      model: spec.model,
      mileage: spec.mileageAdvertised,
      title: `${spec.brand} ${spec.model} ${prev.year || spec.year}`
    }));
    setShowOEMSearch(false);
    setOEMSearchTerm('');
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.title.trim()) newErrors.title = 'Title is required';
    if (!formData.brand) newErrors.brand = 'Brand is required';
    if (!formData.model.trim()) newErrors.model = 'Model is required';
    if (!formData.price || formData.price <= 0) newErrors.price = 'Valid price is required';
    if (!formData.color) newErrors.color = 'Color is required';
    if (!formData.mileage || formData.mileage <= 0) newErrors.mileage = 'Valid mileage is required';
    if (!formData.kmsDriven || formData.kmsDriven < 0) newErrors.kmsDriven = 'Valid KMs driven is required';
    if (!formData.registrationPlace.trim()) newErrors.registrationPlace = 'Registration place is required';

    // At least 3 description points should be filled
    const filledDescriptions = formData.description.filter(desc => desc.trim() !== '').length;
    if (filledDescriptions < 3) {
      newErrors.description = 'At least 3 description points are required';
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = validateForm();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Filter out empty descriptions
    const cleanedFormData = {
      ...formData,
      price: parseInt(formData.price),
      mileage: parseInt(formData.mileage),
      kmsDriven: parseInt(formData.kmsDriven),
      description: formData.description.filter(desc => desc.trim() !== '')
    };

    onAddCar(cleanedFormData);
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex items-center mb-6">
        <button
          onClick={onCancel}
          className="flex items-center text-gray-600 hover:text-gray-900 transition-colors mr-4"
        >
          <ArrowLeft className="h-5 w-5 mr-1" />
          Back
        </button>
        <h1 className="text-2xl font-bold text-gray-900">Add New Car</h1>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* OEM Specifications Search */}
        <div className="bg-blue-50 p-6 rounded-lg">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">OEM Specifications Lookup</h2>
            <button
              type="button"
              onClick={() => setShowOEMSearch(!showOEMSearch)}
              className="flex items-center px-3 py-2 text-sm bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
            >
              <Search className="h-4 w-4 mr-1" />
              Search OEM Specs
            </button>
          </div>

          {showOEMSearch && (
            <div className="space-y-4">
              <input
                type="text"
                placeholder="Search by brand or model (e.g., Honda City, Maruti Swift)"
                value={oemSearchTerm}
                onChange={(e) => setOEMSearchTerm(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              
              {oemSearchTerm && (
                <div className="space-y-2 max-h-40 overflow-y-auto">
                  {searchOEMSpecs().map(spec => (
                    <div
                      key={spec.id}
                      onClick={() => useOEMSpec(spec)}
                      className="p-3 bg-white rounded border hover:bg-blue-50 cursor-pointer transition-colors"
                    >
                      <div className="font-medium">{spec.brand} {spec.model} ({spec.year})</div>
                      <div className="text-sm text-gray-600">
                        Mileage: {spec.mileageAdvertised} km/l | Power: {spec.powerBHP} BHP | Max Speed: {spec.maxSpeed} km/h
                      </div>
                    </div>
                  ))}
                  {searchOEMSpecs().length === 0 && (
                    <p className="text-gray-500 text-sm">No OEM specifications found for this search.</p>
                  )}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Basic Information */}
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Basic Information</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Title *
              </label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleInputChange}
                className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  errors.title ? 'border-red-300' : 'border-gray-300'
                }`}
                placeholder="e.g., Honda City 2020 - Excellent Condition"
              />
              {errors.title && <p className="mt-1 text-sm text-red-600">{errors.title}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Brand *
              </label>
              <select
                name="brand"
                value={formData.brand}
                onChange={handleInputChange}
                className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  errors.brand ? 'border-red-300' : 'border-gray-300'
                }`}
              >
                <option value="">Select Brand</option>
                {CAR_BRANDS.map(brand => (
                  <option key={brand} value={brand}>{brand}</option>
                ))}
              </select>
              {errors.brand && <p className="mt-1 text-sm text-red-600">{errors.brand}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Model *
              </label>
              <input
                type="text"
                name="model"
                value={formData.model}
                onChange={handleInputChange}
                className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  errors.model ? 'border-red-300' : 'border-gray-300'
                }`}
                placeholder="e.g., City, Swift, Creta"
              />
              {errors.model && <p className="mt-1 text-sm text-red-600">{errors.model}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Year *
              </label>
              <input
                type="number"
                name="year"
                value={formData.year}
                onChange={handleInputChange}
                min="2000"
                max={new Date().getFullYear()}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Price (₹) *
              </label>
              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleInputChange}
                className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  errors.price ? 'border-red-300' : 'border-gray-300'
                }`}
                placeholder="e.g., 850000"
              />
              {errors.price && <p className="mt-1 text-sm text-red-600">{errors.price}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Color *
              </label>
              <select
                name="color"
                value={formData.color}
                onChange={handleInputChange}
                className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  errors.color ? 'border-red-300' : 'border-gray-300'
                }`}
              >
                <option value="">Select Color</option>
                {CAR_COLORS.map(color => (
                  <option key={color} value={color}>{color}</option>
                ))}
              </select>
              {errors.color && <p className="mt-1 text-sm text-red-600">{errors.color}</p>}
            </div>
          </div>
        </div>

        {/* Technical Specifications */}
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Technical Specifications</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Mileage (km/l) *
              </label>
              <input
                type="number"
                name="mileage"
                value={formData.mileage}
                onChange={handleInputChange}
                className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  errors.mileage ? 'border-red-300' : 'border-gray-300'
                }`}
                placeholder="e.g., 17"
              />
              {errors.mileage && <p className="mt-1 text-sm text-red-600">{errors.mileage}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                KMs Driven *
              </label>
              <input
                type="number"
                name="kmsDriven"
                value={formData.kmsDriven}
                onChange={handleInputChange}
                className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  errors.kmsDriven ? 'border-red-300' : 'border-gray-300'
                }`}
                placeholder="e.g., 45000"
              />
              {errors.kmsDriven && <p className="mt-1 text-sm text-red-600">{errors.kmsDriven}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Fuel Type *
              </label>
              <select
                name="fuelType"
                value={formData.fuelType}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {FUEL_TYPES.map(fuel => (
                  <option key={fuel} value={fuel}>{fuel}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Transmission *
              </label>
              <select
                name="transmission"
                value={formData.transmission}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {TRANSMISSION_TYPES.map(transmission => (
                  <option key={transmission} value={transmission}>{transmission}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Car Image */}
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Car Image</h2>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Image URL
            </label>
            <input
              type="url"
              name="image"
              value={formData.image}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="https://example.com/car-image.jpg"
            />
            <p className="mt-1 text-sm text-gray-500">
              Add a URL to your car image. If not provided, a default image will be used.
            </p>
          </div>
        </div>

        {/* Description */}
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            Description (5 Key Points) *
          </h2>
          <div className="space-y-3">
            {formData.description.map((desc, index) => (
              <div key={index}>
                <input
                  type="text"
                  value={desc}
                  onChange={(e) => handleDescriptionChange(index, e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder={`Key point ${index + 1} ${index < 3 ? '(required)' : '(optional)'}`}
                />
              </div>
            ))}
            {errors.description && <p className="mt-1 text-sm text-red-600">{errors.description}</p>}
          </div>
        </div>

        {/* Additional Details */}
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Additional Details</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Major Scratches
              </label>
              <select
                name="majorScratches"
                value={formData.majorScratches}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="None">None</option>
                <option value="Minor">Minor</option>
                <option value="Major">Major</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Original Paint
              </label>
              <select
                name="originalPaint"
                value={formData.originalPaint}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="Yes">Yes</option>
                <option value="Partial">Partial</option>
                <option value="No">No</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Number of Accidents
              </label>
              <input
                type="number"
                name="accidents"
                value={formData.accidents}
                onChange={handleInputChange}
                min="0"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Previous Owners
              </label>
              <input
                type="number"
                name="previousOwners"
                value={formData.previousOwners}
                onChange={handleInputChange}
                min="1"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Registration Place *
              </label>
              <input
                type="text"
                name="registrationPlace"
                value={formData.registrationPlace}
                onChange={handleInputChange}
                className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  errors.registrationPlace ? 'border-red-300' : 'border-gray-300'
                }`}
                placeholder="e.g., Delhi, Mumbai, Bangalore"
              />
              {errors.registrationPlace && <p className="mt-1 text-sm text-red-600">{errors.registrationPlace}</p>}
            </div>
          </div>
        </div>

        {/* Submit Buttons */}
        <div className="flex justify-end space-x-4">
          <button
            type="button"
            onClick={onCancel}
            className="px-6 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
          >
            Add Car
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddCarPage;