# EkomX Business Categories API

A REST API built using Node.js, Express.js and MongoDB to retrieve active business categories for seller registration.

## Features

- MongoDB-based business category management
- Unique index on category slug
- Idempotent seed script
- Returns only active categories
- Sorting by `sortOrder` and `name`
- Clean API response containing only `id`, `name` and `slug`
- Handles empty results
- Database connection error handling

## Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose

## Project Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd ekomx-business-categories-api
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the project root:

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://127.0.0.1:27017/ekomx_business_categories
```

Ensure MongoDB is running before starting the application.

### 4. Seed business categories

```bash
npm run seed
```

The seed script inserts or updates the predefined business categories. It is idempotent and can be executed multiple times.

### 5. Start the development server

```bash
npm run dev
```

The server will run at:

`http://localhost:5000`

## API Endpoint

### Get Business Categories

**Method:** GET

**Endpoint:**

`/api/v1/business-categories`

**Full URL:**

`http://localhost:5000/api/v1/business-categories`

### Successful Response

**Status:** 200 OK

```json
{
  "data": [
    {
      "id": "mongodb-document-id",
      "name": "Clothing",
      "slug": "clothing"
    }
  ]
}
```

The API returns only active categories, sorted by `sortOrder` ascending and then `name` ascending.

### Empty Response

**Status:** 200 OK

```json
{
  "data": []
}
```

### Database Unavailable

**Status:** 503 Service Unavailable

```json
{
  "message": "Service temporarily unavailable"
}
```

## Testing

The API was manually tested using Postman for:

- Successful API response
- Active category filtering
- Empty result handling
- Category sorting
- Database unavailable handling

## Seeded Categories

- Clothing
- Textiles
- Home and Living
- Electronics
- Footwear
- Beauty and Personal Care
- Jewelry and Accessories
- Food and Beverages
- Toys and Baby Products
- Other
