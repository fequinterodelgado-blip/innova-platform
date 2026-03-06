import { Link } from 'react-router-dom';
import { Star, MapPin, Users, Shield } from 'lucide-react';

const properties = [
  {
    id: 1,
    name: 'Casa Frente al Mar',
    location: 'Santa Marta',
    price: 150,
    rating: 4.8,
    reviews: 24,
    image: 'https://images.unsplash.com/photo-1570129477492-45c003d96e0f?w=400&h=300&fit=crop',
  },
  {
    id: 2,
    name: 'Apartamento Centro',
    location: 'Santa Marta',
    price: 85,
    rating: 4.6,
    reviews: 18,
    image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=400&h=300&fit=crop',
  },
  {
    id: 3,
    name: 'Villa Privada',
    location: 'Santa Marta',
    price: 200,
    rating: 4.9,
    reviews: 32,
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=400&h=300&fit=crop',
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-green-600 to-green-700 text-white py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-5xl font-bold mb-4">
            Descubre Alojamientos Únicos en Santa Marta
          </h1>
          <p className="text-xl mb-8 opacity-90">
            Encuentra tu próximo destino perfecto con INNOVA
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link
              to="/properties"
              className="bg-white text-green-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
            >
              Explorar Propiedades
            </Link>
            <Link
              to="/property-form"
              className="bg-green-800 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-900 transition border border-white"
            >
              Listar tu Propiedad
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            ¿Por qué elegir INNOVA?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-sm hover:shadow-md transition">
              <Star className="w-12 h-12 text-yellow-500 mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Calidad Garantizada
              </h3>
              <p className="text-gray-600">
                Todas nuestras propiedades son verificadas y cumplen con altos estándares de calidad.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-sm hover:shadow-md transition">
              <Users className="w-12 h-12 text-blue-500 mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Comunidad Verificada
              </h3>
              <p className="text-gray-600">
                Propietarios y huéspedes verificados para mayor confianza y seguridad.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-sm hover:shadow-md transition">
              <Shield className="w-12 h-12 text-green-500 mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Seguridad Garantizada
              </h3>
              <p className="text-gray-600">
                Pagos seguros con Stripe y protección completa para propietarios y huéspedes.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-12">
            Propiedades Destacadas
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {properties.map((property) => (
              <div
                key={property.id}
                className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition"
              >
                <img
                  src={property.image}
                  alt={property.name}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {property.name}
                  </h3>
                  <div className="flex items-center gap-1 text-gray-600 mb-4">
                    <MapPin className="w-4 h-4" />
                    <span>{property.location}</span>
                  </div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                      <span className="font-semibold text-gray-900">
                        {property.rating}
                      </span>
                      <span className="text-gray-600">
                        ({property.reviews})
                      </span>
                    </div>
                    <span className="text-2xl font-bold text-green-600">
                      ${property.price}
                    </span>
                  </div>
                  <button className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-lg transition">
                    Ver Detalles
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-green-600 text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">
            ¿Tienes una propiedad para alquilar?
          </h2>
          <p className="text-lg mb-8 opacity-90">
            Comienza a ganar dinero listando tu propiedad en INNOVA
          </p>
          <Link
            to="/property-form"
            className="inline-block bg-white text-green-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
          >
            Listar Propiedad Ahora
          </Link>
        </div>
      </section>
    </div>
  );
}
