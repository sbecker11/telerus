// Sample data for generating realistic names
const firstNames = [
  'James', 'Mary', 'John', 'Patricia', 'Robert', 'Jennifer', 'Michael', 'Linda',
  'William', 'Barbara', 'David', 'Elizabeth', 'Richard', 'Susan', 'Joseph', 'Jessica',
  'Thomas', 'Sarah', 'Charles', 'Karen', 'Christopher', 'Nancy', 'Daniel', 'Lisa',
  'Matthew', 'Betty', 'Anthony', 'Margaret', 'Mark', 'Sandra', 'Donald', 'Ashley',
  'Steven', 'Kimberly', 'Paul', 'Emily', 'Andrew', 'Donna', 'Joshua', 'Michelle',
  'Kenneth', 'Dorothy', 'Kevin', 'Carol', 'Brian', 'Amanda', 'George', 'Melissa',
  'Edward', 'Deborah', 'Ronald', 'Stephanie', 'Timothy', 'Rebecca', 'Jason', 'Sharon',
  'Jeffrey', 'Laura', 'Ryan', 'Cynthia', 'Jacob', 'Kathleen', 'Gary', 'Amy',
  'Nicholas', 'Shirley', 'Eric', 'Angela', 'Jonathan', 'Helen', 'Stephen', 'Anna',
  'Larry', 'Brenda', 'Justin', 'Pamela', 'Scott', 'Nicole', 'Brandon', 'Emma',
  'Benjamin', 'Samantha', 'Samuel', 'Katherine', 'Raymond', 'Christine', 'Gregory', 'Debra',
  'Frank', 'Rachel', 'Alexander', 'Catherine', 'Patrick', 'Carolyn', 'Jack', 'Janet',
  'Dennis', 'Ruth', 'Jerry', 'Maria', 'Tyler', 'Heather', 'Aaron', 'Diane'
];

const lastNames = [
  'Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis',
  'Rodriguez', 'Martinez', 'Hernandez', 'Lopez', 'Gonzalez', 'Wilson', 'Anderson', 'Thomas',
  'Taylor', 'Moore', 'Jackson', 'Martin', 'Lee', 'Perez', 'Thompson', 'White',
  'Harris', 'Sanchez', 'Clark', 'Ramirez', 'Lewis', 'Robinson', 'Walker', 'Young',
  'Allen', 'King', 'Wright', 'Scott', 'Torres', 'Nguyen', 'Hill', 'Flores',
  'Green', 'Adams', 'Nelson', 'Baker', 'Hall', 'Rivera', 'Campbell', 'Mitchell',
  'Carter', 'Roberts', 'Gomez', 'Phillips', 'Evans', 'Turner', 'Diaz', 'Parker',
  'Cruz', 'Edwards', 'Collins', 'Reyes', 'Stewart', 'Morris', 'Morales', 'Murphy',
  'Cook', 'Rogers', 'Gutierrez', 'Ortiz', 'Morgan', 'Cooper', 'Peterson', 'Bailey',
  'Reed', 'Kelly', 'Howard', 'Ramos', 'Kim', 'Cox', 'Ward', 'Richardson',
  'Watson', 'Brooks', 'Chavez', 'Wood', 'James', 'Bennett', 'Gray', 'Mendoza',
  'Ruiz', 'Hughes', 'Price', 'Alvarez', 'Castillo', 'Sanders', 'Patel', 'Myers',
  'Long', 'Ross', 'Foster', 'Jimenez', 'Powell', 'Jenkins', 'Perry', 'Russell'
];

const streetNames = [
  'Main', 'Oak', 'Maple', 'Cedar', 'Elm', 'Washington', 'Lake', 'Hill',
  'Park', 'Pine', 'First', 'Second', 'Third', 'Fourth', 'Fifth', 'Sunset',
  'River', 'Willow', 'Lincoln', 'Madison', 'Spring', 'Church', 'Market', 'Broad'
];

const streetTypes = ['St', 'Ave', 'Rd', 'Blvd', 'Dr', 'Ln', 'Way', 'Ct'];

const cities = [
  'New York', 'Los Angeles', 'Chicago', 'Houston', 'Phoenix', 'Philadelphia',
  'San Antonio', 'San Diego', 'Dallas', 'San Jose', 'Austin', 'Jacksonville',
  'Fort Worth', 'Columbus', 'Charlotte', 'San Francisco', 'Indianapolis', 'Seattle',
  'Denver', 'Boston', 'Nashville', 'Portland', 'Las Vegas', 'Detroit', 'Memphis'
];

const states = [
  'AL', 'AK', 'AZ', 'AR', 'CA', 'CO', 'CT', 'DE', 'FL', 'GA',
  'HI', 'ID', 'IL', 'IN', 'IA', 'KS', 'KY', 'LA', 'ME', 'MD',
  'MA', 'MI', 'MN', 'MS', 'MO', 'MT', 'NE', 'NV', 'NH', 'NJ',
  'NM', 'NY', 'NC', 'ND', 'OH', 'OK', 'OR', 'PA', 'RI', 'SC',
  'SD', 'TN', 'TX', 'UT', 'VT', 'VA', 'WA', 'WV', 'WI', 'WY'
];

function randomElement(array) {
  return array[Math.floor(Math.random() * array.length)];
}

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randomFloat(min, max, decimals = 2) {
  const value = Math.random() * (max - min) + min;
  return parseFloat(value.toFixed(decimals));
}

function generateCustomers(count) {
  const customers = [];
  
  for (let i = 1; i <= count; i++) {
    customers.push({
      id: i,
      firstName: randomElement(firstNames),
      lastName: randomElement(lastNames),
      street: `${randomInt(1, 9999)} ${randomElement(streetNames)} ${randomElement(streetTypes)}`,
      city: randomElement(cities),
      state: randomElement(states),
      zipCode: String(randomInt(10000, 99999))
    });
  }
  
  return customers;
}

function generateOrders(count, customers, startDate, endDate, minTotal, maxTotal) {
  const orders = [];
  const start = new Date(startDate);
  const end = new Date(endDate);
  const timeRange = end.getTime() - start.getTime();
  
  for (let i = 1; i <= count; i++) {
    const randomTime = start.getTime() + Math.random() * timeRange;
    const orderDate = new Date(randomTime);
    
    orders.push({
      id: i,
      customerId: randomElement(customers).id,
      date: orderDate.toISOString(),
      total: randomFloat(minTotal, maxTotal, 2)
    });
  }
  
  return orders;
}

function getTopCustomersByDateRange(customers, orders, startDate, endDate, limit = 10) {
  const start = new Date(startDate);
  const end = new Date(endDate);
  
  // Filter orders within date range
  const filteredOrders = orders.filter(order => {
    const orderDate = new Date(order.date);
    return orderDate >= start && orderDate <= end;
  });
  
  // Calculate total value per customer
  const customerValues = {};
  filteredOrders.forEach(order => {
    if (!customerValues[order.customerId]) {
      customerValues[order.customerId] = 0;
    }
    customerValues[order.customerId] += order.total;
  });
  
  // Create array of customers with their values
  const customerValueArray = Object.entries(customerValues).map(([customerId, totalValue]) => {
    const customer = customers.find(c => c.id === parseInt(customerId));
    return {
      ...customer,
      totalValue: parseFloat(totalValue.toFixed(2)),
      orderCount: filteredOrders.filter(o => o.customerId === parseInt(customerId)).length
    };
  });
  
  // Sort by total value descending and return top N
  return customerValueArray
    .sort((a, b) => b.totalValue - a.totalValue)
    .slice(0, limit);
}

module.exports = {
  generateCustomers,
  generateOrders,
  getTopCustomersByDateRange
};

