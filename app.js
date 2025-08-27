const express = require("express");
const logger = require("morgan");
const mongoose = require("mongoose");
const Book = require("./models/Book.model");
const app = express();

app.use(logger("dev"));
app.use(express.static("public"));
app.use(express.json());

mongoose
  .connect("mongodb://127.0.0.1:27017/mongoose-intro-dev")
  .then((x) =>
    console.log(`Connected to Mongo! Database name: "${x.connections[0].name}"`)
  )
  .catch((err) => console.error("Error connecting to mongo", err));

async function getAllBooks(req, res) {
  try {
    const foundBooks = await Book.find();
    res.json(foundBooks);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Oops, something went wrong :(" });
  }
}

app.get("/books", getAllBooks);

app.post("/books", async (req, res) => {
  try {
    const { title, year, codeISBN, quantity, genre, author } = req.body;
    if (!title || !year || !codeISBN || !quantity || !genre || !author) {
      res.status(400).json({ error: "Missing required fields" });
      return;
    }
    const newBook = await Book.create({
      title,
      year,
      codeISBN,
      quantity,
      genre,
      author,
    });
    res.status(201).json(newBook);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Oops, something went wrong :(" });
  }
});

app.listen(3000, () => console.log("App listening on port 3000!"));
