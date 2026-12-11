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

const verifyAdmin = async (req, res, next) => {
  try {
    const user = await User.findById(req.userId);

    if (!user || user.role !== "admin") {
      return res.status(403).json({
        message: "Access denied. Admins only."
      });
    }

    next();

  } catch (error) {
    res.status(500).json({
      message: "Error checking admin permissions"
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

// Place Order
app.post("/orders", verifyToken, async (req, res) => {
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
      userId: req.userId,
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

// Customer Order History
app.get("/my-orders", verifyToken, async (req, res) => {
  try {
    const orders = await Order.find({
      userId: req.userId
    }).sort({ createdAt: -1 });

    res.json({
      message: "Your orders fetched successfully!",
      orders: orders
    });

  } catch (error) {
    res.status(500).json({
      message: "Error fetching your orders",
      error: error.message
    });
  }
});

// Add Book (Admin Only)
app.post("/books", verifyToken, verifyAdmin, async (req, res) => {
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

// Register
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

// Get All Orders (Admin Only)
app.get("/admin/orders", verifyToken, verifyAdmin, async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });

    res.json({
      message: "Orders fetched successfully!",
      orders: orders
    });

  } catch (error) {
    res.status(500).json({
      message: "Error fetching orders",
      error: error.message
    });
  }
});

// Update Order Status (Admin Only)
app.put("/admin/orders/:id/status", verifyToken, verifyAdmin, async (req, res) => {
  try {
    const { status } = req.body;

    const allowedStatuses = ["Pending", "Shipped", "Delivered"];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        message: "Invalid order status."
      });
    }

    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        message: "Invalid order ID."
      });
    }

    const updatedOrder = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );

    if (!updatedOrder) {
      return res.status(404).json({
        message: "Order not found."
      });
    }

    res.json({
      message: "Order status updated successfully!",
      order: updatedOrder
    });

  } catch (error) {
    res.status(500).json({
      message: "Error updating order status",
      error: error.message
    });
  }
});

// Delete Order (Admin Only)
app.delete("/admin/orders/:id", verifyToken, verifyAdmin, async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        message: "Invalid order ID."
      });
    }

    const deletedOrder = await Order.findByIdAndDelete(
      req.params.id
    );

    if (!deletedOrder) {
      return res.status(404).json({
        message: "Order not found."
      });
    }

    res.json({
      message: "Order deleted successfully!",
      deletedOrder: deletedOrder
    });

  } catch (error) {
    res.status(500).json({
      message: "Error deleting order",
      error: error.message
    });
  }
});

// Delete Book (Admin Only)
app.delete("/books/:id", verifyToken, verifyAdmin, async (req, res) => {
  try {
    const deletedBook = await Book.findByIdAndDelete(req.params.id);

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

// Update Book (Admin Only)
app.put("/books/:id", verifyToken, verifyAdmin, async (req, res) => {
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

// Login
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
      token: token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });

  } catch (error) {
    res.status(500).json({
      message: "Login failed",
      error: error.message
    });
  }
});

// User Profile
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
