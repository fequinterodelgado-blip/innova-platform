import { Star, MapPin, Users } from 'lucide-react';

const allProperties = [
  {
    id: 1,
    name: 'Casa Frente al Mar',
    location: 'Santa Marta',
    price: 150,
    rating: 4.8,
    reviews: 24,
    bedrooms: 3,
    bathrooms: 2,
    maxGuests: 6,
    image: 'https://images.unsplash.com/photo-1570129477492-45c003d96e0f?w=400&h=300&fit=crop',
  },
  {
    id: 2,
    name: 'Apartamento Centro',
    location: 'Santa Marta',
    price: 85,
    rating: 4.6,
    reviews: 18,
    bedrooms: 2,
    bathrooms: 1,
    maxGuests: 4,
    image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=400&h=300&fit=crop',
  },
  {
    id: 3,
    name: 'Villa Privada',
    location: 'Santa Marta',
    price: 200,
    rating: 4.9,
    reviews: 32,
    bedrooms: 4,
    bathrooms: 3,
    maxGuests: 8,
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=400&h=300&fit=crop',
  },
  {
    id: 4,
    name: 'Cabaña Tropical',
    location: 'Santa Marta',
    price: 110,
    rating: 4.7,
    reviews: 15,
    bedrooms: 2,
    bathrooms: 2,
    maxGuests: 5,
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&h=300&fit=crop',
  },
  {
    id: 5,
    name: 'Penthouse Lujo',
    location: 'Santa Marta',
    price: 250,
    rating: 5.0,
    reviews: 12,
    bedrooms: 3,
    bathrooms: 2,
    maxGuests: 6,
    image: 'https://images.unsplash.com/photo-1512917774080-9b274b3d0fab?w=400&h=300&fit=crop',
  },
  {
    id: 6,
    name: 'Bungalow Playa',
    location: 'Santa Marta',
    price: 120,
    rating: 4.5,
    reviews: 20,
    bedrooms: 2,
    bathrooms: 1,
    maxGuests: 4,
    image: 'https://images.unsplash.com/photo-1520932057f53-a713bb6257c7?w=400&h=300&fit=crop',
  },
];

export default function Properties() {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">
          Propiedades Disponibles
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {allProperties.map((property) => (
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
                    <span className="text-gray-600 text-sm">
                      ({property.reviews})
                    </span>
                  </div>
                  <span className="text-2xl font-bold text-green-600">
                    ${property.price}
                  </span>
                </div>

                <div className="flex gap-4 text-sm text-gray-600 mb-4 pb-4 border-b border-gray-200">
                  <div className="flex items-center gap-1">
                    <span>🛏️</span>
                    <span>{property.bedrooms} hab</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <span>🚿</span>
                    <span>{property.bathrooms} baños</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="w-4 h-4" />
                    <span>{property.maxGuests} huéspedes</span>
                  </div>
                </div>

                <button className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-lg transition">
                  Ver Detalles
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
