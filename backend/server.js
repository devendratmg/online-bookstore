require("dotenv").config();

const mongoose = require("mongoose");
const express = require("express");
const Book = require("./models/Book");

const app = express();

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


app.post("/register", (req, res) => {
  const user = req.body;

  res.json({
    message: "User registration request received!",
    user: user
  });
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


app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});