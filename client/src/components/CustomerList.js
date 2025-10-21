import React from 'react';

function CustomerList({ customers }) {
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  const getRankStyle = (index) => {
    if (index === 0) return 'bg-gradient-to-br from-yellow-400 to-yellow-600 text-white';
    if (index === 1) return 'bg-gradient-to-br from-gray-300 to-gray-500 text-white';
    if (index === 2) return 'bg-gradient-to-br from-orange-400 to-orange-600 text-white';
    return 'bg-gray-100 text-gray-700';
  };

  const getRankBadge = (index) => {
    if (index === 0) return '🥇';
    if (index === 1) return '🥈';
    if (index === 2) return '🥉';
    return `#${index + 1}`;
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900">Top 10 Most Valuable Customers</h2>
        <div className="bg-primary-100 text-primary-800 px-4 py-2 rounded-lg font-semibold">
          {customers.length} {customers.length === 1 ? 'Customer' : 'Customers'}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {customers.map((customer, index) => (
          <div
            key={customer.id}
            className="bg-white rounded-xl shadow-md border border-gray-200 hover:shadow-xl transition-shadow duration-300 overflow-hidden"
          >
            <div className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-4 flex-1">
                  <div className={`flex-shrink-0 w-14 h-14 rounded-full ${getRankStyle(index)} flex items-center justify-center font-bold text-lg shadow-md`}>
                    {index < 3 ? (
                      <span className="text-2xl">{getRankBadge(index)}</span>
                    ) : (
                      <span>{getRankBadge(index)}</span>
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      {customer.firstName} {customer.lastName}
                    </h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                      <div className="space-y-2">
                        <div className="flex items-start">
                          <svg className="w-5 h-5 text-gray-400 mr-2 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                          </svg>
                          <div className="text-gray-600">
                            <div>{customer.street}</div>
                            <div>{customer.city}, {customer.state} {customer.zipCode}</div>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <div className="flex items-center">
                          <svg className="w-5 h-5 text-gray-400 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                          </svg>
                          <span className="text-gray-600">
                            <span className="font-medium text-gray-900">{customer.orderCount}</span> {customer.orderCount === 1 ? 'order' : 'orders'}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex-shrink-0 text-right ml-4">
                  <div className="text-sm font-medium text-gray-600 mb-1">Total Value</div>
                  <div className="text-3xl font-bold text-primary-600">
                    {formatCurrency(customer.totalValue)}
                  </div>
                </div>
              </div>
            </div>

            {index < 3 && (
              <div className={`h-2 ${index === 0 ? 'bg-gradient-to-r from-yellow-400 to-yellow-600' : index === 1 ? 'bg-gradient-to-r from-gray-300 to-gray-500' : 'bg-gradient-to-r from-orange-400 to-orange-600'}`}></div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default CustomerList;

