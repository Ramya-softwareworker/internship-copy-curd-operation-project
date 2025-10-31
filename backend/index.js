const express = require('express');
const mysql = require('mysql');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());  // parse JSON bodies

// MySQL connection
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',     // உங்கள் password இங்கு வைங்க
  database: 'crud_db',
});

db.connect(err => {
  if (err) {
    console.error('DB connection error:', err);
  } else {
    console.log('Connected to MySQL');
  }
});

// Get all books
app.get('/books', (req, res) => {
  db.query('SELECT * FROM books', (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// Add a new book
app.post('/books', (req, res) => {
  const { title, author, price, description } = req.body;
  if (!title || !author || !price || !description) {
    return res.status(400).json({ error: 'Please provide all fields' });
  }
  db.query(
    'INSERT INTO books (title, author, price, description) VALUES (?, ?, ?, ?)',
    [title, author, price, description],
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message });
      res.status(201).json({ id: result.insertId });
    }
  );
});

// Update a book
app.put('/books/:id', (req, res) => {
  const { title, author, price, description } = req.body;
  const { id } = req.params;
  if (!title || !author || !price || !description) {
    return res.status(400).json({ error: 'Please provide all fields' });
  }
  db.query(
    'UPDATE books SET title = ?, author = ?, price = ?, description = ? WHERE id = ?',
    [title, author, price, description, id],
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ message: 'Book updated' });
    }
  );
});

// Delete a book
app.delete('/books/:id', (req, res) => {
  const { id } = req.params;
  db.query('DELETE FROM books WHERE id = ?', [id], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(204).send();
  });
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
