
import { useState } from "react";
import axios from "axios";

function Admin({ books, onBookAdded, authToken }) {
  const [formData, setFormData] = useState({
    title: "",
    author: "",
    price: "",
    category: "",
    image: "",
    description: ""
  });

  const [editingBookId, setEditingBookId] = useState(null);

  // Authentication header for protected backend routes
  const authHeaders = {
    headers: {
      Authorization: authToken
    }
  };

  const resetForm = () => {
    setFormData({
      title: "",
      author: "",
      price: "",
      category: "",
      image: "",
      description: ""
    });

    setEditingBookId(null);
  };

  // Add a new book
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post(
        "http://localhost:5000/books",
        {
          ...formData,
          price: Number(formData.price)
        },
        authHeaders
      );

      resetForm();
      await onBookAdded();

      alert("Book added successfully!");
    } catch (error) {
      console.error("Error adding book:", error);
      alert(
        error.response?.data?.message ||
        "Failed to add book."
      );
    }
  };

  // Delete a book
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this book?"
    );

    if (!confirmDelete) return;

    try {
      await axios.delete(
        `http://localhost:5000/books/${id}`,
        authHeaders
      );

      await onBookAdded();

      alert("Book deleted successfully!");
    } catch (error) {
      console.error("Error deleting book:", error);
      alert(
        error.response?.data?.message ||
        "Failed to delete book."
      );
    }
  };

  // Load book details into the form
  const handleEdit = (book) => {
    setEditingBookId(book._id);

    setFormData({
      title: book.title,
      author: book.author,
      price: book.price,
      category: book.category,
      image: book.image || "",
      description: book.description || ""
    });
  };

  // Update an existing book
  const handleUpdate = async (e) => {
    e.preventDefault();

    try {
      await axios.put(
        `http://localhost:5000/books/${editingBookId}`,
        {
          ...formData,
          price: Number(formData.price)
        },
        authHeaders
      );

      resetForm();
      await onBookAdded();

      alert("Book updated successfully!");
    } catch (error) {
      console.error("Error updating book:", error);
      alert(
        error.response?.data?.message ||
        "Failed to update book."
      );
    }
  };

  return (
    <section className="admin">
      <h1>Admin Dashboard</h1>
      <p>Welcome to BookNest Admin Panel.</p>

      <div className="admin-stats">
        <div className="admin-card">
          <h3>Total Books</h3>
          <p>{books.length}</p>
        </div>

        <div className="admin-card">
          <h3>Manage Books</h3>
          <p>Add, edit and delete books.</p>
        </div>
      </div>

      <div className="admin-book-list">
        <h2>
          {editingBookId ? "Edit Book" : "Add New Book"}
        </h2>

        <form
          className="admin-form"
          onSubmit={editingBookId ? handleUpdate : handleSubmit}
        >
          <input
            type="text"
            placeholder="Book Title"
            value={formData.title}
            onChange={(e) =>
              setFormData({ ...formData, title: e.target.value })
            }
            required
          />

          <input
            type="text"
            placeholder="Author"
            value={formData.author}
            onChange={(e) =>
              setFormData({ ...formData, author: e.target.value })
            }
            required
          />

          <input
            type="number"
            placeholder="Price"
            value={formData.price}
            onChange={(e) =>
              setFormData({ ...formData, price: e.target.value })
            }
            min="0"
            required
          />

          <input
            type="text"
            placeholder="Category"
            value={formData.category}
            onChange={(e) =>
              setFormData({ ...formData, category: e.target.value })
            }
          />

          <input
            type="text"
            placeholder="Image URL"
            value={formData.image}
            onChange={(e) =>
              setFormData({ ...formData, image: e.target.value })
            }
          />

          <textarea
            placeholder="Description"
            value={formData.description}
            onChange={(e) =>
              setFormData({ ...formData, description: e.target.value })
            }
          />

          <button type="submit">
            {editingBookId ? "Update Book" : "Add Book"}
          </button>

          {editingBookId && (
            <button type="button" onClick={resetForm}>
              Cancel Edit
            </button>
          )}
        </form>

        <h2>All Books</h2>

        {books.map((book) => (
          <div className="admin-book-item" key={book._id}>
            <h3>{book.title}</h3>
            <p>Author: {book.author}</p>
            <p>Price: Rs. {book.price}</p>
            <p>Category: {book.category}</p>

            <button
              type="button"
              onClick={() => handleEdit(book)}
            >
              Edit
            </button>

            <button
              type="button"
              onClick={() => handleDelete(book._id)}
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Admin;
