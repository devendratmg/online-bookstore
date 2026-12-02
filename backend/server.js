const express = require("express");

const app = express();

app.use(express.json());

const PORT = 5000;

app.get("/", (req, res) => {
  res.send("Welcome to BookNest Backend!");
});
app.get("/books", (req, res) => {
  const books = [
    {
      id: 1,
      title: "Atomic Habits",
      author: "James Clear",
      price: 850
    },
    {
      id: 2,
      title: "The Alchemist",
      author: "Paulo Coelho",
      price: 550
    },
    {
      id: 3,
      title: "Rich Dad Poor Dad",
      author: "Robert Kiyosaki",
      price: 700
    }
  ];

  res.json(books);
});
app.post("/register", (req, res) => {
  const user = req.body;

  res.json({
    message: "User registration request received!",
    user: user
  });
});
app.delete("/books/:id", (req, res) => {
  const bookId = req.params.id;

  res.send(`Book with ID ${bookId} deleted successfully!`);
});
app.put("/books/:id", (req, res) => {
  const bookId = req.params.id;
  const updatedBook = req.body;

  res.json({
    message: `Book with ID ${bookId} updated successfully!`,
    updatedData: updatedBook
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});