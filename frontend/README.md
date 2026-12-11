
# BookNest - Online Bookstore

BookNest is a MERN Stack based online bookstore web application developed as a college project. It allows customers to browse books, search by title, filter by category, add books to their cart, place orders, and track their order history.

The application also provides an admin dashboard to manage books and customer orders.

## Features

### Customer Features
- User registration and login
- Secure password hashing
- JWT-based authentication
- Browse available books
- Search books by title
- Filter books by category
- View book details
- Add books to cart
- Increase or decrease book quantity
- Remove books from cart
- Checkout and place orders
- View personal order history
- Track order status
- Login session persistence

### Admin Features
- Admin login
- Admin dashboard
- Add new books
- Edit existing books
- Delete books
- View all customer orders
- Update order status
- Delete customer orders

## Technologies Used

### Frontend
- React.js
- Vite
- JavaScript
- HTML
- CSS
- Axios

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcryptjs
- CORS
- dotenv

## Project Structure

```text
Online Bookstore/
│
├── frontend/
│   ├── src/
│   │   ├── Components/
│   │   ├── Data/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   └── package.json
│
├── backend/
│   ├── models/
│   │   ├── Book.js
│   │   ├── User.js
│   │   └── Order.js
│   ├── server.js
│   ├── package.json
│   └── .gitignore
│
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/devendratmg/online-bookstore.git
```

### 2. Open the Project

```bash
cd Online-Bookstore
```

### 3. Install Frontend Dependencies

```bash
cd frontend
npm install
```

### 4. Install Backend Dependencies

Open another terminal:

```bash
cd backend
npm install
```

### 5. Configure Environment Variables

Create a `.env` file inside the backend folder.

Add:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Replace the example values with your own MongoDB connection string and a strong secret key.

**Never upload your `.env` file to GitHub.**

### 6. Start the Backend

Inside the backend folder, run:

```bash
node server.js
```

Backend runs at:

http://localhost:5000

### 7. Start the Frontend

Inside the frontend folder, run:

```bash
npm run dev
```

Frontend runs at:

http://localhost:5173

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /books | Get all books |
| POST | /books | Add a book (Admin) |
| PUT | /books/:id | Update a book (Admin) |
| DELETE | /books/:id | Delete a book (Admin) |
| POST | /register | Register a user |
| POST | /login | Login |
| GET | /profile | Get user profile |
| POST | /orders | Place an order |
| GET | /my-orders | View customer orders |
| GET | /admin/orders | View all orders (Admin) |
| PUT | /admin/orders/:id/status | Update order status (Admin) |
| DELETE | /admin/orders/:id | Delete an order (Admin) |

## Database

BookNest uses MongoDB Atlas to store:

- Book information
- User accounts
- Customer orders

Passwords are hashed using bcryptjs, and JWT is used for authentication and protected routes.

## Screenshots

Screenshots of the application will be added here.

## Future Improvements

- Online payment integration
- Book reviews and ratings
- Wishlist functionality
- Email order notifications
- Deployment to a live server

## Developer

Developed as a college MERN Stack project.

**Project Name:** BookNest - Online Bookstore
