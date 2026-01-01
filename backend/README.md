# Backend Server Setup Instructions

## Overview

This backend provides REST API endpoints for Supplier Management using Express.js and PostgreSQL.

## Prerequisites

- Node.js (v14 or higher)
- PostgreSQL (v12 or higher)
- npm or yarn

## Installation Steps

### 1. Install Dependencies

```bash
cd backend
npm install
```

### 2. Environment Configuration

Create a `.env` file in the backend directory (copy from `.env.example`):

```bash
DB_HOST=localhost
DB_PORT=5432
DB_NAME=ecom_db
DB_USER=postgres
DB_PASSWORD=your_password
PORT=5000
NODE_ENV=development
```

### 3. Create PostgreSQL Database

```bash
# Connect to PostgreSQL
psql -U postgres

# Create database
CREATE DATABASE ecom_db;

# Exit psql
\q
```

### 4. Start the Server

```bash
# Development mode (with nodemon)
npm run dev

# Production mode
npm start
```

The server will start on `http://localhost:5000`

## API Endpoints

### Health Check

```
GET /api/health
```

### Database Connection Test

```
GET /api/db-test
```

### Suppliers API

#### Get All Suppliers

```
GET /api/suppliers
Response: { success: true, data: [suppliers...] }
```

#### Get Supplier by ID

```
GET /api/suppliers/:id
Response: { success: true, data: supplier }
```

#### Create Supplier

```
POST /api/suppliers
Headers: Content-Type: application/json
Body: {
  "productName": "Product Name",
  "productId": "PROD-001",
  "supplierName": "Supplier Name",
  "supplierId": "SUP-001",
  "perProductCost": 25.50
}
Response: { success: true, data: createdSupplier }
```

#### Update Supplier

```
PUT /api/suppliers/:id
Headers: Content-Type: application/json
Body: {
  "productName": "Updated Name",
  "productId": "PROD-001",
  "supplierName": "Updated Supplier",
  "supplierId": "SUP-001",
  "perProductCost": 30.00
}
Response: { success: true, data: updatedSupplier }
```

#### Delete Supplier

```
DELETE /api/suppliers/:id
Response: { success: true, message: "Supplier deleted successfully", data: deletedSupplier }
```

#### Search Suppliers

```
GET /api/suppliers/search/query?query=search_term
Response: { success: true, data: [matchingSuppliers...] }
```

#### Filter Suppliers

```
GET /api/suppliers/filter/advanced?productName=product&supplierName=supplier&minCost=10&maxCost=100
Response: { success: true, data: [filteredSuppliers...] }
```

## Database Schema

### suppliers table

```sql
CREATE TABLE suppliers (
  id SERIAL PRIMARY KEY,
  product_name VARCHAR(255) NOT NULL,
  product_id VARCHAR(255) NOT NULL UNIQUE,
  supplier_name VARCHAR(255) NOT NULL,
  supplier_id VARCHAR(255) NOT NULL,
  per_product_cost DECIMAL(10, 2) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## Frontend Integration

The frontend (`src/services/supplierService.ts`) is already configured to communicate with these API endpoints. The service layer handles:

- Automatic data transformation between frontend and database formats
- Error handling and logging
- API URL management (configurable via `API_BASE_URL`)

## Error Handling

All API endpoints return errors in the following format:

```json
{
  "success": false,
  "error": "Error message describing what went wrong"
}
```

## CORS Configuration

The server is configured with CORS enabled to allow requests from the frontend at any origin. For production, update the CORS configuration in `middleware/errorHandler.js` to restrict allowed origins.

## Troubleshooting

### Database Connection Issues

- Verify PostgreSQL is running: `psql -U postgres -d postgres -c "SELECT 1"`
- Check `.env` file has correct database credentials
- Ensure database `ecom_db` exists

### Port Already in Use

- Change PORT in `.env` file to a different port (e.g., 5001)
- Or kill the process using port 5000: `lsof -i :5000` (Mac/Linux) or `netstat -ano | findstr :5000` (Windows)

### Module Not Found Errors

- Ensure all dependencies are installed: `npm install`
- Check that `package.json` has `"type": "module"` for ES6 imports

## Project Structure

```
backend/
├── config/
│   └── database.js           # PostgreSQL connection pool
├── controllers/
│   └── supplierController.js # Request handlers
├── models/
│   └── supplierModel.js      # Database queries
├── routes/
│   └── suppliers.js          # API route definitions
├── middleware/
│   └── errorHandler.js       # Error handling & CORS
├── server.js                 # Main server file
├── package.json
└── .env.example
```

## Development Notes

- The server automatically creates the `suppliers` table on startup if it doesn't exist
- All timestamps are stored in UTC
- Cost values are stored as DECIMAL(10, 2) for currency precision
- Product IDs are unique to prevent duplicate entries

## Next Steps

1. Ensure PostgreSQL is running
2. Update `.env` with your database credentials
3. Run `npm run dev` to start the development server
4. The frontend SupplierManagement component is ready to use the API
5. Test endpoints using the provided API documentation or Postman
