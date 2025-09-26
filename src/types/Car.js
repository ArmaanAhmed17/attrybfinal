// Car data structure for the marketplace
export const createCarData = (data) => ({
  id: data.id || '',
  title: data.title || '',
  brand: data.brand || '',
  model: data.model || '',
  year: data.year || new Date().getFullYear(),
  price: data.price || 0,
  color: data.color || '',
  mileage: data.mileage || 0,
  kmsDriven: data.kmsDriven || 0,
  fuelType: data.fuelType || 'Petrol',
  transmission: data.transmission || 'Manual',
  image: data.image || '',
  description: data.description || [],
  majorScratches: data.majorScratches || 'None',
  originalPaint: data.originalPaint || 'Yes',
  accidents: data.accidents || 0,
  previousOwners: data.previousOwners || 1,
  registrationPlace: data.registrationPlace || ''
});

// OEM specifications structure
export const createOEMSpec = (data) => ({
  id: data.id || '',
  brand: data.brand || '',
  model: data.model || '',
  year: data.year || new Date().getFullYear(),
  listPrice: data.listPrice || 0,
  availableColors: data.availableColors || [],
  mileageAdvertised: data.mileageAdvertised || 0,
  powerBHP: data.powerBHP || 0,
  maxSpeed: data.maxSpeed || 0
});

// Sample brands and models for dropdowns
export const CAR_BRANDS = [
  'Honda', 'Maruti', 'Hyundai', 'Tata', 'Mahindra', 'Toyota', 'BMW', 'Audi', 'Mercedes-Benz'
];

export const CAR_COLORS = [
  'White', 'Black', 'Silver', 'Red', 'Blue', 'Gray', 'Brown', 'Green'
];

export const FUEL_TYPES = [
  'Petrol', 'Diesel', 'CNG', 'Electric'
];

export const TRANSMISSION_TYPES = [
  'Manual', 'Automatic'
];