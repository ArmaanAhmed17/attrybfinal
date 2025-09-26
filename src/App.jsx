import React, { useState, useEffect } from 'react';
import { Car, User, Plus, LogOut } from 'lucide-react';
import LoginPage from './components/LoginPage.jsx';
import SignupPage from './components/SignupPage.jsx';
import Dashboard from './components/Dashboard.jsx';
import AddCarPage from './components/AddCarPage.jsx';
import EditCarPage from './components/EditCarPage.jsx';
import { sampleCars } from './data/sampleData.js';

function App() {
  // Application state
  const [currentPage, setCurrentPage] = useState('login');
  const [user, setUser] = useState(null);
  const [cars, setCars] = useState([]);
  const [editingCar, setEditingCar] = useState(null);

  // Load sample data when component mounts
  useEffect(() => {
    setCars(sampleCars);
  }, []);

  // Authentication functions
  const handleLogin = (email, password) => {
    // In a real app, this would call an API to authenticate
    setUser({ 
      name: 'Car Dealer', 
      email: email 
    });
    setCurrentPage('dashboard');
  };

  const handleSignup = (name, email, password) => {
    // In a real app, this would call an API to register
    setUser({ 
      name: name, 
      email: email 
    });
    setCurrentPage('dashboard');
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentPage('login');
  };

  // Car management functions
  const handleAddCar = (carData) => {
    const newCar = {
      ...carData,
      id: Date.now().toString() // Simple ID generation
    };
    setCars(prevCars => [...prevCars, newCar]);
    setCurrentPage('dashboard');
  };

  const handleEditCar = (updatedCar) => {
    setCars(prevCars => 
      prevCars.map(car => 
        car.id === updatedCar.id ? updatedCar : car
      )
    );
    setEditingCar(null);
    setCurrentPage('dashboard');
  };

  const handleDeleteCars = (carIds) => {
    setCars(prevCars => 
      prevCars.filter(car => !carIds.includes(car.id))
    );
  };

  const startEditCar = (car) => {
    setEditingCar(car);
    setCurrentPage('edit-car');
  };

  // If user is not logged in, show authentication pages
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

  // App header component
  const AppHeader = () => (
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

  // Navigation component
  const AppNavigation = () => (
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

  // Main app layout
  return (
    <div className="min-h-screen bg-gray-50">
      <AppHeader />
      <AppNavigation />
      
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