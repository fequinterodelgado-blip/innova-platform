import { CreditCard, Wallet, Smartphone, DollarSign } from 'lucide-react';

const paymentMethods = [
  {
    id: 1,
    name: 'Transferencia Bancaria',
    icon: DollarSign,
    commission: '0.5%',
    description: 'Transferencia directa a tu cuenta bancaria',
    color: 'bg-blue-100',
    iconColor: 'text-blue-600',
  },
  {
    id: 2,
    name: 'PayPal',
    icon: CreditCard,
    commission: '2.9%',
    description: 'Pago seguro a través de PayPal',
    color: 'bg-blue-50',
    iconColor: 'text-blue-700',
  },
  {
    id: 3,
    name: 'Nequi',
    icon: Smartphone,
    commission: '1%',
    description: 'Billetera digital Nequi',
    color: 'bg-purple-100',
    iconColor: 'text-purple-600',
  },
  {
    id: 4,
    name: 'Daviplata',
    icon: Wallet,
    commission: '1%',
    description: 'Billetera digital Daviplata',
    color: 'bg-yellow-100',
    iconColor: 'text-yellow-600',
  },
];

export default function PaymentMethods() {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Métodos de Pago
          </h1>
          <p className="text-lg text-gray-600">
            Elige el método de pago que mejor se adapte a tus necesidades
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {paymentMethods.map((method) => {
            const Icon = method.icon;
            return (
              <div
                key={method.id}
                className={`${method.color} rounded-lg p-6 hover:shadow-lg transition-shadow`}
              >
                <div className="flex items-center justify-between mb-4">
                  <Icon className={`${method.iconColor} w-8 h-8`} />
                  <span className="text-sm font-semibold text-green-600 bg-white px-3 py-1 rounded-full">
                    {method.commission}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">
                  {method.name}
                </h3>
                <p className="text-sm text-gray-600 mb-4">
                  {method.description}
                </p>
                <button className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors">
                  Seleccionar
                </button>
              </div>
            );
          })}
        </div>

        <div className="mt-12 bg-white rounded-lg p-8 shadow-sm">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Comparativa de Comisiones
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-semibold text-gray-900">
                    Método
                  </th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-900">
                    Comisión
                  </th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-900">
                    Ejemplo: $1,000
                  </th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-900">
                    Recibirás
                  </th>
                </tr>
              </thead>
              <tbody>
                {paymentMethods.map((method) => {
                  const commissionPercent = parseFloat(method.commission);
                  const amount = 1000;
                  const commission = (amount * commissionPercent) / 100;
                  const received = amount - commission;

                  return (
                    <tr
                      key={method.id}
                      className="border-b border-gray-100 hover:bg-gray-50"
                    >
                      <td className="py-3 px-4 text-gray-900 font-medium">
                        {method.name}
                      </td>
                      <td className="py-3 px-4 text-gray-600">
                        {method.commission}
                      </td>
                      <td className="py-3 px-4 text-gray-600">
                        ${commission.toFixed(2)}
                      </td>
                      <td className="py-3 px-4 text-green-600 font-semibold">
                        ${received.toFixed(2)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
