# Frontend-Backend Integration Guide

This guide explains how to connect the frontend income form with the backend API.

## Prerequisites

1. **Backend Server**: Make sure the backend server is running on `http://localhost:4001`
2. **Database**: Ensure MongoDB is running and connected to the backend
3. **Environment**: Both frontend and backend should be running simultaneously

## Setup Instructions

### 1. Start the Backend Server

```bash
cd wealth-management-app-backend
npm install
npm start
```

The backend should start on `http://localhost:4001`

### 2. Start the Frontend Server

```bash
cd wealth-managment-app
npm install
npm run dev
```

The frontend should start on `http://localhost:3000`

### 3. Environment Configuration

Create a `.env.local` file in the frontend directory:

```env
NEXT_PUBLIC_API_URL=http://localhost:4001/api
```

## API Integration Details

### Backend API Endpoints

The backend provides the following income endpoints:

- `GET /api/incomes` - Get all income records
- `GET /api/incomes/:id` - Get single income record
- `POST /api/incomes` - Create new income record
- `PUT /api/incomes/:id` - Update income record
- `DELETE /api/incomes/:id` - Delete income record

### Frontend Changes Made

1. **API Service** (`lib/api.ts`): Created a comprehensive API service with TypeScript interfaces for all endpoints
2. **Income Form** (`components/forms/income-form.tsx`): Updated to use backend API instead of local data store
3. **Asset Form** (`components/forms/asset-form.tsx`): Updated to use backend API with proper asset type mapping
4. **Liability Form** (`components/forms/liability-form.tsx`): Updated to use backend API with liability type validation
5. **Credit Card Form** (`components/forms/credit-card-form.tsx`): Updated to use backend API with credit utilization calculations
6. **Configuration** (`lib/config.ts`): Centralized configuration for API URLs
7. **Error Handling**: Added proper error handling and loading states for all forms

### Data Structure Mapping

**Income Form:**
- Frontend: `{ source, amount, interestRate }` → Backend: `{ incomeSource, amount, interestRate }`

**Asset Form:**
- Frontend: `{ name, amount, type, interestRate }` → Backend: `{ name, currentValue, assetType, interestRate }`

**Liability Form:**
- Frontend: `{ name, amount, type, interestRate }` → Backend: `{ name, balance, type, rate }`

**Credit Card Form:**
- Frontend: `{ name, outstandingBalance, interestRate, creditLimit }` → Backend: `{ name, balance, apr, creditLimit }`

**Backend API Response Format:**
All endpoints return data with MongoDB `_id`, formatted fields, and timestamps:
```typescript
{
  _id: string,
  // ... specific fields for each type
  formattedAmount: string,    // Currency formatted
  formattedInterestRate: string, // Percentage formatted
  createdAt: string,
  updatedAt: string
}
```

## Testing the Integration

### 1. Manual Testing

**Test All Forms:**

1. **Income Form:**
   - Navigate to Income tab
   - Fill: Source: "Test Salary", Amount: 5000, Interest Rate: 0
   - Click "Add Income Source"

2. **Asset Form:**
   - Navigate to Assets tab
   - Fill: Name: "Test Savings", Type: "Savings Account", Value: 25000, Interest Rate: 2.5
   - Click "Add Asset"

3. **Liability Form:**
   - Navigate to Liabilities tab
   - Fill: Name: "Test Mortgage", Type: "Mortgage", Balance: 200000, Rate: 3.5
   - Click "Add Liability"

4. **Credit Card Form:**
   - Navigate to Credit Cards tab
   - Fill: Name: "Test Card", Balance: 1500, APR: 18.9, Credit Limit: 10000
   - Click "Add Credit Card"

5. **Verify Data:** Check that all data appears in respective tables and is stored in MongoDB

### 2. Backend Verification

Check the backend logs to see the API calls being made. You should see:
- POST requests to `/api/incomes`, `/api/assets`, `/api/liabilities`, `/api/credit-cards`
- GET requests to `/api/incomes`, `/api/assets`, `/api/liabilities`, `/api/credit-cards`

### 3. Database Verification

Check your MongoDB database to verify the data is being stored correctly.

## Troubleshooting

### Common Issues

1. **CORS Errors**: Make sure the backend has CORS enabled for the frontend domain
2. **Connection Refused**: Verify the backend is running on the correct port
3. **Data Not Loading**: Check browser console for API errors
4. **Form Submission Fails**: Check network tab for failed requests

### Debug Steps

1. Check browser console for errors
2. Verify backend is running: `curl http://localhost:4001/api/health`
3. Check backend logs for incoming requests
4. Verify MongoDB connection in backend logs

## Features Implemented

✅ **Complete API Integration**: Full CRUD operations for all financial data types
  - Income: Create, read, update, delete income sources
  - Assets: Manage savings, investments, real estate, etc.
  - Liabilities: Track mortgages, loans, debts
  - Credit Cards: Monitor balances, limits, utilization
✅ **Error Handling**: Comprehensive error handling with user feedback for all forms
✅ **Loading States**: Loading indicators during API calls for all forms
✅ **Type Safety**: Full TypeScript support with proper interfaces for all data types
✅ **Data Validation**: Form validation before API calls with backend validation
✅ **Real-time Updates**: Data refreshes after successful operations
✅ **Backend Integration**: All forms now connect to MongoDB via backend API

## Next Steps

To extend this integration:

1. **Add Update/Delete**: Implement edit and delete functionality for all record types
2. **Add Authentication**: Implement user authentication if needed
3. **Add Caching**: Implement data caching for better performance
4. **Add Offline Support**: Handle offline scenarios gracefully
5. **Add Bulk Operations**: Allow bulk import/export of financial data
6. **Add Data Analytics**: Implement financial insights and reporting
