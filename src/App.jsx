import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation';
import Home from './pages/Home';
import Properties from './pages/Properties';
import PropertyForm from './components/PropertyForm';
import PaymentMethods from './components/PaymentMethods';
import Login from './pages/Login';
import OwnerDashboard from './pages/OwnerDashboard';
import './index.css';

function App() {
  return (
    <Router>
      <Navigation />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/properties" element={<Properties />} />
        <Route path="/property-form" element={<PropertyForm />} />
        <Route path="/payment-methods" element={<PaymentMethods />} />
        <Route path="/login" element={<Login />} />
        <Route path="/owner/dashboard" element={<OwnerDashboard />} />
      </Routes>
      <footer className="bg-gray-900 text-white py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="font-bold text-lg mb-4">INNOVA</h3>
              <p className="text-gray-400">
                Plataforma de alquiler de propiedades en Santa Marta
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Explorar</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="/" className="hover:text-white">Inicio</a></li>
                <li><a href="/properties" className="hover:text-white">Propiedades</a></li>
                <li><a href="/property-form" className="hover:text-white">Listar Propiedad</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Información</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="/payment-methods" className="hover:text-white">Métodos de Pago</a></li>
                <li><a href="#" className="hover:text-white">Cómo Funciona</a></li>
                <li><a href="#" className="hover:text-white">Preguntas Frecuentes</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white">Términos de Servicio</a></li>
                <li><a href="#" className="hover:text-white">Privacidad</a></li>
                <li><a href="#" className="hover:text-white">Contacto</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>&copy; 2026 INNOVA. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </Router>
  );
}

export default App;
