import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { Users, Heart } from 'lucide-react';
import CustomerList from './components/CustomerList';
import CustomerForm from './components/CustomerForm';
import FavoriteList from './components/FavoriteList';

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-gray-50">
        <Toaster position="top-right" />
        
        {/* Header */}
        <header className="bg-white shadow-sm sticky top-0 z-10 border-b border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <div className="flex items-center gap-2">
                <div className="bg-blue-600 p-2 rounded-lg">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <Link to="/" className="text-xl font-bold text-gray-900 tracking-tight">
                  CRM System
                </Link>
              </div>
              <nav className="flex gap-4">
                <Link to="/" className="text-gray-600 hover:text-blue-600 font-medium transition-colors px-3 py-2 rounded-md hover:bg-gray-50">Clientes</Link>
              </nav>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8 min-h-[600px]">
            <Routes>
              <Route path="/" element={<CustomerList />} />
              <Route path="/customers/new" element={<CustomerForm />} />
              <Route path="/customers/:id/edit" element={<CustomerForm />} />
              <Route path="/customers/:id/favorites" element={<FavoriteList />} />
            </Routes>
          </div>
        </main>

        {/* Footer */}
        <footer className="bg-white border-t border-gray-200 mt-auto">
          <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <p className="text-sm text-gray-500 font-medium mb-4">
                Atividade Prática de DevOps - Projeto Fullstack
              </p>
              <div className="flex flex-col md:flex-row justify-center items-center gap-4 text-sm text-gray-600">
                <div className="bg-gray-50 px-4 py-2 rounded-lg border border-gray-100 flex items-center gap-2">
                  <span className="font-semibold text-gray-900">Matheus Filipe Alves Marinho</span>
                  <span className="text-gray-400">|</span>
                  <span className="text-blue-600 font-mono bg-blue-50 px-2 py-1 rounded">37023311</span>
                </div>
                <div className="bg-gray-50 px-4 py-2 rounded-lg border border-gray-100 flex items-center gap-2">
                  <span className="font-semibold text-gray-900">José Guilherme Rodrigues Lossio</span>
                  <span className="text-gray-400">|</span>
                  <span className="text-blue-600 font-mono bg-blue-50 px-2 py-1 rounded">37022996</span>
                </div>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;
