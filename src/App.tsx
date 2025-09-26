import React, { useState, useEffect } from 'react';
import { Car, User, Plus, LogOut } from 'lucide-react';
import LoginPage from './components/LoginPage';
import SignupPage from './components/SignupPage';
import Dashboard from './components/Dashboard';
import AddCarPage from './components/AddCarPage';
import EditCarPage from './components/EditCarPage';
import { CarData } from './types/Car';

function App() {
  const [currentPage, setCurrentPage] = useState<'login' | 'signup' | 'dashboard' | 'add-car' | 'edit-car'>('login');
  const [user, setUser] = useState<{ name: string; email: string } | null>(null);
  const [cars, setCars] = useState<CarData[]>([]);
  const [editingCar, setEditingCar] = useState<CarData | null>(null);

  // Load sample data on first load
  useEffect(() => {
    const sampleCars: CarData[] = [
      {
        id: '1',
        title: 'Honda City 2018',
        brand: 'Honda',
        model: 'City',
        year: 2018,
        price: 850000,
        color: 'White',
        mileage: 17,
        kmsDriven: 45000,
        fuelType: 'Petrol',
        transmission: 'Manual',
        image: 'https://images.pexels.com/photos/3874269/pexels-photo-3874269.jpeg?auto=compress&cs=tinysrgb&w=800',
        description: [
          'Single owner, well maintained vehicle',
          'All service records available',
          'No major accidents or damages',
          'Original paint and interiors intact',
          'Ready for immediate transfer'
        ],
        majorScratches: 'Minor',
        originalPaint: 'Yes',
        accidents: 0,
        previousOwners: 1,
        registrationPlace: 'Delhi'
      },
      {
        id: '2',
        title: 'Maruti Swift Dzire 2019',
        brand: 'Maruti',
        model: 'Swift Dzire',
        year: 2019,
        price: 650000,
        color: 'Silver',
        mileage: 22,
        kmsDriven: 32000,
        fuelType: 'Petrol',
        transmission: 'Automatic',
        image: 'https://images.pexels.com/photos/1592384/pexels-photo-1592384.jpeg?auto=compress&cs=tinysrgb&w=800',
        description: [
          'Automatic transmission for easy driving',
          'Excellent fuel efficiency',
          'Well maintained by authorized service center',
          'Insurance valid till next year',
          'All original documents available'
        ],
        majorScratches: 'None',
        originalPaint: 'Yes',
        accidents: 0,
        previousOwners: 1,
        registrationPlace: 'Mumbai'
      }
    ];
    setCars(sampleCars);
  }, []);

  const handleLogin = (email: string, password: string) => {
    // Simple authentication (in real app, this would call an API)
    setUser({ name: 'Dealer Name', email });
    setCurrentPage('dashboard');
  };

  const handleSignup = (name: string, email: string, password: string) => {
    // Simple registration (in real app, this would call an API)
    setUser({ name, email });
    setCurrentPage('dashboard');
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentPage('login');
  };

  const handleAddCar = (carData: Omit<CarData, 'id'>) => {
    const newCar: CarData = {
      ...carData,
      id: Date.now().toString()
    };
    setCars([...cars, newCar]);
    setCurrentPage('dashboard');
  };

  const handleEditCar = (carData: CarData) => {
    setCars(cars.map(car => car.id === carData.id ? carData : car));
    setEditingCar(null);
    setCurrentPage('dashboard');
  };

  const handleDeleteCars = (carIds: string[]) => {
    setCars(cars.filter(car => !carIds.includes(car.id)));
  };

  const startEditCar = (car: CarData) => {
    setEditingCar(car);
    setCurrentPage('edit-car');
  };

  // If user is not logged in, show auth pages
  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
        {currentPage === 'login' ? (
          <LoginPage 
            onLogin={handleLogin}
            onSwitchToSignup={() => setCurrentPage('signup')}
          />
        ) : (
          <SignupPage
            onSignup={handleSignup}
            onSwitchToLogin={() => setCurrentPage('login')}
          />
        )}
      </div>
    );
  }

  // Main app header
  const renderHeader = () => (
    <header className="bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <Car className="h-8 w-8 text-blue-600 mr-3" />
            <h1 className="text-2xl font-bold text-gray-900">BUYC Corp</h1>
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex items-center text-gray-700">
              <User className="h-5 w-5 mr-2" />
              <span className="font-medium">{user.name}</span>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center px-4 py-2 text-sm font-medium text-gray-700 hover:text-red-600 transition-colors"
            >
              <LogOut className="h-4 w-4 mr-2" />
              Logout
            </button>
          </div>
        </div>
      </div>
    </header>
  );

  // Navigation tabs
  const renderNavigation = () => (
    <nav className="bg-white border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex space-x-8">
          <button
            onClick={() => setCurrentPage('dashboard')}
            className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
              currentPage === 'dashboard'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            My Inventory
          </button>
          <button
            onClick={() => setCurrentPage('add-car')}
            className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors flex items-center ${
              currentPage === 'add-car'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            <Plus className="h-4 w-4 mr-1" />
            Add Car
          </button>
        </div>
      </div>
    </nav>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {renderHeader()}
      {renderNavigation()}
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {currentPage === 'dashboard' && (
          <Dashboard 
            cars={cars} 
            onDeleteCars={handleDeleteCars}
            onEditCar={startEditCar}
          />
        )}
        {currentPage === 'add-car' && (
          <AddCarPage 
            onAddCar={handleAddCar}
            onCancel={() => setCurrentPage('dashboard')}
          />
        )}
        {currentPage === 'edit-car' && editingCar && (
          <EditCarPage
            car={editingCar}
            onEditCar={handleEditCar}
            onCancel={() => setCurrentPage('dashboard')}
          />
        )}
      </main>
    </div>
  );
}

export default App;