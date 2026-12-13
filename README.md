# BookNest — Online Bookstore

BookNest is a MERN-stack online bookstore developed as a college project. It allows customers to explore books, manage their shopping carts, place orders, and track their purchases. Administrators can manage books and customer orders.

## Features

### Customer Features
- Browse available books.
- Search for books.
- View book details.
- Add books to the shopping cart.
- Register and log in.
- Place orders through checkout.
- View personal order history.

### Admin Features
- Add new books.
- Edit existing books.
- Delete books.
- View customer orders.
- Update order status.
- Manage bookstore inventory.

### Additional Features
- Responsive user interface.
- User authentication and authorization.
- JWT-based authentication.
- MongoDB database integration.
- Docker containerization.
- Docker Compose for running frontend and backend together.

## Technologies Used

**Frontend**
- React.js
- Vite
- JavaScript
- HTML
- CSS
- Axios
- Lucide React

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcryptjs

**Development and Deployment**
- Docker
- Docker Compose
- Nginx
- Git and GitHub

## Project Structure

```text
Online Bookstore/
│
├── backend/
│   ├── models/
│   ├── Dockerfile
│   ├── .dockerignore
│   ├── server.js
│   ├── package.json
│   └── .env
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── Dockerfile
│   ├── .dockerignore
│   └── package.json
│
├── docker-compose.yml
└── README.md
```

## Running the Project with Docker

### Requirements
- Docker Desktop
- Docker Compose

### 1. Clone the repository

```bash
git clone https://github.com/devendratmg/online-bookstore.git
```

### 2. Open the project directory

```bash
cd online-bookstore
```

### 3. Configure environment variables

Make sure `backend/.env` contains the required MongoDB connection string and JWT secret.

Do not upload `.env` or expose its secret values publicly.

### 4. Build and start the application

```bash
docker compose up -d --build
```

### 5. Open the application

- Frontend: http://localhost:5173
- Backend: http://localhost:5000

### 6. Stop the application

```bash
docker compose down
```

## Running Without Docker

### Backend

```bash
cd backend
npm install
npm start
```

### Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

The frontend development server runs at:

http://localhost:5173

Make sure MongoDB configuration is correctly set in `backend/.env`.

## Database

BookNest uses MongoDB Atlas to store:
- Book information
- User accounts
- Customer orders

## Author

Developed as a college project using the MERN stack.

## License

This project was developed for educational purposes.