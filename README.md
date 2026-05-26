# Student Marketplace

A full-stack web application for students to buy, sell, and share academic resources.

## Features

- User authentication (signup/login)
- Product listing with search and filter
- Image upload for products
- WhatsApp contact for sellers
- User dashboard
- Responsive UI

## Tech Stack

- Frontend: HTML, CSS, JavaScript
- Backend: Node.js, Express
- Database: MySQL
- Authentication: JWT

## Setup Instructions

### Prerequisites

1. Install Node.js (https://nodejs.org/)
2. Install MySQL (https://dev.mysql.com/downloads/mysql/)
3. Create a MySQL database named `student_marketplace`

### Backend Setup

1. Navigate to the `backend` directory:
   ```
   cd backend
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Set up the database:
   - Run the SQL script in `database.sql` in your MySQL client
   - Update `.env` file with your MySQL credentials

4. Start the server:
   ```
   npm start
   ```

### Frontend

The frontend is served by the backend. Open `http://localhost:5000` in your browser.

## API Endpoints

- POST /api/auth/register - Register a new user
- POST /api/auth/login - Login user
- GET /api/products - Get all products (with optional search and category filter)
- POST /api/products - Add a new product (requires authentication)
- GET /api/products/my - Get user's products (requires authentication)

## Usage

1. Register or login
2. Browse products on the homepage
3. Use search and filter options
4. Add products if logged in
5. View your products in the dashboard
6. Contact sellers via WhatsApp button