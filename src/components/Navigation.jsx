import { Link } from 'react-router-dom';
import { Home, DollarSign, Plus, LogIn } from 'lucide-react';

export default function Navigation() {
  const user = localStorage.getItem('user');

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 font-bold text-2xl text-green-600">
          <Home className="w-6 h-6" />
          INNOVA
        </Link>
        <div className="flex items-center gap-6">
          <Link
            to="/"
            className="text-gray-700 hover:text-green-600 transition font-medium"
          >
            Inicio
          </Link>
          <Link
            to="/properties"
            className="text-gray-700 hover:text-green-600 transition font-medium"
          >
            Propiedades
          </Link>
          <Link
            to="/payment-methods"
            className="flex items-center gap-1 text-gray-700 hover:text-green-600 transition font-medium"
          >
            <DollarSign className="w-4 h-4" />
            Pagos
          </Link>
          {user ? (
            <>
              <Link
                to="/owner/dashboard"
                className="text-gray-700 hover:text-green-600 transition font-medium"
              >
                Mi Panel
              </Link>
              <Link
                to="/property-form"
                className="flex items-center gap-1 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition font-medium"
              >
                <Plus className="w-4 h-4" />
                Listar
              </Link>
            </>
          ) : (
            <Link
              to="/login"
              className="flex items-center gap-1 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition font-medium"
            >
              <LogIn className="w-4 h-4" />
              Iniciar Sesion
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
