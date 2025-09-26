import { createCarData, createOEMSpec } from '../types/Car.js';

// Sample OEM specifications data
export const sampleOEMSpecs = [
  createOEMSpec({
    id: '1',
    brand: 'Honda',
    model: 'City',
    year: 2023,
    listPrice: 1200000,
    availableColors: ['White', 'Black', 'Silver', 'Red'],
    mileageAdvertised: 17,
    powerBHP: 119,
    maxSpeed: 180
  }),
  createOEMSpec({
    id: '2',
    brand: 'Maruti',
    model: 'Swift Dzire',
    year: 2023,
    listPrice: 800000,
    availableColors: ['White', 'Silver', 'Blue', 'Red'],
    mileageAdvertised: 22,
    powerBHP: 89,
    maxSpeed: 165
  }),
  createOEMSpec({
    id: '3',
    brand: 'Hyundai',
    model: 'Creta',
    year: 2023,
    listPrice: 1500000,
    availableColors: ['White', 'Black', 'Blue', 'Red', 'Gray'],
    mileageAdvertised: 16,
    powerBHP: 113,
    maxSpeed: 190
  }),
  createOEMSpec({
    id: '4',
    brand: 'Land Rover',
    model: 'Range Rover',
    year: 2018,
    listPrice: 1500000,
    availableColors: ['White', 'Black', 'Blue', 'Red', 'Gray'],
    mileageAdvertised: 9,
    powerBHP: 250,
    maxSpeed: 230
  }),
  createOEMSpec({
    id: '5',
    brand: 'MG',
    model: 'Hector',
    year: 2022,
    listPrice: 900000,
    availableColors: ['White', 'Black', 'Blue', 'Red'],
    mileageAdvertised: 15,
    powerBHP: 180,
    maxSpeed: 180
  }),
  createOEMSpec({
    id: '6',
    brand: 'Tata',
    model: 'Nexon',
    year: 2020,
    listPrice: 500000,
    availableColors: ['White', 'Black', 'Red', 'Blue'],
    mileageAdvertised:22 ,
    powerBHP: 130,
    maxSpeed: 150
  }),

];

// Sample car inventory data
export const sampleCars = [
  createCarData({
    id: '1',
    title: 'Honda City 2020 - Excellent Condition',
    brand: 'Honda',
    model: 'City',
    year: 2020,
    price: 850000,
    color: 'White',
    mileage: 16,
    kmsDriven: 35000,
    fuelType: 'Petrol',
    transmission: 'Manual',
    image: 'https://images.pexels.com/photos/3874269/pexels-photo-3874269.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: [
      'Single owner, well maintained vehicle with complete service history',
      'All original documents available including RC, insurance, and PUC',
      'No major accidents or damages, garage maintained throughout',
      'Original paint and interiors in pristine condition',
      'Ready for immediate transfer with all paperwork complete'
    ],
    majorScratches: 'Minor',
    originalPaint: 'Yes',
    accidents: 0,
    previousOwners: 1,
    registrationPlace: 'Delhi'
  }),
  createCarData({
    id: '2',
    title: 'Maruti Swift Dzire 2021 - Automatic',
    brand: 'Maruti',
    model: 'Swift Dzire',
    year: 2021,
    price: 750000,
    color: 'Silver',
    mileage: 20,
    kmsDriven: 25000,
    fuelType: 'Petrol',
    transmission: 'Automatic',
    image: 'https://images.pexels.com/photos/1592384/pexels-photo-1592384.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: [
      'Automatic transmission for comfortable city driving experience',
      'Excellent fuel efficiency with maintained service records',
      'Company serviced vehicle with genuine spare parts only',
      'Insurance valid with comprehensive coverage until next year',
      'All electronic systems and AC working perfectly'
    ],
    majorScratches: 'None',
    originalPaint: 'Yes',
    accidents: 0,
    previousOwners: 1,
    registrationPlace: 'Mumbai'
  }),
  createCarData({
    id: '3',
    title: 'Hyundai Creta 2019 - SUV',
    brand: 'Hyundai',
    model: 'Creta',
    year: 2019,
    price: 1200000,
    color: 'Blue',
    mileage: 15,
    kmsDriven: 45000,
    fuelType: 'Diesel',
    transmission: 'Manual',
    image: 'https://images.pexels.com/photos/2050718/pexels-photo-2050718.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: [
      'Spacious SUV perfect for family trips and city commuting',
      'Diesel engine with excellent torque and highway performance',
      'All safety features including airbags and ABS working properly',
      'Leather seats and premium interiors well maintained',
      'Recent major service completed with new tyres installed'
    ],
    majorScratches: 'Minor',
    originalPaint: 'Yes',
    accidents: 1,
    previousOwners: 2,
    registrationPlace: 'Bangalore'
  }),
  createCarData({
    id: '4',
    title: 'Land Rover Range Rover 2018 - Luxury SUV',
    brand: 'Land Rover',
    model: 'Range Rover',
    year: 2018,
    price: 1300000,
    color: 'Black',
    mileage: 9,
    kmsDriven: 60000,
    fuelType: 'Diesel',
    transmission: 'Automatic',
    image: 'https://images.pexels.com/photos/3764984/pexels-photo-3764984.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: [
      'Premium luxury SUV with top-of-the-line features',
      'Powerful diesel engine with smooth automatic transmission',
      'Panoramic sunroof and premium leather interiors',
      'Second owner, clear service history available',
      'No expenses required, recently serviced'
    ],
    majorScratches: 'None',
    originalPaint: 'Yes',
    accidents: 0,
    previousOwners: 2,
    registrationPlace: 'Delhi'
  }),
  createCarData({
    id: '5',
    title: 'MG Hector 2022 - Sharp Variant',
    brand: 'MG',
    model: 'Hector',
    year: 2022,
    price: 820000,
    color: 'Red',
    mileage: 14,
    kmsDriven: 15000,
    fuelType: 'Petrol',
    transmission: 'Automatic',
    image: 'https://images.pexels.com/photos/16386373/pexels-photo-16386373/free-photo-of-red-mg-hector-plus-on-the-road.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: [
      'Almost new vehicle with very low kilometers driven',
      'Top-end Sharp variant with all features',
      'First owner, meticulously maintained condition',
      'Under company warranty for another 2 years',
      'Features a large touchscreen infotainment system'
    ],
    majorScratches: 'Minor',
    originalPaint: 'Yes',
    accidents: 0,
    previousOwners: 1,
    registrationPlace: 'Pune'
  }),
  createCarData({
    id: '6',
    title: 'Tata Nexon 2020 - Compact SUV',
    brand: 'Tata',
    model: 'Nexon',
    year: 2020,
    price: 450000,
    color: 'White',
    mileage: 20,
    kmsDriven: 40000,
    fuelType: 'Petrol',
    transmission: 'Manual',
    image: 'https://images.pexels.com/photos/14555437/pexels-photo-14555437.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: [
      'High safety rating, perfect for families',
      'Fuel-efficient petrol engine with manual transmission',
      'Single owner vehicle, regularly serviced',
      'Comprehensive insurance valid until end of year',
      'Clean interiors and well-maintained exterior'
    ],
    majorScratches: 'None',
    originalPaint: 'Yes',
    accidents: 1,
    previousOwners: 1,
    registrationPlace: 'Chennai'
  })
];