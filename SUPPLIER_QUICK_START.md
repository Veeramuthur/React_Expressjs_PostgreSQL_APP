# Supplier Management - Quick Start Guide

## What's Been Implemented

✅ **Backend Server** - Express.js with PostgreSQL  
✅ **API Endpoints** - Full CRUD + Search + Filter operations  
✅ **Database** - PostgreSQL with auto-schema initialization  
✅ **Frontend Integration** - React component with API calls

## Quick Setup (5 Minutes)

### Step 1: Set Up PostgreSQL Database

```bash
# Open PostgreSQL
psql -U postgres

# Create database
CREATE DATABASE ecom_db;

# Exit
\q
```

### Step 2: Configure Backend Environment

```bash
cd backend

# Copy environment template
cp .env.example .env

# Edit .env and update credentials (if needed)
# Default: localhost, postgres, password
```

### Step 3: Install & Start Backend

```bash
# Install dependencies
npm install

# Start server (development mode)
npm run dev

# Server runs on http://localhost:5000
```

### Step 4: Start Frontend

```bash
# In project root
npm run dev
```

Visit: http://localhost:5173 (or your Vite port)

## Testing the System

### Using the UI

1. Click **"Add Product"** button
2. Fill in supplier details
3. Click **"Save"**
4. Use **search bar** to find suppliers
5. Use **filter controls** (Min/Max Cost) for advanced filtering
6. Click **Edit** or **Delete** on any row

### Using cURL

```bash
# Create
curl -X POST http://localhost:5000/api/suppliers \
  -H "Content-Type: application/json" \
  -d '{
    "productName": "Laptop",
    "productId": "LAP-001",
    "supplierName": "Tech Corp",
    "supplierId": "TECH-001",
    "perProductCost": 450
  }'

# Get all
curl http://localhost:5000/api/suppliers

# Search
curl "http://localhost:5000/api/suppliers/search/query?query=Laptop"

# Filter
curl "http://localhost:5000/api/suppliers/filter/advanced?minCost=400&maxCost=500"

# Update (replace 1 with actual ID)
curl -X PUT http://localhost:5000/api/suppliers/1 \
  -H "Content-Type: application/json" \
  -d '{
    "productName": "Laptop Pro",
    "productId": "LAP-001",
    "supplierName": "Tech Corp",
    "supplierId": "TECH-001",
    "perProductCost": 500
  }'

# Delete (replace 1 with actual ID)
curl -X DELETE http://localhost:5000/api/suppliers/1
```

## File Structure

```
project/
├── backend/                           # NEW - Express server
│   ├── config/database.js             # PostgreSQL connection
│   ├── controllers/supplierController.js  # Business logic
│   ├── models/supplierModel.js        # Database queries
│   ├── routes/suppliers.js            # API routes
│   ├── middleware/errorHandler.js     # Error & CORS handling
│   ├── server.js                      # Main server
│   ├── package.json
│   ├── .env.example
│   └── README.md                      # Backend docs
│
├── src/
│   ├── components/
│   │   └── SupplierManagement.tsx     # UPDATED - API integration
│   └── services/
│       └── supplierService.ts         # NEW - API client
│
└── SUPPLIER_BACKEND_IMPLEMENTATION.md # Implementation guide
```

## API Quick Reference

| Operation  | Method | Endpoint                                 | Purpose               |
| ---------- | ------ | ---------------------------------------- | --------------------- |
| **CREATE** | POST   | `/api/suppliers`                         | Add new supplier      |
| **READ**   | GET    | `/api/suppliers`                         | Get all suppliers     |
| **READ**   | GET    | `/api/suppliers/:id`                     | Get specific supplier |
| **UPDATE** | PUT    | `/api/suppliers/:id`                     | Update supplier       |
| **DELETE** | DELETE | `/api/suppliers/:id`                     | Delete supplier       |
| **SEARCH** | GET    | `/api/suppliers/search/query?query=term` | Search by text        |
| **FILTER** | GET    | `/api/suppliers/filter/advanced?...`     | Filter by criteria    |

## Common Issues & Solutions

### "Database Connection Error"

- Verify PostgreSQL is running: `psql -U postgres -c "SELECT 1"`
- Check .env credentials
- Ensure ecom_db database exists

### "Port 5000 Already in Use"

- Change PORT in .env to 5001 or another port
- Or kill process: `lsof -i :5000 | grep LISTEN | awk '{print $2}' | xargs kill -9`

### "CORS Error"

- Backend CORS is enabled for all origins (development)
- For production, update in `backend/middleware/errorHandler.js`

### "Module Not Found"

- Run `npm install` in backend directory
- Check node_modules exists
- Verify `package.json` has correct dependencies

## Feature Walkthrough

### Add/Edit Supplier

1. Click "Add Product" or "Edit" button
2. Dialog opens with form fields
3. Fill in all required fields
4. Click "Save"
5. Success message appears

### Search Suppliers

1. Type in search bar at top
2. Results update in real-time
3. Searches across all fields
4. Clear search to see all suppliers

### Filter by Cost

1. Enter minimum cost
2. Enter maximum cost
3. Click "Apply Filter"
4. Results show matching suppliers
5. Click "Clear Filters" to reset

### Delete Supplier

1. Click "Delete" button on any row
2. Confirm in dialog
3. Supplier removed from database
4. Table updates automatically

## Response Examples

### Create Response

```json
{
  "success": true,
  "data": {
    "id": 1,
    "product_name": "Laptop",
    "product_id": "LAP-001",
    "supplier_name": "Tech Corp",
    "supplier_id": "TECH-001",
    "per_product_cost": 450,
    "created_at": "2025-12-30T10:30:00Z"
  }
}
```

### Search Response

```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "product_name": "Laptop",
      "product_id": "LAP-001",
      ...
    }
  ]
}
```

### Error Response

```json
{
  "success": false,
  "error": "Supplier not found"
}
```

## Environment Variables

```env
# Database
DB_HOST=localhost
DB_PORT=5432
DB_NAME=ecom_db
DB_USER=postgres
DB_PASSWORD=password

# Server
PORT=5000
NODE_ENV=development
```

## Database Initialization

The suppliers table is created automatically when the server starts:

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

## Component Props

The SupplierManagement component now supports:

- All operations via API (no local state)
- Optional callback props for parent components
- Loading and error states
- Real-time search and filtering

```typescript
<SupplierManagement
  suppliers={[]} // Optional - will load from API
  onAddSupplier={(supplier) => {}} // Optional callback
  onUpdateSupplier={(id, supplier) => {}} // Optional callback
  onDeleteSupplier={(id) => {}} // Optional callback
/>
```

## Verification Steps

1. ✅ PostgreSQL running
2. ✅ Database created (`ecom_db`)
3. ✅ Backend dependencies installed
4. ✅ Backend server starts (`npm run dev`)
5. ✅ Frontend can access backend (test with search)
6. ✅ Create/Update/Delete working

## Next Steps

- Add pagination for large datasets
- Implement user authentication
- Add data export functionality
- Create admin dashboard
- Set up automated backups
- Add API documentation (Swagger)
- Implement logging and monitoring

## Support Files

- `backend/README.md` - Detailed backend documentation
- `SUPPLIER_BACKEND_IMPLEMENTATION.md` - Complete implementation guide
- `src/services/supplierService.ts` - API service with examples

## Performance Tips

1. **Search**: Uses ILIKE for case-insensitive matching
2. **Filter**: Supports multiple criteria simultaneously
3. **Sorting**: Results ordered by creation date (newest first)
4. **Connection**: PostgreSQL connection pool for efficiency
5. **Error Handling**: Graceful error recovery with user feedback

---

**You're all set!** 🎉

The system is now ready to manage suppliers with full CRUD operations, search, and filtering capabilities.
