require("dotenv").config();

const mongoose = require("mongoose");
const express = require("express");
const cors = require("cors");
const Book = require("./models/Book");
const User = require("./models/User");
const Order = require("./models/Order");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const verifyToken = (req, res, next) => {
  const token = req.headers.authorization;

  if (!token) {
    return res.status(401).json({
      message: "Access denied. No token provided."
    });
  }

  try {
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET
    );

    req.userId = decoded.userId;

    next();

  } catch (error) {
    res.status(401).json({
      message: "Invalid or expired token."
    });
  }
};

const app = express();

app.use(cors({
  origin: "http://localhost:5173"
}));

app.use(express.json());

const PORT = 5000;

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("Connected to MongoDB successfully!");
  })
  .catch((error) => {
    console.error("MongoDB connection error:", error);
  });

app.get("/", (req, res) => {
  res.send("Welcome to BookNest Backend!");
});


app.get("/books", async (req, res) => {
  try {
    const books = await Book.find();
    res.json(books);
  } catch (error) {
    res.status(500).json({
      message: "Error fetching books",
      error: error.message
    });
  }
});
app.post("/orders", async (req, res) => {
  try {
    const { customer, items } = req.body;

    if (
      !customer?.name ||
      !customer?.email ||
      !customer?.phone ||
      !customer?.address
    ) {
      return res.status(400).json({
        message: "All customer details are required."
      });
    }

    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        message: "Your order must contain at least one book."
      });
    }

    let totalPrice = 0;
    const verifiedItems = [];

    for (const item of items) {
      if (
        !mongoose.Types.ObjectId.isValid(item.bookId) ||
        !Number.isInteger(item.quantity) ||
        item.quantity < 1
      ) {
        return res.status(400).json({
          message: "Invalid book ID or quantity."
        });
      }

      const book = await Book.findById(item.bookId);

      if (!book) {
        return res.status(404).json({
          message: "A book in your order was not found."
        });
      }

      verifiedItems.push({
        bookId: book._id,
        title: book.title,
        price: book.price,
        quantity: item.quantity
      });

      totalPrice += book.price * item.quantity;
    }

    const newOrder = new Order({
      customer,
      items: verifiedItems,
      totalPrice
    });

    const savedOrder = await newOrder.save();

    res.status(201).json({
      message: "Order placed successfully!",
      order: savedOrder
    });

  } catch (error) {
    res.status(500).json({
      message: "Error placing order",
      error: error.message
    });
  }
});

app.post("/books", async (req, res) => {
  try {
    const newBook = new Book(req.body);

    const savedBook = await newBook.save();

    res.status(201).json(savedBook);
  } catch (error) {
    res.status(500).json({
      message: "Error adding book",
      error: error.message
    });
  }
});


app.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        message: "Email already registered!"
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
      name,
      email,
      password: hashedPassword
    });

    await newUser.save();

    res.status(201).json({
      message: "User registered successfully!"
    });

  } catch (error) {
    res.status(500).json({
      message: "Registration failed",
      error: error.message
    });
  }
});

app.delete("/books/:id", async (req, res) => {
  try {
    const deletedBook = await Book.findByIdAndDelete(
      req.params.id
    );

    if (!deletedBook) {
      return res.status(404).json({
        message: "Book not found"
      });
    }

    res.json({
      message: "Book deleted successfully!",
      deletedBook: deletedBook
    });
  } catch (error) {
    res.status(500).json({
      message: "Error deleting book",
      error: error.message
    });
  }
});


app.put("/books/:id", async (req, res) => {
  try {
    const updatedBook = await Book.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!updatedBook) {
      return res.status(404).json({
        message: "Book not found"
      });
    }

    res.json({
      message: "Book updated successfully!",
      updatedBook: updatedBook
    });
  } catch (error) {
    res.status(500).json({
      message: "Error updating book",
      error: error.message
    });
  }
});

app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({
        message: "Invalid email or password"
      });
    }

    const isPasswordValid = await bcrypt.compare(
      password,
      user.password
    );

    if (!isPasswordValid) {
      return res.status(400).json({
        message: "Invalid email or password"
      });
    }

    const token = jwt.sign(
     { userId: user._id },
     process.env.JWT_SECRET,
     { expiresIn: "1d" }
    );

    res.json({
       message: "Login successful!",
       token: token
    });

  } catch (error) {
    res.status(500).json({
      message: "Login failed",
      error: error.message
    });
  }
});

app.get("/profile", verifyToken, async (req, res) => {
  try {
    const user = await User.findById(req.userId).select("-password");

    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    res.json({
      message: "Profile accessed successfully!",
      user: user
    });

  } catch (error) {
    res.status(500).json({
      message: "Error fetching profile",
      error: error.message
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});