const mysql = require('mysql');

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'Guvi@123',  // இங்கே உங்கள் MySQL root password இருக்கணும்
  database: 'crud_db'
});

db.connect(err => {
  if (err) {
    console.error('DB connection error:', err);
  } else {
    console.log('DB connected successfully');
  }
});

module.exports = db;
