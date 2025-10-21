# Architecture Overview

## System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                         Browser                              │
│                                                              │
│  ┌────────────────────────────────────────────────────────┐ │
│  │              React Application (Port 3000)              │ │
│  │                                                          │ │
│  │  ┌──────────────┐  ┌─────────────────┐  ┌───────────┐ │ │
│  │  │    Header    │  │ DateRangePicker │  │ Customer  │ │ │
│  │  │  Component   │  │   Component     │  │   List    │ │ │
│  │  └──────────────┘  └─────────────────┘  └───────────┘ │ │
│  │                                                          │ │
│  │                    ↕ Axios HTTP                         │ │
│  └────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘
                              ↕
┌─────────────────────────────────────────────────────────────┐
│              Express API Server (Port 5000)                  │
│                                                              │
│  ┌──────────────────────────────────────────────────────┐  │
│  │                   API Endpoints                       │  │
│  │                                                        │  │
│  │  • GET /api/health                                    │  │
│  │  • GET /api/top-customers?startDate=...&endDate=...  │  │
│  └──────────────────────────────────────────────────────┘  │
│                              ↕                               │
│  ┌──────────────────────────────────────────────────────┐  │
│  │              Data Generator Module                    │  │
│  │                                                        │  │
│  │  • generateCustomers(count)                          │  │
│  │  • generateOrders(count, customers, ...)             │  │
│  │  • getTopCustomersByDateRange(...)                   │  │
│  └──────────────────────────────────────────────────────┘  │
│                              ↕                               │
│  ┌──────────────────────────────────────────────────────┐  │
│  │              In-Memory Data Store                     │  │
│  │                                                        │  │
│  │  • customers[]  (1,000 records)                      │  │
│  │  • orders[]     (10,000 records)                     │  │
│  └──────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
```

## Data Flow

### 1. Application Startup

```
Server Start
    ↓
Load .env configuration
    ↓
Generate 1,000 customers with realistic data
    ↓
Generate 10,000 orders spread across the year
    ↓
Store in memory
    ↓
Start listening on port 5000
```

### 2. User Search Flow

```
User selects date range
    ↓
User clicks "Search" button
    ↓
React App sends GET request to /api/top-customers
    ↓
Express server receives request
    ↓
Filter orders by date range
    ↓
Aggregate order totals per customer
    ↓
Sort customers by total value (descending)
    ↓
Return top 10 customers
    ↓
React App displays results with ranking
```

## Component Breakdown

### Frontend Components

#### Header.js
- Displays app branding and status
- Shows system active indicator
- Responsive layout

#### DateRangePicker.js
- Two date input fields (start/end)
- Search button with loading state
- Form validation
- Triggers API call on submit

#### CustomerList.js
- Receives customer data as props
- Displays top 10 customers in card format
- Shows medal badges for top 3
- Formats currency and addresses
- Responsive grid layout

#### App.js
- Root component
- Manages application state
- Handles API communication
- Error handling and loading states

### Backend Modules

#### server/index.js
- Express server setup
- CORS configuration
- Route definitions
- Data generation on startup
- Error handling middleware

#### server/dataGenerator.js
- Customer generation with realistic names and addresses
- Order generation with random dates and amounts
- Date range filtering logic
- Customer value aggregation
- Ranking and sorting

## Data Models

### Customer Object
```javascript
{
  id: 1,                      // Unique identifier
  firstName: "John",          // ASCII characters only
  lastName: "Smith",          // ASCII characters only
  street: "123 Main St",      // Street address
  city: "New York",           // City name
  state: "NY",                // Two-letter state code
  zipCode: "10001"            // Five-digit ZIP code
}
```

### Order Object
```javascript
{
  id: 1,                               // Unique identifier
  customerId: 42,                      // Foreign key to Customer
  date: "2024-06-15T14:30:00.000Z",   // ISO 8601 date string
  total: 125.50                        // USD amount (1.00 - 999.00)
}
```

### API Response (Top Customer)
```javascript
{
  id: 42,
  firstName: "John",
  lastName: "Smith",
  street: "123 Main St",
  city: "New York",
  state: "NY",
  zipCode: "10001",
  totalValue: 8542.50,        // Calculated sum
  orderCount: 15              // Count of orders in range
}
```

## Configuration

All configuration is managed through environment variables in `.env`:

| Variable | Purpose | Used By |
|----------|---------|---------|
| `PORT` | Server port | Express |
| `NUM_CUSTOMERS` | Customer count | Data Generator |
| `NUM_ORDERS` | Order count | Data Generator |
| `MIN_ORDER_TOTAL` | Minimum order $ | Data Generator |
| `MAX_ORDER_TOTAL` | Maximum order $ | Data Generator |
| `START_DATE` | Data start date | Data Generator |
| `END_DATE` | Data end date | Data Generator |

## Technology Choices

### Why React?
- Component-based architecture for reusable UI
- Virtual DOM for efficient rendering
- Large ecosystem and community support
- Modern hooks API for state management

### Why Express?
- Minimal and flexible
- Easy to set up and configure
- Excellent middleware support
- Perfect for RESTful APIs

### Why Tailwind CSS?
- Utility-first approach for rapid development
- Consistent design system
- Small production bundle with PurgeCSS
- No CSS naming conflicts
- Easy to customize and extend

### Why In-Memory Storage?
- No database setup required
- Fast query performance
- Perfect for synthetic data
- Simplified development workflow
- Easy to reset/regenerate data

## Performance Considerations

- **Data Generation**: O(n) time complexity, happens once on startup
- **Date Filtering**: O(n) where n = number of orders (10,000)
- **Aggregation**: O(n) where n = number of filtered orders
- **Sorting**: O(n log n) where n = number of unique customers
- **Total Query Time**: ~10-50ms for typical date ranges

## Security Considerations

- CORS enabled for cross-origin requests
- Environment variables for configuration
- `.env` excluded from version control
- No sensitive data stored
- Input validation on date parameters
- No SQL injection risk (no database)

## Scalability Notes

Current implementation is designed for demonstration purposes. For production:

1. **Database**: Use PostgreSQL or MongoDB for persistent storage
2. **Caching**: Add Redis for frequently accessed queries
3. **Pagination**: Implement cursor-based pagination for large result sets
4. **Authentication**: Add JWT or OAuth for user authentication
5. **Rate Limiting**: Implement API rate limiting
6. **Monitoring**: Add logging and monitoring (e.g., Winston, Prometheus)
7. **Deployment**: Containerize with Docker, deploy to cloud platform

## Future Enhancements

- [ ] Export results to CSV/Excel
- [ ] Advanced filtering (by state, city, order count)
- [ ] Charts and visualizations
- [ ] Customer detail modal
- [ ] Order history timeline
- [ ] Multiple date range comparison
- [ ] User authentication and saved searches
- [ ] Real-time updates with WebSockets
- [ ] Mobile app (React Native)

