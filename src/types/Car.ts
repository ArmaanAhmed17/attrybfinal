export interface CarData {
  id: string;
  title: string;
  brand: string;
  model: string;
  year: number;
  price: number;
  color: string;
  mileage: number;
  kmsDriven: number;
  fuelType: 'Petrol' | 'Diesel' | 'CNG' | 'Electric';
  transmission: 'Manual' | 'Automatic';
  image: string;
  description: string[];
  majorScratches: string;
  originalPaint: string;
  accidents: number;
  previousOwners: number;
  registrationPlace: string;
}

export interface OEMSpec {
  id: string;
  brand: string;
  model: string;
  year: number;
  listPrice: number;
  availableColors: string[];
  mileage: number;
  power: number;
  maxSpeed: number;
}