const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

// Mongo connect
mongoose.connect("mongodb+srv://admin:admin@cluster0.1g2uc.mongodb.net/libraryDB?retryWrites=true&w=majority&appName=Cluster0", {
    useNewUrlParser: true,
    useUnifiedTopology: true
}).then(() => console.log("MongoDB Connected"))
  .catch(err => console.log("Mongo Error:", err));

// Schema + Model
const BookSchema = new mongoose.Schema({
    title: String,
    author: String,
    isbn: String
});

const Book = mongoose.model("Book", BookSchema);

// API → Add book
app.post("/api/books/add", async (req, res) => {
    try {
        const newBook = new Book(req.body);
        await newBook.save();
        res.json(newBook);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// API → Get all books
app.get("/api/books", async (req, res) => {
    try {
        const books = await Book.find();
        res.json(books);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Server start
app.listen(5000, () => {
    console.log("Server running on http://localhost:5000");
});
