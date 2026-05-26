const mysql = require('mysql2');
require('dotenv').config();

const db = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME
});

db.connect((err) => {
  if (err) {
    console.error('Database connection failed:', err);
    return;
  }

  // Check stu table
  db.query('SELECT COUNT(*) as count FROM stu', (err, results) => {
    if (err) {
      console.error('Error querying stu:', err);
    } else {
      console.log('Stu count:', results[0].count);
    }
    db.end();
  });
});